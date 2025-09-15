/**
 * AI Provider Abstraction Layer
 * Supports multiple AI providers with a common interface
 * Easy to swap providers without changing consumer code
 */

export interface AIProviderResponse {
  text: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  provider: string;
  model: string;
}

export interface AIProvider {
  name: string;
  generate(prompt: string, options?: AIGenerateOptions): Promise<AIProviderResponse>;
}

export interface AIGenerateOptions {
  systemPrompt?: string;
  maxTokens?: number;
  temperature?: number;
  model?: string;
}

/**
 * Mock AI provider for development without API keys
 */
class MockProvider implements AIProvider {
  name = 'mock';

  async generate(prompt: string, options?: AIGenerateOptions): Promise<AIProviderResponse> {
    // Simulate processing time
    await new Promise((r) => setTimeout(r, 500 + Math.random() * 1000));

    const mockResponses: Record<string, string> = {
      summarize: `Summary: This text discusses key concepts and provides valuable insights. The main points are: (1) the topic introduces important fundamentals, (2) several supporting arguments are presented, and (3) the conclusion ties everything together effectively.`,
      generate: `Generated content based on your prompt: "${prompt.slice(0, 50)}..."\n\nHere is the AI-generated response that addresses your requirements. This content has been crafted to be informative, engaging, and relevant to the specified context.`,
      classify: JSON.stringify({
        category: 'positive',
        confidence: 0.87,
        reasoning: 'The text contains predominantly positive sentiment indicators.',
      }),
    };

    const systemPrompt = options?.systemPrompt?.toLowerCase() || '';
    let responseText = mockResponses.generate;

    if (systemPrompt.includes('summar')) {
      responseText = mockResponses.summarize;
    } else if (systemPrompt.includes('classif') || systemPrompt.includes('categor')) {
      responseText = mockResponses.classify;
    }

    return {
      text: responseText,
      usage: {
        promptTokens: Math.floor(prompt.length / 4),
        completionTokens: Math.floor(responseText.length / 4),
        totalTokens: Math.floor((prompt.length + responseText.length) / 4),
      },
      provider: 'mock',
      model: 'mock-v1',
    };
  }
}

/**
 * OpenAI provider
 */
class OpenAIProvider implements AIProvider {
  name = 'openai';

  async generate(prompt: string, options?: AIGenerateOptions): Promise<AIProviderResponse> {
    const OpenAI = (await import('openai')).default;
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const model = options?.model || 'gpt-4o-mini'; // Cost-efficient default

    const response = await client.chat.completions.create({
      model,
      messages: [
        ...(options?.systemPrompt
          ? [{ role: 'system' as const, content: options.systemPrompt }]
          : []),
        { role: 'user' as const, content: prompt },
      ],
      max_tokens: options?.maxTokens || 500,
      temperature: options?.temperature ?? 0.7,
    });

    const choice = response.choices[0];

    return {
      text: choice.message.content || '',
      usage: response.usage
        ? {
            promptTokens: response.usage.prompt_tokens,
            completionTokens: response.usage.completion_tokens,
            totalTokens: response.usage.total_tokens,
          }
        : undefined,
      provider: 'openai',
      model,
    };
  }
}

/**
 * Groq provider (faster, cheaper for many tasks)
 */
class GroqProvider implements AIProvider {
  name = 'groq';

  async generate(prompt: string, options?: AIGenerateOptions): Promise<AIProviderResponse> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error('GROQ_API_KEY is not set');

    const model = options?.model || 'llama-3.1-8b-instant';

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          ...(options?.systemPrompt
            ? [{ role: 'system', content: options.systemPrompt }]
            : []),
          { role: 'user', content: prompt },
        ],
        max_tokens: options?.maxTokens || 500,
        temperature: options?.temperature ?? 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`);
    }

    const data = await response.json();
    const choice = data.choices[0];

    return {
      text: choice.message.content || '',
      usage: data.usage
        ? {
            promptTokens: data.usage.prompt_tokens,
            completionTokens: data.usage.completion_tokens,
            totalTokens: data.usage.total_tokens,
          }
        : undefined,
      provider: 'groq',
      model,
    };
  }
}

// ─── Provider Registry ─────────────────────────────────────────────

const providers: Record<string, AIProvider> = {
  mock: new MockProvider(),
  openai: new OpenAIProvider(),
  groq: new GroqProvider(),
};

/**
 * Get the AI provider instance
 * Falls back to mock if the requested provider is unavailable
 */
export function getAIProvider(name?: string): AIProvider {
  const providerName = name || process.env.AI_PROVIDER || 'mock';

  // Check if provider is available
  if (providerName === 'openai' && !process.env.OPENAI_API_KEY) {
    console.warn('[AI] OpenAI API key not set, falling back to mock provider');
    return providers.mock;
  }

  if (providerName === 'groq' && !process.env.GROQ_API_KEY) {
    console.warn('[AI] Groq API key not set, falling back to mock provider');
    return providers.mock;
  }

  return providers[providerName] || providers.mock;
}
