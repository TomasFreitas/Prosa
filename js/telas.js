/* Telas do aplicativo. Cada função devolve o HTML da tela; a navegação fica em app.js. */
(function (LL) {
  'use strict';

  const { esc } = LL.u;
  const icone = LL.icone;
  const D = LL.dominio;

  let contadorCarimbo = 0;
  let filtroCaderno = 'todas';

  const ETAPAS = {
    assistir: { rotulo: 'Assistir à conversa', icone: 'eye' },
    treinar: { rotulo: 'Treinar as frases', icone: 'pencil' },
    conversar: { rotulo: 'Conversar', icone: 'chat' }
  };

  const logo = (href) =>
    '<a class="logo" href="' + href + '" aria-label="Prosa, início"><svg class="logo-marca" viewBox="0 0 36 36" aria-hidden="true"><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17808f"/><stop offset="1" stop-color="#0a4754"/></linearGradient></defs><path fill="url(#gl)" d="M10 2h16a8 8 0 0 1 8 8v11a8 8 0 0 1-8 8H16.5L8 34.5V29.2A8 8 0 0 1 2 21V10a8 8 0 0 1 8-8z"/><path fill="#fff" fill-rule="evenodd" d="M12.5 9h7.2a5.6 5.6 0 0 1 0 11.2H16V27h-3.5zM16 12.2v4.8h3.4a2.4 2.4 0 0 0 0-4.8z"/><circle cx="29" cy="8" r="4.6" fill="#f2a93b" stroke="#faf6ef" stroke-width="1.8"/></svg><span class="logo-nome">prosa</span></a>';

  const gradiente = (c) => '--c1:' + c.cores[0] + ';--c2:' + c.cores[1];

  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }

  /* ================= carimbo do passaporte ================= */
  function carimboSvg(c, data, ganho) {
    const id = 'gc' + (++contadorCarimbo);
    const ico = icone(c.icone, 34).replace('<svg ', '<svg x="43" y="43" style="color:#fff" ');
    if (!ganho) {
      return '<svg class="carimbo-svg vazio" viewBox="0 0 120 120" role="img" aria-label="Carimbo ainda não conquistado">' +
        '<circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="3 6"/>' +
        '<circle cx="60" cy="60" r="42" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2 5"/></svg>';
    }
    return '<svg class="carimbo-svg" viewBox="0 0 120 120" role="img" aria-label="Carimbo de ' + esc(c.titulo) + '">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c.cores[0] + '"/><stop offset="1" stop-color="' + c.cores[1] + '"/></linearGradient></defs>' +
      '<circle cx="60" cy="60" r="55" fill="none" stroke="url(#' + id + ')" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/>' +
      '<circle cx="60" cy="60" r="46" fill="url(#' + id + ')"/>' +
      '<circle cx="60" cy="60" r="40" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/>' + ico + '</svg>';
  }

  /* ================= visitante ================= */
  function landing(p) {
    const entrada = p
      ? '<a class="btn primario" href="#/destinos">Continuar como ' + esc(p.nome) + '</a>'
      : '<a class="btn secundario" href="#/comecar">Entrar</a><a class="btn primario" href="#/comecar">Começar de graça</a>';
    const cta = p
      ? '<a class="btn primario grande" href="#/destinos">Continuar como ' + esc(p.nome) + '</a><a class="btn secundario grande" href="#/comecar">Trocar de perfil</a>'
      : '<a class="btn primario grande" href="#/comecar">Criar meu perfil</a><button type="button" class="btn fantasma grande" data-acao="rolar" data-alvo="como">Como funciona</button>';
    return '<div class="landing">' +
      '<header class="land-topo">' + logo('#/') + '<nav>' + entrada + '</nav></header>' +
      '<section class="hero"><div class="hero-txt">' +
        '<span class="selo">Grátis, direto no navegador</span>' +
        '<h1>Aprenda idiomas <em>conversando</em>, uma cena por vez.</h1>' +
        '<p>Assista a diálogos do dia a dia, treine as frases com revisão na hora certa e depois converse de verdade. Sem decorar listas de palavras soltas.</p>' +
        '<div class="hero-cta">' + cta + '</div>' +
        '<ul class="hero-pontos"><li>' + icone('check', 16) + ' Inglês, espanhol e francês</li><li>' + icone('check', 16) + ' Seu progresso fica salvo neste navegador</li></ul>' +
      '</div>' +
      '<div class="hero-demo" aria-hidden="true"><div class="demo-card">' +
        '<div class="demo-topo"><span class="demo-ico">' + icone('coffee', 18) + '</span><div><small>Cena</small><strong>Um café, por favor</strong></div></div>' +
        '<div class="msg o"><div class="avatar" style="background:linear-gradient(135deg,#F6B043,#E8613A)">A</div><div class="bolha"><div class="bolha-txt">Hi! What would you like?</div><div class="bolha-trad">Oi! O que você gostaria?</div></div></div>' +
        '<div class="msg v"><div class="avatar">M</div><div class="bolha"><div class="bolha-txt">A coffee, <span class="gl on">please</span>.</div><div class="bolha-trad">Um café, por favor.</div></div></div>' +
        '<div class="demo-dica"><small>please</small><strong>por favor</strong></div>' +
        '<div class="demo-nivel"><span>Domínio da frase</span>' + LL.ui.nivel(2) + '</div>' +
      '</div></div></section>' +
      '<section class="como" id="como"><h2>Três passos para cada cena</h2><div class="passos">' +
        '<div class="passo"><span class="passo-num">1</span><div class="passo-ico">' + icone('eye', 24) + '</div><h3>Assista</h3><p>Veja a conversa acontecer. Toque em qualquer palavra para entender na hora.</p></div>' +
        '<div class="passo"><span class="passo-num">2</span><div class="passo-ico">' + icone('pencil', 24) + '</div><h3>Treine</h3><p>Exercícios que começam fáceis e ficam mais difíceis conforme você acerta.</p></div>' +
        '<div class="passo"><span class="passo-num">3</span><div class="passo-ico">' + icone('chat', 24) + '</div><h3>Converse</h3><p>Faça o seu papel na cena, escolhendo o que dizer. E ganhe o carimbo no passaporte.</p></div>' +
      '</div></section>' +
      '<section class="porque"><div class="porque-item">' + icone('lamp', 22) + '<div><h3>Frases, não palavras soltas</h3><p>Você aprende o que realmente dá para dizer numa situação real.</p></div></div>' +
        '<div class="porque-item">' + icone('refresh', 22) + '<div><h3>Revisão na hora certa</h3><p>O que você erra volta logo. O que você domina volta só depois de dias.</p></div></div>' +
        '<div class="porque-item">' + icone('award', 22) + '<div><h3>Sem pressão</h3><p>Nada de perder vidas. Seu avanço aparece no domínio de cada frase.</p></div></div></section>' +
      '<footer class="land-rodape">Prosa &middot; protótipo de 2011</footer></div>';
  }

  function comecar() {
    const perfis = LL.db.perfis();
    const existentes = perfis.length
      ? '<div class="existentes"><h2>Já tem perfil?</h2>' + perfis.map((p) =>
        '<button type="button" class="perfil-linha" data-acao="entrar-perfil" data-id="' + esc(p.id) + '"><span class="avatar">' + esc(LL.u.iniciais(p.nome)) + '</span>' +
        '<span><strong>' + esc(p.nome) + '</strong><small>Aprendendo ' + esc(D.idioma(p).nome) + '</small></span>' + icone('chevron', 18) + '</button>').join('') + '</div>'
      : '';
    const cartoes = LL.dados.idiomas.map((i, k) =>
      '<label class="idioma-opcao"><input type="radio" name="destino" value="' + i.codigo + '"' + (k === 0 ? ' checked' : '') + '>' +
      '<span class="idioma-card"><span class="idioma-sigla" style="background:' + i.cor + '">' + i.sigla + '</span><strong>' + i.nome + '</strong><small>' + esc(i.resumo) + '</small></span></label>').join('');
    return '<div class="comecar"><div class="comecar-topo">' + logo('#/') + '</div><div class="comecar-card">' +
      '<h1>Vamos começar</h1><p class="suave">Sem e-mail e sem senha. Só o seu nome e o idioma que você quer aprender.</p>' +
      '<form data-form="perfil" novalidate><label class="rotulo" for="campo-nome">Como podemos te chamar?</label>' +
      '<input class="campo" id="campo-nome" name="nome" type="text" maxlength="20" autocomplete="given-name" placeholder="Seu nome" autofocus>' +
      '<p class="erro-campo" id="erro-nome" role="alert"></p>' +
      '<span class="rotulo">Você fala português e quer aprender</span><div class="idiomas-grade">' + cartoes + '</div>' +
      '<button type="submit" class="btn primario grande bloco">Começar a jornada</button></form></div>' + existentes + '</div>';
  }

  /* ================= app: componentes ================= */
  function statusPill(st) {
    return st.carimbo ? '<span class="pill ok">Concluída</span>' : st.assistida ? '<span class="pill andamento">Em andamento</span>' : '<span class="pill nova">Nova</span>';
  }

  function etapasPontos(st) {
    const passos = [['Assistir', st.assistida], ['Treinar', st.treinos > 0], ['Conversar', st.conversas > 0]];
    return '<div class="etapas">' + passos.map((x) => '<span class="etapa' + (x[1] ? ' feita' : '') + '">' + (x[1] ? icone('check', 12) : '<i></i>') + x[0] + '</span>').join('') + '</div>';
  }

  function cartaoCena(p, c) {
    const st = D.statusCena(p, c);
    const feitas = (st.assistida ? 1 : 0) + (st.treinos > 0 ? 1 : 0) + (st.conversas > 0 ? 1 : 0);
    return '<a class="cena-card" href="#/cena/' + c.id + '"><div class="cena-topo" style="' + gradiente(c) + '"><div class="cena-ico">' + icone(c.icone, 28) + '</div>' + statusPill(st) + '</div>' +
      '<div class="cena-corpo"><small>' + esc(c.subtitulo) + '</small><h3>' + esc(c.titulo) + '</h3>' + etapasPontos(st) +
      '<div class="dominio"><div class="dominio-barra' + (feitas === 3 ? ' cheia' : '') + '"><i style="width:' + Math.round(feitas / 3 * 100) + '%"></i></div><span>' + (feitas === 3 ? 'Cena concluída' : feitas + ' de 3 etapas') + '</span></div>' +
      (st.assistida ? '<p class="dica-card">Domínio das frases: <strong>' + st.dominio + '%</strong>' + (st.carimbo && st.dominio < 100 ? ' · sobe com as revisões do Caderno' : '') + '</p>' : '') + '</div></a>';
  }

  function semanaHtml(p, n) {
    const L = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
    return '<div class="semana">' + D.semana(p, n).map((d) =>
      '<div class="dia' + (d.ativo ? ' ativo' : '') + (d.hoje ? ' hoje' : '') + '" title="' + LL.u.dataCurta(d.data) + (d.ativo ? ': você estudou' : '') + '"><span>' + L[d.dia] + '</span><i>' + (d.ativo ? icone('check', 12) : '') + '</i></div>').join('') + '</div>';
  }

  /* ================= app: telas ================= */
  function destinos(p) {
    const idioma = D.idioma(p);
    const cenas = D.cenas(p);
    const prox = D.proximaCena(p);
    const st = D.statusCena(p, prox);
    const pend = D.pendentes(p).length;
    const vistas = D.vistas(p).length;
    const seq = D.sequencia(p);
    const data = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    const tudoFeito = !st.proximo;

    const continuar = tudoFeito
      ? '<a class="continuar-card" style="' + gradiente(prox) + '" href="#/caderno"><div><small>Parabéns!</small><h2>Você concluiu todas as cenas de ' + esc(idioma.nome) + '</h2><p>Continue fixando as frases pelo Caderno.</p></div><span class="btn branco">Abrir o Caderno ' + icone('chevron', 16) + '</span></a>'
      : '<a class="continuar-card" style="' + gradiente(prox) + '" href="#/cena/' + prox.id + '/' + st.proximo + '"><div><small>' + (vistas === 0 && !st.assistida ? 'Comece por aqui' : 'Continue de onde parou') + '</small><h2>' + esc(prox.titulo) + '</h2><p>Próximo passo: ' + ETAPAS[st.proximo].rotulo.toLowerCase() + '</p></div><span class="btn branco">' + icone(ETAPAS[st.proximo].icone, 16) + ' ' + (st.assistida ? 'Continuar' : 'Começar') + '</span></a>';

    const revisao = pend > 0
      ? '<div class="mini-card"><div class="mini-ico atencao">' + icone('refresh', 20) + '</div><div class="mini-txt"><h3>Revisão do dia</h3><p>' + plural(pend, 'frase pede', 'frases pedem') + ' atenção hoje.</p></div><a class="btn primario" href="#/revisar">Revisar</a></div>'
      : '<div class="mini-card"><div class="mini-ico ok">' + icone('check', 20) + '</div><div class="mini-txt"><h3>Revisão do dia</h3><p>' + (vistas ? 'Tudo em dia por aqui.' : 'Assista a uma cena para começar.') + '</p></div>' + (vistas ? '<a class="btn secundario" href="#/revisar/livre">Reforçar</a>' : '') + '</div>';

    return '<div class="pagina"><header class="pagina-topo"><div><p class="data">' + esc(data) + '</p><h1>' + LL.u.saudacao() + ', ' + esc(p.nome) + '</h1></div>' +
      '<div class="selo-seq" title="Dias seguidos estudando">' + icone('calendar', 18) + '<strong>' + seq + '</strong><span>' + (seq === 1 ? 'dia seguido' : 'dias seguidos') + '</span></div></header>' +
      '<section class="hoje">' + continuar + '<div class="hoje-lado">' + revisao +
      '<div class="mini-card semana-card"><div class="mini-txt"><h3>Sua semana</h3>' + semanaHtml(p, 7) + '</div></div></div></section>' +
      '<section><div class="secao-topo"><h2>Destinos em ' + esc(idioma.nome) + '</h2><span class="suave">' + plural(cenas.length, 'cena', 'cenas') + '</span></div><div class="cenas-grade">' + cenas.map((c) => cartaoCena(p, c)).join('') + '</div></section></div>';
  }

  function passoCena(c, st, chave, titulo, desc, liberado, feito, recomendado, extra) {
    const e = ETAPAS[chave];
    const rotulo = feito ? (chave === 'assistir' ? 'Rever' : 'Repetir') : (chave === 'assistir' ? 'Assistir' : chave === 'treinar' ? 'Treinar' : 'Conversar');
    return '<div class="passo-cena' + (feito ? ' feito' : '') + (recomendado ? ' recomendado' : '') + (!liberado ? ' travado' : '') + '">' +
      '<div class="passo-cena-ico">' + icone(liberado ? e.icone : 'lock', 22) + '</div><div class="passo-cena-txt">' +
      '<h3>' + titulo + (feito ? ' <span class="pill ok">Feito</span>' : recomendado ? ' <span class="pill destaque">Próximo passo</span>' : '') + '</h3>' +
      '<p>' + desc + '</p>' + (extra ? '<small>' + extra + '</small>' : '') + '</div>' +
      (liberado ? '<a class="btn ' + (recomendado ? 'primario' : 'secundario') + '" href="#/cena/' + c.id + '/' + chave + '">' + rotulo + '</a>'
        : '<span class="btn desativado" aria-disabled="true">Assista primeiro</span>') + '</div>';
  }

  function cena(p, c) {
    const st = D.statusCena(p, c);
    const lista = st.assistida
      ? '<ul class="frases-lista">' + c.frases.map((f) =>
        '<li><div class="frase-txt"><strong>' + LL.glosa.marcar(f.alvo, c.glossario) + '</strong><small>' + esc(f.base) + '</small></div><div class="frase-lado">' + LL.voz.botao(f.alvo) + LL.ui.nivel(D.nivel(p, f.id)) + '</div></li>').join('') + '</ul>'
      : '<div class="vazio-bloco">' + icone('lock', 24) + '<p>As frases desta cena aparecem aqui depois que você assistir à conversa.</p></div>';
    return '<div class="pagina"><a class="voltar" href="#/destinos">' + icone('back', 16) + ' Destinos</a>' +
      '<header class="cena-banner" style="' + gradiente(c) + '"><div class="cena-banner-ico">' + icone(c.icone, 34) + '</div><div class="cena-banner-txt"><small>' + esc(c.subtitulo) + '</small><h1>' + esc(c.titulo) + '</h1><p>' + esc(c.cenario) + '</p></div>' +
      '<div class="cena-banner-lado">' + (st.carimbo ? '<div class="carimbo-mini">' + carimboSvg(c, st.carimbo, true) + '<small>Carimbo de ' + LL.u.dataCurta(st.carimbo) + '</small></div>' : '<div class="dominio-anel"><strong>' + st.dominio + '%</strong><small>domínio</small></div>') + '</div></header>' +
      '<section><div class="secao-topo"><h2>Sua jornada nesta cena</h2></div><div class="passos-cena">' +
      passoCena(c, st, 'assistir', 'Assista à conversa', 'Veja o diálogo acontecer, ouça cada frase e descubra o significado das palavras.', true, st.assistida, st.proximo === 'assistir') +
      passoCena(c, st, 'treinar', 'Treine as frases', 'Exercícios que ficam mais difíceis conforme você acerta.', st.assistida, st.treinos > 0, st.proximo === 'treinar', st.treinos ? plural(st.treinos, 'treino feito', 'treinos feitos') : '') +
      passoCena(c, st, 'conversar', 'Converse', 'Faça o seu papel na cena, escolhendo o que dizer a cada vez.', st.assistida, st.conversas > 0, st.proximo === 'conversar', st.conversas ? plural(st.conversas, 'conversa feita', 'conversas feitas') : '') +
      '</div></section><section><div class="secao-topo"><h2>Frases da cena</h2><span class="suave">' + plural(c.frases.length, 'frase', 'frases') + '</span></div>' + lista + '</section></div>';
  }

  function rotuloProx(s) {
    const dias = LL.u.diasEntre(LL.u.hoje(), s.prox);
    return dias <= 0 ? '<span class="prox hoje">Revisar hoje</span>' : '<span class="prox">Revisar ' + (dias === 1 ? 'amanhã' : 'em ' + dias + ' dias') + '</span>';
  }

  function caderno(p) {
    const cenas = D.cenas(p);
    const vistas = D.vistas(p);
    const pend = D.pendentes(p).length;
    const t = D.totais(p);
    const filtradas = vistas.filter((x) => filtroCaderno === 'todas' || x.cena.id === filtroCaderno);

    const acao = vistas.length === 0 ? ''
      : pend > 0
        ? '<div class="alerta-card"><div class="mini-ico atencao">' + icone('refresh', 22) + '</div><div class="mini-txt"><h3>' + plural(pend, 'frase pede', 'frases pedem') + ' revisão hoje</h3><p>Revisar agora é o que mais faz você lembrar depois.</p></div><a class="btn primario" href="#/revisar">Revisar agora</a></div>'
        : '<div class="alerta-card ok"><div class="mini-ico ok">' + icone('check', 22) + '</div><div class="mini-txt"><h3>Tudo em dia</h3><p>Nenhuma frase pede revisão hoje. Quer reforçar as mais fracas mesmo assim?</p></div><a class="btn secundario" href="#/revisar/livre">Praticar</a></div>';

    const abas = '<div class="abas-filtro" role="tablist"><button type="button" role="tab" class="aba-f' + (filtroCaderno === 'todas' ? ' ativa' : '') + '" data-acao="filtro" data-v="todas">Todas</button>' +
      cenas.map((c) => '<button type="button" role="tab" class="aba-f' + (filtroCaderno === c.id ? ' ativa' : '') + '" data-acao="filtro" data-v="' + c.id + '">' + esc(c.titulo) + '</button>').join('') + '</div>';

    const lista = filtradas.length
      ? '<ul class="frases-lista">' + filtradas.map((x) => {
        const s = D.estadoFrase(p, x.frase.id);
        return '<li><div class="frase-txt"><strong>' + LL.glosa.marcar(x.frase.alvo, x.cena.glossario) + '</strong><small>' + esc(x.frase.base) + '</small></div>' +
          '<div class="frase-lado">' + LL.voz.botao(x.frase.alvo) + '<div class="frase-info">' + LL.ui.nivel(s.nivel) + rotuloProx(s) + '</div></div></li>';
      }).join('') + '</ul>'
      : '<div class="vazio-bloco grande">' + icone('book', 30) + '<h3>Seu caderno ainda está vazio</h3><p>Assista a uma conversa e as frases aparecem aqui, com o nível de domínio de cada uma.</p><a class="btn primario" href="#/destinos">Escolher uma cena</a></div>';

    return '<div class="pagina"><header class="pagina-topo"><div><p class="data">Frases que você já viu</p><h1>Caderno</h1></div></header>' +
      '<div class="resumo-chips"><div class="chip-stat"><strong>' + t.dominadas + '</strong><span>dominadas</span></div><div class="chip-stat"><strong>' + t.aprendendo + '</strong><span>aprendendo</span></div><div class="chip-stat"><strong>' + t.novas + '</strong><span>novas</span></div></div>' +
      acao + (vistas.length ? abas : '') + lista + '</div>';
  }

  function progresso(p) {
    const t = D.totais(p);
    const cenas = D.cenas(p);
    const total = t.dominadas + t.aprendendo + t.novas;
    const pct = (n) => (total ? Math.round(n / total * 100) : 0);
    const seq = D.sequencia(p);

    const carimbos = cenas.map((c) => {
      const st = D.statusCena(p, c);
      return '<div class="carimbo' + (st.carimbo ? ' ganho' : '') + '">' + carimboSvg(c, st.carimbo, !!st.carimbo) + '<strong>' + esc(c.titulo) + '</strong><small>' + (st.carimbo ? 'Conquistado em ' + LL.u.dataCurta(st.carimbo) : 'Assistir, treinar e conversar') + '</small></div>';
    }).join('');

    return '<div class="pagina"><header class="pagina-topo"><div><p class="data">' + esc(D.idioma(p).nome) + '</p><h1>Seu progresso</h1></div></header>' +
      '<div class="stats"><div class="stat-card">' + icone('calendar', 20) + '<strong>' + seq + '</strong><span>' + (seq === 1 ? 'dia seguido' : 'dias seguidos') + '</span></div>' +
      '<div class="stat-card">' + icone('chart', 20) + '<strong>' + t.dias + '</strong><span>' + (t.dias === 1 ? 'dia estudado' : 'dias estudados') + '</span></div>' +
      '<div class="stat-card">' + icone('spark', 20) + '<strong>' + t.dominadas + '</strong><span>frases dominadas</span></div>' +
      '<div class="stat-card">' + icone('award', 20) + '<strong>' + t.carimbos + '/' + cenas.length + '</strong><span>carimbos</span></div></div>' +
      '<section class="caixa"><div class="secao-topo"><h2>Últimas duas semanas</h2></div>' + semanaHtml(p, 14) + '</section>' +
      '<section class="caixa"><div class="secao-topo"><h2>Como estão suas frases</h2><span class="suave">' + plural(total, 'frase', 'frases') + '</span></div>' +
      (total ? '<div class="empilhada" role="img" aria-label="' + t.dominadas + ' dominadas, ' + t.aprendendo + ' aprendendo, ' + t.novas + ' novas"><i class="dom" style="width:' + pct(t.dominadas) + '%"></i><i class="apr" style="width:' + pct(t.aprendendo) + '%"></i><i class="nov" style="width:' + pct(t.novas) + '%"></i></div>' +
        '<ul class="legenda"><li><i class="dom"></i>Dominadas (nível 4 e 5)</li><li><i class="apr"></i>Aprendendo (nível 1 a 3)</li><li><i class="nov"></i>Novas (nível 0)</li></ul>'
        : '<p class="suave">Assista a uma cena para suas frases aparecerem aqui.</p>') + '</section>' +
      '<section><div class="secao-topo"><h2>Passaporte</h2><span class="suave">Cada cena concluída vale um carimbo</span></div><div class="carimbos">' + carimbos + '</div></section></div>';
  }

  /* ================= estrutura do app ================= */
  function nav(p, ativo) {
    const pend = D.pendentes(p).length;
    const itens = [['destinos', 'Destinos', 'compass'], ['caderno', 'Caderno', 'book'], ['progresso', 'Progresso', 'chart']];
    return itens.map((i) =>
      '<a class="nav-item' + (ativo === i[0] ? ' ativo' : '') + '" href="#/' + i[0] + '"' + (ativo === i[0] ? ' aria-current="page"' : '') + '>' + icone(i[2], 22) + '<span>' + i[1] + '</span>' +
      (i[0] === 'caderno' && pend > 0 ? '<b class="selo-num" aria-label="' + pend + ' para revisar">' + pend + '</b>' : '') + '</a>').join('');
  }

  function lateral(p, ativo) {
    const i = D.idioma(p);
    return logo('#/destinos') + '<nav class="nav" aria-label="Principal">' + nav(p, ativo) + '</nav>' +
      '<button type="button" class="usuario" data-acao="menu" aria-haspopup="true" aria-label="Menu do perfil"><span class="avatar">' + esc(LL.u.iniciais(p.nome)) + '</span>' +
      '<span class="usuario-txt"><strong>' + esc(p.nome) + '</strong><small><i style="background:' + i.cor + '"></i>' + i.nome + '</small></span>' + icone('more', 18) + '</button>';
  }

  function topoMobile(p) {
    return logo('#/destinos') + '<button type="button" class="usuario mini" data-acao="menu" aria-haspopup="true" aria-label="Menu do perfil"><span class="avatar">' + esc(LL.u.iniciais(p.nome)) + '</span></button>';
  }

  function menu(p) {
    const voz = LL.voz.disponivel;
    return '<div class="menu-sec"><small>Idioma que estou aprendendo</small>' + LL.dados.idiomas.map((i) =>
      '<button type="button" class="menu-item' + (i.codigo === p.destino ? ' ativo' : '') + '" data-acao="idioma" data-v="' + i.codigo + '"><span class="idioma-sigla mini" style="background:' + i.cor + '">' + i.sigla + '</span>' + i.nome + (i.codigo === p.destino ? icone('check', 16) : '') + '</button>').join('') + '</div>' +
      '<div class="menu-sec"><label class="chave"><input type="checkbox" data-acao="cfg" data-k="traducao"' + (p.config.traducao ? ' checked' : '') + '><span class="chave-trilho"></span><span>Mostrar traduções e dicas</span></label>' +
      (voz ? '<label class="chave"><input type="checkbox" data-acao="cfg" data-k="voz"' + (p.config.voz !== false ? ' checked' : '') + '><span class="chave-trilho"></span><span>Pronúncia em áudio</span></label>' : '<p class="menu-nota">Seu navegador não tem voz instalada: os botões de áudio ficam ocultos.</p>') + '</div>' +
      '<div class="menu-sec"><button type="button" class="menu-item" data-acao="dados">Ver meus dados (JSON)</button><button type="button" class="menu-item" data-acao="sair-conta">Sair da conta</button><button type="button" class="menu-item perigo" data-acao="apagar">Apagar todos os dados</button></div>';
  }

  LL.telas = {
    landing, comecar, destinos, cena, caderno, progresso, lateral, topoMobile, nav, menu, carimboSvg,
    definirFiltro(v) { filtroCaderno = v; }
  };
})(window.LL);
