import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { todosApi } from '../api/todos';
import type { CreateTodoDto, StatusFilter, UpdateTodoDto } from '../types/todo';

const TODOS_KEY = 'todos';

export function useTodos(status: StatusFilter) {
  return useQuery({
    queryKey: [TODOS_KEY, status],
    queryFn: () => todosApi.getAll(status),
    staleTime: 30_000,
  });
}

export function useCreateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateTodoDto) => todosApi.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: [TODOS_KEY] }),
  });
}

export function useUpdateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: UpdateTodoDto }) => todosApi.update(id, dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: [TODOS_KEY] }),
  });
}

export function useDeleteTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => todosApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: [TODOS_KEY] }),
  });
}

export function useToggleTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => todosApi.toggle(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: [TODOS_KEY] }),
  });
}
