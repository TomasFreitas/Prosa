# Prosa – documentação de requisitos e modelagem

Plataforma web gratuita de aprendizagem de idiomas, pensada para o cenário de 2011. Este documento reúne as respostas técnicas, as técnicas de requisitos e a especificação do MVP.

## Sumário

1. [Verdadeiro ou Falso sobre Engenharia de Requisitos](#1-verdadeiro-ou-falso-sobre-engenharia-de-requisitos)
2. [Técnicas de elicitação de requisitos](#2-técnicas-de-elicitação-de-requisitos)
3. [Histórias de usuário 3W (rede social)](#3-histórias-de-usuário-3w-rede-social)
4. [História épica](#4-história-épica)
5. [Gold plating](#5-gold-plating)
6. [Qual sistema combina com cada técnica](#6-qual-sistema-combina-com-cada-técnica)
7. [MVP da startup de idiomas em 2011](#7-mvp-da-startup-de-idiomas-em-2011)
8. [Caso de uso detalhado: Duolingo](#8-caso-de-uso-detalhado-duolingo)

---

## 1. Verdadeiro ou Falso sobre Engenharia de Requisitos

Só as afirmações falsas têm justificativa.

**1.1** As atividades de Engenharia de Software (ES) são aplicadas do mesmo jeito em qualquer situação, sem adaptação ao contexto, ao processo, ao projeto, ao produto ou à equipe.

**Falso.** As atividades de ES precisam ser adaptadas. Um sistema bancário crítico pede documentação pesada e revisões formais. Um aplicativo de lançamento rápido pode usar ciclos curtos e documentação enxuta. O tamanho da equipe, o prazo, o risco e o tipo de produto mudam o quanto de cada atividade se faz.

**1.2** Na elicitação e análise de requisitos, a equipe técnica trabalha com o cliente e os usuários finais para descobrir o domínio da aplicação, os serviços que o sistema deve oferecer, o desempenho esperado e as restrições de hardware.

**Verdadeiro.**

**1.3** Quando a equipe reúne os requisitos de vários pontos de vista (usuários, cliente, suporte, gerência), o conjunto resultante é automaticamente consistente e não gera conflitos.

**Falso.** Pontos de vista diferentes quase sempre geram requisitos que se contradizem. O financeiro quer cadastro curto, o marketing quer vinte campos. A consistência não acontece sozinha: a equipe precisa negociar, priorizar e resolver cada conflito antes de seguir.

**1.4** A validação de requisitos confere se os requisitos descrevem o sistema que o cliente realmente quer, e encontrar erros nessa fase reduz o custo de retrabalho.

**Verdadeiro.** Um erro de requisito achado no papel custa pouco. O mesmo erro achado com o sistema pronto obriga a refazer projeto, código e testes.

---

## 2. Técnicas de elicitação de requisitos

| # | Técnica | O que é | Quando usar |
|---|---------|---------|-------------|
| 1 | **Entrevistas** | Conversa direta, individual ou em pequeno grupo, com perguntas preparadas. Pode ser fechada (roteiro fixo) ou aberta (conversa guiada). | Entender o negócio e as necessidades de cada pessoa-chave. |
| 2 | **Questionários** | Perguntas escritas enviadas a muita gente, com respostas padronizadas. | Muitos usuários espalhados, quando é preciso números e não detalhes. |
| 3 | **Observação** | A equipe acompanha os usuários trabalhando, no ambiente real, e anota o que eles fazem de fato. | O usuário não sabe explicar o que faz, ou o processo real difere do oficial. |
| 4 | **Workshops / JAD** (Joint Application Development) | Reunião estruturada com clientes, usuários e equipe técnica juntos, com facilitador, para definir requisitos e decidir na hora. | Muitos interessados com opiniões diferentes e prazo curto para acordar o escopo. |
| 5 | **Prototipação** | Constrói-se uma versão simples (papel, telas ou código) para o usuário testar e reagir. | Requisitos vagos ou telas complexas: o usuário diz melhor o que quer ao ver algo. |
| 6 | **Análise de documentos** | Leitura de manuais, formulários, relatórios e sistemas legados. | Existe um sistema ou processo anterior com regras escondidas. |
| 7 | **Brainstorming** | Rodada livre de ideias, sem críticas no início, seguida de agrupamento e votação. | Início do projeto, para gerar muitas possibilidades. |

---

## 3. Histórias de usuário 3W (rede social)

Formato: **Como** [quem], **eu quero** [o quê], **para que** [por quê]. Sistema escolhido: Instagram.

### Usuário comum

1. **Como** usuário comum, **eu quero** publicar uma foto com legenda e filtro, **para que** meus amigos vejam o que estou vivendo de forma bonita e rápida.
2. **Como** usuário comum, **eu quero** curtir e comentar as fotos de quem eu sigo, **para que** eu mantenha contato e mostre interesse sem precisar mandar mensagem.
3. **Como** usuário comum, **eu quero** definir minha conta como privada e aprovar quem me segue, **para que** só pessoas que eu conheço vejam minhas fotos.

### Criador de conteúdo

4. **Como** criador de conteúdo, **eu quero** ver estatísticas de alcance e engajamento de cada publicação, **para que** eu descubra que tipo de conteúdo funciona e planeje as próximas postagens.
5. **Como** criador de conteúdo, **eu quero** agendar publicações para um dia e horário específicos, **para que** meu conteúdo saia quando minha audiência está mais ativa, sem eu estar online.

### Moderador (bônus)

6. **Como** moderador, **eu quero** receber uma fila de publicações denunciadas ordenada por gravidade, **para que** eu trate primeiro os casos mais urgentes e mantenha a comunidade segura.

---

## 4. História épica

**Sistema escolhido:** aplicativo de entrega de comida (delivery).

> **Épica:** Como **cliente com fome**, **eu quero** pedir comida de um restaurante, pagar pelo aplicativo e acompanhar o pedido até chegar na minha porta, **para que** eu receba a refeição sem precisar ligar para o restaurante nem ficar na dúvida sobre o atraso.

**Por que é uma épica:** é grande demais para uma única entrega. Cobre várias telas, vários atores (cliente, restaurante, entregador) e precisa ser quebrada em histórias menores.

**Histórias que compõem a épica**

| Ordem | História |
|-------|----------|
| 1 | Como cliente, quero buscar restaurantes perto de mim, para escolher onde pedir. |
| 2 | Como cliente, quero montar meu carrinho com os itens do cardápio, para fechar o pedido. |
| 3 | Como cliente, quero pagar com cartão ou dinheiro na entrega, para finalizar sem complicação. |
| 4 | Como restaurante, quero receber e confirmar o pedido, para começar o preparo. |
| 5 | Como cliente, quero ver no mapa onde está o entregador, para saber quanto falta. |
| 6 | Como cliente, quero avaliar o pedido, para ajudar outros clientes a escolher. |

**Critérios de aceite da épica**

- O cliente consegue concluir um pedido em até cinco toques depois de escolher o restaurante.
- O restaurante vê o pedido em até 10 segundos depois do pagamento.
- O cliente recebe aviso a cada mudança de status (confirmado, em preparo, saiu para entrega, entregue).
- Se o restaurante recusar o pedido, o valor é devolvido e o cliente é avisado.

---

## 5. Gold plating

**Conceito.** Gold plating (banhar a peça em ouro) é acrescentar ao produto funcionalidades ou acabamentos que **ninguém pediu** e que o cliente não precisa, normalmente porque a equipe acha que "vai ficar legal". Isso gasta tempo e dinheiro, aumenta a chance de bugs, amplia a manutenção e atrasa o que realmente importa. Os requisitos aprovados definem o escopo. O que passa deles sem acordo é gold plating, mesmo com boa intenção.

**Exemplo realista.** O cliente pediu uma tela de relatório de vendas com filtro por mês e botão para exportar em PDF. Uma desenvolvedora, por conta própria, acrescenta gráficos animados em 3D, cinco temas de cores e um modo de apresentação em tela cheia. O relatório atrasa duas semanas, o sistema fica lento em computadores antigos, e o cliente só usava o filtro e o PDF. O trabalho extra não gerou valor, e os testes e a manutenção ainda passam a cobrir tudo que ninguém pediu.

**Como evitar:** rastrear cada funcionalidade até um requisito aprovado, revisar o escopo com o cliente e deixar ideias novas para uma lista separada, que o cliente decide priorizar.

---

## 6. Qual sistema combina com cada técnica

### (1) Histórias de usuário → aplicativo de delivery de comida

O produto tem muitos tipos de usuário (cliente, restaurante, entregador), muda rápido conforme o mercado e é entregue em ciclos curtos. As histórias são curtas, fáceis de priorizar e de conversar com quem não é técnico, o que ajuda a reavaliar o que entra em cada ciclo.

### (2) Casos de uso → sistema de caixa eletrônico (banco)

O comportamento é bem definido e crítico: há regras rígidas (saldo, limite, senha), fluxos alternativos e exceções (cartão retido, falta de dinheiro, queda de rede). O caso de uso descreve passo a passo o que acontece em cada caminho, e isso interessa para testes, auditoria e contratos.

### (3) MVP → startup de aprendizagem de idiomas

Há muita incerteza: ninguém sabe ainda se as pessoas vão estudar de graça pelo navegador, quanto tempo ficam, o que as faz voltar. Um MVP testa essas hipóteses com o mínimo de investimento (veja a seção 7).

---

## 7. MVP da startup de idiomas em 2011

**Hipótese.** Adultos que querem aprender inglês, espanhol ou francês aceitam estudar pelo navegador, de graça, em sessões curtas, desde que aprendam frases que dá para usar de verdade e vejam o próprio avanço.

### Funcionalidades essenciais (o que entra)

| Funcionalidade | Por que entra |
|----------------|---------------|
| Escolha do idioma base e do idioma de destino | Sem isso não há curso. |
| Perfil simples (só o nome) | Guardar o progresso sem exigir cadastro longo. |
| Cenas do dia a dia, cada uma com três etapas: assistir, treinar e conversar | O aluno aprende frases em contexto e sempre sabe qual é o próximo passo. |
| Conversa em formato de chat, com dica ao tocar numa palavra | Ensina antes de cobrar: o aluno não precisa saber nada antes. |
| Exercícios que mudam conforme o domínio da frase (reconhecer, completar, montar, ouvir, escrever) | A dificuldade sobe aos poucos, no ritmo de cada pessoa. |
| Verificação imediata, com a resposta certa quando erra; a frase errada volta mais fácil | É a base do aprendizado e da repetição, sem punir o aluno. |
| Nível de domínio por frase e Caderno com revisão espaçada | Faz o aluno lembrar de verdade, revisando na hora certa. |
| Passaporte com carimbos e sequência de dias | Motivação mínima para concluir cenas e voltar no dia seguinte. |
| Resumo do treino com acertos e evolução das frases | Fecha o ciclo e leva o usuário ao próximo passo. |
| Salvamento do progresso | O aluno volta e continua de onde parou. |

### Fica de fora (de propósito)

Contas com e-mail e senha, servidor e banco de dados, reconhecimento de voz (falar no microfone), ranking e redes sociais, anúncios ou pagamento, aplicativo nativo para celular, e mais conteúdo além de 3 cenas por idioma.

### Hardware e sistema operacional alvo (2011)

| Item | Alvo |
|------|------|
| Computador | PC ou notebook comum: processador dual-core (como Core 2 Duo), 2 GB de RAM |
| Sistema operacional | Windows 7 e Windows XP (maioria do mercado), Mac OS X 10.6 e Ubuntu como secundários |
| Navegador | Internet Explorer 9, Firefox 4/5, Chrome 11/12, Safari 5 |
| Tela | Pelo menos 1024 × 768 |
| Conexão | Banda larga de 1 a 2 Mbps (as páginas precisam ser leves) |
| Celular | Acesso secundário: iPhone (iOS 4) e Android 2.3 pelo navegador, sem aplicativo nativo |

### Como o protótipo atende ao MVP

- **Só HTML, CSS e JavaScript puro.** Nada de bibliotecas externas: o download total tem poucas dezenas de KB, o que cabe numa banda larga de 2011.
- **Sem servidor.** O progresso fica no `localStorage` do navegador (HTML5, disponível no IE8+, Firefox 3.5+, Chrome 4+ e Safari 4+), em formato JSON.
- **Tem as telas do MVP:** início, perfil e idiomas, destinos (cenas), página da cena, etapas Assistir, Treinar e Conversar em tela cheia, Caderno, progresso com passaporte e resumo do treino.
- **Verificação imediata** com cinco tipos de exercício (reconhecer, completar, montar, ouvir e escrever), barra de progresso, nível de domínio por frase, revisão espaçada e sequência de dias, como definido acima.
- **Áudio opcional:** a pronúncia usa a voz do navegador quando existe. Sem ela, os botões de áudio somem, o exercício de ouvir é trocado por outro e o resto funciona igual.
- **Roda direto do disco.** Basta abrir o `index.html`, o que facilita demonstrar para investidores e testar com usuários antes de investir em servidor.
- **Layout adaptável:** menu lateral no computador e abas na parte de baixo no celular.
- **O que ele mede:** a taxa de conclusão das etapas de cada cena, a taxa de acerto e a evolução do domínio das frases, que são os dados para validar a hipótese.
- **Observação:** o visual e alguns recursos do protótipo usam navegadores atuais. O que segue o cenário de 2011 é a arquitetura: sem servidor, sem dependências e com dados locais.

---

## 8. Caso de uso detalhado: Duolingo

**Nome:** UC-01 – Realizar uma lição

| Campo | Descrição |
|-------|-----------|
| **Ator principal** | Aluno (usuário cadastrado e logado) |
| **Atores secundários** | Sistema de contas (login), serviço de armazenamento do progresso |
| **Resumo / objetivo** | O aluno escolhe uma lição de um curso, responde a uma série de exercícios, recebe correção imediata e termina com a pontuação registrada no seu progresso. |
| **Prioridade** | Alta (é a função central do produto) |
| **Pré-condições** | 1. O aluno está autenticado. <br>2. O aluno já escolheu um idioma de destino. <br>3. Existe ao menos uma lição liberada. <br>4. O dispositivo tem conexão com a internet. |
| **Pós-condições (sucesso)** | A lição fica marcada como concluída; o XP e a sequência de dias são atualizados; o progresso está salvo no servidor. |
| **Pós-condições (falha)** | Nenhum XP é registrado e a lição continua disponível para nova tentativa. |

### Fluxo principal

1. O aluno abre a tela inicial do curso.
2. O sistema mostra o caminho de lições do idioma, destacando a próxima lição liberada.
3. O aluno seleciona a lição.
4. O sistema carrega a lição e exibe o primeiro exercício, com a barra de progresso zerada.
5. O aluno responde ao exercício (traduz uma frase, escolhe uma opção, completa uma lacuna ou fala em voz alta).
6. O aluno aciona **Verificar**.
7. O sistema compara a resposta com as respostas aceitas.
8. O sistema indica se a resposta está correta, mostra a resposta certa quando houver erro e atualiza a barra de progresso.
9. O aluno aciona **Continuar**.
10. O sistema repete os passos 5 a 9 até o último exercício. Exercícios errados voltam ao fim da fila para nova tentativa.
11. O sistema calcula a taxa de acerto e o XP da lição.
12. O sistema grava o resultado no progresso do aluno e atualiza a sequência de dias.
13. O sistema exibe a tela de resumo com XP, taxa de acerto e a opção de seguir para a próxima lição.
14. O aluno escolhe **Continuar** e o caso de uso termina.

### Fluxos alternativos

**A1 – O aluno sai no meio da lição (passo 5):**
1. O aluno toca no botão de fechar.
2. O sistema pergunta se ele quer realmente sair e avisa que o progresso da lição será perdido.
3. Se confirmar, o sistema volta à tela do curso e a lição fica como estava; se cancelar, volta ao passo 5.

**A2 – O aluno pede uma dica (passo 5):**
1. O aluno toca em uma palavra do enunciado.
2. O sistema mostra a tradução da palavra.
3. O fluxo volta ao passo 5.

**A3 – O aluno erra o exercício (passo 8):**
1. O sistema marca a resposta como incorreta e exibe a resposta certa.
2. O sistema desconta uma vida do aluno.
3. O exercício é colocado de volta no fim da fila e o fluxo segue no passo 9.

**A4 – O aluno repete uma lição já concluída (passo 3):**
1. O sistema avisa que é uma prática de revisão.
2. O fluxo segue normalmente, e o XP da revisão é menor.

**A5 – Aluno sem microfone, em exercício de fala (passo 5):**
1. O sistema oferece **Não posso falar agora**.
2. O sistema pula o exercício sem penalizar e segue no passo 9.

### Fluxos de exceção

**E1 – Perda de conexão durante a lição:**
1. O sistema detecta a queda.
2. O sistema mantém na tela as respostas já dadas e avisa que está sem conexão.
3. Quando a conexão volta, o sistema envia o resultado. Se não voltar, a lição não é registrada e o aluno pode refazê-la depois.

**E2 – Acabaram as vidas (passo 8):**
1. O sistema encerra a lição e informa que as vidas acabaram.
2. O sistema oferece esperar a recarga ou praticar uma lição de revisão para ganhar vidas.
3. O caso de uso termina sem XP.

**E3 – Sessão expirada (passo 12):**
1. O sistema pede que o aluno entre de novo.
2. Depois do login, o sistema reenvia o resultado e retoma o passo 12.

**E4 – Falha ao gravar o progresso (passo 12):**
1. O sistema tenta gravar novamente por até três vezes.
2. Se continuar falhando, mostra o resumo e avisa que o resultado será sincronizado depois; o resultado fica guardado no dispositivo até a sincronização.

### Regras de negócio relacionadas

- **RN1:** cada acerto vale XP; lição sem erros recebe bônus.
- **RN2:** a sequência de dias só aumenta uma vez por dia, quando há ao menos uma lição concluída.
- **RN3:** a próxima lição só é liberada quando a anterior é concluída.
