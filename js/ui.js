/* Peças de interface compartilhadas: avisos, janela de confirmação, palco (tela cheia das etapas) e dica de palavra. */
(function (LL) {
  'use strict';

  const { $, esc } = LL.u;
  const icone = LL.icone;

  /* ---------- aviso rápido ---------- */
  function toast(msg) {
    const caixa = $('#toasts');
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    caixa.appendChild(t);
    window.requestAnimationFrame(() => t.classList.add('on'));
    window.setTimeout(() => {
      t.classList.remove('on');
      window.setTimeout(() => t.remove(), 300);
    }, 2600);
  }

  /* ---------- janela de confirmação ---------- */
  let modalAtual = null;

  function fecharModal() {
    $('#modal-raiz').innerHTML = '';
    modalAtual = null;
  }

  function modal(opts) {
    modalAtual = opts;
    const botoes = opts.botoes.map((b, i) =>
      '<button type="button" class="btn ' + (b.tipo || 'secundario') + '" data-acao="modal" data-i="' + i + '">' + esc(b.rotulo) + '</button>').join('');
    $('#modal-raiz').innerHTML =
      '<div class="modal-fundo" data-acao="modal-fora"><div class="modal' + (opts.classe ? ' ' + opts.classe : '') + '" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">' +
      '<h2 id="modal-titulo">' + esc(opts.titulo) + '</h2>' + (opts.html || '<p>' + esc(opts.texto) + '</p>') + '<div class="modal-botoes">' + botoes + '</div></div></div>';
    const primeiro = $('#modal-raiz .btn.primario, #modal-raiz .btn.perigo');
    if (primeiro) { primeiro.focus(); }
  }

  function cliqueModal(i) {
    const b = modalAtual && modalAtual.botoes[i];
    fecharModal();
    if (b && b.aoClicar) { b.aoClicar(); }
  }

  /* ---------- dica de palavra ---------- */
  function fecharDica() {
    $('.dica-pop') && $('.dica-pop').remove();
  }

  function abrirDica(el) {
    const aberta = $('.dica-pop');
    const mesma = aberta && aberta.dataset.de === el.dataset.sig + '|' + el.textContent;
    fecharDica();
    if (mesma) { return; }
    const pop = document.createElement('div');
    pop.className = 'dica-pop';
    pop.dataset.de = el.dataset.sig + '|' + el.textContent;
    pop.setAttribute('role', 'tooltip');
    pop.innerHTML = '<small>' + esc(el.textContent) + '</small><strong>' + esc(el.dataset.sig) + '</strong>';
    document.body.appendChild(pop);
    const r = el.getBoundingClientRect();
    const larg = pop.offsetWidth;
    let esq = r.left + r.width / 2 - larg / 2;
    esq = Math.max(8, Math.min(esq, window.innerWidth - larg - 8));
    let topo = r.top - pop.offsetHeight - 10;
    if (topo < 8) { topo = r.bottom + 10; pop.classList.add('abaixo'); }
    pop.style.left = esq + 'px';
    pop.style.top = topo + 'px';
    pop.style.setProperty('--seta', (r.left + r.width / 2 - esq) + 'px');
    window.requestAnimationFrame(() => pop.classList.add('on'));
  }

  /* ---------- nível de domínio (5 barrinhas) ---------- */
  function nivel(n) {
    let h = '<span class="nivel n' + n + '" role="img" aria-label="Domínio ' + n + ' de 5">';
    for (let k = 0; k < 5; k++) { h += '<i class="' + (k < n ? 'on' : '') + '"></i>'; }
    return h + '</span>';
  }

  /* ---------- palco: tela cheia das etapas (assistir, treinar, conversar) ---------- */
  const palco = {
    get el() { return $('#palco'); },
    get aberto() { return !palco.el.hidden; },

    montar(o) {
      palco.el.hidden = false;
      document.body.classList.add('com-palco');
      palco.el.innerHTML =
        '<div class="palco-in" style="--c1:' + (o.cores ? o.cores[0] : '#0E5E6F') + ';--c2:' + (o.cores ? o.cores[1] : '#0A4754') + '">' +
        '<header class="palco-topo"><button type="button" class="icone-btn" data-acao="sair" aria-label="Sair">' + icone('x', 22) + '</button>' +
        '<div class="palco-titulo"><span>' + esc(o.etapa) + '</span><strong>' + esc(o.titulo) + '</strong></div>' +
        '<div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="palco-barra"></i></div>' +
        '<span class="palco-contador" id="palco-contador"></span></header>' +
        '<main id="palco-corpo" class="palco-corpo" tabindex="-1"></main><footer id="palco-rodape" class="palco-rodape"></footer></div>';
    },

    progresso(pct, texto) {
      const b = $('#palco-barra');
      if (b) {
        b.style.width = Math.max(0, Math.min(100, pct)) + '%';
        b.parentNode.setAttribute('aria-valuenow', Math.round(pct));
      }
      const c = $('#palco-contador');
      if (c) { c.textContent = texto || ''; }
    },

    fechar() {
      if (LL.ativo && LL.ativo.destruir) { LL.ativo.destruir(); }
      LL.ativo = null;
      LL.voz.parar();
      palco.el.hidden = true;
      palco.el.innerHTML = '';
      document.body.classList.remove('com-palco');
    }
  };

  LL.ui = { toast, modal, fecharModal, cliqueModal, abrirDica, fecharDica, nivel, palco, get modalAberto() { return !!modalAtual; } };
  LL.palco = palco;
})(window.LL);
