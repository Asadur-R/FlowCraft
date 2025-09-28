import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { DashboardContent } from '@/components/dashboard/dashboard-content';

export const metadata = { title: 'Dashboard' };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  // Get user's workspace
  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: session.user.id },
    include: {
      workspace: {
        include: {
          projects: {
            include: {
              workflows: {
                include: {
                  runs: {
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                    select: {
                      id: true,
                      status: true,
                      duration: true,
                      createdAt: true,
                      completedAt: true,
                      error: true,
                      workflow: {
                        select: { id: true, name: true },
                      },
                    },
                  },
                  _count: { select: { runs: true } },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!membership) redirect('/login');

  const workspace = membership.workspace;
  const allWorkflows = workspace.projects.flatMap((p) => p.workflows);
  const allRuns = allWorkflows.flatMap((w) => w.runs);

  const totalWorkflows = allWorkflows.length;
  const activeWorkflows = allWorkflows.filter((w) => w.isActive).length;
  const totalRuns = allRuns.length;
  const successfulRuns = allRuns.filter((r) => r.status === 'COMPLETED').length;
  const failedRuns = allRuns.filter((r) => r.status === 'FAILED').length;
  const successRate = totalRuns > 0 ? Math.round((successfulRuns / totalRuns) * 100) : 0;
  const avgDuration = allRuns
    .filter((r) => r.duration)
    .reduce((sum, r) => sum + (r.duration || 0), 0) / (allRuns.filter((r) => r.duration).length || 1);

  const recentRuns = allRuns
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8)
    .map((r) => ({
      id: r.id,
      workflowId: r.workflow.id,
      workflowName: r.workflow.name,
      status: r.status,
      duration: r.duration,
      createdAt: r.createdAt.toISOString(),
      completedAt: r.completedAt?.toISOString() || null,
      error: r.error,
    }));

  return (
    <DashboardContent
      stats={{
        totalWorkflows,
        activeWorkflows,
        totalRuns,
        successRate,
        failedRuns,
        avgDuration: Math.round(avgDuration),
      }}
      recentRuns={recentRuns}
      workspaceName={workspace.name}
    />
  );
}
