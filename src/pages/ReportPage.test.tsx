import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import ReportPage from './ReportPage';

vi.mock('../components/deck/catalog/DeckReport', () => ({
  default: () => <div data-testid="report">Report</div>,
}));

describe('ReportPage', () => {
  it('shows the report under a one-line header that goes back home', () => {
    render(
      <MemoryRouter>
        <ReportPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Relatório' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/');
    expect(screen.getByTestId('report')).toBeInTheDocument();
  });
});
