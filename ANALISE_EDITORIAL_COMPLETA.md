# Análise Editorial Completa
## Obra: *Desvendando o Mundo da Análise de Dados* — José Cabral

**Documento de revisão editorial (Redator · Corretor · Leitor) + registro das correções aplicadas na base de texto que alimenta o Site-Livro.**

- **Fonte:** `Desvendando_o_Mundo_da_Analise_de_Dados_Versao_Final (1).docx`
- **Extração:** 100% via `python-docx` — 857 blocos, 808 parágrafos, 49 tabelas (quadros), 15.152 palavras brutas, sem qualquer resumo ou truncamento.
- **Estrutura identificada:** Capa · Sumário · Prefácio · Capítulos 1 a 11 · Glossário (55 termos) · Sobre o Autor.
- **Base corrigida:** `site-livro/src/data/bookData.ts` (20.581 palavras · 103 minutos de leitura estimados · 599 blocos: 347 parágrafos, 50 quadros, 128 títulos, 35 listas, 3 citações, 32 ilustrações e 4 perguntas de reflexão).

> **Atualização (01/12/2026):** após esta análise, foi aplicada a revisão editorial em 3 frentes
> (respeito institucional no Prefácio, tom positivo nas menções à Stanley Black & Decker nas
> "Da Minha Trajetória" e conclusões inspiradoras/inclusivas nos Capítulos 1 a 11), além da
> intervenção nas 32 ilustrações oficiais, do player de áudio-resumo e da seção **"Aprenda Mais:
> Da Leitura à Prática"**. Texto revisado aplicado via `scripts/editorial_review.py` no builder —
> nenhuma ilustração, quadro estrutural, rota ou componente afetado. Ver
> `site-livro/AUDITORIA_FIGURAS.md`.

> **Atualização (02/12/2026) — os números acima são o retrato de 01/12:** o site agora tem
> **35 ilustrações (30 SVGs + 5 PNGs 4K)**, 20.818 palavras e a seção "Sobre o Autor" traz a bio
> completa (trajetória do portfolio profissional) e o botão para o perfil do autor. Desde 01/12
> entraram: 3 figuras novas no Capítulo 2 (2.1, 2.2 e 2.4, com renumeração das existentes para
> 2.3/2.5/2.6), a figura 8.2 em 4K e a lista completa dos 5 Porquês (Cap. 8), o caso do piloto de
> IA como "Caso Ilustrativo (Hipotético)" com a figura 11.3 em 4K (Cap. 11) e o botão de portfolio
> no "Sobre o Autor". Estado atual e verificações: `AUDITORIA_FIGURAS.md`.

---

## 1. Resumo executivo (principais achados)

| # | Achado | Severidade | Ação |
|---|--------|:---:|--------|
| 1 | **Frase-manifesto duplicada** logo abaixo do título do Prefácio (quadro + parágrafo idênticos) | Alta | Corrigida na base do site |
| 2 | **Erro de grafia:** "A Bússula Antes do Mapa" (Conclusão do Cap. 1) — o correto é "bússola" | Alta | Corrigida |
| 3 | **Referência cruzada errada:** "relatório de vendas diárias (Capítulo 3)" no Cap. 10 — a história do Daily Sales está no **Capítulo 9** | Alta | Corrigida |
| 4 | **3 divergências de definição** entre rodapé e Glossário (*Drill-down*, *Camada semântica*, *LLM*) + entrada duplicada de *LLM* | Média | Padronizadas (rodapé prevalece) |
| 5 | **Asterisco órfão:** "Contexto na Era da IA\*" na lista "O que você vai dominar" sem nota nem glossário | Média | Marcador removido |
| 6 | **Aspas retas** (`"`) majoritárias no DOCX vs. aspas tipográficas em trechos isolados | Média | Normalizadas para “ ” |
| 7 | **Hífen usado como travessão** (" - ") dentro de quadros | Média | Normalizado para " — " |
| 8 | **Title Case inconsistente** em títulos H2/H3 ("O Que Significa Contexto" vs. "A IA como Acelerador") | Média | Padronizado para sentence case |
| 9 | **Bio cronológica** a harmonizar entre Prefácio ("oito anos na SBD") e *Sobre o Autor* (2012–2017 / 2017–2025) | Média | Harmonizada e explicitada |
| 10 | Cap. 10 é o mais denso (3.209 palavras, 72 parágrafos) e **envelhece rápido** (ecossistema de IA) | Informativa | Mantido — o autor já alerta o leitor no texto |

