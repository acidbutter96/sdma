# AGENTS

## AI Patterns

- Sempre manter a arquitetura simples, modular e preparada para evolução incremental.
- Sempre registrar novos padrões de implementação, estrutura e documentação neste arquivo quando eles surgirem.
- Em conteúdos em português, usar português brasileiro com gramática, acentuação e pontuação corretas.
- Antes de alterar UI/UX, consultar e atualizar `userinterface.md` e `userexperience.md`.
- Antes de implementar novas features, consultar `spec.md` e os arquivos em `docs/specs/`.
- Toda mudança relevante deve ser refletida em `../history/lojasdma-YYYY-MM-DD.md`.
- Usar apenas `yarn` para instalar dependências, executar scripts e validar o frontend; não usar `npm`.
- Os apps que são ts usam yarn
- Python usa poetry como gerenciador de pacote
- Quando houver protótipo aprovado no Figma, os textos da interface pública devem seguir esse copy como fonte de verdade, ajustando apenas acentuação e gramática para português brasileiro correto.

## Current Project Patterns

- Frontend isolado em `frontend/` com Next.js App Router e código-fonte em `frontend/src/`.
- Rotas públicas definidas em `frontend/src/app`.
- Componentes reutilizáveis fora das rotas, em `frontend/src/components`.
- Modelos de domínio tipados em `frontend/src/types`.
- Dados mockados em `frontend/src/mocks`.
- Helpers compartilhados em `frontend/src/lib`.
- Estilos globais em `frontend/src/styles/globals.scss`.
- Cada componente possui seu próprio arquivo `*.module.scss`.
- A fundação visual usa tema dark editorial com tokens, primitives reutilizáveis e contraste alto inspirado no protótipo do Figma.
- Páginas de rota devem delegar a composição para componentes de wireframe reutilizáveis.
- O shell visual deve priorizar atmosfera dark luxury, tipografia expressiva, superfícies escuras e detalhes cromados/vermelhos sem depender de animações complexas.
- O script oficial de build do frontend deve usar `next build --webpack`, pois o builder padrão ficou instável neste projeto.
- O conteúdo mockado público deve espelhar nomenclatura, CTAs e narrativa do protótipo do Figma sempre que esse material já existir.
- A camada cinematográfica deve centralizar motion reutilizável em `frontend/src/lib/motion` e `frontend/src/components/motion`, com Framer Motion para reveals/transições e GSAP apenas para atmosfera pontual, sempre respeitando `prefers-reduced-motion`.
- Para o `goal 4`, tratar motion como feature visível da experiência: `RevealText`, `SectionReveal`, `MediaZoom`, `HoverLift`, `StaggerChildren` e `PageTransition` devem aparecer nas superfícies públicas, não apenas existir como infraestrutura.
- Páginas de detalhe de `archive`, `shop` e `journal` devem usar galeria cinematográfica mockada com thumbnails, troca de estado visível e legenda contextual quando não houver mídia final.
- Elementos de marca no primeiro viewport, como wordmark no header e títulos hero/editoriais, devem privilegiar micro-movimentos de entrada discretos, com foco em atmosfera e legibilidade em vez de espetáculo.
- Para commerce frontend sem backend, concentrar estado local em `frontend/src/store`, persistir apenas carrinho/favoritos/draft sensíveis via `localStorage` e validar a jornada completa no navegador antes de considerar o fluxo concluído.
- Para superfícies administrativas mockadas, ocultar o chrome público, usar shell próprio em `/admin`, proteger rotas por sessão local simulada e manter todo CRUD/status/notas em estado persistido localmente, sem backend.
- Listagens administrativas devem priorizar leitura operacional simples: busca, filtros, tabela, ação rápida e detalhe separado para entidades conversacionais como pedidos sob medida e contatos.

## Release And Tracking

- Manter `CHANGELOG.md` com evolução funcional do projeto.
- Manter `RELEASE_NOTES.md` para registrar notas de cada versão liberada.
- Preparar automação de release com versionamento semântico e tag Git quando o repositório Git estiver inicializado.
