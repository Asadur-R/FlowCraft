import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { enqueueWorkflowExecution } from '@/lib/queue';

// POST /api/webhooks/[webhookId] — Incoming webhook trigger
export async function POST(
  request: Request,
  { params }: { params: Promise<{ webhookId: string }> }
) {
  try {
    const { webhookId } = await params;

    const workflow = await prisma.workflow.findUnique({
      where: { webhookId },
    });

    if (!workflow) {
      return NextResponse.json({ error: 'Webhook not found' }, { status: 404 });
    }

    if (!workflow.isActive) {
      return NextResponse.json({ error: 'Workflow is not active' }, { status: 400 });
    }

    let triggerData = {};
    try {
      triggerData = await request.json();
    } catch {
      // No JSON body
    }

    const run = await prisma.workflowRun.create({
      data: {
        workflowId: workflow.id,
        status: 'QUEUED',
        triggerData,
      },
    });

    await enqueueWorkflowExecution({
      workflowId: workflow.id,
      runId: run.id,
      triggerData,
    });

    return NextResponse.json({
      success: true,
      runId: run.id,
    });
  } catch (error) {
    console.error('[Webhook]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
