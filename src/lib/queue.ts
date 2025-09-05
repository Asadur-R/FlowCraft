import { Queue } from 'bullmq';

// ─── Queue Names ─────────────────────────────────────────────────────
export const QUEUE_NAMES = {
  WORKFLOW_EXECUTION: 'workflow-execution',
  SCHEDULED_TRIGGERS: 'scheduled-triggers',
} as const;

// ─── Lazy Queue Instance ─────────────────────────────────────────────
let _workflowQueue: Queue | null = null;

function getWorkflowQueue(): Queue {
  if (!_workflowQueue) {
    const Redis = require('ioredis');
    const url = process.env.REDIS_URL || 'redis://localhost:6379';
    const connection = new Redis(url, {
      maxRetriesPerRequest: null,
      enableReadyCheck: false,
      lazyConnect: true,
    });

    _workflowQueue = new Queue(QUEUE_NAMES.WORKFLOW_EXECUTION, {
      connection,
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
        removeOnComplete: {
          count: 1000,
          age: 24 * 3600,
        },
        removeOnFail: {
          count: 5000,
        },
      },
    });
  }
  return _workflowQueue;
}

// ─── Job Types ───────────────────────────────────────────────────────
export interface WorkflowExecutionJob {
  workflowId: string;
  runId: string;
  triggerData?: Record<string, unknown>;
}

/**
 * Enqueue a workflow for execution
 */
export async function enqueueWorkflowExecution(
  data: WorkflowExecutionJob,
  options?: { priority?: number; delay?: number }
) {
  const queue = getWorkflowQueue();
  return queue.add(
    `execute-${data.workflowId}`,
    data,
    {
      priority: options?.priority ?? 0,
      delay: options?.delay ?? 0,
    }
  );
}
