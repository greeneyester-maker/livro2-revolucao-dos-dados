# Documentação do Livro 2 — "A Revolução dos Dados na Era da IA"

> José Cabral · São Paulo, 2026 · edição digital interativa
> Última atualização desta documentação: 05/12/2026

---

## 1. Onde tudo mora

```
C:\Users\Note HP\OneDrive\Documents\Livros\
├── 01-Desvendando o Mundo da Análise de Dados\     <- Livro 1
│   └── site-livro\                                (repo: desvendando-analise-de-dados)
│
└── 02-A Revolução dos Dados na Era da IA\         <- Livro 2  ← este documento
    ├── livro-2\                                   FONTES DO LIVRO (a fonte da verdade)
    │   ├── texto\                                  os 15 markdowns (prefácio + 11 capítulos + Aprenda Mais + glossário + sobre o autor)
    │   ├── gerar_bookdata.py                       markdown -> site
    │   ├── gerar_txt.py / gerar_md.py              markdown -> exports
    │   ├── marcar.py / numerar.py                  marcadores de glossário e numeração
    │   ├── termos.py                              lista curada de termos com asterisco
    │   ├── empresas.py                            etiquetas de empresa (tooltip)
    │   ├── auditar_asteriscos.py                  auditoria automática
    │   ├── publicar.py                            pipeline completo (ver seção 3)
    │   └── DOCUMENTACAO.md                        este arquivo
    │
    ├── site-livro-2\                               O SITE (repo: livro2-revolucao-dados)
    │   ├── manuscrito\                            espelho dos markdowns (versionado = backup)
    │   ├── docs\                                  dossiê, exports, prompts, ABRIR-O-LIVRO-2-AQUI.html
    │   └── src\                                   código React do site
    │
    ├── ABRIR-O-LIVRO-2-AQUI.html                  livro inteiro num arquivo só (duplo-clique)
    ├── dossie-fontes-pesquisa.md                  fontes verificadas de todos os fatos
    ├── FONTES-COMPLEMENTARES.md                   regras de uso dos PDFs de referência
    ├── LIVRO-2-TEXTO-COMPLETO.md / .txt           export completo do livro
    └── PROMPT-*.md                               prompts de auditoria
```

**Regra de ouro:** o markdown em `livro-2/texto/` é a única fonte da verdade. O site e os exports são **gerados** — nunca editados à mão.

---

## 2. O formato de matéria de estudo (padrão "A Sentinela")

Cada capítulo segue esta anatomia, nesta ordem:

| # | Elemento | Como é |
|---|---|---|
| 1 | **Título** | frase + subtítulo provocativo (pergunta) |
| 2 | **OBJETIVO** | um parágrafo: o que o leitor vai dominar |
| 3 | **Tópico** | `## Título` em CAIXA NORMAL, faixa esmeralda de destaque |
| 4 | **Pergunta-chave** | `### Pergunta?` — sútil (cinza, médio), numerada com o range dos parágrafos que introduz (ex.: `1-3.`) |
| 5 | **Caixa branca** | campo de uma linha abaixo de cada pergunta; cresce ao escrever; resposta salva no navegador |
| 6 | **Parágrafos numerados** | `1.`, `2.`... em coluna própria à esquerda (monoespaçada, pequena, negrito) |
| 7 | **Resposta curta** | o primeiro parágrafo de cada bloco começa com "A resposta curta para a pergunta que abre…" |
| 8 | **Da Minha Trajetória** | memória real e inédita + `Conexão com o estudo:` |
| 9 | **Caso Ilustrativo (Hipotético)** | O problema / O erro / A virada / A lição |
| 10 | **IA em Ação** | 3 aplicações + 1 `Limite crítico` |
| 11 | **Desafio do Analista** | Cenário / Sua missão (4 passos) / Checklist |
| 12 | **Como responderia?** | 3 perguntas de recapitulação em lista, cada uma com sua caixa branca |
| 13 | **Referências** | fontes numeradas + termos explicados no estudo |

**Regras editoriais fixas:**
- Parágrafo de corpo: **16 a 20** por capítulo, média de **~110 palavras** cada (padrão daSentinela).
- Só leva asterisco o termo que **um leitor de fora da área** teria dificuldade de entender. Lista em `termos.py` — hoje 33 termos. Fora da lista (sem asterisco, de propósito): IA, BI, dashboard, métrica, copiloto, agente de IA, dado confidencial, Power BI, Power Query, piloto.
- Empresas (Stanley Black & Decker, dbt Labs, Gartner, Forrester, Microsoft, ThoughtSpot, Anthropic, Qlik, KDnuggets, Merriam-Webster) levam **etiqueta** (sublinhado + tooltip) na primeira aparição de cada estudo. Lista em `empresas.py`.
- Nenhum fato sem fonte no dossiê. Casos ilustrativos são ficção marcada. Relatos do autor são reais.
- Ernesto aparece só no prefácio. O fio condutor é a trajetória do autor.
- MAP: capítulos no formato novo: **6** ✅ e **8** ✅. Os demais (1-5, 7, 9-11, Aprenda Mais) ainda estão no formato anterior.

---

## 3. O pipeline (`python publicar.py`)

