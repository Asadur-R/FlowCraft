import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { enqueueWorkflowExecution } from '@/lib/queue';

// POST /api/workflows/[id]/execute — Trigger workflow execution
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const workflow = await prisma.workflow.findUnique({
      where: { id },
      include: { project: { select: { workspaceId: true } } },
    });

    if (!workflow) {
      return NextResponse.json({ error: 'Workflow not found' }, { status: 404 });
    }

    // Verify access
    const membership = await prisma.workspaceMember.findFirst({
      where: {
        userId: session.user.id,
        workspaceId: workflow.project.workspaceId,
      },
    });

    if (!membership) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Parse trigger data from request body
    let triggerData = {};
    try {
      const body = await request.json();
      triggerData = body.triggerData || {};
    } catch {
      // No body provided, that's fine for manual triggers
    }

    // Create a workflow run record
    const run = await prisma.workflowRun.create({
      data: {
        workflowId: id,
        status: 'QUEUED',
        triggerData,
      },
    });

    // Enqueue the job
    await enqueueWorkflowExecution({
      workflowId: id,
      runId: run.id,
      triggerData,
    });

    return NextResponse.json({
      data: {
        runId: run.id,
        status: 'QUEUED',
        message: 'Workflow execution queued successfully',
      },
    });
  } catch (error) {
    console.error('[Execute Workflow]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
