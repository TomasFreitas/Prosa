/* Inicialização, rotas (pela parte # do endereço) e eventos globais. */
(function (LL) {
  'use strict';

  const { $, $$, esc } = LL.u;
  const D = LL.dominio;

  const TITULO = 'Prosa';
  let rotaAtiva = '';

  /* ---------- estrutura (menu lateral, abas, topo no celular) ---------- */
  function atualizarShell() {
    const p = LL.db.perfil();
    const app = $('#app');
    if (!p) { app.dataset.modo = 'visitante'; return; }
    app.dataset.modo = 'app';
    $('#lateral').innerHTML = LL.telas.lateral(p, rotaAtiva);
    $('#abas').innerHTML = LL.telas.nav(p, rotaAtiva);
    $('#topo-mobile').innerHTML = LL.telas.topoMobile(p);
  }

  function fecharMenu() {
    const m = $('#menu');
    if (m) { m.remove(); }
  }

  function abrirMenu(ancora) {
    const aberto = $('#menu');
    fecharMenu();
    if (aberto) { return; }
    const p = LL.db.perfil();
    if (!p) { return; }
    const m = document.createElement('div');
    m.id = 'menu';
    m.className = 'menu';
    m.setAttribute('role', 'menu');
    m.innerHTML = LL.telas.menu(p);
    document.body.appendChild(m);
    const r = ancora.getBoundingClientRect();
    if (window.innerWidth >= 900) {
      m.style.left = Math.max(12, r.left) + 'px';
      m.style.bottom = (window.innerHeight - r.top + 8) + 'px';
    } else {
      m.style.right = '12px';
      m.style.top = (r.bottom + 8) + 'px';
    }
  }

  /* ---------- rotas ---------- */
  function mostrar(html, titulo) {
    const c = $('#conteudo');
    c.innerHTML = html;
    c.classList.remove('entra');
    void c.offsetWidth; /* reinicia a animação de entrada */
    c.classList.add('entra');
    window.scrollTo(0, 0);
    document.title = (titulo ? titulo + ' · ' : '') + TITULO;
  }

  function ir(caminho) {
    if (window.location.hash === '#' + caminho) { rotear(); } else { window.location.hash = caminho; }
  }

  function abrirEtapa(p, c, etapa) {
    const st = D.statusCena(p, c);
    if (etapa !== 'assistir' && !st.assistida) {
      LL.ui.toast('Assista à conversa primeiro: é ela que ensina as frases.');
      ir('/cena/' + c.id);
      return;
    }
    LL.palco.fechar();
    if (etapa === 'assistir') { new LL.Assistir(p, c).iniciar(); } else if (etapa === 'conversar') { new LL.Conversar(p, c).iniciar(); } else {
      new LL.Sessao({
        p: p, modo: 'cena', cena: c, titulo: c.titulo, etapa: 'Treinar', voltar: '#/cena/' + c.id,
        itens: c.frases.map((f) => ({ frase: f, cena: c }))
      }).iniciar();
    }
    document.title = ({ assistir: 'Assistir', treinar: 'Treinar', conversar: 'Conversar' })[etapa] + ' · ' + c.titulo + ' · ' + TITULO;
  }

  function abrirRevisao(p, livre) {
    const lista = livre ? D.fracas(p, 8) : D.pendentes(p).slice(0, 10);
    if (!lista.length) {
      LL.ui.toast(livre ? 'Assista a uma cena para ter frases no Caderno.' : 'Nada para revisar hoje.');
      ir('/caderno');
      return;
    }
    LL.palco.fechar();
    new LL.Sessao({
      p: p, modo: 'revisao', titulo: livre ? 'Frases mais fracas' : 'Revisão do dia', etapa: 'Revisar', voltar: '#/caderno',
      itens: lista.map((x) => ({ frase: x.frase, cena: x.cena }))
    }).iniciar();
    document.title = 'Revisar · ' + TITULO;
  }

  function rotear() {
    const caminho = (window.location.hash || '#/').slice(1) || '/';
    const seg = caminho.split('/').filter(Boolean);
    const p = LL.db.perfil();
    const raiz = seg[0] || '';
    const ehPalco = (raiz === 'cena' && ['assistir', 'treinar', 'conversar'].indexOf(seg[2]) !== -1) || raiz === 'revisar';

    LL.ui.fecharDica();
    fecharMenu();
    if (!ehPalco && LL.palco.aberto) { LL.palco.fechar(); }

    if (!p || raiz === '' || raiz === 'comecar') {
      rotaAtiva = '';
      $('#app').dataset.modo = 'visitante';
      if (!p && raiz !== '' && raiz !== 'comecar') { ir('/'); return; }
      if (raiz === 'comecar') { mostrar(LL.telas.comecar(), 'Começar'); const c = $('#campo-nome'); if (c) { c.focus(); } } else { mostrar(LL.telas.landing(p)); }
      return;
    }

    rotaAtiva = raiz === 'cena' || raiz === 'destinos' ? 'destinos' : raiz === 'revisar' ? 'caderno' : raiz;
    atualizarShell();

    if (raiz === 'destinos') { mostrar(LL.telas.destinos(p), 'Destinos'); return; }
    if (raiz === 'caderno') { mostrar(LL.telas.caderno(p), 'Caderno'); return; }
    if (raiz === 'progresso') { mostrar(LL.telas.progresso(p), 'Progresso'); return; }
    if (raiz === 'revisar') { abrirRevisao(p, seg[1] === 'livre'); return; }
    if (raiz === 'cena') {
      const c = D.cena(p, seg[1]);
      if (!c) { ir('/destinos'); return; }
      if (seg[2] && ['assistir', 'treinar', 'conversar'].indexOf(seg[2]) !== -1) {
        if (!$('#conteudo').innerHTML) { mostrar(LL.telas.cena(p, c), c.titulo); }
        abrirEtapa(p, c, seg[2]);
        return;
      }
      mostrar(LL.telas.cena(p, c), c.titulo);
      return;
    }
    ir('/destinos');
  }

  /* ---------- ações globais (data-acao) ---------- */
  function irParaPerfil(p) {
    LL.db.entrar(p.id);
    ir('/destinos');
  }

  const acoes = {
    falar(el) { LL.voz.falar(el.dataset.texto, !!el.dataset.lento); },
    glosa(el) { LL.ui.abrirDica(el); },
    sair() { if (LL.ativo && LL.ativo.sair) { LL.ativo.sair(); } else { LL.palco.fechar(); ir('/destinos'); } },
    repetir() { if (LL.ativo && LL.ativo.repetir) { LL.ativo.repetir(); } },
    modal(el) { LL.ui.cliqueModal(parseInt(el.dataset.i, 10)); },
    'modal-fora'(el, e) { if (e.target === el) { LL.ui.fecharModal(); } },
    menu(el) { abrirMenu(el); },
    idioma(el) {
      const p = LL.db.perfil();
      p.destino = el.dataset.v;
      LL.db.salvar();
      fecharMenu();
      LL.telas.definirFiltro('todas');
      if (LL.palco.aberto) { LL.palco.fechar(); }
      ir('/destinos');
      rotear();
      LL.ui.toast('Agora você está aprendendo ' + D.idioma(p).nome + '.');
    },
    dados() {
      fecharMenu();
      LL.ui.modal({
        titulo: 'Seus dados neste navegador', classe: 'larga',
        html: '<p class="suave">Tudo fica guardado no localStorage, na chave <code>linguaLivre2011</code>, em formato JSON.</p><pre class="json">' + esc(LL.db.json()) + '</pre>',
        botoes: [{ rotulo: 'Fechar', tipo: 'primario' }]
      });
    },
    'sair-conta'() { fecharMenu(); LL.palco.fechar(); LL.db.sair(); ir('/'); LL.ui.toast('Você saiu. Seus dados continuam salvos neste navegador.'); },
    apagar() {
      fecharMenu();
      LL.ui.modal({
        titulo: 'Apagar todos os dados?', texto: 'Todos os perfis e todo o progresso salvos neste navegador serão removidos. Não dá para desfazer.',
        botoes: [{ rotulo: 'Cancelar', tipo: 'secundario' }, { rotulo: 'Apagar tudo', tipo: 'perigo', aoClicar: () => { LL.palco.fechar(); LL.db.apagarTudo(); ir('/'); } }]
      });
    },
    rolar(el) { const a = document.getElementById(el.dataset.alvo); if (a) { a.scrollIntoView({ behavior: 'smooth', block: 'start' }); } },
    filtro(el) { LL.telas.definirFiltro(el.dataset.v); mostrar(LL.telas.caderno(LL.db.perfil()), 'Caderno'); },
    'entrar-perfil'(el) { irParaPerfil({ id: el.dataset.id }); }
  };

  document.addEventListener('click', (e) => {
    const alvo = e.target.closest('[data-acao]');
    if (!e.target.closest('.gl')) { LL.ui.fecharDica(); }
    if (!e.target.closest('#menu') && !e.target.closest('[data-acao="menu"]')) { fecharMenu(); }
    if (!alvo) { return; }
    const nome = alvo.dataset.acao;
    if (alvo.matches('input[type=checkbox]')) { return; } /* tratado no evento "change" */
    if (LL.ui.modalAberto && nome !== 'modal' && nome !== 'modal-fora') { return; }
    if (LL.ativo && LL.ativo.acao && nome !== 'sair' && nome !== 'repetir' && nome !== 'falar' && nome !== 'glosa') {
      if (LL.ativo.acao(nome, alvo)) { e.preventDefault(); return; }
    }
    if (acoes[nome]) { e.preventDefault(); acoes[nome](alvo, e); }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el.matches || !el.matches('input[type=checkbox][data-acao]')) { return; }
    const p = LL.db.perfil();
    if (!p) { return; }
    const chave = el.dataset.acao === 'traducao' ? 'traducao' : el.dataset.k;
    p.config[chave] = el.checked;
    LL.db.salvar();
    const wrap = $('#chat-wrap');
    if (wrap && chave === 'traducao') { wrap.classList.toggle('sem-trad', !el.checked); }
    if (chave === 'voz' && !el.checked) { LL.voz.parar(); }
    if (!LL.palco.aberto && chave === 'traducao') { rotear(); }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'resposta' && LL.ativo && LL.ativo.entrada) { LL.ativo.entrada(e.target.value); }
  });

  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (!f.matches || !f.matches('form[data-form="perfil"]')) { return; }
    e.preventDefault();
    const nome = f.elements.nome.value.replace(/\s+/g, ' ').trim();
    const destino = (f.elements.destino.value || '').trim();
    const erro = $('#erro-nome');
    if (!nome) {
      erro.textContent = 'Digite o seu nome para continuar.';
      f.elements.nome.classList.add('invalido');
      f.elements.nome.focus();
      return;
    }
    LL.db.criarPerfil(nome, destino || 'en');
    ir('/destinos');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (LL.ui.modalAberto) { LL.ui.fecharModal(); return; }
      if ($('#menu')) { fecharMenu(); return; }
      if ($('.dica-pop')) { LL.ui.fecharDica(); return; }
      if (LL.palco.aberto && LL.ativo && LL.ativo.sair) { LL.ativo.sair(); return; }
    }
    if (LL.ui.modalAberto) { return; }
    const t = e.target;
    if (t && t.classList && t.classList.contains('gl') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); LL.ui.abrirDica(t); return; }
    if (t && t.closest && t.closest('.btn-som')) { return; }
    if (LL.palco.aberto && LL.ativo && LL.ativo.tecla && !e.ctrlKey && !e.metaKey && !e.altKey) { LL.ativo.tecla(e); }
  });

  window.addEventListener('hashchange', rotear);
  window.addEventListener('scroll', () => LL.ui.fecharDica(), { passive: true });

  LL.app = { atualizarShell, rotear, ir };
  document.addEventListener('DOMContentLoaded', rotear);
})(window.LL);
