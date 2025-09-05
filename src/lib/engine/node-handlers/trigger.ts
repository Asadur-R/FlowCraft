/**
 * Trigger node handlers
 * These execute when a workflow is triggered
 */

interface TriggerInput {
  triggerData: Record<string, unknown>;
  parentOutputs: Record<string, unknown>;
  config: Record<string, unknown>;
}

export async function executeTriggerNode(
  nodeType: string,
  input: TriggerInput
): Promise<unknown> {
  switch (nodeType) {
    case 'manual-trigger':
      return {
        type: 'manual',
        timestamp: new Date().toISOString(),
        data: input.triggerData,
      };

    case 'webhook-trigger':
      return {
        type: 'webhook',
        method: input.config.method || 'POST',
        timestamp: new Date().toISOString(),
        payload: input.triggerData,
      };

    case 'schedule-trigger':
      return {
        type: 'schedule',
        cron: input.config.cron,
        timestamp: new Date().toISOString(),
      };

    default:
      return {
        type: 'unknown',
        timestamp: new Date().toISOString(),
        data: input.triggerData,
      };
  }
}