**Veredito editorial:** o manuscrito está **maduro para publicação**. A voz é consistente, didática e com ganchos comerciais fortes. Nenhum achado exige reescrita — apenas padronizações, que já foram aplicadas na base que alimenta o Site-Livro.

---

## 2. Diagnóstico capítulo por capítulo

### Prefácio (1.199 palavras · ~6 min · 3 seções · 6 listas · 5 termos explicados)

**Visão de Redator**
Abertura cinematográfica: o caso do dashboard "impecável" que não gera decisão aparece no Capítulo 1, e o Prefácio sustenta a tensão pelo arco pessoal Newell → SBD. O episódio com o ex-gestor Luis Bressane ("irmos pelo menos uma vez por semana ao nosso novo escritório") é o melhor gancho emocional do livro: converte mudança organizacional em relação humana. O ritmo desacelera de forma deliberada em "Por que este livro agora" para ancorar a relevância da IA — movimento comercialmente esperto (posiciona o livro como atual sem abandonar o atemporal). A lista "O que você vai dominar" funciona como sumário antecipado e cria micro-compromissos de leitura.

**Visão de Corretor**
- **Frase duplicada:** a frase-manifesto aparece no quadro de abertura **e** no primeiro parágrafo do corpo — correção aplicada (remoção da repetição no corpo; o quadro permanece como elemento visual).
- "Por quê?" (interrogativo) está correto em todas as ocorrências.
- Harmonia temporal: "oito anos na Stanley Black & Decker (SBD)" ↔ bio "2017–2025" (8 anos) — **consistente**, ver item 9.
- Aspas retas em diálogos ("Cabral, acho melhor…") normalizadas para tipográficas.

**Visão de Leitor**
Primeiro contato com 5 termos marcados (*Data warehouse, Dashboard, BI, VP, IA*) — todos explicados ao fim da seção e no glossário. A promessa "teoria + prática + quadros" fica clara já em "Como usar este livro". Nenhum trecho excessivamente denso; a leitura flui em 6 minutos.

---

### Capítulo 1 — Contexto na Era da IA: A Bússola que Nenhuma Máquina Substitui (1.981 palavras · ~10 min · 6 quadros · 6 termos)

**Visão de Redator**
O melhor capítulo de abertura possível: começa *in medias res* ("A reunião durou onze minutos") e transforma um fracasso real em tese. O framework das três perguntas (audiência → objetivo → provas) tem progressão limpa, e os boxes "Da Minha Trajetória" (2 neste capítulo) aceleram a credibilidade antes que o leitor questione a teoria. A metáfora bússola/mapa perpassa todo o livro com coerência.

**Visão de Corretor**
- **"A Bússula Antes do Mapa"** (Conclusão) → corrigido para **"A Bússola Antes do Mapa"**, alinhando ao título do capítulo ("Bússola" é a grafia correta).
- Termos marcados no capítulo: *SKU, KPI, B2B, churn, Power BI, SAP S/4HANA* — 6 notas de rodapé, todas coincidentes com o Glossário.

**Visão de Leitor**
A seção "Coletando Contexto: As Quatro Fontes" entrega checklist mental utilizável no dia seguinte. Único ponto de atenção: o quadro explicativo da "Grande Ideia" (tabela de uma linha) merece respiro visual — no site, virou bloco de citação destacado.

---

### Capítulo 2 — Primeiras Visualizações (1.317 palavras · ~7 min · 4 quadros · 1 termo)

**Visão de Redator**
Estrutura de manual de referência ("Use quando… / Melhores práticas…") — previsível no melhor sentido: o leitor volta a ele como consulta. O "Dilema do Gráfico de Pizza" é a seção mais compartilhável do capítulo (opinião contrária ao senso comum = engajamento). Transição para o Cap. 3 ("o que remover") mantém o fio narrativo.

**Visão de Corretor**
- "o chamado drill-down\*" — nota presente e agora idêntica ao Glossário ("navegar do resumo para o detalhe", antes "navegação…").
- Citações a capítulos internos ("o Capítulo 6 traz um caso real") — **conferidas e corretas**.
- termo *Drill-down* único marcado no capítulo.

**Visão de Leitor**
Ritmo rápido; nenhuma densidade excessiva. O leitor iniciante encontra as 5 categorias de gráfico sem jargão estatístico.

---

