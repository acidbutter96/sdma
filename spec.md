# SDMA Frontend Spec

## Objetivo Atual

Construir a fundação visual dark editorial do frontend público da SDMA com Next.js, App Router, TypeScript e SCSS Modules, sem integrações externas ou animações avançadas.

## Escopo Desta Fase

- Estrutura do projeto em `frontend/`
- Rotas públicas e dinâmicas
- Páginas com fundação visual aplicada
- Componentes reutilizáveis base e primitives de UI
- Tipos de domínio
- Dados mockados alinhados ao protótipo do Figma quando houver copy aprovado
- Helpers para rotas, SEO e leitura de mocks
- Arquitetura SCSS com tokens, tema e responsividade base

## Fora De Escopo

- UI cinematográfica final
- animações avançadas
- área administrativa
- autenticação
- integrações com backend
- pagamentos
- upload

## Estrutura Canônica

- `frontend/src/app`: rotas e arquivos especiais do App Router
- `frontend/src/components`: componentes compartilhados
- `frontend/src/features`: organização por domínio para evolução futura
- `frontend/src/mocks`: fonte temporária de dados
- `frontend/src/types`: contratos de domínio
- `frontend/src/lib`: utilitários e configurações compartilhadas
- `frontend/src/styles`: estilos globais

## Diretrizes Técnicas

- Usar TypeScript em toda a base.
- Usar SCSS Modules em componentes.
- Manter os arquivos de rota enxutos, delegando reutilização para componentes e utilitários.
- Preparar a estrutura para futura troca de mocks por camada de dados real sem alterar a API interna das páginas.
- Priorizar uma jornada brand-first: manifesto, autoria, coleções e editoriais antes de comércio.
- Validar o frontend com `yarn` e manter `yarn build` alinhado ao builder estável do projeto.
