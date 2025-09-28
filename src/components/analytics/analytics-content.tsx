'use client';

import { Card, CardContent, CardTitle, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDuration } from '@/lib/utils';
import { BarChart3, TrendingUp, Timer, CheckCircle2 } from 'lucide-react';

interface AnalyticsContentProps {
  chartData: {
    date: string;
    total: number;
    success: number;
    failed: number;
    avgDuration: number;
  }[];
  topWorkflows: { name: string; count: number }[];
  totalRuns: number;
  successRate: number;
  avgDuration: number;
}

export function AnalyticsContent({
  chartData,
  topWorkflows,
  totalRuns,
  successRate,
  avgDuration,
}: AnalyticsContentProps) {
  const maxTotal = Math.max(...chartData.map((d) => d.total), 1);

  return (
    <div className="space-y-6 fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white">Analytics</h2>
        <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
          Workflow execution metrics from the last 30 days
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(210,100%,60%)] to-[hsl(230,90%,65%)] flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{totalRuns}</p>
                <p className="text-xs text-[hsl(225,10%,50%)]">Total Runs</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(160,84%,39%)] to-[hsl(140,70%,45%)] flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{successRate}%</p>
                <p className="text-xs text-[hsl(225,10%,50%)]">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(38,92%,50%)] to-[hsl(45,90%,55%)] flex items-center justify-center">
                <Timer className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{formatDuration(avgDuration)}</p>
                <p className="text-xs text-[hsl(225,10%,50%)]">Avg Duration</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[hsl(250,87%,63%)]" />
              Daily Runs
            </CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-[hsl(225,10%,42%)] text-sm">
                No data to display yet
              </div>
            ) : (
              <div className="h-48 flex items-end gap-1">
                {chartData.map((day) => {
                  const height = (day.total / maxTotal) * 100;
                  const successHeight = day.total > 0 ? (day.success / day.total) * height : 0;
                  const failedHeight = day.total > 0 ? (day.failed / day.total) * height : 0;

                  return (
                    <div
                      key={day.date}
                      className="flex-1 flex flex-col justify-end gap-px group relative"
                      title={`${day.date}: ${day.total} runs (${day.success} success, ${day.failed} failed)`}
                    >
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block z-10">
                        <div className="bg-[hsl(225,12%,15%)] border border-[hsl(225,10%,25%)] rounded-lg px-3 py-2 text-xs whitespace-nowrap shadow-xl">
                          <p className="font-medium text-white">{day.date}</p>
                          <p className="text-[hsl(160,84%,45%)]">✓ {day.success} success</p>
                          <p className="text-[hsl(0,84%,65%)]">✗ {day.failed} failed</p>
                        </div>
                      </div>

                      {failedHeight > 0 && (
                        <div
                          className="bg-[hsl(0,84%,60%)]/60 rounded-t-sm transition-all"
                          style={{ height: `${failedHeight}%`, minHeight: failedHeight > 0 ? '2px' : 0 }}
                        />
                      )}
                      <div
                        className="bg-[hsl(250,87%,63%)] rounded-t-sm group-hover:bg-[hsl(250,87%,70%)] transition-all"
                        style={{ height: `${successHeight}%`, minHeight: successHeight > 0 ? '2px' : 0 }}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Workflows */}
        <Card>
          <CardHeader>
            <CardTitle>Top Workflows</CardTitle>
          </CardHeader>
          <CardContent>
            {topWorkflows.length === 0 ? (
              <p className="text-sm text-[hsl(225,10%,42%)]">No workflows run yet</p>
            ) : (
              <div className="space-y-3">
                {topWorkflows.map((wf, i) => (
                  <div key={wf.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-[hsl(225,12%,17%)] flex items-center justify-center text-[10px] text-[hsl(225,10%,42%)] font-mono">
                        {i + 1}
                      </span>
                      <span className="text-sm text-white truncate max-w-[150px]">{wf.name}</span>
                    </div>
                    <Badge>{wf.count} runs</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
