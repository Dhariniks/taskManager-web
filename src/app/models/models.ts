export interface AuthResponse {
  token: string;
  fullName: string;
  email: string;
  role: string;
  userId: number;
}

export interface TaskItem {
  id: number;
  title: string;
  description?: string;
  status: string;
  priority: string;
  projectId: number;
  projectName?: string;
  assignedToId?: number;
  assignedToName?: string;
  dueDate?: string;
  createdAt: string;
  commentCount: number;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  status: string;
  priority: string;
  projectId: number;
  assignedToId?: number;
  dueDate?: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  status: string;
  ownerName: string;
  taskCount: number;
  memberCount: number;
}

export interface DashboardData {
  totalTasks: number;
  todoTasks: number;
  inProgressTasks: number;
  doneTasks: number;
  totalProjects: number;
  overdueTasks: number;
  myRecentTasks: TaskItem[];
}

export interface Comment {
  id: number;
  content: string;
  userName: string;
  createdAt: string;
}