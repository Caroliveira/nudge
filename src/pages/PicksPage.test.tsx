import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PicksPage from './PicksPage';
import type { CreatorPick } from '../data/picks';

const picks: CreatorPick[] = [
  {
    id: 'bottle',
    title: 'Garrafa',
    note: 'Uso todo dia.',
    url: 'https://example.com/bottle?tag=me',
    store: 'Amazon',
  },
];

const renderPage = (items: CreatorPick[]) =>
  render(
    <MemoryRouter>
      <PicksPage picks={items} />
    </MemoryRouter>,
  );

describe('PicksPage', () => {
  it('renders each pick with a sponsored link that opens in a new tab', () => {
    renderPage(picks);

    expect(screen.getByRole('heading', { name: 'Achadinhos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Garrafa' })).toBeInTheDocument();
    expect(screen.getByText('Uso todo dia.')).toBeInTheDocument();

    const link = screen.getByRole('link', { name: /Ver na Amazon/ });
    expect(link).toHaveAttribute('href', 'https://example.com/bottle?tag=me');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('sponsored');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('says the links are affiliate links at the top and in full at the end', () => {
    renderPage(picks);
    expect(screen.getByText(/Se você comprar por esses links, eu ganho uma pequena comissão/)).toBeInTheDocument();
    expect(screen.getByText(/Todos os links são de associado/)).toBeInTheDocument();
  });

  it('names stores in the masculine with "no"', () => {
    renderPage([{ ...picks[0], store: 'Mercado Livre', storeIsMasculine: true }]);
    expect(screen.getByRole('link', { name: /Ver no Mercado Livre/ })).toBeInTheDocument();
  });

  it('shows an empty state when there are no picks', () => {
    renderPage([]);
    expect(screen.getByText(/Nenhum achadinho por aqui ainda/)).toBeInTheDocument();
    // Only the arrow back to the settings: no store links.
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/settings');
  });

  it('uses the headline as heading, shows the product name, and bolds **marked** text', () => {
    renderPage([
      {
        ...picks[0],
        headline: 'Pra beber mais água',
        note: 'Deixa a **água gelada** o dia todo. <b>not html</b>',
      },
    ]);

    expect(screen.getByRole('heading', { name: 'Pra beber mais água' })).toBeInTheDocument();
    expect(screen.getByText('Garrafa')).toBeInTheDocument();
    const bold = screen.getByText('água gelada');
    expect(bold.tagName).toBe('STRONG');
    expect(screen.getByText(/<b>not html<\/b>/)).toBeInTheDocument();
  });
});
