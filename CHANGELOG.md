# Changelog

## Unreleased

- adicionada a fundação administrativa mockada em `/admin` com shell próprio, sessão local simulada, dashboard e proteção de rotas sem backend.
- implementados CRUDs locais para `artifacts`, `collections`, `journal` e `products`, com tabelas, filtros, edição e feedback de sucesso.
- implementados fluxos administrativos para `custom-orders` e `contacts`, incluindo detalhe, atualização de status e notas internas persistidas em `localStorage`.
- isolado o chrome público para que as rotas administrativas não renderizem `Header` e `Footer` do storefront.
- validado o frontend com `yarn lint`, `yarn build` e checagem manual no navegador da build local em `http://127.0.0.1:667`.

## 0.3.0 - 2026-06-15

- Implementação da fundação visual dark editorial inspirada no protótipo do Figma.
- Criação de arquitetura SCSS com `abstracts`, `base`, `themes` e tokens globais.
- Adição de primitives de UI para botões, links textuais, inputs, textarea, select, badge, card, media placeholder, títulos, eyebrow e divider.
- Adição de elementos decorativos reutilizáveis como pentagrama, cruz invertida, spikes, chain divider e occult separator.
- Reestilização de `Header`, `Footer`, hero da home, cards, grids, superfícies e formulários.
- Conversão dos formulários de `Bespoke` e `Contact` em estruturas reais com labels e campos.
- Sincronização do copy público com o protótipo do Figma para hero, manifesto, editorial, collections, archive/shop, bespoke e contact.
- Ajuste do script oficial de build para `next build --webpack` devido instabilidade do builder padrão neste projeto.

## 0.2.0 - 2026-06-15

- Evolução das páginas públicas de placeholders simples para wireframes navegáveis.
- Adição das rotas `About`, `Editorials`, `Editorial Detail` e `Atelier`.
- Criação de componentes reutilizáveis de wireframe para seções, grids, listas, callouts, métricas e splits.
- Estruturação das páginas dinâmicas de coleções, artefatos, journal e produtos com composição alinhada ao objetivo final.
- Atualização da documentação de UI, UX, spec e padrões operacionais do projeto.

## 0.1.0 - 2026-06-15

- Criação da base documental do projeto.
- Definição da estrutura inicial do frontend em Next.js.
- Adição de rotas públicas e dinâmicas placeholder.
- Adição de componentes reutilizáveis iniciais.
- Adição de tipos de domínio, mocks e utilitários compartilhados.
- Preparação inicial para fluxo de releases.
