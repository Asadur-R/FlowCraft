/**
 * Action node handlers
 * These perform operations like HTTP requests, data transforms, etc.
 */

interface ActionInput {
  triggerData: Record<string, unknown>;
  parentOutputs: Record<string, unknown>;
  config: Record<string, unknown>;
}

export async function executeActionNode(
  nodeType: string,
  input: ActionInput
): Promise<unknown> {
  const parentData = Object.values(input.parentOutputs)[0] || input.triggerData;

  switch (nodeType) {
    case 'http-request':
      return executeHttpRequest(input.config, parentData);

    case 'transform-data':
      return executeTransformData(input.config, parentData);

    case 'send-email':
      return executeSendEmail(input.config, parentData);

    case 'delay':
      return executeDelay(input.config, parentData);

    default:
      return { type: nodeType, passthrough: parentData };
  }
}

async function executeHttpRequest(
  config: Record<string, unknown>,
  data: unknown
): Promise<unknown> {
  const url = config.url as string;
  const method = (config.method as string) || 'GET';

  if (!url) throw new Error('HTTP Request: URL is required');

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Parse custom headers
    if (config.headers) {
      try {
        const customHeaders = typeof config.headers === 'string'
          ? JSON.parse(config.headers)
          : config.headers;
        Object.assign(headers, customHeaders);
      } catch {
        // Invalid headers, ignore
      }
    }

    const fetchOptions: RequestInit = {
      method,
      headers,
    };

    if (method !== 'GET' && method !== 'HEAD') {
      const body = config.body || data;
      fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
    }

    const response = await fetch(url, fetchOptions);
    const responseBody = await response.text();

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(responseBody);
    } catch {
      parsedBody = responseBody;
    }

    return {
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      body: parsedBody,
    };
  } catch (error) {
    throw new Error(`HTTP Request failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function executeTransformData(
  config: Record<string, unknown>,
  data: unknown
): Promise<unknown> {
  const expression = config.expression as string;
  if (!expression) throw new Error('Transform: Expression is required');

  try {
    const fn = new Function('data', `return ${expression}`);
    return fn(data);
  } catch (error) {
    throw new Error(`Transform failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function executeSendEmail(
  config: Record<string, unknown>,
  data: unknown
): Promise<unknown> {
  // In production, integrate with an email service (Resend, SendGrid, etc.)
  const to = config.to as string;
  const subject = config.subject as string;
  const body = config.body as string;

  if (!to || !subject) {
    throw new Error('Send Email: "to" and "subject" are required');
  }

  // Mock email sending for now
  console.log(`[Email] To: ${to}, Subject: ${subject}`);

  return {
    sent: true,
    to,
    subject,
    timestamp: new Date().toISOString(),
    note: 'Email simulated — integrate email service for production',
  };
}

async function executeDelay(
  config: Record<string, unknown>,
  data: unknown
): Promise<unknown> {
  const duration = (config.duration as number) || 1000;
  await new Promise((resolve) => setTimeout(resolve, Math.min(duration, 30000))); // Max 30s
  return { delayed: true, duration, data };
}
