import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PicksPage from './PicksPage';
import type { CreatorPick } from '../data/picks';

const picks: CreatorPick[] = [
  {
    id: 'bottle',
    title: { pt: 'Garrafa', en: 'Bottle' },
    note: { pt: 'Uso todo dia.', en: 'I use it every day.' },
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

    expect(screen.getByRole('heading', { name: "Creator's picks" })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bottle' })).toBeInTheDocument();
    expect(screen.getByText('I use it every day.')).toBeInTheDocument();

    const link = screen.getByRole('link', { name: /View on Amazon/ });
    expect(link).toHaveAttribute('href', 'https://example.com/bottle?tag=me');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('sponsored');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('always shows the affiliate disclosure', () => {
    renderPage(picks);
    expect(screen.getByText(/affiliate links/)).toBeInTheDocument();
  });

  it('shows an empty state when there are no picks', () => {
    renderPage([]);
    expect(screen.getByText(/No picks here yet/)).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('uses the headline as heading, shows the product name, and bolds **marked** text', () => {
    renderPage([
      {
        ...picks[0],
        headline: { pt: 'Pra beber mais água', en: 'To drink more water' },
        note: { pt: 'x', en: 'It **keeps water cold** all day. <b>not html</b>' },
      },
    ]);

    expect(screen.getByRole('heading', { name: 'To drink more water' })).toBeInTheDocument();
    expect(screen.getByText('Bottle')).toBeInTheDocument();
    const bold = screen.getByText('keeps water cold');
    expect(bold.tagName).toBe('STRONG');
    expect(screen.getByText(/<b>not html<\/b>/)).toBeInTheDocument();
  });
});
