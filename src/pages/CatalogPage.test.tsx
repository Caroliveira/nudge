import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import CatalogPage from './CatalogPage';

vi.mock('../components/deck/catalog/DeckCards', () => ({
  default: () => <div data-testid="cards">Cards</div>,
}));

const renderAt = (url: string) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/" element={<p>Home</p>} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/report" element={<p>Report page</p>} />
      </Routes>
    </MemoryRouter>,
  );

describe('CatalogPage', () => {
  it('shows the cards under a one-line header that goes back home', () => {
    renderAt('/catalog');

    expect(screen.getByRole('heading', { level: 1, name: 'Cartas' })).toBeInTheDocument();
    expect(screen.getByTestId('cards')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/');
    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
  });

  it('sends the old report link to the report page', () => {
    renderAt('/catalog?view=report');

    expect(screen.getByText('Report page')).toBeInTheDocument();
  });
});
