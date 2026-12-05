# Capítulo 3 — Do tirador de pedido ao auditor de máquinas
**Se a máquina produz, o que sobra para você?**
**OBJETIVO:** mapear, tarefa por tarefa, o que a máquina já absorveu do trabalho de BI e o que ela apenas pressupõe — e aprender o fluxo de quatro portas que permite orquestrar sem terceirizar o seu julgamento.
---
## O profissional que virou botão
### Se a máquina aperta o botão melhor, o que aconteceu com o trabalho que havia por trás dele?
Durante anos, existiu — e em muitas empresas ainda existe — um personagem silencioso na sala de reuniões. Não é o analista que decide. É o analista que **busca**: "me traz o dado de vendas do mês", "atualiza o relatório até amanhã", "junta essas três planilhas". Ele é competente, rápido, conhece os atalhos do Excel de cor. E, sem culpa nenhuma, virou o tirador de pedido do título — e, na mesa de reunião, um botão com crachá. A máquina aperta esse botão melhor. Mais rápido, sem reclamar, de madrugada, em qualquer país, a qualquer hora. E agora a parte que ninguém conta: quando o botão sai de cena, descobre-se algo constrangedor — o trabalho não desapareceu. Ele **mudou de endereço**. Alguém precisa conferir se o número está certo, se a métrica significa a mesma coisa, se a recomendação faz sentido. Esse alguém, em 2026, é você. Ou deveria ser.

A resposta curta para a pergunta que abre o estudo: o trabalho de produzir foi para a máquina, e o trabalho de responder pelo que foi produzido ficou na sua mesa — normalmente sem ser convidado, e sem aumento de salário à altura. É aí que este estudo entra.
---
## O que a máquina absorveu (e vai absorver)
### Quais tarefas já foram entregues à automação — e o que elas têm em comum?
Sejamos honestos, sem drama. Montar relatório estático é tarefa entregue: painel fixo, dados atualizados, distribuição por e-mail — a máquina faz melhor e não esquece. Limpar e consolidar na mão também: juntar cinco planilhas em uma, tirar duplicata, ajustar formato. O Power Query já fazia isso; o agente faz por comando de voz. Responder pedido repetitivo — puxar o número que todo mundo sabe onde está, mas ninguém quer ir buscar — é a terceira. E descrever o que aconteceu ("vendas caíram 12% no trimestre") é a quarta: isso é leitura de dado, não análise. Repare no padrão: tudo o que é previsível, repetitivo e sem julgamento. É justamente a zona de conforto de muitos currículos — inclusive, durante muitos anos, a minha.

E o padrão tem uma consequência prática. Se essas quatro tarefas são a maior parte da sua semana, você não está em risco por ser ruim no que faz: está em risco por ser **bom no que a máquina faz de graça.** A pergunta honesta não é "a IA vai me substituir?" — é "quanto da minha semana eu entregaria para um agente hoje, e o que faria com o tempo que sobraria?"
---
## O que a máquina ainda não faz
### Se a produção foi absorvida, quais tarefas foram valorizadas?
E aqui a maré vira. Auditar — decidir se um número merece confiança antes de virar decisão — não foi absorvido: foi valorizado. Exige saber onde o dado pode estar errado, e suspeitar dele. Governar, que é garantir que "receita" signifique a mesma coisa em três plantas, dois canais e quatro países, também não: isso é arquitetura de significado, não de consulta. Decidir o que importa, num mundo onde qualquer um gera cinquenta gráficos por dia, é o produto mais escasso do mercado — a síntese, o que olhar primeiro e o que ignorar. E responder pelo resultado, quando o número decide uma campanha, um bônus ou uma demissão, continua sendo assunto de gente: máquina não assina.
Tem um dado que resume essa nova divisão do trabalho melhor do que qualquer argumento. Como vimos no Estudo 2, o Google revelou que 75% de todo o seu código novo é gerado por IA — **e aprovado por engenheiros.** A máquina produz; o humano aprova. O papel mudou de mão, não desapareceu. E tem um segundo dado, vindo do outro lado da mesa: o estudo do MIT que citamos no Estudo 1 — 95% dos pilotos corporativos sem retorno mensurável — tem uma causa principal que não é o modelo. É integração, fluxo e qualidade de dados. Some os dois números e você tem o mapa da sua oportunidade: a produção está sendo automatizada; a confiança, não.

