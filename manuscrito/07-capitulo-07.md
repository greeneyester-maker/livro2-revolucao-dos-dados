# Capítulo 7 — Confiança e alucinação analítica
**Quanto você confia no número que a máquina te deu?**
**OBJETIVO:** entender por que a confiança no número sempre foi frágil — e como a IA apenas aumentou a velocidade do estrago — e aplicar o protocolo de verificação de dez minutos antes de qualquer número entrar em reunião.
---
## Duas telas, dois números
### Se dois sistemas dão dois números para a mesma pergunta, qual deles você levaria para a reunião?
O diretor financeiro abre o painel gerado pelo novo assistente de IA. Está bonito: dois gráficos, uma conclusão em destaque, atualizado em tempo real. Ele olha o número da margem. Depois abre a planilha mestra dele, a mesma que usa há seis anos. O número é outro — 3,4 pontos de diferença. Ele faz a pergunta que toda diretoria vai fazer na era dos agentes: "qual dos dois está certo?" Ninguém na sala sabe responder na hora. E é exatamente esse o problema. Não a máquina errada — a **confiança** sem base. A resposta curta para a pergunta que abre o estudo: nenhum dos dois está provado, e provar qual deles sobrevive é o seu ofício. Ele faz a pergunta que toda diretoria vai fazer na era dos agentes: "qual dos dois está certo?" Ninguém na sala sabe responder na hora. E é exatamente esse o problema. Não a máquina errada — a **confiança** sem base.

---
## O custo da confiança quebrada

### Se ninguém confia no número, quanto a empresa peraga por isso?

Confiança é um ativo com preço, e ele aparece na conta de três formas. A primeira é o tempo: cada vez que dois números discordam, alguém para de trabalhar para descobrir qual vale. Uma hora de reunião de seis pessoas custa o equivalente a um dia inteiro de trabalho de uma delas — e ela foi gasta comparando planilha, não decidindo nada.

A segunda forma é a velocidade da decisão. Quando a diretoria desconfia do número, ela adia. E adiar tem preço: a campanha que não sai no mês, o estoque que não é reposicionado, o desconto que não é aprovado. O custo da desconfiança raramente aparece no relatório — aparece na oportunidade que passou.

A terceira forma é a mais perigosa: a decisão tomada mesmo assim. Sem confiança no número, o diretor escolhe com o instinto e justifica depois com o dado que calhou de estar na tela. É assim que uma empresa entra num projeto de oito milhões convencida de que a análise apoiou.

Some as três e você tem o argumento deste estudo: confiança não é luxo de purista. É infraestrutura de decisão — e é a parte que a IA não gera, só consome.

## A crise de confiança é anterior à IA
### A desconfiança nos números nasceu com a IA — ou só ficou mais rápida?
Antes que alguém culpe a tecnologia pela desconfiança, olhe os números. A edição de 2025 do relatório da Precisely com a Drexel University — pesquisa anual publicada em setembro de 2024, com mais de 550 profissionais de dados e analytics — mostrou que **67% não confiam completamente** nos dados que usam para decidir — um salto em relação aos 55% do ano anterior. E apenas **12%** dizem que seus dados estão prontos para iniciativas de IA. Ou seja: a desconfiança já existia. O que a IA fez foi **aumentar a temperatura** — porque a produção ficou rápida, e erro rápido é erro em escala. Um relatório errado feito à mão demora; um relatório errado feito por agente se multiplica por cinquenta telas antes do café da manhã.

