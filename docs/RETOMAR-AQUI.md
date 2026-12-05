# RETOMAR AQUI — Livro 2 "A Revolução dos Dados na Era da IA"

> Documento de handoff escrito em 05/12/2026. Ele existe para que uma nova conversa
> sobre este livro comece sem precisar redescobrir nada. Leia este arquivo primeiro.

---

## 1. ONDE TUDO MORA

```
C:\Users\Note HP\OneDrive\Documents\Livros\
├── 01-Desvendando o Mundo da Análise de Dados\     <- LIVRO 1 (publicado e estável)
│   └── site-livro\                                (repo: desvendando-analise-de-dados)
│
└── 02-A Revolução dos Dados na Era da IA\         <- LIVRO 2 (este documento)
    ├── livro-2\                                   FONTES DO LIVRO — a fonte da verdade
    │   ├── texto\                                 os 15 markdowns (00 a 14)
    │   ├── gerar_bookdata.py                      markdown -> site-livro-2/src/data/bookData.ts
    │   ├── gerar_txt.py / gerar_md.py             markdown -> LIVRO-2-TEXTO-COMPLETO.txt/.md
    │   ├── marcar.py / numerar.py                 marcadores de glossário e numeração
    │   ├── termos.py                              lista curada de termos com asterisco
    │   ├── empresas.py                            etiquetas de empresa (tooltip)
    │   ├── auditar_asteriscos.py                  auditoria (precisa dar "orfaos: 0")
    │   ├── publicar.py                            PIPELINE COMPLETO (ver seção 4)
    │   ├── medir_caps.py                          mede palavras por capítulo
    │   └── DOCUMENTACAO.md                        documentação técnica do projeto
    │
    ├── site-livro-2\                              O SITE (repo: livro2-revolucao-dos-dados)
    │   ├── manuscrito\                            espelho dos 15 markdowns (versionado)
    │   ├── docs\                                  dossiê, exports, ABRIR-O-LIVRO-2-AQUI.html
    │   └── src\                                   código React (Tailwind + Vite, bundle único)
    │
    ├── ABRIR-O-LIVRO-2-AQUI.html                  livro inteiro num arquivo (duplo-clique)
    ├── dossie-fontes-pesquisa.md                  fontes verificadas (seção 8 = podcasts)
    ├── FONTES-COMPLEMENTARES.md                   regras de uso dos PDFs de referência
    ├── LIVRO-2-TEXTO-COMPLETO.md / .txt           export completo (~24.500 palavras)
    └── RETOMAR-AQUI.md                            ESTE ARQUIVO
```

### Endereços públicos

| O quê | URL |
|---|---|
| Livro 2 (site) | https://greeneyester-maker.github.io/livro2-revolucao-dos-dados/ |
| Livro 2 (repo) | https://github.com/greeneyester-maker/livro2-revolucao-dos-dados |
| Livro 1 (site) | https://greeneyester-maker.github.io/desvendando-analise-de-dados/ |
| Livro 1 (repo) | https://github.com/greeneyester-maker/desvendando-analise-de-dados |
| Ipiranga (repo privado) | https://github.com/greeneyester-maker/ipiranga-dsp |

### Preview local (para ver antes de publicar)

```powershell
# livro 2
cd "C:\Users\Note HP\OneDrive\Documents\Livros\02-A Revolução dos Dados na Era da IA\site-livro-2"
npm run preview        # abre em http://localhost:4173/
```
O servidor de preview **cai quando a sessão reinicia** — suba de novo com o comando acima.
Alternativa sem servidor: duplo-clique em `ABRIR-O-LIVRO-2-AQUI.html`.

---

## 2. ESTADO ATUAL DO LIVRO 2

### Estrutura (13 estudos, todos no formato Sentinela)

