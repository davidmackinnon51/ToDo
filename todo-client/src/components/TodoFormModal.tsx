import { useEffect, useRef } from 'react';
import type { TodoItem } from '../types/todo';
import TodoForm from './TodoForm';

interface FormValues {
  title: string;
  dueDate: string;
}

interface Props {
  open: boolean;
  editItem?: TodoItem;
  onSubmit: (values: FormValues) => void;
  isSubmitting: boolean;
  onClose: () => void;
  error?: string;
}

export default function TodoFormModal({
  open,
  editItem,
  onSubmit,
  isSubmitting,
  onClose,
  error,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
    }
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="m-auto w-full max-w-md rounded-xl shadow-xl p-0 backdrop:bg-black/40"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {editItem ? 'Edit task' : 'New task'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-red-700 text-sm">
            {error}
          </div>
        )}

        <TodoForm editItem={editItem} onSubmit={onSubmit} isSubmitting={isSubmitting} />
      </div>
    </dialog>
  );
}
