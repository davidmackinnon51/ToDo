import type { TodoItem as TodoItemType } from '../types/todo';

interface Props {
  item: TodoItemType;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isToggling: boolean;
  isDeleting: boolean;
}

export default function TodoItem({ item, onToggle, onEdit, onDelete, isToggling, isDeleting }: Props) {
  const today = new Date().toISOString().slice(0, 10);
  const dueDateStr = item.dueDate ? item.dueDate.slice(0, 10) : null;
  const isDueToday = !item.isCompleted && dueDateStr === today;
  const isOverdue = !item.isCompleted && dueDateStr !== null && dueDateStr < today;

  const handleDelete = () => {
    if (window.confirm(`Delete "${item.title}"?`)) {
      onDelete();
    }
  };

  return (
    <div
      className={`flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-100 shadow-sm transition-opacity ${
        item.isCompleted ? 'opacity-60' : ''
      }`}
    >
      <button
        onClick={onToggle}
        disabled={isToggling || isDeleting}
        aria-label={item.isCompleted ? 'Mark as active' : 'Mark as complete'}
        className={`mt-0.5 w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-colors disabled:cursor-not-allowed ${
          item.isCompleted
            ? 'bg-indigo-600 border-indigo-600'
            : 'border-gray-300 hover:border-indigo-400'
        }`}
      >
        {item.isCompleted && (
          <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1.5,6 4.5,9 10.5,3" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium text-gray-900 break-words ${
            item.isCompleted ? 'line-through text-gray-400' : ''
          }`}
        >
          {item.title}
        </p>

        {item.dueDate && (
          <div className="mt-1 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">
              📅 {new Date(item.dueDate).toLocaleDateString()}
            </span>
            {isOverdue && (
              <span className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded-full">
                ⚠ Past due
              </span>
            )}
            {isDueToday && (
              <span className="text-xs font-medium text-yellow-700 bg-yellow-50 border border-yellow-200 px-1.5 py-0.5 rounded-full">
                Due today
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={onEdit}
          disabled={isDeleting}
          aria-label="Edit task"
          className="p-1.5 text-gray-400 hover:text-indigo-600 rounded transition-colors disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.232-6.232a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
          </svg>
        </button>

        <button
          onClick={handleDelete}
          disabled={isToggling || isDeleting}
          aria-label="Delete task"
          className="p-1.5 text-gray-400 hover:text-red-600 rounded transition-colors disabled:cursor-not-allowed"
        >
          {isDeleting ? (
            <span className="w-4 h-4 border-2 border-red-300 border-t-red-600 rounded-full animate-spin block" />
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