---
## A alucinação analítica tem assinatura
### Como reconhecer uma alucinação analítica antes que ela vire decisão?
Diferente da alucinação de texto, que costuma ser absurda e fácil de detectar, a alucinação analítica é **plausível**. Ela chega bem-vestida, com número na casa dos decimais, gráfico limpo e conclusão confiante. Quatro sinais a denunciam:
1. **Precisão suspeita.** Número redondo demais, variação exata demais, sem explicar de onde veio.
2. **Resposta que muda.** A mesma pergunta, em dias diferentes, devolve valores diferentes — o sintoma clássico da definição não certificada (capítulo 6).
3. **Fonte e frescor ausentes.** Ninguém sabe dizer quando o dado foi carregado e por qual pipeline.
4. **Plausibilidade excessiva.** O número confirma exatamente o que todos queriam ouvir. Desconfie quando a realidade cooperar demais com a expectativa.
O mais perigoso dos quatro é o último. Erro absurdo gera discussão. Erro plausível gera decisão — e decisão errada custa caro.
---
## Os quatro sinais, com exemplo

### Como os quatro sinais da alucinação analítica aparecem no dia a dia?

O sinal da **precisão suspeita** é o mais fácil de pegar. Um relatório diz que a ruptura subiu 23,7% — com uma casa decimal, numa métrica que nunca teve casa decimal na história da empresa. Número redondo demais e preciso demais ao mesmo tempo é assinatura de quem não sabe o que está medindo.

O sinal da **resposta que muda** é o mais comum. A mesma pergunta sobre a margem, feita na segunda e na quinta, devolve 22,7% e 19,4%. A máquina não está mentindo: ela está escolhendo, a cada pergunta, uma entre várias definições possíveis — sem contar qual escolheu. Esse é o sintoma clássico da definição não certificada, que veremos em detalhes no Estudo 6.

O sinal da **fonte e frescor ausentes** é o mais ignorado. Ninguém sabe dizer quando o dado foi carregado, por qual processo, nem de que sistema ele veio. Um número sem linhagem não é um número: é uma opinião com formatação.

O quarto sinal é o mais perigoso: a **plausibilidade excessiva**. O número confirma exatamente o que todos queriam ouvir. Erro absurdo gera discussão; erro plausível gera decisão — e decisão errada custa caro.

## O protocolo de verificação de dez minutos
### Qual é o protocolo de dez minutos que separa um número confiável de um chute bem-vestido?
Não existe método que elimine o erro. Existe método que o encontra antes da reunião. Quatro checagens, dez minutos, na seguinte ordem:
1. **Fonte e frescor:** de onde veio o dado, quando foi carregado, por qual processo. Se ninguém sabe, o número não entra na reunião.
2. **Definição certificada:** a métrica bate com a definição oficial do capítulo 6? Se não bate, o problema é de governo, não de cálculo.
3. **Amostra manual:** pegue um pedaço pequeno e confira na ponta — contagem física, extrato, planilha de origem. A divergência aparece na amostra antes de aparecer no relatório.
4. **Cruzamento:** o número se sustenta em um segundo sistema independente? Se dois sistemas diferentes convergem, a confiança sobe de patamar.
Um analista sênior que faz isso em dez minutos vale mais que dez que produzem em dez segundos — porque o custo do erro sempre foi maior que o custo da conferência.
---
## A regra que a IA não revoga
### Se a máquina erra com confiança, o que continua sendo só seu?
Cole Nussbaumer Knaflic, fundadora do storytelling with data, mantém em 2026 uma regra que resume este capítulo: nunca apresente um gráfico que você não consegue explicar. A regra não é nova. O que mudou é que hoje é muito fácil gerar um gráfico que você não sabe explicar — e apresentar. A responsabilidade não mudou de mão. Se o seu nome está no slide, o seu julgamento está por trás dele. Máquina não assina. Você assina.

