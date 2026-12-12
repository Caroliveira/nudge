import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GuidePage from './GuidePage';
import { GUIDES } from '../guides';
import { PLAY_STORE_SITE_URL } from '../constants';

const renderGuide = (index: number) =>
  render(
    <MemoryRouter>
      <GuidePage guide={GUIDES[index]} />
    </MemoryRouter>,
  );

describe('GuidePage', () => {
  it('answers first, then the steps and the questions, and ends on the Play Store button', () => {
    renderGuide(0);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Como organizar as tarefas de casa sem cronograma de limpeza',
    );
    expect(screen.getByText(/Em vez de um cronograma de limpeza fixo/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(5);
    expect(
      screen.getByRole('heading', { name: 'Preciso de um cronograma de limpeza semanal?' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Baixar o Nudge na Google Play' })).toHaveAttribute(
      'href',
      `${PLAY_STORE_SITE_URL}%26utm_campaign%3Dcasa`,
    );
  });

  it('points to the other guides, never to itself', () => {
    renderGuide(2);
    const related = within(screen.getByRole('navigation', { name: 'Outros guias' }));
    const targets = related.getAllByRole('link').map((link) => link.getAttribute('href'));
    expect(targets).toEqual(['/organizar-tarefas-de-casa', '/app-de-tarefas-diarias-gratis']);
  });

  it('is honest about what the app is not', () => {
    renderGuide(2);
    expect(screen.getByText(/não um tratamento/)).toBeInTheDocument();
  });
});
