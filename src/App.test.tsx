import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app title and phase cards', () => {
  render(<App />);
  expect(screen.getByText(/DevOps Lifecycle Training/i)).toBeInTheDocument();
  expect(screen.getByText(/Plan/i)).toBeInTheDocument();
  expect(screen.getByText(/Build/i)).toBeInTheDocument();
});
