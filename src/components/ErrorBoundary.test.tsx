import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';

let shouldThrow = true;
const Bomb = () => {
  if (shouldThrow) throw new Error('Test crash');
  return <p>Recovered content</p>;
};

describe('ErrorBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    shouldThrow = true;
  });

  it('shows the error view when a child throws, and retries on click', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <ErrorBoundary>
          <Bomb />
        </ErrorBoundary>
      </MemoryRouter>,
    );

    expect(screen.getByText('Something Went Wrong')).toBeInTheDocument();
    expect(
      screen.getByText('A momentary error occurred while loading this page. You can try again or return home.'),
    ).toBeInTheDocument();
    expect(consoleErrorSpy).toHaveBeenCalledWith('Unhandled application error:', expect.any(Error));

    shouldThrow = false;
    fireEvent.click(screen.getByRole('button', { name: /Try Again/i }));

    expect(screen.getByText('Recovered content')).toBeInTheDocument();
  });

  it('clears the error when the reset key changes', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const { rerender } = render(
      <MemoryRouter>
        <ErrorBoundary resetKey="/task">
          <Bomb />
        </ErrorBoundary>
      </MemoryRouter>,
    );
    expect(screen.getByText('Something Went Wrong')).toBeInTheDocument();

    shouldThrow = false;
    rerender(
      <MemoryRouter>
        <ErrorBoundary resetKey="/">
          <Bomb />
        </ErrorBoundary>
      </MemoryRouter>,
    );

    expect(screen.getByText('Recovered content')).toBeInTheDocument();
  });
});
