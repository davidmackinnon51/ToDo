import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TodoFilters from '../components/TodoFilters';

describe('TodoFilters', () => {
  it('renders Active and Completed buttons', () => {
    render(<TodoFilters value="active" onChange={() => {}} />);
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('highlights the active filter', () => {
    render(<TodoFilters value="active" onChange={() => {}} />);
    const activeBtn = screen.getByText('Active');
    expect(activeBtn.className).toContain('bg-indigo-600');
  });

  it('calls onChange with correct value when clicking Completed', async () => {
    const onChange = vi.fn();
    render(<TodoFilters value="active" onChange={onChange} />);
    await userEvent.click(screen.getByText('Completed'));
    expect(onChange).toHaveBeenCalledWith('completed');
  });
});