| Estudo | Título | Palavras (corpo+listas) | Situação |
|---|---|---|---|
| Prefácio | O medo que ninguém fala em voz alta | 1.617 | formato próprio; Ernesto aparece só aqui |
| 1 | O que está acontecendo agora | 2.298 | ✅ completo |
| 2 | O que os fundadores das IAs estão dizendo | 2.037 | ✅ + mesa ampliada (12 vozes) |
| 3 | Do tirador de pedido ao auditor de máquinas | 1.924 | ✅ completo |
| 4 | A barra vertical | 1.744 | ✅ |
| 5 | A barra horizontal | 1.521 | ✅ |
| **6** | A camada semântica | **2.720** | ✅ **piloto aprovado pelo autor** |
| 7 | Confiança e alucinação analítica | 1.385 | ✅ (mais magro) |
| **8** | BI slop e a economia da atenção | 2.332 | ✅ completo |
| 9 | Soberania de dados | 1.491 | ✅ |
| 10 | Do T ao Pente | 1.478 | ✅ |
| 11 | O mapa: o que fazer na segunda-feira | 1.631 | ✅ |
| Final | Aprenda Mais: da leitura à prática | 1.208 | ✅ (Ernesto volta e fecha o arco) |

Glossário: 54 verbetes em ordem alfabética. Sobre o autor: 180 palavras (não mexer sem ordem).

### A anatomia de um estudo (padrão "A Sentinela")

Ordem fixa dos componentes, do início ao fim:

1. **Título** (frase) + subtítulo provocativo (pergunta) + tagline
2. **OBJETIVO** — um parágrafo: o que o leitor vai dominar
3. **Tópicos** (`## `) — títulos em CAIXA NORMAL ("O que é a Camada Semântica?"), faixa esmeralda de destaque
4. **Pergunta-chave** (`### Pergunta?`) — sútil (cinza, médio), numerada com o range dos parágrafos que introduz (ex.: `1-3.`)
5. **Caixa branca** abaixo de cada pergunta — 1 linha, cresce ao escrever, resposta salva no navegador (localStorage)
6. **Parágrafos numerados** `1.`, `2.`… em coluna própria à esquerda (monoespaçada, pequena, cinza)
7. **Resposta curta** no primeiro parágrafo de cada bloco ("A resposta curta para a pergunta que abre…")
8. **Da Minha Trajetória** — memória real e inédita + `Conexão com o estudo:`
9. **Caso Ilustrativo (Hipotético)** — O problema / O erro / A virada / A lição
10. **IA em Ação** — 3 aplicações + 1 `Limite crítico`
11. **Desafio do Analista** — Cenário / Sua missão (4 passos, SEM negrito) / Checklist
12. **Como responderia?** — 3 recapitulações em lista, cada uma com sua caixa branca (maiúscula depois dos dois-pontos)
13. **Ponte** — 1 parágrafo dizendo para onde vamos (menos no Estudo Final)
14. **Referências** — fontes numeradas com data e link

### Regras editoriais fixas (não quebrar)

- **Tom:** conversacional, pé no chão, humor seco. Não suavizar para texto corporativo genérico.
- **Nada de fato sem fonte** no dossiê. Casos ilustrativos são ficção marcada. Relatos do autor são reais.
- **Ernesto** aparece só no prefácio e no fechamento do Estudo Final — em nenhum outro lugar.
- **Asterisco:** só em termos que um leitor de fora da área teria dificuldade. Lista em `termos.py` (33 termos). Fora da lista de propósito: IA, BI, dashboard, métrica, copiloto, agente de IA, dado confidencial, Power BI, Power Query, piloto. O termo aparece **sublinhado em verde** com tooltip — o `*` não aparece na tela.
- **Etiquetas de empresa** (`empresas.py`): Stanley Black & Decker, dbt Labs, Gartner, Forrester, Microsoft, ThoughtSpot, Anthropic, Qlik, KDnuggets, Merriam-Webster — sublinhado + tooltip na 1ª aparição de cada estudo.
- **Cronologia do autor:** 16 anos office boy na Bristol-Myers (2005) → Kimberly-Clark (2006-2012) → Newell (2012-2017, 1º BI na raça em 2013) → Stanley Black & Decker (2017-2025, 4 funções) → saída fim de 2025 → 3 meses em Portugal em 2026 → escrita em 2026.
- **Memórias do "Da Minha Trajetória" não se repetem entre estudos.**
- **Nota de datas:** onde o dado depende de tempo, o texto diz o ano da medição (ver "Uma nota sobre datas" no prefácio).
- **Cores:** tudo na família do verde esmeralda `oklch(46% 0.095 164)`. Nada de amarelo/laranja/azul.
- **Rótulo é "Capítulo N"** (não "Estudo") — decisão do autor.
- **iOS:** nenhum campo de digitação com fonte < 16px (regra global no CSS).