---
## Como orquestrar sem terceirizar o julgamento
### Como mandar na máquina sem entregar a ela o seu julgamento?
Orquestrar não é "delegar e torcer". É um fluxo com quatro portas, e você fica na última. A primeira porta é **delegar com clareza**: a máquina recebe a tarefa, não a decisão. "Cruze estas duas tabelas, compare com o critério X e me devolva as divergências" — não "analisa isso para mim". A segunda é a **entrada verificada**: tudo que a máquina usa como base passa pelo seu crivo — o calendário promocional, a definição da métrica, a regra de exclusão. Base errada escala o erro. A terceira é a **trava de segurança**: a máquina não publica, não envia, não decide sozinha; ela propõe, você aprova. O produto disso já existe no mercado — o que a ThoughtSpot chama de "retornar o mesmo número toda vez" é exatamente essa trava. A quarta é a **checagem de saída**: o protocolo de verificação de dez minutos, que veremos em detalhes no Estudo 7, roda antes de qualquer número entrar em reunião. Sem exceção para o que veio da máquina.

O que separa quem orquestra de quem é orquestrado é a quarta porta. Qualquer um delega; quase ninguém confere a saída. E é justamente a saída que a diretoria vê.
---
## A aritmética dos assentos — a parte que ninguém conta
### Se as vagas de auditoria crescem, por que elas não substituem as de produção?
Aqui a honestidade precisa ser completa. Se a produção encolhe, as vagas de auditoria e governança crescem — **mas são menos vagas do que as de de produção.** A máquina produz em escala; aprovar exige gente, e gente custa. O jogo, portanto, não é "continuar produzindo": é subir na escada — de produtor a revisor, de revisor a governante, de governante a tradutor. E a base da escada pede atenção. O júnior que aprendia produzindo — montando relatório, errando, conferindo — perdeu o degrau mais baixo. A automação começa exatamente por ali. Quem está começando precisa saber disso cedo: o atalho agora é entrar pela **auditoria** (conferir o que a máquina fez) e pela **tradução** (explicar o que a máquina devolveu), não pela produção.

Um caso real de 2026 mostra o mecanismo com clareza cruel. A Klarna, empresa de pagamentos sueca, contou em público que estava encolhendo — de 7.400 pessoas no pico para cerca de 3.000 — e que a IA respondia 70% das conversas de atendimento. A receita havia dobrado com metade das pessoas. Só que a jornalista Karen Hao, que cobriu o caso, acrescentou a parte que a manchete não conta: parte do corte não aconteceu porque o modelo era capaz, mas porque o modelo era **bom o suficiente** — e alguém, numa sala, decidiu que isso bastava. Cortar por capacidade e cortar por decisão são coisas diferentes, e a diferença está no seu currículo. Os números do caso ajudam a dimensionar: a empresa dobrou a receita com metade das pessoas, sem demissão em massa — a saída foi por atrito natural, de 10% a 15% ao ano. Ou seja: a transformação aconteceu, mas aconteceu por **escolha de ritmo**, não por avalanche. É a diferença entre a empresa que corta porque pode e a que corta porque o modelo já faz — e a segunda costuma manter, de pé, a camada que confere.
---
## A prova de que o conhecimento não se terceiriza
### O que acontece com a empresa que corta a camada que confere?
Um argumento costuma aparecer numa conversa de corredor: "se a IA faz, então não precisa mais de ninguém para isso". A realidade derruba essa tese de forma quase cômica. A Gartner, em 2026, projetou que até 2029, **30% dos funcionários demitidos por substituição por IA precisarão ser recontratados** — muitos a custo maior. E a mesma Gartner, em previsão de 2024, estimou que, até 2026, 20% das organizações usariam IA para achatar a estrutura organizacional — eliminando mais da metade das posições atuais de gerência média. A conta não fecha, e você sabe por quê. Quando a camada que traduz, confere e conecta é cortada, a empresa descobre — no primeiro resultado errado, na primeira reunião em que ninguém sabe explicar o número — que aquela camada não era overhead. Era o sistema de freios.

