import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { RunsContent } from '@/components/runs/runs-content';

export const metadata = { title: 'Runs' };

export default async function RunsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: session.user.id },
  });

  if (!membership) redirect('/login');

  const runs = await prisma.workflowRun.findMany({
    where: {
      workflow: {
        project: { workspaceId: membership.workspaceId },
      },
    },
    include: {
      workflow: { select: { id: true, name: true } },
      nodeExecutions: {
        select: {
          id: true,
          nodeId: true,
          nodeType: true,
          nodeName: true,
          status: true,
          duration: true,
          error: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  const serializedRuns = runs.map((run) => ({
    id: run.id,
    workflowId: run.workflow.id,
    workflowName: run.workflow.name,
    status: run.status,
    duration: run.duration,
    error: run.error,
    createdAt: run.createdAt.toISOString(),
    completedAt: run.completedAt?.toISOString() || null,
    nodeExecutions: run.nodeExecutions,
  }));

  return <RunsContent runs={serializedRuns} />;
}
