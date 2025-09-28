'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDuration, formatRelativeTime } from '@/lib/utils';
import {
  Play,
  ChevronDown,
  ChevronRight,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Filter,
} from 'lucide-react';

interface RunsContentProps {
  runs: {
    id: string;
    workflowId: string;
    workflowName: string;
    status: string;
    duration: number | null;
    error: string | null;
    createdAt: string;
    completedAt: string | null;
    nodeExecutions: {
      id: string;
      nodeId: string;
      nodeType: string;
      nodeName: string | null;
      status: string;
      duration: number | null;
      error: string | null;
    }[];
  }[];
}

export function RunsContent({ runs }: RunsContentProps) {
  const [expandedRun, setExpandedRun] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredRuns = statusFilter === 'all'
    ? runs
    : runs.filter((r) => r.status === statusFilter);

  const statusCounts = {
    all: runs.length,
    COMPLETED: runs.filter((r) => r.status === 'COMPLETED').length,
    FAILED: runs.filter((r) => r.status === 'FAILED').length,
    RUNNING: runs.filter((r) => r.status === 'RUNNING').length,
    QUEUED: runs.filter((r) => r.status === 'QUEUED').length,
  };

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Workflow Runs</h2>
          <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
            Monitor execution history and debug failures
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-[hsl(225,10%,42%)]" />
        {Object.entries(statusCounts).map(([status, count]) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              statusFilter === status
                ? 'bg-[hsl(250,87%,63%)]/10 text-[hsl(250,87%,70%)] border border-[hsl(250,87%,63%)]/20'
                : 'text-[hsl(225,10%,50%)] hover:text-white hover:bg-[hsl(225,12%,15%)]'
            }`}
          >
            {status === 'all' ? 'All' : status.charAt(0) + status.slice(1).toLowerCase()} ({count})
          </button>
        ))}
      </div>

      {/* Runs List */}
      {filteredRuns.length === 0 ? (
        <Card className="py-12 text-center">
          <Play className="h-10 w-10 text-[hsl(225,10%,30%)] mx-auto mb-3" />
          <p className="text-[hsl(225,10%,50%)]">No runs found</p>
          <p className="text-xs text-[hsl(225,10%,38%)] mt-1">
            Execute a workflow to see results here
          </p>
        </Card>
      ) : (
        <div className="space-y-2">
          {filteredRuns.map((run) => {
            const isExpanded = expandedRun === run.id;

            return (
              <Card key={run.id} className="p-0 overflow-hidden">
                {/* Run header */}
                <button
                  onClick={() => setExpandedRun(isExpanded ? null : run.id)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-[hsl(225,12%,13%)] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-[hsl(225,10%,42%)]" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[hsl(225,10%,42%)]" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-white">{run.workflowName}</p>
                      <p className="text-xs text-[hsl(225,10%,42%)] mt-0.5">
                        Run {run.id.slice(0, 8)} · {formatRelativeTime(run.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {run.duration && (
                      <span className="flex items-center gap-1 text-xs text-[hsl(225,10%,45%)]">
                        <Clock className="h-3 w-3" />
                        {formatDuration(run.duration)}
                      </span>
                    )}
                    <Badge>
                      {run.nodeExecutions.length} node{run.nodeExecutions.length !== 1 ? 's' : ''}
                    </Badge>
                    <StatusBadge status={run.status} />
                  </div>
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t border-[hsl(225,10%,18%)] p-4 bg-[hsl(225,14%,8%)] slide-in-up">
                    {run.error && (
                      <div className="mb-4 rounded-lg bg-[hsl(0,84%,60%)]/10 border border-[hsl(0,84%,60%)]/20 p-3 text-sm text-[hsl(0,84%,65%)] flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span className="font-mono text-xs">{run.error}</span>
                      </div>
                    )}

                    <h4 className="text-xs font-semibold text-[hsl(225,10%,50%)] uppercase tracking-wider mb-3">
                      Node Executions
                    </h4>

                    <div className="space-y-2">
                      {run.nodeExecutions.map((exec, i) => (
                        <div
                          key={exec.id}
                          className="flex items-center gap-3 rounded-lg bg-[hsl(225,12%,10%)] border border-[hsl(225,10%,15%)] p-3"
                        >
                          <span className="w-5 h-5 rounded-full bg-[hsl(225,12%,17%)] flex items-center justify-center text-[10px] text-[hsl(225,10%,42%)] font-mono">
                            {i + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {exec.nodeName || exec.nodeId}
                            </p>
                            <p className="text-xs text-[hsl(225,10%,42%)]">{exec.nodeType}</p>
                          </div>
                          {exec.duration && (
                            <span className="text-xs text-[hsl(225,10%,42%)]">
                              {formatDuration(exec.duration)}
                            </span>
                          )}
                          {exec.status === 'COMPLETED' && (
                            <CheckCircle2 className="h-4 w-4 text-[hsl(160,84%,39%)]" />
                          )}
                          {exec.status === 'FAILED' && (
                            <XCircle className="h-4 w-4 text-[hsl(0,84%,60%)]" />
                          )}
                          {exec.status === 'RUNNING' && (
                            <div className="h-4 w-4 rounded-full border-2 border-[hsl(210,100%,60%)] border-t-transparent animate-spin" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