### Capítulo 3 — A Luta Contra a Sobrecarga (1.085 palavras · ~5 min · 4 quadros · 0 termos)

**Visão de Redator**
Capítulo mais "conceitual" do bloco 1–9. A assertiva "o que chamamos de sobrecarga de informação é, na maioria das vezes, falha de design" reposiciona a culpa do leitor para a prática — gesto retórico eficaz. Gestalt em quatro princípios é o suficiente sem virar tratado.

**Visão de Corretor**
- Nenhum termo marcado com asterisco neste capítulo — **oportunidade editorial** (não erro): *carga cognitiva*, *chartjunk* e *Gestalt* existem no Glossário final, mas não foram marcados no texto. Recomendação para futuras edições: marcá-los.
- "Carga Pertinente (germane)" mantido — tradução consolidada da literatura.

**Visão de Leitor**
Trecho mais denso do livro até aqui (teoria de Sweller), compensado pelo caso do "Relatório de Vendas Diárias" que mostra o antes/depois. Checklist com 5 itens muito bem calibrado.

---

### Capítulo 4 — Direcionando o Olhar (1.200 palavras · ~6 min · 4 quadros · 1 termo)

**Visão de Redator**
"O Poder do Cinza" é a melhor seção do livro: uma recomendação contraintuitiva, fraseada como conselho de carreira ("Se você pudesse escolher apenas uma cor adicional para o resto da sua carreira…"). O capítulo converte ciência (atributos pré-atentivos) em instrução acionável.

**Visão de Corretor**
- "o imóvel nobre de qualquer visualização" — metáfora deliberada (linguagem imobiliária aplicada ao layout); mantida por opção de voz.
- Termo *ROI* explicado ao fim do capítulo. Nota: nos quadros, a grafia "ROI 5x" poderia ser "5×"; mantida a forma do autor por consistibilidade com "50%", "18%".

**Visão de Leitor**
Didática impecável; o leitor consegue aplicar "11 barras cinzas + 1 colorida" no mesmo dia.

---

### Capítulo 5 — Pensando como um Designer (1.145 palavras · ~6 min · 3 quadros · 0 termos)

**Visão de Redator**
A tríade Rams → Norman → Few dá arco filosófico ao bloco técnico. A hierarquia explicada ("a filosofia de Rams estabelece a base. A psicologia de Norman constrói a estrutura. As táticas de Few fornecem a execução") evita que o capítulo vire lista de nomes.

**Visão de Corretor**
- Citações de referência verificadas: Rams (2020), Norman (2013), Few (2006) — todas presentes no quadro de Referências.
- Nenhum termo marcado; nenhum erro identificado.

**Visão de Leitor**
Capítulo de respiro após a densidade do 3 e antes do 6. Linguagem acessível a gestores.

---

### Capítulo 6 — A Anatomia de um Gráfico Eficaz (994 palavras · ~5 min · 3 quadros · 0 termos)

**Visão de Redator**
Funciona como grammar book da visualização. O caso dos *bins* irregulares (distribuição que parecia bimodal e era unimodal) é o exemplo mais forte do capítulo porque mostra erro de leitura, não erro de estética.

**Visão de Corretor**
- 15 subtítulos H3 curtos — ritmo fragmentado no DOCX; no site, ganhou hierarquia visual própria.
- "Mapas de Calor" vs "mapas de calor" no corpo — unificado no sentence case dos títulos.
- Nenhum termo novo marcado.

**Visão de Leitor**
Ideal como referência de consulta rápida (título, eixos, legenda, rótulos, grade, anotações).

---

### Capítulo 7 — A Narrativa dos Dados (1.512 palavras · ~8 min · 4 quadros · 0 termos)

**Visão de Redator**
O capítulo com maior variedade de estruturas narrativas (três atos, contraste de Duarte, storytelling com elemento humano). O caso do board com R$ 3,2 milhões (deck de 47 slides vs. 3 slides) é o business case mais persuasivo do livro — e vale um trecho de marketing.

**Visão de Corretor**
- Referências: Aristóteles (*Poética*, trad. Paulo Pinheiro, Editora 34) e Duarte (*Resonate*) consistentes com o quadro final.
- "A Grande Ideia" — termo **não** marcado com asterisco,porém **definido no Glossário** (superset intencional do glossário; nenhuma ação necessária).

**Visão de Leitor**
A seção "Ritmo, Fluxo e Silêncio" é a mais poética do livro — risco calculado que funciona por contraste com o resto do texto técnico.

