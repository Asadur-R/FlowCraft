'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { formatDuration, formatRelativeTime } from '@/lib/utils';
import {
  Workflow,
  Play,
  CheckCircle2,
  XCircle,
  Timer,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

interface DashboardContentProps {
  stats: {
    totalWorkflows: number;
    activeWorkflows: number;
    totalRuns: number;
    successRate: number;
    failedRuns: number;
    avgDuration: number;
  };
  recentRuns: {
    id: string;
    workflowId: string;
    workflowName: string;
    status: string;
    duration: number | null;
    createdAt: string;
    completedAt: string | null;
    error: string | null;
  }[];
  workspaceName: string;
}

const statCards: Array<{ key: string; label: string; icon: React.ElementType; color: string; suffix?: string; format?: string }> = [
  { key: 'totalWorkflows', label: 'Total Workflows', icon: Workflow, color: 'from-[hsl(250,87%,63%)] to-[hsl(280,80%,60%)]' },
  { key: 'activeWorkflows', label: 'Active', icon: Play, color: 'from-[hsl(160,84%,39%)] to-[hsl(170,80%,45%)]' },
  { key: 'totalRuns', label: 'Total Runs', icon: TrendingUp, color: 'from-[hsl(210,100%,60%)] to-[hsl(230,90%,65%)]' },
  { key: 'successRate', label: 'Success Rate', icon: CheckCircle2, color: 'from-[hsl(160,84%,39%)] to-[hsl(140,70%,45%)]', suffix: '%' },
  { key: 'failedRuns', label: 'Failed Runs', icon: XCircle, color: 'from-[hsl(0,84%,60%)] to-[hsl(20,90%,55%)]' },
  { key: 'avgDuration', label: 'Avg Duration', icon: Timer, color: 'from-[hsl(38,92%,50%)] to-[hsl(45,90%,55%)]', format: 'duration' },
];

export function DashboardContent({ stats, recentRuns, workspaceName }: DashboardContentProps) {
  return (
    <div className="space-y-8 fade-in">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            Welcome back
            <Sparkles className="h-5 w-5 text-[hsl(38,92%,50%)]" />
          </h2>
          <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
            Here&apos;s what&apos;s happening in <span className="text-[hsl(250,87%,70%)]">{workspaceName}</span>
          </p>
        </div>
        <Link
          href="/workflows/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[hsl(250,87%,63%)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[hsl(250,87%,70%)] transition-colors shadow-lg shadow-[hsl(250,87%,63%)]/20"
        >
          <Workflow className="h-4 w-4" />
          New Workflow
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card) => {
          const value = stats[card.key as keyof typeof stats];
          const displayValue = card.format === 'duration'
            ? formatDuration(value)
            : card.suffix
              ? `${value}${card.suffix}`
              : value;

          return (
            <Card key={card.key} className="relative overflow-hidden group hover:border-[hsl(225,10%,25%)] transition-all duration-300">
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                    <card.icon className="h-4 w-4 text-white" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-white">{displayValue}</p>
                <p className="text-xs text-[hsl(225,10%,50%)] mt-1">{card.label}</p>
              </CardContent>
              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300 pointer-events-none`} />
            </Card>
          );
        })}
      </div>

      {/* Recent Runs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Recent Runs</h3>
          <Link
            href="/runs"
            className="text-sm text-[hsl(225,10%,50%)] hover:text-[hsl(250,87%,63%)] transition-colors flex items-center gap-1"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentRuns.length === 0 ? (
          <Card className="py-12 text-center">
            <CardContent>
              <Play className="h-10 w-10 text-[hsl(225,10%,30%)] mx-auto mb-3" />
              <p className="text-[hsl(225,10%,50%)]">No workflow runs yet</p>
              <p className="text-xs text-[hsl(225,10%,38%)] mt-1">
                Execute a workflow to see results here
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="rounded-xl border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,10%)] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[hsl(225,10%,18%)]">
                  <th className="text-left px-4 py-3 text-xs font-medium text-[hsl(225,10%,42%)] uppercase tracking-wider">Workflow</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-[hsl(225,10%,42%)] uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-[hsl(225,10%,42%)] uppercase tracking-wider">Duration</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-[hsl(225,10%,42%)] uppercase tracking-wider">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentRuns.map((run) => (
                  <tr
                    key={run.id}
                    className="border-b border-[hsl(225,10%,18%)] last:border-0 hover:bg-[hsl(225,12%,13%)] transition-colors"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/workflows/${run.workflowId}`}
                        className="text-sm font-medium text-white hover:text-[hsl(250,87%,70%)] transition-colors"
                      >
                        {run.workflowName}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={run.status} />
                    </td>
                    <td className="px-4 py-3 text-sm text-[hsl(225,10%,55%)]">
                      {run.duration ? formatDuration(run.duration) : '—'}
                    </td>
                    <td className="px-4 py-3 text-sm text-[hsl(225,10%,45%)]">
                      {formatRelativeTime(run.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
