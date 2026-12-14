/*
 * Conteúdo do curso, em estrutura JSON (aqui dentro de um .js para abrir direto do disco, sem servidor).
 *
 * idiomas : idiomas de destino disponíveis
 * cenas   : situações do dia a dia (texto em português, igual para todos os idiomas)
 * linhas  : por idioma e por cena, o diálogo e o glossário
 *
 *   linhas[idioma][cena].falas     = [ [quem, frase no idioma, tradução], ... ]
 *                                     quem: "o" = outra pessoa, "v" = você
 *   linhas[idioma][cena].glossario = [ [palavra ou expressão, significado], ... ]
 *
 * "{nome}" é trocado pelo nome do perfil na hora de mostrar.
 * Cada fala vira uma "frase" que entra no Caderno e na revisão espaçada.
 */
window.LL = window.LL || {};

LL.dados = {
  idiomas: [
    { codigo: 'en', nome: 'Inglês', sigla: 'EN', voz: 'en-US', cor: '#2B5FA8', resumo: 'O idioma das viagens e do trabalho' },
    { codigo: 'es', nome: 'Espanhol', sigla: 'ES', voz: 'es-ES', cor: '#C0502F', resumo: 'Parecido com o português, rápido de pegar' },
    { codigo: 'fr', nome: 'Francês', sigla: 'FR', voz: 'fr-FR', cor: '#6B4A8E', resumo: 'Som elegante, ótimo para viajar' }
  ],

  cenas: [
    {
      id: 'cafe', titulo: 'Um café, por favor', subtitulo: 'Pedir no café', icone: 'coffee',
      cores: ['#F6B043', '#E8613A'], papel: 'Atendente',
      cenario: 'Você entra numa cafeteria movimentada e vai até o balcão para fazer o seu pedido.'
    },
    {
      id: 'apresentacao', titulo: 'Muito prazer', subtitulo: 'Conhecer alguém', icone: 'users',
      cores: ['#2FA58A', '#0E5E6F'], papel: 'Sam',
      cenario: 'Numa festa, um desconhecido puxa conversa. É a sua chance de se apresentar e quebrar o gelo.'
    },
    {
      id: 'direcoes', titulo: 'Onde fica a estação?', subtitulo: 'Pedir direções', icone: 'pin',
      cores: ['#6A86EC', '#3B4CB8'], papel: 'Moradora',
      cenario: 'Você está perdido numa cidade nova e precisa descobrir como chegar à estação de trem.'
    }
  ],

  linhas: {
    en: {
      cafe: {
        falas: [
          ['o', 'Hi! What would you like?', 'Oi! O que você gostaria?'],
          ['v', 'A coffee, please.', 'Um café, por favor.'],
          ['o', 'Anything else?', 'Mais alguma coisa?'],
          ['v', 'Yes, a piece of cake.', 'Sim, um pedaço de bolo.'],
          ['o', 'Sure! That is five dollars.', 'Claro! São cinco dólares.'],
          ['v', 'Here you are. Thank you!', 'Aqui está. Obrigado!'],
          ['o', 'Have a nice day!', 'Tenha um bom dia!']
        ],
        glossario: [
          ['what', 'o que'], ['would like', 'gostaria'], ['coffee', 'café'], ['please', 'por favor'],
          ['anything else', 'mais alguma coisa'], ['yes', 'sim'], ['piece', 'pedaço'], ['cake', 'bolo'],
          ['sure', 'claro'], ['dollars', 'dólares'], ['here you are', 'aqui está'], ['thank you', 'obrigado'],
          ['nice day', 'bom dia']
        ]
      },
      apresentacao: {
        falas: [
          ['o', 'Hello! I am Sam. What is your name?', 'Olá! Eu sou o Sam. Qual é o seu nome?'],
          ['v', 'Hi, Sam! My name is {nome}.', 'Oi, Sam! Meu nome é {nome}.'],
          ['o', 'Nice to meet you, {nome}. Where are you from?', 'Prazer em conhecer você, {nome}. De onde você é?'],
          ['v', 'I am from Brazil.', 'Eu sou do Brasil.'],
          ['o', 'Great! Do you like the party?', 'Legal! Você está gostando da festa?'],
          ['v', 'Yes, I like it a lot.', 'Sim, estou gostando muito.']
        ],
        glossario: [
          ['hello', 'olá'], ['i am', 'eu sou'], ['what is your name', 'qual é o seu nome'], ['my name is', 'meu nome é'],
          ['nice to meet you', 'prazer em conhecer você'], ['where', 'onde'], ['from', 'de (origem)'], ['brazil', 'Brasil'],
          ['great', 'legal, ótimo'], ['party', 'festa'], ['like', 'gostar'], ['a lot', 'muito'], ['yes', 'sim']
        ]
      },
      direcoes: {
        falas: [
          ['v', 'Excuse me, where is the station?', 'Com licença, onde fica a estação?'],
          ['o', 'Go straight and turn left.', 'Siga em frente e vire à esquerda.'],
          ['v', 'Is it far from here?', 'É longe daqui?'],
          ['o', 'No, it is five minutes on foot.', 'Não, são cinco minutos a pé.'],
          ['v', 'Thank you very much!', 'Muito obrigado!'],
          ['o', 'You are welcome!', 'De nada!']
        ],
        glossario: [
          ['excuse me', 'com licença'], ['where', 'onde'], ['station', 'estação'], ['straight', 'em frente'],
          ['turn left', 'vire à esquerda'], ['far', 'longe'], ['here', 'aqui'], ['no', 'não'], ['minutes', 'minutos'],
          ['on foot', 'a pé'], ['thank you very much', 'muito obrigado'], ['you are welcome', 'de nada']
        ]
      }
    },

    es: {
      cafe: {
        falas: [
          ['o', '¡Hola! ¿Qué desea?', 'Olá! O que deseja?'],
          ['v', 'Un café, por favor.', 'Um café, por favor.'],
          ['o', '¿Algo más?', 'Mais alguma coisa?'],
          ['v', 'Sí, un trozo de pastel.', 'Sim, um pedaço de bolo.'],
          ['o', '¡Claro! Son cinco euros.', 'Claro! São cinco euros.'],
          ['v', 'Aquí tiene. ¡Gracias!', 'Aqui está. Obrigado!'],
          ['o', '¡Que tenga un buen día!', 'Tenha um bom dia!']
        ],
        glossario: [
          ['qué desea', 'o que deseja'], ['café', 'café'], ['por favor', 'por favor'], ['algo más', 'mais alguma coisa'],
          ['sí', 'sim'], ['trozo', 'pedaço'], ['pastel', 'bolo'], ['claro', 'claro'], ['euros', 'euros'],
          ['aquí tiene', 'aqui está'], ['gracias', 'obrigado'], ['buen día', 'bom dia']
        ]
      },
      apresentacao: {
        falas: [
          ['o', '¡Hola! Soy Sam. ¿Cómo te llamas?', 'Olá! Eu sou o Sam. Como você se chama?'],
          ['v', '¡Hola, Sam! Me llamo {nome}.', 'Oi, Sam! Eu me chamo {nome}.'],
          ['o', 'Mucho gusto, {nome}. ¿De dónde eres?', 'Muito prazer, {nome}. De onde você é?'],
          ['v', 'Soy de Brasil.', 'Eu sou do Brasil.'],
          ['o', '¡Genial! ¿Te gusta la fiesta?', 'Genial! Você está gostando da festa?'],
          ['v', 'Sí, me gusta mucho.', 'Sim, gosto muito.']
        ],
        glossario: [
          ['hola', 'olá'], ['soy', 'eu sou'], ['cómo te llamas', 'como você se chama'], ['me llamo', 'eu me chamo'],
          ['mucho gusto', 'muito prazer'], ['de dónde eres', 'de onde você é'], ['brasil', 'Brasil'], ['genial', 'genial'],
          ['fiesta', 'festa'], ['me gusta', 'eu gosto'], ['mucho', 'muito'], ['sí', 'sim']
        ]
      },
      direcoes: {
        falas: [
          ['v', 'Perdone, ¿dónde está la estación?', 'Com licença, onde fica a estação?'],
          ['o', 'Siga recto y gire a la izquierda.', 'Siga em frente e vire à esquerda.'],
          ['v', '¿Está lejos de aquí?', 'Fica longe daqui?'],
          ['o', 'No, está a cinco minutos a pie.', 'Não, fica a cinco minutos a pé.'],
          ['v', '¡Muchas gracias!', 'Muito obrigado!'],
          ['o', '¡De nada!', 'De nada!']
        ],
        glossario: [
          ['perdone', 'com licença'], ['dónde está', 'onde fica'], ['estación', 'estação'], ['recto', 'em frente'],
          ['izquierda', 'esquerda'], ['lejos', 'longe'], ['aquí', 'aqui'], ['no', 'não'], ['minutos', 'minutos'],
          ['a pie', 'a pé'], ['muchas gracias', 'muito obrigado'], ['de nada', 'de nada']
        ]
      }
    },

    fr: {
      cafe: {
        falas: [
          ['o', 'Bonjour ! Que désirez-vous ?', 'Bom dia! O que deseja?'],
          ['v', "Un café, s'il vous plaît.", 'Um café, por favor.'],
          ['o', 'Autre chose ?', 'Mais alguma coisa?'],
          ['v', 'Oui, une part de gâteau.', 'Sim, um pedaço de bolo.'],
          ['o', 'Bien sûr ! Ça fait cinq euros.', 'Claro! Dá cinco euros.'],
          ['v', 'Voilà. Merci !', 'Aqui está. Obrigado!'],
          ['o', 'Bonne journée !', 'Tenha um bom dia!']
        ],
        glossario: [
          ['bonjour', 'bom dia, olá'], ['que désirez-vous', 'o que deseja'], ['café', 'café'], ["s'il vous plaît", 'por favor'],
          ['autre chose', 'mais alguma coisa'], ['oui', 'sim'], ['part', 'pedaço'], ['gâteau', 'bolo'],
          ['bien sûr', 'claro'], ['euros', 'euros'], ['voilà', 'aqui está'], ['merci', 'obrigado'], ['bonne journée', 'bom dia']
        ]
      },
      apresentacao: {
        falas: [
          ['o', "Bonjour ! Je suis Sam. Comment tu t'appelles ?", 'Olá! Eu sou o Sam. Como você se chama?'],
          ['v', "Salut, Sam ! Je m'appelle {nome}.", 'Oi, Sam! Eu me chamo {nome}.'],
          ['o', "Enchanté, {nome}. Tu viens d'où ?", 'Prazer, {nome}. De onde você vem?'],
          ['v', 'Je viens du Brésil.', 'Eu venho do Brasil.'],
          ['o', 'Super ! Tu aimes la fête ?', 'Legal! Você gosta da festa?'],
          ['v', "Oui, j'aime beaucoup.", 'Sim, gosto muito.']
        ],
        glossario: [
          ['bonjour', 'olá, bom dia'], ['salut', 'oi'], ['je suis', 'eu sou'], ["comment tu t'appelles", 'como você se chama'],
          ["je m'appelle", 'eu me chamo'], ['enchanté', 'prazer'], ["d'où", 'de onde'], ['je viens', 'eu venho'],
          ['brésil', 'Brasil'], ['super', 'legal'], ['fête', 'festa'], ["j'aime", 'eu gosto'], ['beaucoup', 'muito'], ['oui', 'sim']
        ]
      },
      direcoes: {
        falas: [
          ['v', 'Excusez-moi, où est la gare ?', 'Com licença, onde fica a estação?'],
          ['o', 'Allez tout droit, puis tournez à gauche.', 'Siga em frente, depois vire à esquerda.'],
          ['v', "C'est loin d'ici ?", 'É longe daqui?'],
          ['o', "Non, c'est à cinq minutes à pied.", 'Não, fica a cinco minutos a pé.'],
          ['v', 'Merci beaucoup !', 'Muito obrigado!'],
          ['o', "Je vous en prie !", 'De nada!']
        ],
        glossario: [
          ['excusez-moi', 'com licença'], ['où est', 'onde fica'], ['gare', 'estação'], ['tout droit', 'em frente'],
          ['tournez à gauche', 'vire à esquerda'], ["c'est loin", 'é longe'], ["d'ici", 'daqui'], ['non', 'não'],
          ['minutes', 'minutos'], ['à pied', 'a pé'], ['merci beaucoup', 'muito obrigado'], ["je vous en prie", 'de nada']
        ]
      }
    }
  }
};