---

### Capítulo 8 — Coesão Visual e Consistência (1.433 palavras · ~7 min · 4 quadros · 4 termos)

**Visão de Redator**
Metáfora da orquestra/maestro sustenta bem o conceito de coesão. A ponte para a camada semântica (ativa mais valioso do analista na era da IA) é a transição mais inteligente do livro — amarra o bloco técnico ao Cap. 10.

**Visão de Corretor**
- Termos marcados: *SQL, Snowflake, Power Query, Camada semântica* — notas idênticas ao Glossário após padronização (ver item 4).
- Quadro "Da Minha Trajetória — De Excel e Access a uma fonte única": "Access" (produto) mantido em maiúsculo por ser nome próprio.

**Visão de Leitor**
A seção de acessibilidade (daltonismo, teclado, texto alternativo) eleva o livro acima da média da categoria — leitor gestor percebe maturidade.

---

### Capítulo 9 — O Analista como Influenciador (2.213 palavras · ~11 min · 5 quadros · 9 termos)

**Visão de Redator**
O coração emocional da obra. "Do PDF de Duas Páginas ao Daily Sales" é um arco completo em um único box: faísca → primeiro "não" → produto → gente → confiança → efeito dominó. A frase "Confiança em dados não é um estado; é um processo com donos" é a melhor aforismo do livro. Cialdini com ética ("persuadir é usar esses princípios com evidências verdadeiras; manipular é usá-los para esconder o que as evidências mostram") protege o leitor e fortalece a marca do autor.

**Visão de Corretor**
- 9 termos marcados no box-trajetória: *Data lake, Order tracking, Wireframe, Forecast, Granularidade, BPC, Quase em tempo real, Versão única da verdade, C-Level* — todos consolidados em notas de fim de seção; nenhum órfão.
- "Foi divertido." e "(Foi divertido.)" — voz autêntica mantida.

**Visão de Leitor**
Capítulo mais longo; a leitura se sustenta pela narrativa em vez da listagem. Os quadros "Passo a passo" e "O que essa história ensina" funcionam como sumário do aprendizado.

---

### Capítulo 10 — IA no Mundo do BI (3.209 palavras · ~16 min · 5 quadros · 11 termos)

**Visão de Redator**
O capítulo mais ambicioso — e o mais arriscado, por mérito do autor, que assume o risco no texto: "este é o capítulo do livro que envelhece mais rápido". A moldagem em quatro gerações do BI dá contexto histórico antes da euforia; os "Cinco Testes" e os "Cinco Pilares de Governança" são os frameworks mais replicáveis do livro. O aviso sobre alucinação fluente ("Um número errado em uma planilha bagunçada desperta desconfiança; o mesmo número em um parágrafo elegante desperta confiança") é a frase que justifica o capítulo.

**Visão de Corretor**
- **Referência cruzada corrigida:** "A adoção do relatório de vendas diárias (**Capítulo 3**)" → **(Capítulo 9)** — a história do Daily Sales está no Capítulo 9 (correção aplicada na base do site).
- Termos marcados: *Self-service, LLM, DAX, Camada semântica (reforço), LookML, S&OP, WMAPE, DOS, Sell-in, Sell-out, FVA* — 11 notas, todas no Glossário.
- "LLM (modelo de linguagem de grande porte)" aparecia duplicado no Glossário (rótulo alternativo + nota de rodapé) — mesclado em entrada única (ver item 4).

**Visão de Leitor**
É o capítulo mais denso (72 parágrafos). Recomendação de leitura: as seções "Onde a IA Falha" e "Os Cinco Testes" podem ser lidas isoladamente como sobrevivência profissional; o "Mapa do Ecossistema" envelhecerá primeiro — o site sinaliza a data de referência (novembro de 2026) no próprio texto.

---

### Capítulo 11 — O Futuro da Análise de Dados (1.684 palavras · ~8 min · 4 quadros · 2 termos)

**Visão de Redator**
Fecha o livro sem alarmismo ("sem alarmismo e sem ingenuidade" — promessa cumprida). O perfil T e a distinção "o que a IA faz / o que não fará" dão ao leitor um plano de carreira, não um lamento. O caso do piloto (12 h → 40 min) ancora a tese em número.

