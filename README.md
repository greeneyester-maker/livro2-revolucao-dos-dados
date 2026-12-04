# Site-Livro - Desvendando o Mundo da Analise de Dados

Edicao digital interativa do livro de **Jose Cabral**, com a obra completa (Prefacio, Capitulos 1 a 11, Glossario e Sobre o Autor) e a identidade visual do portfolio profissional do autor.

## Rodar localmente

```bash
cd site-livro
npm install
npm run dev      # http://localhost:5173
```

Build de producao:

```bash
npm run build    # tsc -b && vite build  ->  dist/
npm run preview  # servir o build localmente
```

> O build gera **um unico `dist/index.html`** (JS + CSS inline, caminhos relativos) mais a pasta
> `dist/images/figuras/` com as 34 ilustracoes (30 SVGs + 4 PNGs 4K, referenciados via `import.meta.env.BASE_URL`).
> A copia pronta para duplo-clique esta na raiz do projeto: `ABRIR-O-LIVRO-AQUI.html`
> (mantenha a pasta `images/` ao lado do HTML — as ilustracoes sao carregadas por caminho relativo).
> Publicar: arraste a pasta `dist/` para Vercel/Netlify/GitHub Pages.

## Stack

- **Vite 5** + **React 18** + **TypeScript** (strict)
- **Tailwind CSS v4** (`@tailwindcss/vite`) com tokens do design system do portfolio
- Componentes no padrao **shadcn/ui** (`cva` + `tailwind-merge` + `lucide-react`)
- Tipografia **Manrope** (Google Fonts), raio `0.5rem`, paleta verde executiva em `oklch`
- **vite-plugin-singlefile**: livro inteiro em um unico HTML

## Estrutura

```
src/
  data/
    bookData.ts        # obra completa (Prefacio, 11 capitulos, Glossario, Sobre o Autor)
    figures.ts         # mapa das 34 ilustracoes (caminhos via import.meta.env.BASE_URL)
    types.ts           # tipos do livro
  public/images/figuras/  # 34 ilustracoes oficiais: 30 SVGs + 4 PNGs 4K (servidos como arquivos)
  components/
    book/              # Header, Sidebar, ChapterView, HeroCover, GlossaryPage,
                      # SearchDialog, BoxCard, ChecklistBlock, BookFigure, PixModal...
    ui/               # primitivos (button, badge, card, input, checkbox, progress...)
  hooks/              # tema, fonte, rota hash, progresso de leitura, localStorage
  lib/               # parser de termos (*), indice de busca, utils, config Pix,
                    # focusMode (Modo Foco persistido em localStorage),
                    # aprendaMaisStore (anotacoes da secao Aprenda Mais)
  public/
    audios/          # 13 audios-resumo + 12 podcasts (M4A) mapeados em ChapterAudioPlayer
    images/figuras/  # 34 ilustracoes oficiais (30 SVGs + 4 PNGs 4K)
```

## Atualizar as ilustracoes

1. Coloque as novas ilustracoes (SVG ou PNG) em `imagens/imagens atualizadas/`
2. Copie para `public/images/figuras/`
3. Ajuste o mapa em `scripts/figures_map.py` (arquivo, capitulo, ancora no texto, legenda,
   explicacao pratica e pergunta de fixacao)
4. Rode `python scripts/build_book_data.py` e `npm run build`
5. Espelhe `dist/index.html` em `ABRIR-O-LIVRO-AQUI.html` e mantenha a pasta `images/` ao lado

## Recursos de leitura

- Capa digital com metricas da obra e navegacao rapida pelo sumario; botao `BookLogo` (SVG vetorial proprio, currentColor) no cabecalho, no lugar da antiga sigla DA
- Sumario fixo (desktop) / drawer (mobile) com capitulos lidos e progresso; atalho Inicio / Capa no topo da barra lateral (casinha + texto discreto, oculto abaixo de 480px)
- **Sumario recolhivel** (modo compacto com bolinhas + tooltips; preferencia salva)
- Barra de progresso de leitura + tempo estimado por capitulo
- Seletor de fonte **P / M / G** (persistido)
- Modo **Dark / Light** (persistido, respeita preferencia do sistema)
- **Glossario inteligente**: termos com `*` sao interativos (hover no desktop, toque no mobile)
- **Checklists** dos quadros "Desafio do Analista" com progresso salvo no navegador
- **Busca global** (`Ctrl+K`) em todos os capitulos e no glossario, com salto ao trecho
- Navegacao "Capitulo Anterior / Proximo Capitulo"
- **Player de audio** no Prefacio e em cada capitulo (abaixo do titulo, antes do texto),
  com seletor segmentado **Resumo / Podcast** (grid 1fr 1fr, area de toque de 36px) e
  linha de apoio discreta ("Sintese rapida do capitulo (< 2 min)" / "Conversa com exemplos
  e metaforas extras"). Troca de faixa pausa o audio anterior, zera o tempo e atualiza a
  duracao — sem autoplay. Controles: play/pause, barra clicavel, tempo atual/duracao e
  velocidade 1x/1.25x/1.5x/2x. Pausa sozinho ao trocar de capitulo; secao sem podcast
  mostra a pilula Podcast desabilitada; sem arquivo, mostra o aviso
  "Audio resumo em breve" / "Podcast em breve".
  Arquivos em `public/audios/` (ver o README da pasta)
- **Secao "Aprenda Mais: Da Leitura a Pratica"** (`#/aprenda-mais`, entre o Capitulo 11 e o
  Glossario): 4 perguntas de reflexao com anotacoes salvas no navegador (localStorage),
  botoes de copiar/limpar, e os topicos de revisao, cenario e plano 30-60-90 dias
- **34 ilustracoes oficiais** (30 SVGs + 4 PNGs 4K) no ritmo editorial didatico: pergunta-chave em destaque,
  fundamentacao e ilustracao ao final do bloco, com **explicacao pratica** e
  **pergunta de fixacao** na legenda, quadro de fundo branco (mesmo no modo escuro)
  e lightbox de zoom (100/150/200%)
- **Badge PERGUNTA-CHAVE** nos subtitles em forma de pergunta (indicador de estudo discreto)
- **Modo Foco (ocultar imagens)**: botao no header, persistido em localStorage,
  com card compacto "Ver ilustracao" para revelar figura por figura
- **Apoiar o autor (Pix)**: botoes em verde 0B5D3B (hover 08472D) no card de fim de capitulo e na barra lateral; modal com QR Code gerado do codigo Copia e Cola
- **Sobre o Autor**: bio do autor e botao "Ver o perfil profissional do autor",
  que abre o portfolio em nova aba; os demais links do autor (rotulo no cabecalho e no rodape, "Conheca o autor" na capa) apontam todos para https://jose-cabral-perfil-profissional.lovable.app/
- **Ficha de Direitos Autorais e Aviso Legal** ao final do Prefacio (texto integral do autor)
  e nota legal compacta no rodape do site
- **Progresso do leitor**: marcar/desmarcar capitulo como lido, resetar progresso (com confirmacao)
  e, na capa, "Continuar leitura" / "Recomecar do zero"
- Negrito automatico em subtitulos embutidos antes de dois-pontos

