'use client';

import { useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type Node,
  type Edge,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useWorkflowStore } from '@/stores/workflow-store';
import { useNodeTypes } from '@/components/workflow/workflow-node';
import { NodePalette } from '@/components/workflow/node-palette';
import { NodeInspector } from '@/components/workflow/node-inspector';
import { Button } from '@/components/ui/button';
import { Save, Play, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { WorkflowNodeData } from '@/types/workflow';

interface WorkflowCanvasProps {
  workflowId: string;
  workflowName: string;
  onSave: () => Promise<void>;
  onExecute: () => Promise<void>;
  isSaving: boolean;
  isExecuting: boolean;
}

export function WorkflowCanvas({
  workflowId,
  workflowName,
  onSave,
  onExecute,
  isSaving,
  isExecuting,
}: WorkflowCanvasProps) {
  const nodeTypes = useNodeTypes();
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setSelectedNodeId,
    selectedNodeId,
    hasUnsavedChanges,
  } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const nodeTypeData = event.dataTransfer.getData('application/reactflow');
      if (!nodeTypeData) return;

      const parsed = JSON.parse(nodeTypeData);
      const position = {
        x: event.clientX - 300,
        y: event.clientY - 100,
      };

      const newNode: Node<WorkflowNodeData> = {
        id: `node-${Date.now()}`,
        type: 'workflowNode',
        position,
        data: {
          label: parsed.label,
          description: parsed.description,
          category: parsed.category,
          nodeType: parsed.type,
          config: {},
          isConfigured: parsed.configFields?.length === 0,
        },
      };

      useWorkflowStore.getState().addNode(newNode);
    },
    []
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[hsl(225,15%,6%)]">
      {/* Node Palette */}
      <NodePalette />

      {/* Canvas */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          snapToGrid
          snapGrid={[15, 15]}
          defaultEdgeOptions={{
            animated: true,
            style: { stroke: 'hsl(225, 10%, 25%)', strokeWidth: 2 },
          }}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="hsl(225, 10%, 15%)"
          />
          <Controls />
          <MiniMap
            nodeColor="hsl(250, 87%, 63%)"
            maskColor="hsl(225, 15%, 6%, 0.85)"
            style={{ background: 'hsl(225, 12%, 10%)' }}
          />

          {/* Top toolbar */}
          <Panel position="top-center" className="flex items-center gap-3">
            <Link
              href="/workflows"
              className="flex items-center gap-2 rounded-lg bg-[hsl(225,12%,10%)] border border-[hsl(225,10%,18%)] px-3 py-2 text-sm text-[hsl(225,10%,55%)] hover:text-white hover:border-[hsl(225,10%,25%)] transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>

            <div className="flex items-center gap-2 rounded-lg bg-[hsl(225,12%,10%)] border border-[hsl(225,10%,18%)] px-4 py-2">
              <span className="text-sm font-medium text-white">{workflowName}</span>
              {hasUnsavedChanges && (
                <span className="w-2 h-2 rounded-full bg-[hsl(38,92%,50%)] animate-pulse" />
              )}
            </div>

            <Button
              size="sm"
              variant="secondary"
              onClick={onSave}
              isLoading={isSaving}
              disabled={!hasUnsavedChanges}
            >
              <Save className="h-3.5 w-3.5" />
              Save
            </Button>

            <Button
              size="sm"
              variant="success"
              onClick={onExecute}
              isLoading={isExecuting}
            >
              <Play className="h-3.5 w-3.5" />
              Execute
            </Button>
          </Panel>
        </ReactFlow>
      </div>

      {/* Node Inspector */}
      {selectedNode && <NodeInspector node={selectedNode} />}
    </div>
  );
}