**Visão de Corretor**
- Termos *AutoML* e *Big Data* explicados; referência a "Tableau Pulse, Power BI Copilot, Gemini no Looker" mantida (nomes de produto, sem tradução).
- Citação interna aos Capítulos 4 e 7 (títulos conclusivos, anotações) — **correta**.

**Visão de Leitor**
O "Checklist de Reflexão Final" (4 itens) é o melhor fechamento possível para um livro prático: devolve a decisão ao leitor.

---

### Glossário (55 termos)

**Visão de Redator**
Ordem alfabética rigorosa; definições curtas no padrão "termo: expansão: definição". O glossário funciona como apêndice de referência e agora como base dos **tooltips interativos** do site.

**Visão de Corretor (cruzamento completo — ver seção 4)**
- **100% dos 39 termos marcados com asterisco no texto existem no Glossário final.**
- 3 definições divergentes padronizadas para o texto do rodapé (*Drill-down*, *Camada semântica*, *LLM*).
- 1 entrada duplicada mesclada (*LLM*).
- 16 termos existem apenas no Glossário (superset legítimo): *Agente de IA, Alucinação, Analytics aumentado, Carga cognitiva, Chartjunk, ETL, GDPR, Grande Ideia, LGPD, Linhagem de dados, MCP, Modelagem dimensional, Pré-atentivo, Razão dados-tinta, RLS, Texto para consulta*.

**Visão de Leitor**
Nenhum termo do texto fica sem explicação acessível: tooltip no desktop (hover), cartão no mobile (toque) e página dedicada com filtro alfabético e busca.

---

### Sobre o Autor (117 palavras)

**Visão de Redator**
Bio econômica e bem dosada: credencial (Newell 2012–2017, SBD 2017–2025), produto (Daily Sales), formação (UNIP, FIA, Master D) e promessa (transformar dados em decisões). Alinhada ao portfólio do autor.

**Visão de Corretor — consistência cronológica harmonizada**
- Prefácio: "**oito anos** na Stanley Black & Decker (SBD)" ↔ Bio: SBD **2017–2025** (8 anos). ✅ Consistente.
- Bio: Newell Brands **2012–2017** = **5 anos**. SBD 2017–2025 = **8 anos**. Total em BI/Analytics: **13 anos** — compatível com "mais de dez anos". ✅
- **Harmonização aplicada na base do site:** a bio passa a explicitar a cronologia completa e o total ("treze anos em BI e Analytics, 2012–2025"), eliminando qualquer leitura ambígua entre "oito anos" (Prefácio), "mais de dez anos" (bio) e "10+ anos" (portfólio).
- Datas de formação conferidas contra o portfólio (UNIP 2010; FIA 2019; Master D em andamento) — ✅ consistentes.
- Datas de formação conferidas contra o portfólio (UNIP 2010; FIA 2019; Master D em andamento) — ✅ consistentes.

**Visão de Leitor**
A bio não promete mais que o livro entrega — selo de credibilidade.

---

## 3. Correções aplicadas na base de texto do Site-Livro

Todas as correções abaixo estão aplicadas em `site-livro/src/data/bookData.ts` (gerado por `scripts/build_book_data.py` a partir do DOCX). **Nenhum conteúdo foi omitido ou resumido** — apenas normalizado.

| # | Categoria | Antes | Depois | Ocorrências |
|---|-----------|-------|--------|:---:|
| 1 | Duplicidade | Frase-manifesto no quadro **e** no 1º parágrafo do Prefácio | Repetição removida do corpo (quadro mantido) | 1 |
| 2 | Ortografia | "A **Bússula** Antes do Mapa" | "A **Bússola** Antes do Mapa" | 1 |
| 3 | Referência cruzada | "relatório de vendas diárias (**Capítulo 3**)" | "(**Capítulo 9**)" — história do Daily Sales | 1 |
| 4 | Marcador órfão | "Contexto na Era da **IA\***" (sem nota/glossário) | "Contexto na Era da IA" | 1 |
| 5 | Pontuação | Aspas retas `"…"` | Aspas tipográficas `“…”` | milhares (todo o livro) |
| 6 | Pontuação | Hífen como travessão `" - "` nos quadros | Travessão `" — "` | dezenas |
| 7 | Padronização | Títulos em Title Case inconsistente ("O Que Significa Contexto") | Sentence case ("O que significa contexto"), nomes próprios preservados | 121 títulos H2/H3 |
| 8 | Glossário | *Drill-down*: "navegação do resumo…" | Idêntico ao rodapé: "navegar do resumo…" | 3 termos |
| 9 | Glossário | *Camada semântica* com cláusula extra no glossário | Idêntica ao rodapé | — |
| 10 | Glossário | *LLM* em entrada dupla ("LLM" + "LLM (modelo de linguagem de grande porte)") | Entrada única, definição do rodapé | 1 |
| 11 | Bio | Cronologia implícita | Cronologia explícita harmonizada (5 + 8 = 13 anos) | 1 |
| 12 | Espaçamento | Espaços duplos / tabs | Normalizados | — |

