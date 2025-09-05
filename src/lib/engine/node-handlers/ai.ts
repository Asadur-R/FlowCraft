/**
 * AI Node execution handlers
 * Uses the provider abstraction layer with cost-optimized prompts
 */

import { getAIProvider } from '@/lib/ai/provider';
import { PROMPTS } from '@/lib/ai/prompts';

interface AINodeInput {
  triggerData: Record<string, unknown>;
  parentOutputs: Record<string, unknown>;
  config: Record<string, unknown>;
}

export async function executeAINode(
  nodeType: string,
  input: AINodeInput
): Promise<unknown> {
  const parentData = Object.values(input.parentOutputs)[0] || input.triggerData;
  const inputText = extractTextFromData(parentData);

  const providerName = input.config.provider as string;
  const provider = getAIProvider(providerName === 'default' ? undefined : providerName);

  switch (nodeType) {
    case 'ai-summarize':
      return executeSummarize(provider, inputText, input.config);
    case 'ai-generate':
      return executeGenerate(provider, inputText, input.config);
    case 'ai-classify':
      return executeClassify(provider, inputText, input.config);
    default:
      throw new Error(`Unknown AI node type: ${nodeType}`);
  }
}

async function executeSummarize(
  provider: ReturnType<typeof getAIProvider>,
  text: string,
  config: Record<string, unknown>
) {
  const maxLength = (config.maxLength as number) || 100;
  const style = (config.style as string) || 'concise';

  const promptFn = PROMPTS.summarize[style as keyof typeof PROMPTS.summarize];
  const prompt = typeof promptFn === 'function'
    ? (promptFn as (text: string, maxLength: number) => string)(text, maxLength)
    : PROMPTS.summarize.concise(text, maxLength);

  const result = await provider.generate(prompt, {
    systemPrompt: PROMPTS.summarize.system,
    maxTokens: Math.min(maxLength * 2, 500),
    temperature: 0.3, // Lower temperature for summaries
  });

  return {
    summary: result.text,
    originalLength: text.length,
    usage: result.usage,
    provider: result.provider,
    model: result.model,
  };
}

async function executeGenerate(
  provider: ReturnType<typeof getAIProvider>,
  inputText: string,
  config: Record<string, unknown>
) {
  const systemPrompt = (config.prompt as string) || '';
  const maxTokens = (config.maxTokens as number) || 500;
  const temperature = (config.temperature as number) ?? 0.7;

  const result = await provider.generate(inputText, {
    systemPrompt: PROMPTS.generate.system(systemPrompt),
    maxTokens,
    temperature,
  });

  return {
    generated: result.text,
    usage: result.usage,
    provider: result.provider,
    model: result.model,
  };
}

async function executeClassify(
  provider: ReturnType<typeof getAIProvider>,
  text: string,
  config: Record<string, unknown>
) {
  const categories = (config.categories as string) || 'positive, negative, neutral';

  const result = await provider.generate(PROMPTS.classify.user(text), {
    systemPrompt: PROMPTS.classify.system(categories),
    maxTokens: 150, // Classification needs very few tokens
    temperature: 0.1, // Low temperature for consistent classification
  });

  // Try to parse the JSON response
  try {
    const classification = JSON.parse(result.text);
    return {
      ...classification,
      usage: result.usage,
      provider: result.provider,
      model: result.model,
    };
  } catch {
    return {
      category: result.text.trim(),
      confidence: null,
      raw: result.text,
      usage: result.usage,
      provider: result.provider,
      model: result.model,
    };
  }
}

/**
 * Extract text content from various data formats
 */
function extractTextFromData(data: unknown): string {
  if (typeof data === 'string') return data;
  if (data === null || data === undefined) return '';

  if (typeof data === 'object') {
    // Check common text fields
    const obj = data as Record<string, unknown>;
    if (obj.text) return String(obj.text);
    if (obj.content) return String(obj.content);
    if (obj.body) return typeof obj.body === 'string' ? obj.body : JSON.stringify(obj.body);
    if (obj.data) return extractTextFromData(obj.data);
    if (obj.summary) return String(obj.summary);
    if (obj.generated) return String(obj.generated);

    return JSON.stringify(data, null, 2);
  }

  return String(data);
}