---

## 3. O PIPELINE (um comando só)

```powershell
cd "C:\Users\Note HP\OneDrive\Documents\Livros\02-A Revolução dos Dados na Era da IA\livro-2"
python publicar.py                    # gera site + exports + espelha no repo + build
python publicar.py --git "sua mensagem"   # o mesmo + commit + push (publica sozinho)
```

O `publicar.py` tem **3 guardas que falham antes do commit**: build com verificação de
código de saída, auditoria de asteriscos, e espelhamento do manuscrito. Se qualquer uma
falhar, ele para — um push com site quebrado não passa silenciosamente.

### Se o build quebrar por categoria nova

O conversor emite `category` nos quadros. Se aparecer um tipo novo no erro do `tsc`,
acrescente-o em **dois** lugares: `site-livro-2/src/data/types.ts` (tipo `BoxCategory`)
e `site-livro-2/src/components/book/BoxCard.tsx` (dicionário `CATEGORY`, com ícone e cor).

---

## 4. FLUXO DE VERIFICAÇÃO (adotado depois de dois acidentes)

**Antes de alterar qualquer coisa:**
1. Ler o arquivo antes de editar; confirmar o conteúdo depois (`'texto novo' in t`).
2. **Nunca usar curinga amplo em `Remove-Item`.** O padrão `Projeto Pat*` casa com
   "Projeto Padr**ã**o" também e apagou uma raiz vazia por engano. Deletar só com nome
   exato e completo, listando antes o que casa.
3. `git status` antes do commit; contagem de arquivos antes de mover.

**Para publicar:** `publicar.py` → `git status` → commit → push → **verificar no ar
buscando uma string nova do conteúdo**. Não verificar em ciclo: o deploy leva ~2 minutos,
e a API de Actions do GitHub às volta 404 (instabilidade) — o log do workflow pode não
ser acessível por aqui.

---

## 5. PESQUISA DE FONTES (podcasts e novas vozes)

Relatório completo em `dossie-fontes-pesquisa.md`, seção 8. Resumo:

| Fonte | O que rendeu | Onde usar |
|---|---|---|
| Karen Hao (DOAC 26/03/2026) | Klarna: 7.400 → 3.000 pessoas, IA em 70% do atendimento, receita dobrou; cortos por decisão, não só por capacidade | Estudos 1 e 3 |
| Ed Zitron (DOAC 27/08/2026) | estudo da OpenAI: zero correlação entre gasto com tokens e receita por funcionário | contraponto no Estudo 2 |
| Alex Hormozi (DOAC 20/07/2026) | 11 VAs (US$ 11 mil/mês) substituídos por sistema de US$ 350 mil | Estudos 2, 4, 6 |
| Yampolskiy (DOAC 04/09/2025) | 60% dos empregos substituíveis hoje; 99% em 5 anos; "não existe plano B" | Estudos 2, 4 |
| Yoshua Bengio (DOAC 18/12/2025) | "trabalhe no ser humano que você pode se tornar… o toque humano vai valer cada vez mais" | Estudo 10 |
| Shane Legg (25/11/2026) | >50% de AGI mínima antes de 2028 + ensaio de economia do DeepMind Institute | Estudo 2 |
| Jaan Tallinn (2026) | P(doom) "não chega a 70%"; roleta russa; seleção por comportamento | Estudo 2 |
| Nate Soares (2026) | relatório da METR censurado; "o QI para destruir o mundo cai 1 ponto/ano" | Estudo 2 |
| Stuart Russell (2026) | "não existe futuro com seres humanos e superinteligência insegura" | Estudo 2 |
| Mo Gawdat (DOAC 2023) | ⚠️ episódio de 2023; o "16.000/mês" da descrição é de 2026 (Goldman) | evitar confundir |
| Amen + Sejnowski (DOAC 2025) | estudo MIT "Your Brain on ChatGPT": 79 vs 42 conexões — **o "47%" não está no paper** | usar os números reais |

