# Design: marca, interface e acessibilidade

## Marca
- **Nome:** Nudge. **Frase:** "Uma carta por vez, no ritmo da sua energia."
- **Logo:** três cartas em leque (azul, mostarda e coral), a do meio com um visto (`public/logo.svg`).
- **Prévia de link:** `public/og-image.png`, a mesma arte de destaque da Play Store (`store-assets/feature-graphic.png`, 1024 × 500).
- **Voz:** neutra e leve, sem cobrar. Piada só na carta, nunca na pessoa.

## Cores (variáveis em `src/index.css`, nomes no `tailwind.config.js`)
| Nome | Cor | Uso |
|---|---|---|
| `warm` | `#f6f5f1` | fundo |
| `surface` | `#e9e6de` | cartões e áreas neutras |
| `ink` | `#1c2e3f` | títulos |
| `text` | `#23282b` | texto |
| `soft` | `#575c60` | texto secundário |
| `accent` | `#2c5d85` | botões e links |
| `card-low` / `card-medium` / `card-high` | `#7ea8cc` / `#ebb04f` / `#e5805e` | as cartas de cada nível de energia |

Os textos têm contraste de pelo menos 4,5:1 sobre `warm` e `surface`, e o texto `warm` também sobre os botões `accent`. Mantenha assim ao mexer.

## Tipografia
Figtree (Google Fonts), pesos de 300 a 700.

## Componentes e padrões
- **Cartas:** `.deck-back` (verso com a cor do nível e um círculo mais claro no canto), `.deck-ghost` (monte acabado) e `.deck-front-tint`. A cor vem por `--c`.
- **Botão principal:** pílula `accent` com texto `warm` (`PlayStoreLink`).
- **Rodapé:** privacidade e e-mail, centralizado (`SiteFooter`).
- Ícones do `lucide-react`, sempre com `aria-hidden` quando são só enfeite. Sem emoji.

## Acessibilidade (WCAG 2.2 AA, obrigatório)
- Conferida pelo `npm run test:e2e` (axe) em todas as páginas, em 375 px e no computador.
- Funciona em 375 px sem rolagem lateral.
- Toda a prévia funciona pelo teclado, e o foco fica dentro dela ao terminar uma carta.
