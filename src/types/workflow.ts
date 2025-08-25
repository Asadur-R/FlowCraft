// ─── Workflow Types ──────────────────────────────────────────────────
// These types define the serializable workflow graph

export type NodeCategory = 'trigger' | 'action' | 'ai' | 'logic';

export interface WorkflowNodeData {
  [key: string]: unknown;
  label: string;
  description?: string;
  category: NodeCategory;
  nodeType: string; // e.g., 'manual-trigger', 'http-request', 'ai-summarize'
  config: Record<string, unknown>;
  isConfigured: boolean;
}

export interface WorkflowDefinition {
  nodes: SerializedNode[];
  edges: SerializedEdge[];
  viewport?: { x: number; y: number; zoom: number };
}

export interface SerializedNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: WorkflowNodeData;
}

export interface SerializedEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  animated?: boolean;
}

// ─── Node Type Registry ──────────────────────────────────────────────

export interface NodeTypeDefinition {
  type: string;
  label: string;
  description: string;
  category: NodeCategory;
  icon: string; // Lucide icon name
  color: string;
  inputs: NodePort[];
  outputs: NodePort[];
  configFields: ConfigField[];
}

export interface NodePort {
  id: string;
  label: string;
  type: 'any' | 'text' | 'number' | 'boolean' | 'json';
}

export interface ConfigField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'boolean' | 'json';
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
  defaultValue?: unknown;
}

// ─── Node Type Definitions ───────────────────────────────────────────

