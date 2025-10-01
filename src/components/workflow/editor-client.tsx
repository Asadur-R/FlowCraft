'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { WorkflowCanvas } from '@/components/workflow/canvas';
import { useWorkflowStore } from '@/stores/workflow-store';
import { ReactFlowProvider } from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import type { WorkflowNodeData } from '@/types/workflow';

interface EditorClientProps {
  workflowId: string;
  workflowName: string;
  initialNodes: Node<WorkflowNodeData>[];
  initialEdges: Edge[];
}

export default function EditorClient({
  workflowId,
  workflowName,
  initialNodes,
  initialEdges,
}: EditorClientProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);

  // Initialize store with loaded data on mount
  const store = useWorkflowStore;
  if (store.getState().workflowId !== workflowId) {
    store.setState({
      workflowId,
      workflowName,
      nodes: initialNodes,
      edges: initialEdges,
      hasUnsavedChanges: false,
      selectedNodeId: null,
    });
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const { nodes, edges } = store.getState();
      await fetch(`/api/workflows/${workflowId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          definition: { nodes, edges },
        }),
      });
      store.getState().setHasUnsavedChanges(false);
    } catch (error) {
      console.error('Failed to save:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExecute = async () => {
    setIsExecuting(true);
    try {
      // Save first if needed
      if (store.getState().hasUnsavedChanges) {
        await handleSave();
      }

      const res = await fetch(`/api/workflows/${workflowId}/execute`, {
        method: 'POST',
      });

      if (res.ok) {
        await res.json();
        router.push(`/runs`);
      }
    } catch (error) {
      console.error('Failed to execute:', error);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <ReactFlowProvider>
      <WorkflowCanvas
        workflowName={workflowName}
        onSave={handleSave}
        onExecute={handleExecute}
        isSaving={isSaving}
        isExecuting={isExecuting}
      />
    </ReactFlowProvider>
  );
}
