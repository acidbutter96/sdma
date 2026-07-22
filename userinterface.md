# User Interface

## Estado Atual

O projeto entrou na primeira camada visual e já possui direção dark editorial consistente.

## Padrões Atuais

- Layout com `Header`, conteúdo principal centralizado e `Footer`.
- Páginas usam componentes reutilizáveis com tokens escuros, tipografia expressiva e superfícies editoriais.
- Hero, cards, divisores, badges e formulários devem seguir a linguagem dark luxury definida no `goal3`.
- Detalhes cromados, sangue escuro, brilho sutil e elementos ocultistas devem reforçar atmosfera sem comprometer legibilidade.
- Títulos, CTAs e microcopy das superfícies públicas devem refletir o texto aprovado no protótipo do Figma, evitando placeholders genéricos.
- Motion deve operar como camada editorial: zoom lento em mídia, reveals com ritmo desigual entre seções, transições leves de rota e hover atmosférico sem poluir a leitura.
- Hero, manifesto, stylist, atelier, archive e journal devem expor movimento perceptível já no primeiro viewport ou no primeiro scroll, sem depender de inspeção técnica para notar a diferença.
- Galerias mockadas devem parecer editoriais: stage principal escuro, legenda visível, overlay dramático e thumbnails que mudam estado com clareza.
- Wordmarks e títulos principais devem receber micro-movimentos de entrada discretos no carregamento, preferindo blur leve, ajuste sutil de tracking e linhas de apoio em vez de efeitos chamativos.
- A camada de commerce deve preservar o mesmo clima dark editorial: filtros, carrinho, checkout mockado e estados vazios precisam parecer parte do arquivo visual, não um módulo genérico separado.
- A camada administrativa deve trocar atmosfera pública por leitura operacional: sidebar fixa, topbar enxuta, cards métricos, tabelas simples e formulários claros, ainda dentro da paleta escura do projeto.
- Em `/admin`, a interface deve separar bem ações de listagem, edição e detalhe, com badges de status, selects inline e feedback textual curto após operações locais.

## Restrições

- Não aplicar animações complexas.
- Não transformar a interface em versão cinematográfica final ainda.
