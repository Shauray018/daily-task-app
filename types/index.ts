export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'incomplete' | 'complete';

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  dueDate: string;        // ISO string
  priority: Priority;
  status: TaskStatus;
  createdAt: string;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}