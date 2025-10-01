import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect, notFound } from 'next/navigation';
import EditorClient from '@/components/workflow/editor-client';
import type { Node, Edge } from '@xyflow/react';
import type { WorkflowNodeData } from '@/types/workflow';

export const metadata = { title: 'Workflow Editor' };

export default async function WorkflowEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const { id } = await params;

  const workflow = await prisma.workflow.findUnique({
    where: { id },
    include: {
      project: {
        include: {
          workspace: {
            include: {
              members: { where: { userId: session.user.id } },
            },
          },
        },
      },
    },
  });

  if (!workflow || workflow.project.workspace.members.length === 0) {
    notFound();
  }

  const definition = (workflow.definition as Record<string, unknown>) || { nodes: [], edges: [] };

  return (
    <div className="-m-6 -mt-6">
      <EditorClient
        workflowId={workflow.id}
        workflowName={workflow.name}
        initialNodes={(definition.nodes as Node<WorkflowNodeData>[]) || []}
        initialEdges={(definition.edges as Edge[]) || []}
      />
    </div>
  );
}
