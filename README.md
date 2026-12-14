<div align="center">

# 💬 Prosa

**Aprenda idiomas conversando, em cenas do dia a dia.**

[![Abrir agora](https://img.shields.io/badge/▶_ABRIR_AGORA-no_navegador-eb559b?style=for-the-badge)](https://tomasfreitas.github.io/prosa-2011/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

[![Tela inicial](docs/screenshots/inicio.png)](https://tomasfreitas.github.io/prosa-2011/)

</div>

Plataforma web gratuita para aprender idiomas na prática, pensada para o cenário de **2011**: antes dos aplicativos de idiomas no celular, com PC, navegador e banda larga como único caminho.

Este repositório tem o **MVP funcional** (protótipo navegável) e a **documentação** de requisitos e modelagem.

## O conceito do MVP

**Hipótese:** adultos aceitam aprender inglês, espanhol ou francês estudando de graça, pelo navegador, em sessões de poucos minutos, desde que aprendam frases que dá para usar de verdade e vejam o próprio avanço.

O aprendizado gira em torno de **cenas do dia a dia** (pedir um café, se apresentar, perguntar um caminho), e não de uma trilha de lições. Cada cena tem três etapas:

1. **Assistir:** a conversa aparece frase por frase, como um chat. Toque em qualquer palavra sublinhada para ver o significado, ouça a pronúncia e (se quiser) mostre a tradução.
2. **Treinar:** exercícios sobre as frases da cena. O tipo muda conforme o domínio da frase: reconhecer, completar, montar, ouvir e escrever. Errou? A frase volta mais fácil, sem perder nada.
3. **Conversar:** você faz o seu papel na cena, escolhendo o que dizer a cada vez.

Outras ideias do produto:

- **Sem punição:** não há vidas nem bloqueios. O avanço aparece no **domínio de cada frase (níveis de 0 a 5)**.
- **Caderno com revisão espaçada:** quanto maior o nível, mais tempo até a frase pedir revisão (0, 1, 2, 4, 7 e 14 dias). O que você erra volta logo.
- **Passaporte:** quem assiste, treina e conversa numa cena ganha o carimbo dela.
- Perfil simples (só o nome), três idiomas de destino e sequência de dias estudados.

Não tem servidor, login nem bibliotecas externas. É HTML, CSS e JavaScript puro, com os dados em `localStorage`. A pronúncia usa a voz do próprio navegador, quando existe; se não existir, os botões de áudio somem e os exercícios de ouvir são trocados por outros.

> O protótipo usa recursos de navegadores atuais (CSS moderno, por exemplo). O que vem de 2011 é a arquitetura: tudo roda no navegador, sem servidor e sem dependências.

## Como rodar

**Jeito mais simples:** abra o arquivo `index.html` com dois cliques no navegador.

**Com servidor local** (opcional):

```bash
# com Python 3
python -m http.server 8000
# depois acesse http://localhost:8000
```

## Estrutura de pastas

```
prosa-2011/
├── img/logo.svg          # logo da marca
├── index.html            # esqueleto da página
├── css/
│   ├── base.css          # cores, tipografia e estrutura geral
│   ├── componentes.css   # botões, menu, avisos, janelas
│   ├── telas.css         # página inicial, destinos, cena, caderno, progresso
│   └── palco.css         # tela cheia das etapas: exercícios, chat, resumo
├── js/
│   ├── util.js           # funções de apoio (texto, datas, sorteio)
│   ├── icones.js         # ícones em SVG
│   ├── dados.js          # conteúdo: idiomas, cenas e diálogos (JSON)
│   ├── armazenamento.js  # localStorage e perfis
│   ├── voz.js            # pronúncia (voz do navegador)
│   ├── dominio.js        # níveis, revisão espaçada, carimbos, estatísticas
│   ├── exercicios.js     # geração e correção dos exercícios
│   ├── ui.js             # avisos, janelas e o palco em tela cheia
│   ├── sessao.js         # sessão de treino e revisão
│   ├── conversa.js       # etapas Assistir e Conversar
│   ├── telas.js          # telas do aplicativo
│   └── app.js            # rotas e eventos
├── docs/
│   └── documentacao.md   # requisitos, histórias de usuário, MVP e caso de uso
└── README.md
```

## Dados salvos (JSON no localStorage)

Tudo fica no navegador, na chave `linguaLivre2011`. Para ver o conteúdo, abra o menu do perfil e escolha **Ver meus dados (JSON)**.

```json
{
  "versao": 3,
  "perfilAtual": "p1700000000000",
  "perfis": {
    "p1700000000000": {
      "id": "p1700000000000",
      "nome": "Marina",
      "base": "pt",
      "destino": "en",
      "criadoEm": "2011-06-20",
      "config": { "traducao": true, "voz": true },
      "dias": { "2011-06-20": 5, "2011-06-21": 3 },
      "progresso": {
        "pt-en": {
          "cenas": {
            "cafe": { "assistida": true, "treinos": 2, "conversas": 1, "carimbo": "2011-06-21" }
          },
          "frases": {
            "cafe:0": { "nivel": 3, "prox": "2011-06-25", "vezes": 4, "erros": 1 }
          }
        }
      }
    }
  }
}
```

| Campo | Significado |
|-------|-------------|
| `perfilAtual` | id do perfil em uso |
| `perfis` | todos os perfis criados neste navegador |
| `base` / `destino` | idioma que a pessoa fala / idioma que aprende |
| `config` | preferências: mostrar traduções e tocar pronúncia |
| `dias` | dias em que houve estudo, com a quantidade de atividades (base da sequência) |
| `progresso` | um bloco por par de idiomas (`pt-en`, `pt-es`, `pt-fr`) |
| `cenas` | por cena: se foi assistida, quantos treinos e conversas, e a data do carimbo |
| `frases` | por frase (`cena:posição`): nível de domínio (0 a 5), próxima revisão, vezes treinada e erros |

O conteúdo está em `js/dados.js`, também em JSON. Para adicionar uma cena, inclua um item em `cenas` e um diálogo para cada idioma em `linhas` (falas, com o papel de quem fala, e o glossário de palavras). Os exercícios são montados na hora por `js/exercicios.js`.

Versões antigas dos dados (anteriores ao formato 3) são lidas e migradas: nomes e idiomas dos perfis são mantidos e o progresso recomeça.

## Documentação de apoio

Em [`docs/documentacao.md`](docs/documentacao.md):

1. Verdadeiro ou Falso sobre Engenharia de Requisitos
2. Técnicas de elicitação de requisitos
3. Histórias de usuário 3W (rede social)
4. História épica
5. Gold plating
6. Qual sistema combina com cada técnica (histórias de usuário, casos de uso, MVP)
7. Definição do MVP de 2011 (funcionalidades, hardware e sistema alvo)
8. Caso de uso detalhado do Duolingo

## Git e GitHub

Dentro da pasta do projeto:

```bash
git init -b main
git add .gitignore README.md
git commit -m "estrutura inicial e readme"

git add index.html css js
git commit -m "protótipo web com cenas, treino e caderno"

git add docs
git commit -m "documentação de requisitos e modelagem"
```

Enviar para o GitHub (troque `SEU-USUARIO`):

```bash
git remote add origin https://github.com/SEU-USUARIO/prosa-2011.git
git push -u origin main
```

Ou, com o GitHub CLI, criando o repositório e enviando de uma vez:

```bash
gh repo create prosa-2011 --public --source=. --remote=origin --push
```

Publicar no GitHub Pages:

```bash
gh api -X POST repos/SEU-USUARIO/prosa-2011/pages -f "source[branch]=main" -f "source[path]=/"
```

Sem o CLI: no repositório, abra **Settings → Pages**, em *Build and deployment* escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve. Em um ou dois minutos o site fica em:

```
https://SEU-USUARIO.github.io/prosa-2011/
```

Para atualizar depois:

```bash
git add .
git commit -m "ajusta cenas"
git push
```