---
## Da Minha Trajetória
**OS TRÊS SLIDES E A PERGUNTA QUE SEMPRE VEM**
Em 2022, na Stanley Black & Decker, apresentei ao board em três slides. Aprendi cedo que a pergunta que vem depois do número não é "esse número está bonito?". É "de onde veio esse número?".
Por isso eu não levava um número sem a definição, a fonte e o limite escritos ao lado. Quando a pergunta vinha - e ela sempre vinha -, a resposta estava no próprio slide, e a reunião seguia para a decisão. Quando não estava, a reunião virava uma caça ao dado, e a confiança do grupo ia embora antes da conclusão.
**Conexão com o estudo:** confiança não nasce do número certo. Nasce de quem consegue explicar o número - fonte, método e limite - em trinta segundos, sem pedir ajuda a ninguêm. E isso a máquina não faz por você.
---
## Caso Ilustrativo (Hipotético)
**O problema:** Uma rede de farmácias implementou um agente para gerar a previsão semanal de demanda por categoria. As previsões vinham impecáveis — gráficos, intervalo de confiança, recomendações de compra. O time de supply adotou.
**O erro:** o agente ignorou o calendário promocional. Para a semana do dia dos pais, a categoria de presentes aparecia em queda — porque o modelo não sabia que existia campanha. A compra foi calculada pela previsão, e a prateleira furou no pico.
**A virada:** a analista responsável rodou o protocolo de verificação: cruzou a previsão com o histórico do mesmo período do ano anterior (que incluía a campanha) e com o calendário de marketing. A divergência apareceu em uma hora. O agente passou a receber o calendário promocional como entrada — e a previsão, a contar.
**A lição:** a máquina prevê com base no que você ensina. Se você não ensina o calendário, ela não adivinha a promoção. Confiança se constrói com entrada verificada, não com saída bonita.
---
## IA em Ação — como a máquina acelera esta etapa
- **Cético de plantão:** peça ao modelo para atacar o seu número: "liste as dez razões pelas quais este resultado pode estar errado." Metade das razões será fraca — a outra metade vale a reunião.
- **Reconciliação entre sistemas:** agentes comparam automaticamente o mesmo indicador em dois sistemas e apontam divergência, definição e janela de tempo.
- **Detector de mudança de resposta:** faça a mesma pergunta em dias diferentes e compare. Se a resposta muda, você encontrou um problema de definição, não de dado.
- **Limite crítico:** a checagem final é humana. A máquina pode acelerar a dúvida; ela não pode carregar a responsabilidade.
---
## Desafio do Analista
**Cenário:** Você vai submeter um número da sua rotina ao protocolo de verificação de dez minutos.
**Sua missão:**
1. Escolha um número que você apresentou ou consumiu na última semana.
2. Rode as quatro checagens (fonte e frescor; definição certificada; amostra manual; cruzamento) e anote o resultado de cada uma.
3. Se alguma falhar, escreva a ação corretiva com dono e prazo.
4. Escreva uma frase para o seu time sobre o que a checagem revelou.
**Checklist:**
- Eu consegui dizer a fonte e a data de carga sem pedir ajuda?
- A amostra manual foi feita de verdade — ou apenas imaginada?
- Se alguma checagem falhou, existe ação com nome e prazo?
- A frase final seria compreensível por alguém de fora da área de dados?
---
## Como responderia?

*Pergunta para você: O que é alucinação analítica — e por que ela é mais perigosa que o absurdo?*

*Pergunta para você: Quais são as quatro checagens do protocolo de verificação de dez minutos?*

*Pergunta para você: Por que "máquina não assina, você assina" muda a sua rotina de trabalho?*

Se a confiança é o ativo, o próximo estudo mostra o que a destrói em escala: o BI slop e a economia da atenção executiva. Confiança sem leitor é confiança guardada em gaveta.

---

## Referências
[1] Precisely + Drexel University LeBow College of Business. *Data Integrity Trends and Insights — 2025 Outlook*. 09/2024. precisely.com.
[2] Knaflic, Cole Nussbaumer. "Data storytelling in the age of AI: what humans still do best". storytelling with data, 23/04/2026.
[3] ThoughtSpot. "ThoughtSpot launches four BI agents that work as a team to deliver modern analytics" (Spotter: "shows every step and returns the same number every time"). 2025.
[4] Relato do autor: apresentação ao board em 2022 (descrito em *Desvendando o Mundo da Análise de Dados*, 2026).
