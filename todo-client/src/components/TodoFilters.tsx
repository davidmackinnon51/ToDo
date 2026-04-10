import type { StatusFilter } from '../types/todo';

interface Props {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
}

export default function TodoFilters({ value, onChange }: Props) {
  const filters: { label: string; value: StatusFilter }[] = [
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex gap-2">
      {filters.map(f => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            value === f.value
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
