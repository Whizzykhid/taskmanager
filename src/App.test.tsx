/// <reference types="vitest" />
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders task manager title', () => {
  render(<App />);
  expect(screen.getByText(/Task Manager/i)).toBeInTheDocument();
});

test('renders add task form', () => {
  render(<App />);
  expect(screen.getByPlaceholderText(/Task title/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Add Task/i })).toBeInTheDocument();
});

test('displays stats section', () => {
  render(<App />);
  expect(screen.getByText(/Total Tasks/i)).toBeInTheDocument();
  // Check that both stat cards and filter tabs are present
  const activeTexts = screen.getAllByText(/Active/i);
  const completedTexts = screen.getAllByText(/Completed/i);
  expect(activeTexts.length).toBeGreaterThan(0);
  expect(completedTexts.length).toBeGreaterThan(0);
});
