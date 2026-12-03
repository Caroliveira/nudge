import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, screen } from '@testing-library/react';
import { MemoryRouter, Link, Routes, Route } from 'react-router-dom';
import { useScrollToTop } from './useScrollToTop';

const Pages = () => {
  useScrollToTop();
  return (
    <Routes>
      <Route path="/" element={<Link to="/privacy">Privacidade</Link>} />
      <Route path="/privacy" element={<p>Privacy page</p>} />
    </Routes>
  );
};

describe('useScrollToTop', () => {
  afterEach(() => vi.restoreAllMocks());

  it('scrolls to the top when the page changes', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    render(
      <MemoryRouter>
        <Pages />
      </MemoryRouter>,
    );
    scrollTo.mockClear();

    fireEvent.click(screen.getByRole('link', { name: 'Privacidade' }));

    expect(screen.getByText('Privacy page')).toBeInTheDocument();
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });
});
