import { render, screen } from '@testing-library/react';
import App from './App';

test('renders student tracker title', () => {
  render(<App />);
  const textElement = screen.getByText(/Student Course Tracker/i);
  expect(textElement).toBeInTheDocument();
});