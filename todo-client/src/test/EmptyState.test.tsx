import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import EmptyState from '../components/EmptyState';

describe('EmptyState', () => {
  it('renders the message', () => {
    render(<EmptyState message="No active tasks. Well done!" />);
    expect(screen.getByText('No active tasks. Well done!')).toBeInTheDocument();
  });

  it('shows Create a task button when onAdd is provided', () => {
    render(<EmptyState message="No tasks" onAdd={() => {}} />);
    expect(screen.getByText('Create a task')).toBeInTheDocument();
  });

  it('hides Create a task button when onAdd is not provided', () => {
    render(<EmptyState message="No tasks" />);
    expect(screen.queryByText('Create a task')).not.toBeInTheDocument();
  });

  it('calls onAdd when button is clicked', async () => {
    const onAdd = vi.fn();
    render(<EmptyState message="No tasks" onAdd={onAdd} />);
    await userEvent.click(screen.getByText('Create a task'));
    expect(onAdd).toHaveBeenCalledOnce();
  });
});
