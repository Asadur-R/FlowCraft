import { create } from 'zustand';
import type { Node, Edge, OnNodesChange, OnEdgesChange, OnConnect, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import type { WorkflowNodeData } from '@/types/workflow';

interface WorkflowEditorState {
  // Canvas state
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;

  // Workflow metadata
  workflowId: string | null;
  workflowName: string;
  hasUnsavedChanges: boolean;

  // Actions
  setNodes: (nodes: Node<WorkflowNodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: OnNodesChange<Node<WorkflowNodeData>>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (node: Node<WorkflowNodeData>) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setWorkflowId: (id: string | null) => void;
  setWorkflowName: (name: string) => void;
  setHasUnsavedChanges: (hasChanges: boolean) => void;
  resetEditor: () => void;
}

// We need to dynamically import these since they're from @xyflow/react
let applyNodeChangesFn: typeof applyNodeChanges;
let applyEdgeChangesFn: typeof applyEdgeChanges;
let addEdgeFn: typeof addEdge;

import('@xyflow/react').then((mod) => {
  applyNodeChangesFn = mod.applyNodeChanges;
  applyEdgeChangesFn = mod.applyEdgeChanges;
  addEdgeFn = mod.addEdge;
});

export const useWorkflowStore = create<WorkflowEditorState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  workflowId: null,
  workflowName: 'Untitled Workflow',
  hasUnsavedChanges: false,

  setNodes: (nodes) => set({ nodes, hasUnsavedChanges: true }),
  setEdges: (edges) => set({ edges, hasUnsavedChanges: true }),

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChangesFn(changes, get().nodes),
      hasUnsavedChanges: true,
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChangesFn(changes, get().edges),
      hasUnsavedChanges: true,
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdgeFn(
        { ...connection, animated: true },
        get().edges
      ),
      hasUnsavedChanges: true,
    });
  },

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node],
      hasUnsavedChanges: true,
    });
  },

  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      ),
      hasUnsavedChanges: true,
    });
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
      selectedNodeId:
        get().selectedNodeId === nodeId ? null : get().selectedNodeId,
      hasUnsavedChanges: true,
    });
  },

  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setWorkflowId: (id) => set({ workflowId: id }),
  setWorkflowName: (name) => set({ workflowName: name, hasUnsavedChanges: true }),
  setHasUnsavedChanges: (hasChanges) => set({ hasUnsavedChanges: hasChanges }),

  resetEditor: () =>
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      workflowId: null,
      workflowName: 'Untitled Workflow',
      hasUnsavedChanges: false,
    }),
}));
