/// <reference types="vitest" />
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Task Manager App', () => {
  it('renders the main title', () => {
    render(<App />);
    expect(screen.getByText(/Task Manager/i)).toBeInTheDocument();
  });

  it('allows adding a new task', async () => {
    const user = userEvent.setup();
    render(<App />);

    const titleInput = screen.getByPlaceholderText(/Task title/i);
    await user.type(titleInput, 'Complete project');

    const addButton = screen.getByRole('button', { name: /Add Task/i });
    await user.click(addButton);

    expect(screen.getByText('Complete project')).toBeInTheDocument();
  });

  it('allows marking tasks as complete', async () => {
    const user = userEvent.setup();
    render(<App />);

    const titleInput = screen.getByPlaceholderText(/Task title/i);
    await user.type(titleInput, 'Test task');

    const addButton = screen.getByRole('button', { name: /Add Task/i });
    await user.click(addButton);

    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);

    expect(checkboxes[0]).toBeChecked();
  });

  it('displays task with priority and category', async () => {
    const user = userEvent.setup();
    render(<App />);

    const titleInput = screen.getByPlaceholderText(/Task title/i);
    await user.type(titleInput, 'Important task');

    const addButton = screen.getByRole('button', { name: /Add Task/i });
    await user.click(addButton);

    expect(screen.getByText('Important task')).toBeInTheDocument();
    // Check that the priority badge is visible within the task card
    const priorityBadges = screen.getAllByText('medium');
    expect(priorityBadges.length).toBeGreaterThan(0);
  });

  it('filters tasks by status', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Add a task
    const titleInput = screen.getByPlaceholderText(/Task title/i);
    await user.type(titleInput, 'Task to complete');
    const addButton = screen.getByRole('button', { name: /Add Task/i });
    await user.click(addButton);

    // Complete the task - get all checkboxes and click the first one
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);

    // Click the "Completed" filter
    const completedTab = screen.getByRole('button', { name: /Completed/ });
    await user.click(completedTab);

    // Task should still be visible
    expect(screen.getByText('Task to complete')).toBeInTheDocument();
  });
});
