import type { SerializedNode, SerializedEdge } from '@/types/workflow';

/**
 * DAG traversal utilities for workflow execution
 * Performs topological sort to determine node execution order
 */

interface GraphNode {
  id: string;
  data: SerializedNode;
  dependencies: string[];
  dependents: string[];
}

/**
 * Build an adjacency list from workflow nodes and edges
 */
export function buildGraph(
  nodes: SerializedNode[],
  edges: SerializedEdge[]
): Map<string, GraphNode> {
  const graph = new Map<string, GraphNode>();

  // Initialize all nodes
  for (const node of nodes) {
    graph.set(node.id, {
      id: node.id,
      data: node,
      dependencies: [],
      dependents: [],
    });
  }

  // Add edges (dependencies)
  for (const edge of edges) {
    const source = graph.get(edge.source);
    const target = graph.get(edge.target);

    if (source && target) {
      target.dependencies.push(edge.source);
      source.dependents.push(edge.target);
    }
  }

  return graph;
}

/**
 * Topological sort using Kahn's algorithm
 * Returns nodes in execution order
 */
export function topologicalSort(
  nodes: SerializedNode[],
  edges: SerializedEdge[]
): SerializedNode[] {
  const graph = buildGraph(nodes, edges);
  const inDegree = new Map<string, number>();
  const queue: string[] = [];
  const result: SerializedNode[] = [];

  // Calculate in-degrees
  for (const [id, node] of graph) {
    inDegree.set(id, node.dependencies.length);
    if (node.dependencies.length === 0) {
      queue.push(id);
    }
  }

  // Process nodes with no dependencies first
  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    const graphNode = graph.get(nodeId);

    if (graphNode) {
      result.push(graphNode.data);

      // Reduce in-degree for dependents
      for (const dependent of graphNode.dependents) {
        const degree = (inDegree.get(dependent) || 0) - 1;
        inDegree.set(dependent, degree);

        if (degree === 0) {
          queue.push(dependent);
        }
      }
    }
  }

  // Check for cycles
  if (result.length !== nodes.length) {
    throw new Error('Workflow contains a cycle — cannot determine execution order');
  }

  return result;
}

/**
 * Find the root trigger nodes (nodes with no incoming edges)
 */
export function findTriggerNodes(
  nodes: SerializedNode[],
  edges: SerializedEdge[]
): SerializedNode[] {
  const targetNodeIds = new Set(edges.map((e) => e.target));
  return nodes.filter((n) => !targetNodeIds.has(n.id));
}

/**
 * Get the parent node outputs for a given node
 */
export function getParentOutputs(
  nodeId: string,
  edges: SerializedEdge[],
  nodeOutputs: Map<string, unknown>
): Record<string, unknown> {
  const parentEdges = edges.filter((e) => e.target === nodeId);
  const outputs: Record<string, unknown> = {};

  for (const edge of parentEdges) {
    const sourceOutput = nodeOutputs.get(edge.source);
    outputs[edge.source] = sourceOutput;
  }

  return outputs;
}
