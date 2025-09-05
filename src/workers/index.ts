/**
 * FlowCraft Background Worker
 * Processes workflow execution jobs from the BullMQ queue
 * 
 * Run with: npm run worker (production) or npm run worker:dev (development)
 */

import { Worker, type Job } from 'bullmq';
import { QUEUE_NAMES, type WorkflowExecutionJob } from '../lib/queue';
import { executeWorkflow } from '../lib/engine/executor';
import { getRedisConnection } from '../lib/redis';

console.log('🚀 FlowCraft Worker starting...');

const connection = getRedisConnection();

const worker = new Worker<WorkflowExecutionJob>(
  QUEUE_NAMES.WORKFLOW_EXECUTION,
  async (job: Job<WorkflowExecutionJob>) => {
    const { workflowId, runId, triggerData } = job.data;

    console.log(`\n📋 Processing job ${job.id}`);
    console.log(`   Workflow: ${workflowId}`);
    console.log(`   Run: ${runId}`);

    await executeWorkflow(workflowId, runId, triggerData || {});

    console.log(`✅ Job ${job.id} completed successfully`);
  },
  {
    connection,
    concurrency: 5, // Process up to 5 jobs simultaneously
    removeOnComplete: { count: 1000 },
    removeOnFail: { count: 5000 },
  }
);

// ─── Event Handlers ──────────────────────────────────────────────────

worker.on('completed', (job) => {
  console.log(`✅ Job ${job.id} completed`);
});

worker.on('failed', (job, error) => {
  console.error(`❌ Job ${job?.id} failed:`, error.message);
  if (job?.attemptsMade && job.opts.attempts) {
    console.log(`   Attempt ${job.attemptsMade}/${job.opts.attempts}`);
  }
});

worker.on('error', (error) => {
  console.error('❌ Worker error:', error.message);
});

worker.on('ready', () => {
  console.log('✅ Worker is ready and listening for jobs');
});

// ─── Graceful Shutdown ───────────────────────────────────────────────

async function shutdown(signal: string) {
  console.log(`\n🛑 Received ${signal}, shutting down gracefully...`);
  await worker.close();
  await connection.quit();
  console.log('👋 Worker shut down successfully');
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

console.log('✅ Worker started successfully');
console.log(`   Queue: ${QUEUE_NAMES.WORKFLOW_EXECUTION}`);
console.log(`   Concurrency: 5`);
console.log('   Waiting for jobs...\n');
