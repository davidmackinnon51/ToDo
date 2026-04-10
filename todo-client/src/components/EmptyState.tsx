interface Props {
  message: string;
  onAdd?: () => void;
}

export default function EmptyState({ message, onAdd }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-500">
      <p className="text-lg mb-4">{message}</p>
      {onAdd && (
        <button
          onClick={onAdd}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Create a task
        </button>
      )}
    </div>
  );
}