O caso de abertura deste livro — aquela cena composta do Estudo 1 — cabe aqui como luva: doze pessoas demitidas, uma vaga aberta por noventa dias. O mercado não está eliminando a função de julgar. Está **leiloando** ela. E leilão, diferente de demissão, tem a gentileza de avisar o preço antes.
---
Se este estudo descreveu o que a máquina faz, o próximo é sobre o que ela pressupõe: os fundamentos técnicos que nenhum prompt escreve por você. A resposta curta para a pergunta que você provavelmente está fazendo agora — *quais fundamentos?* — vem no Estudo 4.

## O auto-teste do auditor

### Como saber, hoje, se você já é auditor — ou ainda é botão?

Cinco perguntas, respondidas com honestidade, dizem em que degrau você está. Um: quando a máquina te devolve um número, qual é a primeira coisa que você confere? Dois: você consegue explicar, em duas frases, de onde veio o número que vai para a diretoria? Três: quem é o dono da métrica que você mais usa — e você já conversou com ele? Quatro: na última reunião em que dois números discordaram, quanto tempo levou para descobrir por quê? Cinco: se amanhã a sua equipe inteira perdesse acesso à ferramenta de IA, o que pararia de funcionar?

Se a resposta à primeira for "nada, confio", você é botão. Se for "a definição e a fonte", você é auditor. A boa notícia é que auditoria não é dom: é hábito, e hábito se instala em uma semana. A má notícia é que o mercado já está medindo isso — a vaga de noventa dias do Estudo 1 pedia, nas entrelinhas, exatamente as respostas dessas cinco perguntas.

