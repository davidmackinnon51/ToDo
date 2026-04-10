import { useRef } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TodoList from './components/TodoList';

const queryClient = new QueryClient();

export default function App() {
  const openCreateRef = useRef<(() => void) | null>(null);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">My Tasks</h1>
            <button
              onClick={() => openCreateRef.current?.()}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              + New task
            </button>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-4 py-6">
          <TodoList onRequestCreate={fn => { openCreateRef.current = fn; }} />
        </main>
      </div>
    </QueryClientProvider>
  );
}
