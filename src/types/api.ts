// API response types

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface WorkflowRunStats {
  totalRuns: number;
  successfulRuns: number;
  failedRuns: number;
  averageDuration: number;
  successRate: number;
}

export interface DashboardStats {
  totalWorkflows: number;
  activeWorkflows: number;
  totalRuns: number;
  successRate: number;
  recentRuns: WorkflowRunSummary[];
  runsByDay: { date: string; total: number; success: number; failed: number }[];
}

export interface WorkflowRunSummary {
  id: string;
  workflowId: string;
  workflowName: string;
  status: 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  duration: number | null;
  createdAt: string;
  completedAt: string | null;
  error: string | null;
}

export interface WorkspaceWithMembers {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  plan: string;
  members: {
    id: string;
    role: string;
    user: {
      id: string;
      name: string | null;
      email: string;
      image: string | null;
    };
  }[];
  _count: {
    projects: number;
  };
}
