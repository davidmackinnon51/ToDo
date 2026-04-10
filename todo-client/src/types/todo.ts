export interface TodoItem {
  id: number;
  title: string;
  isCompleted: boolean;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoDto {
  title: string;
  dueDate?: string | null;
}

export interface UpdateTodoDto {
  title: string;
  isCompleted: boolean;
  dueDate?: string | null;
}

export type StatusFilter = 'active' | 'completed';
