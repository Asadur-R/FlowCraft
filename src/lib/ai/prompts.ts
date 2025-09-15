/**
 * Cost-optimized prompt templates for AI nodes
 * These are designed to minimize token usage while maintaining quality
 */

export const PROMPTS = {
  summarize: {
    concise: (text: string, maxLength: number) =>
      `Summarize the following text in ${maxLength} words or fewer. Be concise and capture the key points:\n\n${text}`,
    detailed: (text: string, maxLength: number) =>
      `Provide a detailed summary of the following text in ${maxLength} words or fewer. Include main arguments, supporting evidence, and conclusions:\n\n${text}`,
    bullets: (text: string, maxLength: number) =>
      `Summarize the following text as bullet points (max ${Math.ceil(maxLength / 15)} bullets). Each bullet should be one clear, complete thought:\n\n${text}`,
    system: 'You are a precise summarization assistant. Output only the summary, nothing else.',
  },

  generate: {
    system: (customPrompt: string) =>
      customPrompt || 'You are a helpful AI assistant. Provide clear, well-structured responses.',
    user: (prompt: string) => prompt,
  },

  classify: {
    system: (categories: string) =>
      `You are a text classification assistant. Classify the input text into exactly one of these categories: ${categories}. Respond with ONLY valid JSON in this format: {"category": "chosen_category", "confidence": 0.0-1.0, "reasoning": "brief explanation"}`,
    user: (text: string) => `Classify this text:\n\n${text}`,
  },
} as const;