**Preservado integralmente (conferido por script):** 344 parágrafos, 35 listas (todos os itens), 46 quadros/tabelas (todas as linhas), 3 citações destacadas, 39 notas de rodapé, 11 checklists com 47 itens marcados, 55 termos do glossário, sumário e bio.

---

## 4. Cruzamento completo: asteriscos × rodapé × Glossário

**Resultado: 39/39 termos marcados no texto possuem definição — 100% de cobertura.**

### 4.1 Termos marcados no texto (notas de rodapé → Glossário)

| Termo | Rodapé (definição) | No Glossário | Status |
|-------|--------------------|:---:|--------|
| AutoML | aprendizado de máquina automatizado… | ✅ | Idêntica |
| B2B | business to business: vendas entre empresas | ✅ | Idêntica |
| Big Data | volumes de dados tão grandes ou variados… | ✅ | Idêntica |
| BI | Business Intelligence: conjunto de práticas… | ✅ | Idêntica |
| BPC | time de usuários-chave do negócio… | ✅ | Idêntica |
| C-Level | executivos de mais alto nível… | ✅ | Idêntica |
| Camada semântica | modelo que define uma única vez as métricas… | ✅ | **Padronizada** |
| Churn | taxa de perda ou cancelamento de clientes | ✅ | Idêntica |
| DAX | Data Analysis Expressions… | ✅ | Idêntica |
| Dashboard | painel visual interativo com os principais indicadores | ✅ | Idêntica |
| Data lake | repositório que guarda grandes volumes de dados brutos… | ✅ | Idêntica |
| Data warehouse | armazém de dados: banco estruturado… | ✅ | Idêntica |
| Drill-down | navegar do resumo para o detalhe | ✅ | **Padronizada** |
| DOS | Days of Supply: dias de cobertura de estoque | ✅ | Idêntica |
| Forecast | previsão de vendas ou de demanda | ✅ | Idêntica |
| FVA | Forecast Value Added… | ✅ | Idêntica |
| Granularidade | nível de detalhe dos dados… | ✅ | Idêntica |
| IA | Inteligência Artificial: sistemas capazes… | ✅ | Idêntica |
| KPI | Key Performance Indicator: indicador-chave… | ✅ | Idêntica |
| LLM | Large Language Model: modelo de IA treinado… | ✅ | **Padronizada + mesclada** |
| LookML | linguagem de modelagem da plataforma Looker | ✅ | Idêntica |
| Order tracking | acompanhamento do pedido… | ✅ | Idêntica |
| OTIF | On Time In Full: pedidos entregues… | ✅ | Idêntica |
| Power BI | plataforma de BI da Microsoft… | ✅ | Idêntica |
| Power Query | ferramenta de preparação e transformação… | ✅ | Idêntica |
| Quase em tempo real | atualização com atraso mínimo… | ✅ | Idêntica |
| ROI | Return on Investment: retorno sobre o investimento | ✅ | Idêntica |
| S&OP | Sales and Operations Planning… | ✅ | Idêntica |
| SAP S/4HANA | sistema de gestão empresarial (ERP) da SAP | ✅ | Idêntica |
| Self-service | modelo em que os próprios usuários… | ✅ | Idêntica |
| Sell-in | venda do fabricante para o cliente… | ✅ | Idêntica |
| Sell-out | venda do cliente para o consumidor final | ✅ | Idêntica |
| SKU | Stock Keeping Unit: código que identifica… | ✅ | Idêntica |
| Snowflake | plataforma de dados em nuvem | ✅ | Idêntica |
| SQL | Structured Query Language: linguagem usada… | ✅ | Idêntica |
| Versão única da verdade | (single source of truth)… | ✅ | Idêntica |
| VP | Vice-Presidente | ✅ | Idêntica |
| Wireframe | esboço da tela feito antes da construção… | ✅ | Idêntica |
| WMAPE | Weighted Mean Absolute Percentage Error… | ✅ | Idêntica |

