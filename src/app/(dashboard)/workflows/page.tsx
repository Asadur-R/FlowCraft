import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { WorkflowListContent } from '@/components/workflow/workflow-list';

export const metadata = { title: 'Workflows' };

export default async function WorkflowsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: session.user.id },
    include: {
      workspace: {
        include: {
          projects: {
            include: {
              workflows: {
                orderBy: { updatedAt: 'desc' },
                include: {
                  _count: { select: { runs: true } },
                  runs: {
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                    select: { status: true, createdAt: true },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!membership) redirect('/login');

  const workflows = membership.workspace.projects.flatMap((p) =>
    p.workflows.map((w) => ({
      id: w.id,
      name: w.name,
      description: w.description,
      isActive: w.isActive,
      triggerType: w.triggerType,
      version: w.version,
      totalRuns: w._count.runs,
      lastRunStatus: w.runs[0]?.status || null,
      lastRunAt: w.runs[0]?.createdAt?.toISOString() || null,
      updatedAt: w.updatedAt.toISOString(),
      projectId: p.id,
      projectName: p.name,
    }))
  );

  const projects = membership.workspace.projects.map((p) => ({
    id: p.id,
    name: p.name,
  }));

  return <WorkflowListContent workflows={workflows} projects={projects} />;
}
