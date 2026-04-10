import { useState } from 'react';
import type { TodoItem as TodoItemType, StatusFilter } from '../types/todo';
import { useTodos, useCreateTodo, useUpdateTodo, useDeleteTodo, useToggleTodo } from '../hooks/useTodos';
import { parseApiError } from '../utils/parseApiError';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import EmptyState from './EmptyState';
import TodoFilters from './TodoFilters';
import TodoItem from './TodoItem';
import TodoFormModal from './TodoFormModal';

interface FormValues {
  title: string;
  dueDate: string;
}

interface Props {
  onRequestCreate: (openModal: () => void) => void;
}

export default function TodoList({ onRequestCreate }: Props) {
  const [filter, setFilter] = useState<StatusFilter>('active');
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<TodoItemType | undefined>();
  const [modalError, setModalError] = useState<string | undefined>();

  const { data: todos, isLoading, isError, error, refetch } = useTodos(filter);

  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();
  const toggleTodo = useToggleTodo();

  const openCreate = () => {
    setEditItem(undefined);
    setModalError(undefined);
    setModalOpen(true);
  };

  // Give the parent a handle to open the create modal
  onRequestCreate(openCreate);

  const openEdit = (item: TodoItemType) => {
    setEditItem(item);
    setModalError(undefined);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditItem(undefined);
    setModalError(undefined);
  };

  const handleSubmit = async (values: FormValues) => {
    const dueDate = values.dueDate ? new Date(values.dueDate).toISOString() : null;
    setModalError(undefined);

    try {
      if (editItem) {
        await updateTodo.mutateAsync({
          id: editItem.id,
          dto: {
            title: values.title,
            isCompleted: editItem.isCompleted,
            dueDate,
          },
        });
      } else {
        await createTodo.mutateAsync({ title: values.title, dueDate });
      }
      closeModal();
    } catch (err) {
      setModalError(parseApiError(err));
    }
  };

  const isSubmitting = createTodo.isPending || updateTodo.isPending;

  if (isLoading) return <LoadingSpinner />;
  if (isError) {
    return (
      <ErrorMessage
        message={parseApiError(error)}
        onRetry={() => refetch()}
      />
    );
  }

  const emptyMessage =
    filter === 'active'
      ? 'No active tasks. Well done!'
      : 'No completed tasks yet.';

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <TodoFilters value={filter} onChange={setFilter} />
      </div>

      {todos && todos.length === 0 ? (
        <EmptyState
          message={emptyMessage}
          onAdd={filter === 'active' ? openCreate : undefined}
        />
      ) : (
        <div className="flex flex-col gap-2">
          {todos?.map(todo => (
            <TodoItem
              key={todo.id}
              item={todo}
              onToggle={() => toggleTodo.mutate(todo.id)}
              onEdit={() => openEdit(todo)}
              onDelete={() => deleteTodo.mutate(todo.id)}
              isToggling={toggleTodo.isPending && toggleTodo.variables === todo.id}
              isDeleting={deleteTodo.isPending && deleteTodo.variables === todo.id}
            />
          ))}
        </div>
      )}

      <TodoFormModal
        open={modalOpen}
        editItem={editItem}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        onClose={closeModal}
        error={modalError}
      />
    </div>
  );
}
