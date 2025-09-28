import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { workflowSchema } from '@/lib/validators';
import { nanoid } from 'nanoid';

// GET /api/workflows — List all workflows for the user's workspace
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: session.user.id },
    });

    if (!membership) {
      return NextResponse.json({ error: 'No workspace found' }, { status: 404 });
    }

    const workflows = await prisma.workflow.findMany({
      where: {
        project: { workspaceId: membership.workspaceId },
      },
      include: {
        project: { select: { id: true, name: true } },
        _count: { select: { runs: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json({ data: workflows });
  } catch (error) {
    console.error('[Workflows GET]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/workflows — Create a new workflow
export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = workflowSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { name, description, projectId, definition, triggerType } = validation.data;

    // Verify project belongs to user's workspace
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: session.user.id },
    });

    if (!membership) {
      return NextResponse.json({ error: 'No workspace found' }, { status: 404 });
    }

    let resolvedProjectId = projectId;

    // Auto-resolve project if needed
    if (projectId === 'auto') {
      const firstProject = await prisma.project.findFirst({
        where: { workspaceId: membership.workspaceId },
        orderBy: { createdAt: 'asc' },
      });
      if (!firstProject) {
        return NextResponse.json({ error: 'No project found in workspace' }, { status: 404 });
      }
      resolvedProjectId = firstProject.id;
    }

    const project = await prisma.project.findFirst({
      where: { id: resolvedProjectId, workspaceId: membership.workspaceId },
    });

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const webhookId = triggerType === 'WEBHOOK' ? nanoid(12) : null;

    const workflow = await prisma.workflow.create({
      data: {
        name,
        description,
        projectId: resolvedProjectId,
        definition: definition || { nodes: [], edges: [] },
        triggerType,
        webhookId,
      },
    });

    return NextResponse.json({ data: workflow }, { status: 201 });
  } catch (error) {
    console.error('[Workflows POST]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
