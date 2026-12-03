import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PrivacyPage from './PrivacyPage';

describe('PrivacyPage', () => {
  it('renders the policy summary and every section', () => {
    render(
      <MemoryRouter>
        <PrivacyPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Política de Privacidade' })).toBeInTheDocument();
    expect(screen.getByText(/não coleta, não vende e não compartilha/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Seus dados ficam no seu aparelho' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Links de afiliado' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThanOrEqual(7);
    expect(screen.getByText(/“Apagar tudo”/)).toBeInTheDocument();
    expect(screen.getByText(/Última atualização/)).toBeInTheDocument();
  });
});
