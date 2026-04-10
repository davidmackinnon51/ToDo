import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { TodoItem } from '../types/todo';

interface FormValues {
  title: string;
  dueDate: string;
}

interface Props {
  editItem?: TodoItem;
  onSubmit: (values: FormValues) => void;
  isSubmitting: boolean;
}

export default function TodoForm({ editItem, onSubmit, isSubmitting }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: editItem?.title ?? '',
      dueDate: editItem?.dueDate ? editItem.dueDate.slice(0, 10) : '',
    },
  });

  useEffect(() => {
    reset({
      title: editItem?.title ?? '',
      dueDate: editItem?.dueDate ? editItem.dueDate.slice(0, 10) : '',
    });
  }, [editItem, reset]);

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          autoFocus
          placeholder="What needs to be done?"
          className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            errors.title ? 'border-red-400' : 'border-gray-300'
          }`}
          {...register('title', {
            required: 'Title is required.',
            maxLength: { value: 200, message: 'Title must not exceed 200 characters.' },
          })}
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
          Due date <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          id="dueDate"
          type="date"
          min={today}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          {...register('dueDate')}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting && (
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        )}
        {editItem ? 'Save changes' : 'Add task'}
      </button>
    </form>
  );
}
