import { describe, it, expect } from 'vitest';
import { render } from './entry-server';

describe('render', () => {
  it('writes the home page with its text', () => {
    expect(render('/')).toContain('Uma carta por vez, no ritmo da sua energia');
  });

  it('writes the privacy policy and the 404 page', () => {
    expect(render('/privacy')).toContain('Seus dados ficam no seu aparelho');
    expect(render('/404')).toContain('Página não encontrada');
  });
});
