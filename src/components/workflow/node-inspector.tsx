'use client';

import type { Node } from '@xyflow/react';
import type { WorkflowNodeData } from '@/types/workflow';
import { getNodeTypeDefinition } from '@/types/workflow';
import { useWorkflowStore } from '@/stores/workflow-store';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Trash2, Settings } from 'lucide-react';

interface NodeInspectorProps {
  node: Node<WorkflowNodeData>;
}

export function NodeInspector({ node }: NodeInspectorProps) {
  const { updateNodeData, deleteNode, setSelectedNodeId } = useWorkflowStore();
  const nodeTypeDef = getNodeTypeDefinition(node.data.nodeType);

  const handleConfigChange = (key: string, value: unknown) => {
    const newConfig = { ...node.data.config, [key]: value };
    const isConfigured = nodeTypeDef?.configFields
      .filter((f) => f.required)
      .every((f) => newConfig[f.key] !== undefined && newConfig[f.key] !== '') ?? true;

    updateNodeData(node.id, {
      config: newConfig,
      isConfigured,
    });
  };

  return (
    <div className="w-80 border-l border-[hsl(225,10%,18%)] bg-[hsl(225,14%,9%)] overflow-y-auto slide-in-right">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[hsl(225,10%,18%)]">
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4 text-[hsl(225,10%,50%)]" />
          <h3 className="text-sm font-semibold text-white">Configure Node</h3>
        </div>
        <button
          onClick={() => setSelectedNodeId(null)}
          className="rounded-md p-1 text-[hsl(225,10%,45%)] hover:text-white hover:bg-[hsl(225,12%,17%)] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Node info */}
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[hsl(225,10%,50%)]">Node Name</label>
            <Input
              value={node.data.label}
              onChange={(e) => updateNodeData(node.id, { label: e.target.value })}
              className="mt-1"
            />
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="brand">{node.data.category}</Badge>
            <Badge>{node.data.nodeType}</Badge>
          </div>
        </div>

        {/* Config Fields */}
        {nodeTypeDef && nodeTypeDef.configFields.length > 0 && (
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-[hsl(225,10%,50%)] uppercase tracking-wider">
              Configuration
            </h4>

            {nodeTypeDef.configFields.map((field) => {
              const value = (node.data.config[field.key] as string) ?? field.defaultValue ?? '';

              if (field.type === 'select') {
                return (
                  <div key={field.key} className="space-y-1.5">
                    <label className="text-sm font-medium text-[hsl(225,10%,60%)]">
                      {field.label}
                      {field.required && <span className="text-[hsl(0,84%,60%)] ml-1">*</span>}
                    </label>
                    <select
                      value={value as string}
                      onChange={(e) => handleConfigChange(field.key, e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,10%)] px-3 py-2 text-sm text-[hsl(0,0%,95%)] hover:border-[hsl(225,10%,25%)] focus:border-[hsl(250,87%,63%)] focus:outline-none focus:ring-1 focus:ring-[hsl(250,87%,63%)] transition-all"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              if (field.type === 'textarea' || field.type === 'json') {
                return (
                  <div key={field.key} className="space-y-1.5">
                    <label className="text-sm font-medium text-[hsl(225,10%,60%)]">
                      {field.label}
                      {field.required && <span className="text-[hsl(0,84%,60%)] ml-1">*</span>}
                    </label>
                    <textarea
                      value={value as string}
                      onChange={(e) => handleConfigChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      rows={3}
                      className="flex w-full rounded-lg border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,10%)] px-3 py-2 text-sm text-[hsl(0,0%,95%)] placeholder:text-[hsl(225,10%,42%)] hover:border-[hsl(225,10%,25%)] focus:border-[hsl(250,87%,63%)] focus:outline-none focus:ring-1 focus:ring-[hsl(250,87%,63%)] transition-all font-mono"
                    />
                  </div>
                );
              }

              return (
                <Input
                  key={field.key}
                  label={`${field.label}${field.required ? ' *' : ''}`}
                  type={field.type === 'number' ? 'number' : 'text'}
                  value={value as string}
                  onChange={(e) =>
                    handleConfigChange(
                      field.key,
                      field.type === 'number' ? Number(e.target.value) : e.target.value
                    )
                  }
                  placeholder={field.placeholder}
                />
              );
            })}
          </div>
        )}

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[hsl(225,10%,50%)]">Description</label>
          <Input
            value={node.data.description || ''}
            onChange={(e) => updateNodeData(node.id, { description: e.target.value })}
            placeholder="Add a description..."
          />
        </div>

        {/* Delete */}
        <div className="pt-4 border-t border-[hsl(225,10%,18%)]">
          <Button
            variant="destructive"
            size="sm"
            className="w-full"
            onClick={() => {
              deleteNode(node.id);
              setSelectedNodeId(null);
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Node
          </Button>
        </div>
      </div>
    </div>
  );
}
