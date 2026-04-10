import axios from 'axios';
import type { TodoItem, CreateTodoDto, UpdateTodoDto, StatusFilter } from '../types/todo';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5145',
  headers: { 'Content-Type': 'application/json' },
});

export const todosApi = {
  getAll: (status: StatusFilter) =>
    api.get<TodoItem[]>('/api/todos', { params: { status } }).then(r => r.data),

  create: (dto: CreateTodoDto) =>
    api.post<TodoItem>('/api/todos', dto).then(r => r.data),

  update: (id: number, dto: UpdateTodoDto) =>
    api.put<TodoItem>(`/api/todos/${id}`, dto).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/api/todos/${id}`),

  toggle: (id: number) =>
    api.patch<TodoItem>(`/api/todos/${id}/toggle`).then(r => r.data),
};
