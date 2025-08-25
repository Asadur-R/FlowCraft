'use client';

import { memo, useMemo } from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { useWorkflowStore } from '@/stores/workflow-store';
import type { WorkflowNodeData } from '@/types/workflow';
import {
  Play, Webhook, Clock, Globe, Shuffle, Mail, Timer,
  FileText, Sparkles, Tags, GitBranch, Zap,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Play, Webhook, Clock, Globe, Shuffle, Mail, Timer,
  FileText, Sparkles, Tags, GitBranch, Zap,
};

const categoryColors: Record<string, { bg: string; border: string; accent: string; glow: string }> = {
  trigger: {
    bg: 'bg-[hsl(160,84%,39%)]/5',
    border: 'border-[hsl(160,84%,39%)]/30',
    accent: 'bg-[hsl(160,84%,39%)]',
    glow: 'shadow-[0_0_15px_hsl(160,84%,39%,0.15)]',
  },
  action: {
    bg: 'bg-[hsl(239,84%,67%)]/5',
    border: 'border-[hsl(239,84%,67%)]/30',
    accent: 'bg-[hsl(239,84%,67%)]',
    glow: 'shadow-[0_0_15px_hsl(239,84%,67%,0.15)]',
  },
  ai: {
    bg: 'bg-[hsl(38,92%,50%)]/5',
    border: 'border-[hsl(38,92%,50%)]/30',
    accent: 'bg-[hsl(38,92%,50%)]',
    glow: 'shadow-[0_0_15px_hsl(38,92%,50%,0.15)]',
  },
  logic: {
    bg: 'bg-[hsl(330,81%,60%)]/5',
    border: 'border-[hsl(330,81%,60%)]/30',
    accent: 'bg-[hsl(330,81%,60%)]',
    glow: 'shadow-[0_0_15px_hsl(330,81%,60%,0.15)]',
  },
};

type WorkflowNode = Node<WorkflowNodeData>;

function WorkflowNodeComponent({ id, data, selected }: NodeProps<WorkflowNode>) {
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);
  const colors = categoryColors[data.category] || categoryColors.action;
  const Icon = iconMap[data.nodeType === 'manual-trigger' ? 'Play'
    : data.nodeType === 'webhook-trigger' ? 'Webhook'
    : data.nodeType === 'schedule-trigger' ? 'Clock'
    : data.nodeType === 'http-request' ? 'Globe'
    : data.nodeType === 'transform-data' ? 'Shuffle'
    : data.nodeType === 'send-email' ? 'Mail'
    : data.nodeType === 'delay' ? 'Timer'
    : data.nodeType === 'ai-summarize' ? 'FileText'
    : data.nodeType === 'ai-generate' ? 'Sparkles'
    : data.nodeType === 'ai-classify' ? 'Tags'
    : data.nodeType === 'condition' ? 'GitBranch'
    : 'Zap'] || Zap;

  const hasInput = data.category !== 'trigger';
  const hasMultipleOutputs = data.nodeType === 'condition';

  return (
    <div
      className={cn(
        'group relative rounded-xl border-2 px-4 py-3 min-w-[200px] max-w-[260px] transition-all duration-200',
        colors.bg,
        selected ? cn(colors.border, colors.glow) : 'border-[hsl(225,10%,18%)]',
        'hover:border-opacity-60 cursor-pointer bg-[hsl(225,12%,10%)]'
      )}
      onClick={() => setSelectedNodeId(id)}
    >
      {/* Input Handle */}
      {hasInput && (
        <Handle
          type="target"
          position={Position.Left}
          className="!w-3 !h-3 !border-2 !border-[hsl(225,10%,25%)] !bg-[hsl(225,12%,13%)]"
        />
      )}

      {/* Node Content */}
      <div className="flex items-start gap-3">
        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', colors.accent)}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-white truncate">{data.label}</p>
          <p className="text-xs text-[hsl(225,10%,45%)] truncate mt-0.5">
            {data.description || data.nodeType}
          </p>
        </div>
      </div>

      {/* Config indicator */}
      {!data.isConfigured && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-[hsl(38,92%,55%)]">
          <div className="w-1.5 h-1.5 rounded-full bg-[hsl(38,92%,55%)] animate-pulse" />
          Needs configuration
        </div>
      )}

      {/* Output Handle(s) */}
      {hasMultipleOutputs ? (
        <>
          <Handle
            type="source"
            position={Position.Right}
            id="true"
            className="!w-3 !h-3 !border-2 !border-[hsl(160,84%,39%)] !bg-[hsl(225,12%,13%)] !top-1/3"
          />
          <Handle
            type="source"
            position={Position.Right}
            id="false"
            className="!w-3 !h-3 !border-2 !border-[hsl(0,84%,60%)] !bg-[hsl(225,12%,13%)] !top-2/3"
          />
        </>
      ) : (
        <Handle
          type="source"
          position={Position.Right}
          className="!w-3 !h-3 !border-2 !border-[hsl(225,10%,25%)] !bg-[hsl(225,12%,13%)]"
        />
      )}
    </div>
  );
}

export const WorkflowNodeMemo = memo(WorkflowNodeComponent);

export function useNodeTypes() {
  return useMemo(
    () => ({
      workflowNode: WorkflowNodeMemo,
    }),
    []
  );
}