---

## 6. BUGS JÁ ENCONTRADOS E CORRIGIDOS (não repetir)

| Bug | Causa | Correção |
|---|---|---|
| Build do CI quebrado sem aviso | conversor punha a ponte da recapitulação no quadro (`category` inexistente) + `publicar.py` não checava o retorno do build | ponte voltou a ser parágrafo; `publicar.py` agora falha |
| Zoom do iOS ao tocar na caixa | campo com fonte < 16px (Safari dá zoom na página) | 16px em todos os campos + regra global no CSS |
| Modo foco: botão principal perdia a função | estado "revelado" individual sobrevivia ao desligar/religar | `useEffect` reseta o estado quando o foco desliga |
| Modo foco: dava para abrir mas não fechar | sem botão individual | botão "Ocultar quadro" em cada quadro |
| Termos com acento não viravam link | regex do glossário usava nomes sem acento | índice usa os nomes originais |
| Perguntas de recapitulação do cap. 5 sumiram | script de limpeza apagou todas as `*Pergunta para você*` | restauradas; nunca remover em massa |

---

## 7. PENDÊNCIAS (na ordem que faz sentido)

1. **Revisão de leitura completa** — reler os 13 estudos em sequência procurando repetições,
   ritmo quebrado e frases ocas depois das emendas. É o passo natural agora.
2. **Capítulos mais magros:** 7 (1.385), 10 (1.478), 5 (1.521), 9 (1.491) — estão abaixo da
   média do artigo da Sentinela (~2.400 palavras de corpo). Dá para engrossar mais.
3. **Capítulo 6 estourou** (2.720) — pode ser aparado se quiser uniformidade.
4. **Figuras:** 25 ganchos definidos; o autor vai enviar as imagens. Áudios desabilitados.
5. **Livro 1:** correção do zoom do iOS aplicada e enviada ao GitHub — confirmar no iPhone
   que propagou. O Aprenda Mais do livro 1 funciona, mas não está no formato Sentinela
   (o autor decidiu que não precisa converter).
6. **Ipiranga:** repo privado criado; os PDFs e planilhas ficam fora do git por `.gitignore`.

---

## 8. COMANDOS DO DIA A DIA

```powershell
# publicar tudo
cd "C:\Users\Note HP\OneDrive\Documents\Livros\02-A Revolução dos Dados na Era da IA\livro-2"
python publicar.py --git "mensagem do que mudou"

# medir palavras por capítulo
python medir_caps.py

# auditar asteriscos
python auditar_asteriscos.py          # precisa terminar com "orfaos: 0"

# ver localmente antes de publicar
cd "..\site-livro-2"; npm run preview

# livro sem servidor (arquivo único)
..\ABRIR-O-LIVRO-2-AQUI.html
```

---

## 9. CONTEXTO QUE UMA NOVA CONVERSA PRECISA SABER

- O livro é a continuação de "Desvendando o Mundo da Análise de Dados" (livro 1). Mesmo
  layout, mesma dinâmica, conteúdo próprio.
- Público: profissionais de BI e dados no Brasil, 2026. Tom pé no chão, sem jargão
  injustificado, com analogias do dia a dia.
- O personagem **Ernesto** é composto (soma de conversas reais) — não é pessoa real.
- O fio condutor é a trajetória real do **José Cabral**.
- Git do livro 2: branch `main`, remote `origin`. O GitHub publica sozinho a cada push.
- Backup extra: `C:\Users\Note HP\OneDrive\Desktop\Cabral\Backup_Livros_2026-12-04\`
  (tar.gz dos dois projetos, feitos antes da reorganização de pastas).
- A pasta principal é `Livros\` com `01-` e `02-` — pronta para receber `03-`, `04-`...

*Documento gerado em 05/12/2026. Ele mora na raiz da pasta do livro 2 e uma cópia vai em
`site-livro-2/docs/` (versionada no GitHub).*