```
1. gerar_bookdata.py   -> site-livro-2/src/data/bookData.ts   (marca termos, numera, etiquetas)
2. gerar_txt.py        -> LIVRO-2-TEXTO-COMPLETO.txt
3. gerar_md.py         -> LIVRO-2-TEXTO-COMPLETO.md
4. auditar_asteriscos.py -> precisa dar "asteriscos orfaos: 0"
5. espelha livro-2/texto/*.md   -> site-livro-2/manuscrito/
   espelha dossiê/exports/docs  -> site-livro-2/docs/
6. npm run build       -> site-livro-2/dist/index.html
   copia               -> ABRIR-O-LIVRO-2-AQUI.html
7. (opcional) --git "mensagem"  -> commit + push -> o GitHub Pages publica sozinho
```

**Depois de cada `git push`, o site atualiza sozinho** em
`https://greeneyester-maker.github.io/livro2-revolucao-dados/` (a URL antiga `livro2-depois-do-dashboard` foi aposentada de propósito).

---

## 4. Como editar o livro

1. Edite o markdown em `livro-2/texto/NN-capitulo-NN.md` (nunca o `.ts`, nunca o `.txt`).
2. Rode `python publicar.py`.
3. Confira em `http://localhost:4173/` (subir o preview: ver seção 5).
4. Rode `python publicar.py --git "o que mudou"`.

### Convenções do markdown

```markdown
# Capítulo 8 — Título do capítulo          <- título + tagline em negrito na linha seguinte

**OBJETIVO:** uma frase do que o leitor vai dominar.

---

## Tópico em caixa normal                  <- h2: faixa esmeralda

### Pergunta-chave que abre o bloco?      <- h3: numerada automática (1-3., 4-5....)

Parágrafo de corpo. A resposta curta para a pergunta que abre a seção: ...
                                          <- parágrafo: numerado automático (1., 2....)

---

## Da Minha Trajetória

**TÍTULO DO QUADRO**                     <- vemára subtítulo do quadro

Texto da memória real...

**Conexão com o estudo:** ...

---

## Caso Ilustrativo (Hipotético)
**O problema:** ... **O erro:** ... **A virada:** ... **A lição:** ...

## IA em Ação — como a máquina acelera esta etapa
- item 1 / item 2 / item 3 / item 4 (Limite crítico)

## Desafio do Analista
**Cenário:** ... **Sua missão:** 1..4  **Checklist:** - itens

## Como responderia?
*Pergunta para você: Pergunta de recapitulação?*   (3x, com maiúscula depois dos dois-pontos)

## Referências
[1] Fonte.data. Disponível em: ...
```

---

## 5. Comandos do dia a dia

```powershell
# publicar tudo (sem git)
cd "C:\Users\Note HP\OneDrive\Documents\Livros\02-A Revolução dos Dados na Era da IA\livro-2"
python publicar.py

# publicar e subir para o GitHub
python publicar.py --git "cap 8 convertido ao modelo Sentinela"

# ver o livro no computador (preview)
cd "..\site-livro-2"
npm run preview

# livro sem servidor nenhum (duplo-clique)
..\ABRIR-O-LIVRO-2-AQUI.html

# auditoria rápida
python auditar_asteriscos.py
```

---

## 6. Identidade visual

| Uso | Cor |
|---|---|
| Cor principal (destaque, links, bordas) | verde esmeralda `oklch(46% 0.095 164)` |
| Fundo | branco / cinza muito claro |
| Texto | escuro de alto contraste |
| Categorias dos quadros | **todas na mesma família do verde 164**, variando só a luminosidade (trajetória 0.78, caso 0.72, IA 0.76, desafio 0.66) — sem amarelo, sem laranja, sem azul |
| Termo de glossário | verde + sublinhado pontilhado + tooltip (sem asterisco na tela) |
| Etiqueta de empresa | mesmo estilo, ícone de prédio |

Funcionalidades do leitor: barra lateral com progresso (salvo no navegador), busca no livro (`Ctrl K`), tamanho de fonte `P / M / G`, modo claro/escuro, **Modo Foco** (oculta imagens e os quatro quadros de apoio), glossário interativo, caixas de resposta que crescem, "marcar como lido", apoio ao autor via Pix.

---

## 7. Estado do trabalho (05/12/2026)

| Capítulo | Palavras | Formato Sentinela | Observação |
|---|---|---|---|
| Prefácio | 1.456 | próprio | tem a "Caixa do prefácio" com 3 perguntas |
| 1 | 1.735 | ❌ | a converter |
| 2 | 2.186 | ❌ | a converter + pesquisa dos fundadores (Tallinn, Legg, Russell, Soares, Musk, Suleyman) |
| 3 | 1.805 | ❌ | a converter |
| 4 | 1.433 | ❌ | a converter; memória do SAP S/4HANA + Snowflake |
| 5 | 1.321 | ❌ | a converter |
| **6** | 3.684 | ✅ | **piloto aprovado** |
| 7 | 1.308 | ❌ | a converter; quadro reescrito com memória real (3 slides ao board em 2022) |
| **8** | 2.876 | ✅ | **convertido** — memória nova do Daily Sales |
| 9 | 1.542 | ❌ | a converter |
| 10 | 1.620 | ❌ | a converter |
| 11 | 1.690 | ❌ | a converter |
| Aprenda Mais | 1.030 | ❌ | a converter |

Backups: `C:\Users\Note HP\OneDrive\Desktop\Cabral\Backup_Livros_2026-12-04\` (tar.gz dos dois projetos, feitos antes da reorganização de pastas).