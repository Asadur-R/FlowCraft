import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';
import { topologicalSort, getParentOutputs } from './graph';
import { executeTriggerNode } from './node-handlers/trigger';
import { executeActionNode } from './node-handlers/action';
import { executeAINode } from './node-handlers/ai';
import type { SerializedNode, SerializedEdge, WorkflowNodeData } from '@/types/workflow';

/**
 * Main workflow execution orchestrator
 * Executes nodes in topological order, passing data between them
 */
export async function executeWorkflow(
  workflowId: string,
  runId: string,
  triggerData: Record<string, unknown> = {}
): Promise<void> {
  const startTime = Date.now();

  try {
    // Update run status to RUNNING
    await prisma.workflowRun.update({
      where: { id: runId },
      data: { status: 'RUNNING', startedAt: new Date() },
    });

    // Load workflow definition
    const workflow = await prisma.workflow.findUnique({
      where: { id: workflowId },
    });

    if (!workflow) {
      throw new Error(`Workflow ${workflowId} not found`);
    }

    const definition = workflow.definition as unknown as { nodes: SerializedNode[]; edges: SerializedEdge[] };
    const { nodes, edges } = definition;

    if (!nodes || nodes.length === 0) {
      throw new Error('Workflow has no nodes');
    }

    // Sort nodes in execution order
    const executionOrder = topologicalSort(nodes, edges);

    // Store outputs for each node (used as inputs for downstream nodes)
    const nodeOutputs = new Map<string, unknown>();

    // Execute each node in order
    for (const node of executionOrder) {
      const nodeStartTime = Date.now();
      const nodeData = node.data as WorkflowNodeData;

      // Create node execution record
      const nodeExecution = await prisma.nodeExecution.create({
        data: {
          runId,
          nodeId: node.id,
          nodeType: nodeData.nodeType,
          nodeName: nodeData.label,
          status: 'RUNNING',
          startedAt: new Date(),
        },
      });

      try {
        // Collect inputs from parent nodes
        const parentOutputs = getParentOutputs(node.id, edges, nodeOutputs);
        const input = {
          triggerData,
          parentOutputs,
          config: nodeData.config,
        };

        // Execute based on category
        let output: unknown;

        switch (nodeData.category) {
          case 'trigger':
            output = await executeTriggerNode(nodeData.nodeType, input);
            break;
          case 'action':
            output = await executeActionNode(nodeData.nodeType, input);
            break;
          case 'ai':
            output = await executeAINode(nodeData.nodeType, input);
            break;
          case 'logic':
            output = await executeLogicNode(nodeData.nodeType, input);
            break;
          default:
            throw new Error(`Unknown node category: ${nodeData.category}`);
        }

        // Store output for downstream nodes
        nodeOutputs.set(node.id, output);

        // Update node execution record
        const nodeDuration = Date.now() - nodeStartTime;
        await prisma.nodeExecution.update({
          where: { id: nodeExecution.id },
          data: {
            status: 'COMPLETED',
            output: output as Prisma.InputJsonValue,
            input: input as Prisma.InputJsonValue,
            completedAt: new Date(),
            duration: nodeDuration,
          },
        });
      } catch (nodeError) {
        const errorMessage = nodeError instanceof Error ? nodeError.message : String(nodeError);
        const nodeDuration = Date.now() - nodeStartTime;

        await prisma.nodeExecution.update({
          where: { id: nodeExecution.id },
          data: {
            status: 'FAILED',
            error: errorMessage,
            completedAt: new Date(),
            duration: nodeDuration,
          },
        });

        throw new Error(`Node "${nodeData.label}" (${node.id}) failed: ${errorMessage}`);
      }
    }

    // Mark run as completed
    const duration = Date.now() - startTime;
    await prisma.workflowRun.update({
      where: { id: runId },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        duration,
      },
    });
  } catch (error) {
    const duration = Date.now() - startTime;
    const errorMessage = error instanceof Error ? error.message : String(error);

    await prisma.workflowRun.update({
      where: { id: runId },
      data: {
        status: 'FAILED',
        error: errorMessage,
        completedAt: new Date(),
        duration,
      },
    });

    throw error; // Re-throw for BullMQ retry
  }
}

/**
 * Execute logic nodes (condition branching)
 */
async function executeLogicNode(
  nodeType: string,
  input: { triggerData: Record<string, unknown>; parentOutputs: Record<string, unknown>; config: Record<string, unknown> }
): Promise<unknown> {
  if (nodeType === 'condition') {
    const expression = input.config.expression as string;
    // Simple expression evaluation (in production, use a sandboxed evaluator)
    const data = {
      ...input.triggerData,
      ...Object.values(input.parentOutputs)[0] as object,
    };
    try {
      const fn = new Function('data', `return ${expression}`);
      const result = fn(data);
      return { result: Boolean(result), branch: result ? 'true' : 'false' };
    } catch {
      return { result: false, branch: 'false', error: 'Invalid condition expression' };
    }
  }

  return { passthrough: true };
}