## Da Minha Trajetória
**O DIA EM QUE EU VI A MÁQUINA ERRAR — E APRENDER COM ISSO**
Já aconteceu comigo, e não faz muito tempo. Pedi a um assistente de IA que gerasse uma consulta SQL para cruzar duas tabelas do meu próprio projeto. Ele entregou em segundos, com uma elegância que me irritou. Rodei. Rodou errado.
Não era erro de sintaxe. Era erro de **significado**: ele juntou as tabelas pela coluna errada de produto, e os números vieram plausíveis — o que é o tipo de erro mais perigoso que existe. Se eu não tivesse passado anos "na raça", montando consulta na unha em 2013, teria entregado aquele resultado sem checar. E ele teria ido parar numa reunião.
**Conexão com o estudo:** a máquina erra bem. Erra de forma confiante, rápida e apresentável. O antídoto não é desconfiar dela sempre — é saber, com precisão, **onde ela errou.**
---
## Caso Ilustrativo (Hipotético)
**O problema:** Uma fabricante de bens de consumo implementou relatórios automáticos gerados por linguagem natural: o diretor digita "qual foi a margem do trimestre?" e recebe a resposta em segundos. A diretoria adora.
**O erro:** A mesma pergunta, feita em dias diferentes, gerou números diferentes. Ninguém sabia por quê. O sistema escolhia, a cada pergunta, uma entre três definições de margem possíveis — bruta, líquida e com rateio. A reunião de resultado virou um debate sobre qual porcentagem era a "certa".
**A virada:** O time de dados criou uma camada semântica com uma única definição certificada de margem, aprovada pelo financeiro, e a conectou ao gerador de relatórios. A partir daí, a mesma pergunta passou a devolver o mesmo número — sempre, com a mesma regra, auditável.
**A lição:** quando qualquer um pergunta, alguém precisa ter definido o que a resposta significa. Esse alguém é o profissional de BI. Esse trabalho tem nome: camada semântica. E ele é o assunto de um capítulo inteiro deste livro.
---
## IA em Ação — como a máquina acelera esta etapa
- Agentes de BI: plataformas como ThoughtSpot e Microsoft Fabric já oferecem agentes que consultam modelos semânticos e respondem em linguagem natural. A ThoughtSpot vende seu analista de IA, o Spotter, com uma promessa de fornecedor: responde sobre dados governados e "retorna o mesmo número toda vez" — mostrando cada passo do raciocínio. É marketing, sim — mas é o marketing que o mercado está comprando.
- Agentes que constroem: o Power BI de 2025/2026 permite que agentes de IA construam e refinem modelos semânticos e relatórios por prompt. A modelagem continua sendo sua; a digitação, não.
- Protocolos de contexto: o MCP (Model Context Protocol) permite que agentes consultem suas métricas governadas fora da plataforma de BI — dentro do ChatGPT, do Claude, do ambiente de trabalho. A camada semântica sai do servidor e vai para a boca do agente.
- Limite crítico: toda essa automação pressupõe uma coisa que a máquina não cria: **definições corretas e certificadas.** Sem isso, você automatizou o erro.
---
## Desafio do Analista
**Cenário:** Você vai mapear a nova divisão do trabalho na sua própria equipe.
**Sua missão:**
1. Liste as dez tarefas mais frequentes do seu time nas últimas duas semanas.
2. Classifique cada uma em: "a máquina já absorve", "absorve com supervisão", "só humano faz".
3. Para a coluna "só humano faz", escreva o que seria necessário para treinar outra pessoa a fazê-la.
4. Escreva uma frase: "daqui a seis meses, nossa equipe deve ser reconhecida por ______".
**Checklist:**
- A coluna "só humano faz" inclui auditoria e governança — ou só tarefas que ninguém quis automatizar?
- Eu sei dizer onde a máquina erra no meu próprio trabalho?
- A frase de reconhecimento descreve um resultado de negócio, não uma tarefa?
---
## Como responderia?
*Pergunta para você: Qual é a diferença entre a tarefa que a máquina absorveu e a tarefa que ela apenas pressupõe?*
*Pergunta para você: Por que as vagas de auditoria e governança não preenchem o espaço das vagas de produção — e o que isso significa para quem está começando?*
*Pergunta para você: Quais são as quatro portas do fluxo de orquestração — e qual delas você costuma deixar aberta?*
---
## Referências
[1] Google / Sundar Pichai. "Google CEO says 75% of the company's code is AI-generated". Business Insider, 04/2026.
[2] MIT (iniciativa NANDA). *The GenAI Divide: State of AI in Business 2025*. 08/2025. Cobertura: Fortune, 18/08/2025.
[3] Gartner. "Gartner identifies 4 shifts shaping the future of work" (previsão: até 2029, 30% dos demitidos por substituição por IA serão recontratados). Press release, 09/2026.
[4] Gartner. "Gartner unveils top predictions for IT organizations and users in 2025 and beyond" (20% das organizações achatarão a estrutura até 2026). Press release, 10/2024.
[5] ThoughtSpot. "ThoughtSpot launches four BI agents that work as a team to deliver modern analytics". 2025.
[6] Microsoft. "Building in the Agentic Era with Power BI and Fabric" (Agent Skills para Power BI; Power BI Modeling MCP). 2026.
[7] Hao, Karen. Caso Klarna (7.400 para ~3.000 pessoas; IA em 70% do atendimento; cortes por decisão, não só por capacidade). The Diary of a CEO, 26/03/2026. youtube.com/watch?v=Cn8HBj8QAbk.