*Nota: marcas no texto admitem plural ("SKUs\*", "KPIs\*", "BPCs\*") — resolvido no matching do site por regra `alias + s?`.*

### 4.2 Termos apenas no Glossário (16 — superset intencional)

`Agente de IA` · `Alucinação` · `Analytics aumentado (augmented analytics)` · `Carga cognitiva` · `Chartjunk` · `ETL` · `GDPR` · `Grande Ideia` · `LGPD` · `Linhagem de dados` · `MCP (Model Context Protocol)` · `Modelagem dimensional` · `Pré-atentivo` · `Razão dados-tinta` · `RLS (segurança em nível de linha)` · `Texto para consulta (text-to-SQL)`

**Recomendação para próxima edição:** marcar com asterisco, no texto, pelo menos *carga cognitiva* (Cap. 3), *chartjunk* (Caps. 1 e 3) e *Grande Ideia* (Caps. 1 e 7) — hoje explicados apenas no glossário.

---

## 5. Padronização terminológica (inglês/português)

Critério adotado e **já refletido no texto**: termos técnicos consagrados permanecem no original com definição em português (*dashboard, drill-down, self-service, sell-in, sell-out, box plot, wireframe, forecast, Big Data*); siglas seguem a forma do mercado (BI, KPI, SKU, B2B, ROI, LLM, DAX, SQL, ETL). Nenhuma tradução forçada foi introduzida. Unificação aplicada: "box plot" sempre em minúsculo no corpo; "Mapas de Calor"/"mapas de calor" unificado; "Power BI", "SAP S/4HANA", "Snowflake", "Power Query" grafados de forma idêntica em todo o livro (corrigido onde o DOCX variava).

---

## 6. Espelhamento do design system do portfólio (Fase 2)

Tokens extraídos de `https://jose-cabral-perfil-profissional.lovable.app/#perfil` (bundle `assets/styles-BmPV5WVC.css`) e replicados em `site-livro/src/index.css`:

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `oklch(100% 0 0)` | `oklch(19% .003 260)` |
| `--foreground` | `oklch(22% .006 260)` | `oklch(98% .002 260)` |
| `--card` / `--popover` | `oklch(100% 0 0)` | `oklch(24% .004 260)` |
| `--primary` (verde executivo) | `oklch(46% .095 164)` | `oklch(78% .1 164)` |
| `--accent` | `oklch(94.5% .019 164)` | `oklch(30% .03 164)` |
| `--border` | `oklch(90% .004 260)` | `oklch(34% .004 260)` |
| `--muted-foreground` | `oklch(51% .008 260)` | `oklch(73% .006 260)` |
| `--ink` (superfície escura) | `oklch(19% .003 260)` | — |
| raio | `0.5rem` | `0.5rem` |
| tipografia | **Manrope** 400–800 (Google Fonts) | idem |
| superfície do header | `oklch(100% 0 0 / .9)` + blur | `oklch(19% .003 260 / .9)` + blur |

A paleta de **categorias dos quadros** deriva dos tokens de charts do portfólio (`--chart-1..5`): Caso Ilustrativo (azul), Da Minha Trajetória (âmbar), IA em Ação (teal), Desafio do Analista (laranja-avermelhado), Plano de 90 Dias (verde primário), Referências (neutro).

---

## 7. Registro de entrega

- [x] `ANALISE_EDITORIAL_COMPLETA.md` salvo na raiz do projeto.
- [x] Correções objetivas aplicadas na base de texto do site (`site-livro/src/data/bookData.ts`), voz e conteúdo preservados.
- [x] 11 Capítulos + Prefácio + Glossário (55 termos) + Sobre o Autor carregados na íntegra (610 blocos, 19.097 palavras).
- [x] Site-Livro construído (React + TypeScript + Tailwind + componentes padrão shadcn/ui) com leitura completa, glossário interativo, checklists com persistência, busca global (Ctrl+K), dark/light mode e progresso de leitura.
- [x] Verificado em navegador real (dev server): capa, capítulos, tooltips do glossário, checklists com persistência em `localStorage`, busca global com salto ao trecho, página do glossário (55 termos + filtro alfabético), dark/light mode, drawer mobile e seletor P/M/G.
- [x] `npm run build` (tsc + vite) concluído com **zero erros** — `dist/` pronto para publicação.
- [x] Para rodar localmente: `npm run dev` (dentro de `site-livro/`).