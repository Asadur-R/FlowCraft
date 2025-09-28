import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { AnalyticsContent } from '@/components/analytics/analytics-content';

export const metadata = { title: 'Analytics' };

export default async function AnalyticsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: session.user.id },
  });

  if (!membership) redirect('/login');

  // Aggregate runs data for the last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const runs = await prisma.workflowRun.findMany({
    where: {
      workflow: { project: { workspaceId: membership.workspaceId } },
      createdAt: { gte: thirtyDaysAgo },
    },
    select: {
      status: true,
      duration: true,
      createdAt: true,
      workflow: { select: { name: true } },
    },
    orderBy: { createdAt: 'asc' },
  });

  // Compute daily stats
  const dailyStats: Record<string, { total: number; success: number; failed: number; totalDuration: number }> = {};

  for (const run of runs) {
    const day = run.createdAt.toISOString().split('T')[0];
    if (!dailyStats[day]) {
      dailyStats[day] = { total: 0, success: 0, failed: 0, totalDuration: 0 };
    }
    dailyStats[day].total++;
    if (run.status === 'COMPLETED') dailyStats[day].success++;
    if (run.status === 'FAILED') dailyStats[day].failed++;
    if (run.duration) dailyStats[day].totalDuration += run.duration;
  }

  const chartData = Object.entries(dailyStats).map(([date, stats]) => ({
    date,
    total: stats.total,
    success: stats.success,
    failed: stats.failed,
    avgDuration: stats.total > 0 ? Math.round(stats.totalDuration / stats.total) : 0,
  }));

  // Top workflows by run count
  const workflowCounts: Record<string, number> = {};
  for (const run of runs) {
    workflowCounts[run.workflow.name] = (workflowCounts[run.workflow.name] || 0) + 1;
  }

  const topWorkflows = Object.entries(workflowCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  const totalRuns = runs.length;
  const successRate = totalRuns > 0
    ? Math.round((runs.filter((r) => r.status === 'COMPLETED').length / totalRuns) * 100)
    : 0;
  const avgDuration = Math.round(
    runs.filter((r) => r.duration).reduce((s, r) => s + (r.duration || 0), 0) /
    (runs.filter((r) => r.duration).length || 1)
  );

  return (
    <AnalyticsContent
      chartData={chartData}
      topWorkflows={topWorkflows}
      totalRuns={totalRuns}
      successRate={successRate}
      avgDuration={avgDuration}
    />
  );
}
