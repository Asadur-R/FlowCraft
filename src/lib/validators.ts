import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain uppercase, lowercase, and a number'
    ),
  workspaceName: z
    .string()
    .min(2, 'Workspace name must be at least 2 characters')
    .max(50)
    .optional(),
});

export const workflowSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  description: z.string().max(500).optional(),
  projectId: z.string().min(1, 'Project is required'),
  definition: z.any(), // React Flow JSON
  triggerType: z.enum(['MANUAL', 'WEBHOOK', 'SCHEDULE']).default('MANUAL'),
  isActive: z.boolean().default(false),
});

export const workspaceSchema = z.object({
  name: z.string().min(2).max(50),
  description: z.string().max(250).optional(),
});

export const inviteMemberSchema = z.object({
  email: z.string().email('Invalid email address'),
  role: z.enum(['ADMIN', 'MEMBER', 'VIEWER']).default('MEMBER'),
});

export const apiKeySchema = z.object({
  name: z.string().min(1, 'Name is required').max(50),
  expiresAt: z.string().datetime().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type WorkflowInput = z.infer<typeof workflowSchema>;
export type WorkspaceInput = z.infer<typeof workspaceSchema>;
export type InviteMemberInput = z.infer<typeof inviteMemberSchema>;
export type ApiKeyInput = z.infer<typeof apiKeySchema>;