export const NODE_TYPES: NodeTypeDefinition[] = [
  // Triggers
  {
    type: 'manual-trigger',
    label: 'Manual Trigger',
    description: 'Start workflow manually',
    category: 'trigger',
    icon: 'Play',
    color: '#10b981',
    inputs: [],
    outputs: [{ id: 'output', label: 'Output', type: 'any' }],
    configFields: [],
  },
  {
    type: 'webhook-trigger',
    label: 'Webhook Trigger',
    description: 'Start workflow via HTTP webhook',
    category: 'trigger',
    icon: 'Webhook',
    color: '#10b981',
    inputs: [],
    outputs: [{ id: 'output', label: 'Payload', type: 'json' }],
    configFields: [
      {
        key: 'method',
        label: 'HTTP Method',
        type: 'select',
        options: [
          { label: 'POST', value: 'POST' },
          { label: 'GET', value: 'GET' },
          { label: 'PUT', value: 'PUT' },
        ],
        defaultValue: 'POST',
      },
    ],
  },
  {
    type: 'schedule-trigger',
    label: 'Schedule Trigger',
    description: 'Start workflow on a schedule',
    category: 'trigger',
    icon: 'Clock',
    color: '#10b981',
    inputs: [],
    outputs: [{ id: 'output', label: 'Timestamp', type: 'text' }],
    configFields: [
      {
        key: 'cron',
        label: 'Cron Expression',
        type: 'text',
        placeholder: '0 9 * * *',
        required: true,
      },
    ],
  },

  // Actions
  {
    type: 'http-request',
    label: 'HTTP Request',
    description: 'Make an HTTP request',
    category: 'action',
    icon: 'Globe',
    color: '#6366f1',
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [{ id: 'output', label: 'Response', type: 'json' }],
    configFields: [
      { key: 'url', label: 'URL', type: 'text', placeholder: 'https://api.example.com', required: true },
      {
        key: 'method',
        label: 'Method',
        type: 'select',
        options: [
          { label: 'GET', value: 'GET' },
          { label: 'POST', value: 'POST' },
          { label: 'PUT', value: 'PUT' },
          { label: 'DELETE', value: 'DELETE' },
        ],
        defaultValue: 'GET',
      },
      { key: 'headers', label: 'Headers', type: 'json', placeholder: '{}' },
      { key: 'body', label: 'Body', type: 'json', placeholder: '{}' },
    ],
  },
  {
    type: 'transform-data',
    label: 'Transform Data',
    description: 'Transform or map data',
    category: 'action',
    icon: 'Shuffle',
    color: '#6366f1',
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [{ id: 'output', label: 'Output', type: 'any' }],
    configFields: [
      {
        key: 'expression',
        label: 'Transform Expression',
        type: 'textarea',
        placeholder: 'data.items.map(item => item.name)',
        required: true,
      },
    ],
  },
  {
    type: 'send-email',
    label: 'Send Email',
    description: 'Send an email notification',
    category: 'action',
    icon: 'Mail',
    color: '#6366f1',
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [{ id: 'output', label: 'Result', type: 'json' }],
    configFields: [
      { key: 'to', label: 'To', type: 'text', placeholder: 'user@example.com', required: true },
      { key: 'subject', label: 'Subject', type: 'text', required: true },
      { key: 'body', label: 'Body', type: 'textarea', required: true },
    ],
  },
  {
    type: 'delay',
    label: 'Delay',
    description: 'Wait for a specified duration',
    category: 'action',
    icon: 'Timer',
    color: '#6366f1',
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [{ id: 'output', label: 'Output', type: 'any' }],
    configFields: [
      { key: 'duration', label: 'Duration (ms)', type: 'number', defaultValue: 1000, required: true },
    ],
  },

  // AI Nodes
  {
    type: 'ai-summarize',
    label: 'AI Summarize',
    description: 'Summarize text using AI',
    category: 'ai',
    icon: 'FileText',
    color: '#f59e0b',
    inputs: [{ id: 'input', label: 'Text', type: 'text' }],
    outputs: [{ id: 'output', label: 'Summary', type: 'text' }],
    configFields: [
      { key: 'maxLength', label: 'Max Length (words)', type: 'number', defaultValue: 100 },
      {
        key: 'style',
        label: 'Style',
        type: 'select',
        options: [
          { label: 'Concise', value: 'concise' },
          { label: 'Detailed', value: 'detailed' },
          { label: 'Bullet Points', value: 'bullets' },
        ],
        defaultValue: 'concise',
      },
      {
        key: 'provider',
        label: 'AI Provider',
        type: 'select',
        options: [
          { label: 'Default', value: 'default' },
          { label: 'OpenAI', value: 'openai' },
          { label: 'Groq', value: 'groq' },
        ],
        defaultValue: 'default',
      },
    ],
  },
  {
    type: 'ai-generate',
    label: 'AI Generate',
    description: 'Generate content using AI',
    category: 'ai',
    icon: 'Sparkles',
    color: '#f59e0b',
    inputs: [{ id: 'input', label: 'Prompt', type: 'text' }],
    outputs: [{ id: 'output', label: 'Generated', type: 'text' }],
    configFields: [
      { key: 'prompt', label: 'System Prompt', type: 'textarea', placeholder: 'You are a helpful assistant...', required: true },
      { key: 'maxTokens', label: 'Max Tokens', type: 'number', defaultValue: 500 },
      { key: 'temperature', label: 'Temperature', type: 'number', defaultValue: 0.7 },
      {
        key: 'provider',
        label: 'AI Provider',
        type: 'select',
        options: [
          { label: 'Default', value: 'default' },
          { label: 'OpenAI', value: 'openai' },
          { label: 'Groq', value: 'groq' },
        ],
        defaultValue: 'default',
      },
    ],
  },
  {
    type: 'ai-classify',
    label: 'AI Classify',
    description: 'Classify text into categories',
    category: 'ai',
    icon: 'Tags',
    color: '#f59e0b',
    inputs: [{ id: 'input', label: 'Text', type: 'text' }],
    outputs: [{ id: 'output', label: 'Classification', type: 'json' }],
    configFields: [
      {
        key: 'categories',
        label: 'Categories (comma-separated)',
        type: 'text',
        placeholder: 'positive, negative, neutral',
        required: true,
      },
      {
        key: 'provider',
        label: 'AI Provider',
        type: 'select',
        options: [
          { label: 'Default', value: 'default' },
          { label: 'OpenAI', value: 'openai' },
          { label: 'Groq', value: 'groq' },
        ],
        defaultValue: 'default',
      },
    ],
  },

  // Logic
  {
    type: 'condition',
    label: 'Condition',
    description: 'Branch based on a condition',
    category: 'logic',
    icon: 'GitBranch',
    color: '#ec4899',
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [
      { id: 'true', label: 'True', type: 'any' },
      { id: 'false', label: 'False', type: 'any' },
    ],
    configFields: [
      { key: 'expression', label: 'Condition', type: 'text', placeholder: 'data.value > 10', required: true },
    ],
  },
];

export function getNodeTypeDefinition(type: string): NodeTypeDefinition | undefined {
  return NODE_TYPES.find((n) => n.type === type);
}

export function getNodeTypesByCategory(category: NodeCategory): NodeTypeDefinition[] {
  return NODE_TYPES.filter((n) => n.category === category);
}
