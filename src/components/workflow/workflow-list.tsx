'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { formatRelativeTime } from '@/lib/utils';
import {
  Plus,
  Workflow,
  MoreHorizontal,
  Play,
  Clock,
  Webhook,
  Edit3,
  BarChart3,
} from 'lucide-react';

interface WorkflowListProps {
  workflows: {
    id: string;
    name: string;
    description: string | null;
    isActive: boolean;
    triggerType: string;
    version: number;
    totalRuns: number;
    lastRunStatus: string | null;
    lastRunAt: string | null;
    updatedAt: string;
    projectId: string;
    projectName: string;
  }[];
  projects: { id: string; name: string }[];
}

const triggerIcons: Record<string, React.ElementType> = {
  MANUAL: Play,
  WEBHOOK: Webhook,
  SCHEDULE: Clock,
};

export function WorkflowListContent({ workflows, projects }: WorkflowListProps) {
  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Workflows</h2>
          <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
            {workflows.length} workflow{workflows.length !== 1 ? 's' : ''} in your workspace
          </p>
        </div>
        <Link href="/workflows/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Workflow
          </Button>
        </Link>
      </div>

      {/* Workflow Grid */}
      {workflows.length === 0 ? (
        <Card className="py-16 text-center">
          <Workflow className="h-12 w-12 text-[hsl(225,10%,25%)] mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No workflows yet</h3>
          <p className="text-sm text-[hsl(225,10%,50%)] mb-6 max-w-md mx-auto">
            Create your first workflow to start automating tasks with AI-powered nodes
          </p>
          <Link href="/workflows/new">
            <Button>
              <Plus className="h-4 w-4" />
              Create Workflow
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflows.map((workflow) => {
            const TriggerIcon = triggerIcons[workflow.triggerType] || Play;
            return (
              <Card key={workflow.id} hover className="relative group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[hsl(250,87%,63%)]/10 flex items-center justify-center">
                      <Workflow className="h-4 w-4 text-[hsl(250,87%,63%)]" />
                    </div>
                    <div>
                      <Link
                        href={`/workflows/${workflow.id}`}
                        className="text-sm font-semibold text-white hover:text-[hsl(250,87%,70%)] transition-colors"
                      >
                        {workflow.name}
                      </Link>
                      <p className="text-[10px] text-[hsl(225,10%,42%)]">{workflow.projectName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {workflow.isActive && (
                      <span className="status-dot status-dot-success status-dot-pulse" />
                    )}
                    <button className="rounded-md p-1 text-[hsl(225,10%,40%)] hover:text-white hover:bg-[hsl(225,12%,17%)] transition-colors opacity-0 group-hover:opacity-100">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {workflow.description && (
                  <p className="text-xs text-[hsl(225,10%,50%)] mb-3 line-clamp-2">
                    {workflow.description}
                  </p>
                )}

                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <Badge>
                    <TriggerIcon className="h-3 w-3 mr-1" />
                    {workflow.triggerType.toLowerCase()}
                  </Badge>
                  <Badge>v{workflow.version}</Badge>
                  {workflow.lastRunStatus && (
                    <StatusBadge status={workflow.lastRunStatus} />
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[hsl(225,10%,15%)]">
                  <div className="flex items-center gap-3 text-xs text-[hsl(225,10%,42%)]">
                    <span className="flex items-center gap-1">
                      <BarChart3 className="h-3 w-3" />
                      {workflow.totalRuns} runs
                    </span>
                    <span>{formatRelativeTime(workflow.updatedAt)}</span>
                  </div>

                  <Link
                    href={`/workflows/${workflow.id}/editor`}
                    className="flex items-center gap-1 text-xs text-[hsl(250,87%,63%)] hover:text-[hsl(250,87%,70%)] transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Edit3 className="h-3 w-3" />
                    Edit
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
