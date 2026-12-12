import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { PLAY_STORE_SITE_URL } from './constants';

vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

const renderAt = (path: string, props: Partial<React.ComponentProps<typeof App>> = {}) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App previousApp={false} cardCount={0} {...props} />
    </MemoryRouter>,
  );

const updateTitle = { name: 'O Nudge tem uma versão nova' };

describe('App in the browser', () => {
  it('shows the landing page with the store, the privacy policy and the contact', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { level: 1, name: /Uma carta por vez/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Baixar na Google Play' })).toHaveAttribute('href', PLAY_STORE_SITE_URL);
    expect(screen.getByRole('link', { name: 'Política de Privacidade' })).toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: 'nudge@linaoliveira.dev' })).toHaveAttribute('href', 'mailto:nudge@linaoliveira.dev');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.queryByText(/neste aparelho$/)).not.toBeInTheDocument();
  });

  it('tells whoever used the web version that the cards are still here', () => {
    renderAt('/', { cardCount: 1 });
    expect(screen.getByText('Sua carta continua neste aparelho')).toBeInTheDocument();
  });

  it.each(['/catalog', '/settings', '/picks'])('no longer has %s', (path) => {
    renderAt(path);
    expect(screen.getByText('404')).toBeInTheDocument();
  });
});

describe('App in the previous Android version', () => {
  it.each(['/', '/catalog', '/settings'])('asks to update on %s', (path) => {
    renderAt(path, { previousApp: true, cardCount: 12 });

    expect(screen.getByRole('heading', updateTitle)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Atualizar na Play Store' })).toHaveAttribute('href', PLAY_STORE_SITE_URL);
    expect(screen.getByText('Suas 12 cartas continuam neste aparelho')).toBeInTheDocument();
    expect(screen.getByText(/Trazer minhas cartas da versão anterior/)).toBeInTheDocument();
  });

  it('leaves the cards out when there are none', () => {
    renderAt('/', { previousApp: true });
    expect(screen.queryByText(/neste aparelho/)).not.toBeInTheDocument();
  });

  it('still opens the privacy policy', () => {
    renderAt('/privacy', { previousApp: true });
    expect(screen.getByRole('heading', { level: 1, name: 'Política de Privacidade' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', updateTitle)).not.toBeInTheDocument();
  });
});
