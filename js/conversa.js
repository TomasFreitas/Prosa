/*
 * Etapas em formato de chat:
 *   Assistir  - a conversa aparece frase por frase; toque nas palavras para ver o significado.
 *   Conversar - você faz o seu papel, escolhendo o que dizer a cada vez.
 */
(function (LL) {
  'use strict';

  const { esc, $ } = LL.u;
  const icone = LL.icone;

  /* ritmo das animações (os testes automáticos colocam 0) */
  LL.ritmo = 1;
  const espera = (ms) => ms * LL.ritmo;

  class Chat {
    constructor(p, cena) {
      this.p = p;
      this.cena = cena;
      this.idx = 0;
      this.timers = [];
      this.morto = false;
      this.ocupado = false;
    }

    get corpo() { return $('#palco-corpo'); }
    get rodape() { return $('#palco-rodape'); }
    get chat() { return $('#chat'); }

    depois(fn, ms) {
      const t = window.setTimeout(() => { if (!this.morto) { fn(); } }, espera(ms));
      this.timers.push(t);
    }

    destruir() {
      this.morto = true;
      this.timers.forEach((t) => window.clearTimeout(t));
    }

    cenarioHtml() {
      const c = this.cena;
      return '<div class="cenario" style="--c1:' + c.cores[0] + ';--c2:' + c.cores[1] + '"><div class="cenario-ico">' + icone(c.icone, 22) + '</div>' +
        '<div><small>Cenário</small><p>' + esc(c.cenario) + '</p></div></div>';
    }

    bolha(f) {
      const c = this.cena;
      const meu = !f.o;
      const inicial = meu ? LL.u.iniciais(this.p.nome) : LL.u.iniciais(c.papel);
      const el = document.createElement('div');
      el.className = 'msg ' + (meu ? 'v' : 'o') + ' entra';
      el.innerHTML =
        '<div class="avatar" style="' + (meu ? '' : 'background:linear-gradient(135deg,' + c.cores[0] + ',' + c.cores[1] + ')') + '" title="' + esc(meu ? this.p.nome : c.papel) + '">' + esc(inicial) + '</div>' +
        '<div class="bolha"><div class="bolha-txt">' + LL.glosa.marcar(f.alvo, c.glossario) + '</div><div class="bolha-trad">' + esc(f.base) + '</div></div>' +
        LL.voz.botao(f.alvo);
      this.chat.appendChild(el);
      this.rolar();
      if (LL.voz.ativa()) { LL.voz.falar(f.alvo); }
      return el;
    }

    digitando(sim) {
      const antigo = $('#digitando');
      if (antigo) { antigo.remove(); }
      if (!sim) { return; }
      const el = document.createElement('div');
      el.id = 'digitando';
      el.className = 'msg o entra';
      el.innerHTML = '<div class="avatar" style="background:linear-gradient(135deg,' + this.cena.cores[0] + ',' + this.cena.cores[1] + ')">' + esc(LL.u.iniciais(this.cena.papel)) + '</div>' +
        '<div class="bolha digitando" aria-label="' + esc(this.cena.papel) + ' está digitando"><i></i><i></i><i></i></div>';
      this.chat.appendChild(el);
      this.rolar();
    }

    rolar() {
      const c = this.corpo;
      window.requestAnimationFrame(() => { c.scrollTo ? c.scrollTo({ top: c.scrollHeight, behavior: 'smooth' }) : (c.scrollTop = c.scrollHeight); });
    }
  }

  /* ================= Assistir ================= */
  class Assistir extends Chat {
    iniciar() {
      LL.palco.montar({ etapa: 'Assistir', titulo: this.cena.titulo, cores: this.cena.cores });
      LL.ativo = this;
      this.corpo.innerHTML = '<div class="chat-wrap ' + (this.p.config.traducao ? '' : 'sem-trad') + '" id="chat-wrap">' + this.cenarioHtml() +
        '<p class="dica-leve centro">Toque em <span class="gl-exemplo">palavras sublinhadas</span> para ver o significado.</p><div id="chat" class="chat" aria-live="polite"></div></div>';
      this.rodapeControles();
      LL.palco.progresso(0, '0 de ' + this.cena.frases.length);
    }

    rodapeControles() {
      const fim = this.idx >= this.cena.frases.length;
      this.rodape.className = 'palco-rodape';
      this.rodape.innerHTML = '<div class="rodape-in"><label class="chave"><input type="checkbox" id="chave-trad" ' + (this.p.config.traducao ? 'checked' : '') +
        ' data-acao="traducao"><span class="chave-trilho"></span><span>Mostrar tradução</span></label>' +
        '<button type="button" class="btn primario" id="btn-seguir" data-acao="seguir">' + (this.idx === 0 ? 'Começar a cena' : fim ? 'Concluir' : 'Continuar') + '</button></div>';
      const b = $('#btn-seguir');
      if (b) { b.focus(); }
    }

    acao(nome) {
      if (nome === 'seguir') { this.seguir(); return true; }
      return false;
    }

    tecla(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target && e.target.closest && e.target.closest('.gl, label')) { return false; }
        e.preventDefault();
        this.seguir();
        return true;
      }
      return false;
    }

    seguir() {
      if (this.ocupado) { return; }
      const frases = this.cena.frases;
      if (this.idx >= frases.length) { this.concluir(); return; }
      const f = frases[this.idx];
      this.ocupado = true;
      const botao = $('#btn-seguir');
      if (botao) { botao.disabled = true; }

      const mostrar = () => {
        this.digitando(false);
        this.bolha(f);
        this.idx++;
        LL.palco.progresso(this.idx / frases.length * 100, this.idx + ' de ' + frases.length);
        this.ocupado = false;
        this.rodapeControles();
      };
      if (f.o) { this.digitando(true); this.depois(mostrar, 650); } else { mostrar(); }
    }

    concluir() {
      const p = this.p;
      LL.dominio.marcarAssistida(p, this.cena);
      LL.dominio.registrarEstudo(p, 2);
      LL.db.salvar();
      LL.app.atualizarShell();
      this.rodape.className = 'palco-rodape oculto';
      this.rodape.innerHTML = '';
      const el = document.createElement('div');
      el.className = 'cartao-fim entra';
      el.innerHTML = '<div class="cartao-fim-ico">' + icone('book', 22) + '</div><div><strong>' + this.cena.frases.length + ' frases foram para o seu Caderno</strong>' +
        '<p>Agora é hora de fixar. O treino começa com exercícios fáceis e vai ficando mais difícil conforme você acerta.</p></div>' +
        '<div class="fim-acoes"><a class="btn primario" href="#/cena/' + this.cena.id + '/treinar">' + icone('pencil', 18) + ' Treinar frases</a>' +
        '<a class="btn secundario" href="#/cena/' + this.cena.id + '">Voltar à cena</a>' +
        '<a class="btn fantasma" href="#/destinos">' + icone('compass', 18) + ' Menu principal</a>' + '</div>';
      this.chat.appendChild(el);
      this.rolar();
    }

    sair() { window.location.hash = '#/cena/' + this.cena.id; }
  }

  /* ================= Conversar ================= */
  class Conversar extends Chat {
    constructor(p, cena) {
      super(p, cena);
      this.vezes = cena.frases.filter((f) => !f.o).length;
      this.vez = 0;
      this.primeira = 0;
      this.errosNaVez = 0;
      this.erros = 0;
      this.atual = null;
    }

    iniciar() {
      LL.palco.montar({ etapa: 'Conversar', titulo: this.cena.titulo, cores: this.cena.cores });
      LL.ativo = this;
      this.corpo.innerHTML = '<div class="chat-wrap">' + this.cenarioHtml() +
        '<p class="dica-leve centro">Você faz o seu papel. Escolha o que dizer a cada vez.</p><div id="chat" class="chat" aria-live="polite"></div></div>';
      this.rodape.className = 'palco-rodape compositor';
      this.rodape.innerHTML = '<div class="rodape-in"><div id="compositor"></div></div>';
      LL.palco.progresso(0, '0 de ' + this.vezes);
      this.depois(() => this.passo(), 350);
    }

    passo() {
      const frases = this.cena.frases;
      if (this.idx >= frases.length) { this.concluir(); return; }
      const f = frases[this.idx];
      if (f.o) {
        this.digitando(true);
        this.depois(() => {
          this.digitando(false);
          this.bolha(f);
          this.idx++;
          this.depois(() => this.passo(), 500);
        }, 750);
      } else {
        this.suaVez(f);
      }
    }

    suaVez(f) {
      this.atual = f;
      this.errosNaVez = 0;
      const outras = this.cena.frases.filter((x) => x.id !== f.id && LL.u.normalizar(x.alvo) !== LL.u.normalizar(f.alvo));
      const opcoes = LL.u.embaralhar([f].concat(LL.u.amostra(outras, 2)));
      this.opcoes = opcoes;
      const dica = this.p.config.traducao
        ? '<p class="compositor-dica">Você quer dizer: <strong>«' + esc(f.base) + '»</strong></p>'
        : '<p class="compositor-dica">Responda do jeito que faz sentido na conversa.</p>';
      $('#compositor').innerHTML = '<p class="compositor-titulo">Sua vez</p>' + dica +
        '<div class="opcoes compactas">' + opcoes.map((o, i) =>
          '<button type="button" class="opcao entra" data-acao="falar-opcao" data-i="' + i + '"><span class="tecla">' + (i + 1) + '</span><span class="opcao-txt">' + esc(o.alvo) + '</span></button>').join('') + '</div>' +
        '<p class="compositor-aviso" id="aviso" aria-live="polite"></p>';
      this.rolar();
    }

    escolher(i) {
      if (this.ocupado || !this.atual) { return; }
      const op = this.opcoes[i];
      const botoes = LL.u.$$('#compositor .opcao');
      const botao = botoes[i];
      if (op.id === this.atual.id) {
        this.ocupado = true;
        botoes.forEach((b) => { b.disabled = true; });
        botao.classList.add('certa');
        if (this.errosNaVez === 0) { this.primeira++; }
        LL.dominio.registrarEstudo(this.p, 1);
        this.vez++;
        LL.palco.progresso(this.vez / this.vezes * 100, this.vez + ' de ' + this.vezes);
        this.depois(() => {
          $('#compositor').innerHTML = '';
          this.bolha(this.atual);
          this.idx++;
          this.atual = null;
          this.ocupado = false;
          this.depois(() => this.passo(), 550);
        }, 450);
      } else {
        this.errosNaVez++;
        this.erros++;
        botao.disabled = true;
        botao.classList.add('errada');
        $('#aviso').textContent = this.errosNaVez >= 2 ? 'Olha a dica: a resposta certa ficou destacada.' : 'Hmm, essa não encaixa aqui. Tente outra.';
        if (this.errosNaVez >= 2) {
          const certo = this.opcoes.findIndex((o) => o.id === this.atual.id);
          botoes[certo].classList.add('dica');
        }
      }
    }

    acao(nome, el) {
      if (nome === 'falar-opcao') { this.escolher(parseInt(el.dataset.i, 10)); return true; }
      if (nome === 'repetir-conversa') { this.reiniciar(); return true; }
      return false;
    }

    tecla(e) {
      if (/^[1-9]$/.test(e.key) && this.atual && parseInt(e.key, 10) <= this.opcoes.length) {
        e.preventDefault();
        this.escolher(parseInt(e.key, 10) - 1);
        return true;
      }
      return false;
    }

    concluir() {
      const p = this.p;
      const ganhou = LL.dominio.concluirEtapa(p, this.cena.id, 'conversas');
      LL.dominio.registrarEstudo(p, 1);
      LL.db.salvar();
      LL.app.atualizarShell();
      const sozinho = this.primeira === this.vezes;
      this.rodape.className = 'palco-rodape oculto';
      this.rodape.innerHTML = '';
      LL.palco.progresso(100, 'Pronto');

      const el = document.createElement('div');
      el.className = 'cartao-fim entra';
      el.innerHTML = '<div class="cartao-fim-ico">' + icone('chat', 22) + '</div><div><strong>Conversa concluída!</strong>' +
        '<p>' + (sozinho ? 'Você respondeu tudo de primeira.' : 'Você acertou ' + this.primeira + ' de ' + this.vezes + ' respostas de primeira.') + '</p></div>' +
        (ganhou ? '<div class="carimbo-novo">' + LL.telas.carimboSvg(this.cena, LL.u.hoje(), true) + '<p><strong>Carimbo conquistado!</strong><br>Ele já está no seu passaporte.</p></div>' : '') +
        '<div class="fim-acoes">' + (ganhou ? '<a class="btn primario" href="#/progresso">' + icone('award', 18) + ' Ver passaporte</a>' : '<a class="btn primario" href="#/destinos">Escolher outra cena</a>') + (ganhou ? '<a class="btn fantasma" href="#/destinos">' + icone('compass', 18) + ' Menu principal</a>' : '') +
        '<button type="button" class="btn secundario" data-acao="repetir-conversa">Conversar de novo</button></div>';
      this.chat.appendChild(el);
      this.rolar();
    }

    reiniciar() {
      this.destruir();
      const nova = new Conversar(this.p, this.cena);
      nova.iniciar();
    }

    sair() {
      if (this.vez === 0 || this.idx >= this.cena.frases.length) { window.location.hash = '#/cena/' + this.cena.id; return; }
      LL.ui.modal({
        titulo: 'Sair da conversa?', texto: 'Você pode recomeçar quando quiser.',
        botoes: [{ rotulo: 'Continuar a conversa', tipo: 'primario' }, { rotulo: 'Sair', tipo: 'secundario', aoClicar: () => { window.location.hash = '#/cena/' + this.cena.id; } }]
      });
    }
  }

  LL.Assistir = Assistir;
  LL.Conversar = Conversar;
})(window.LL);
