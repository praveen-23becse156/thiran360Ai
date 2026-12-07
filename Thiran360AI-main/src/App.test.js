import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Thiran360AI home page', () => {
  render(<App />);
  expect(screen.getAllByText(/Thiran360AI/i).length).toBeGreaterThan(0);
});
