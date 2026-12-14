/*
 * Sessão de treino: uma fila de frases, um exercício de cada vez.
 * Serve para treinar uma cena e também para a revisão do dia.
 *
 * - Só a primeira tentativa de cada frase conta para o nível de domínio.
 * - Frase errada volta logo depois, em um exercício mais fácil.
 * - Nada é gravado até o fim da sessão (sair no meio não conta).
 */
(function (LL) {
  'use strict';

  const { esc } = LL.u;
  const icone = LL.icone;
  const ELOGIOS = ['Isso mesmo!', 'Muito bem!', 'Perfeito!', 'Boa!', 'Certinho!'];

  class Sessao {
    constructor(o) {
      this.p = o.p;
      this.modo = o.modo; /* "cena" ou "revisao" */
      this.cena = o.cena || null;
      this.titulo = o.titulo;
      this.etapa = o.etapa;
      this.cores = o.cena ? o.cena.cores : null;
      this.voltar = o.voltar;
      this.idioma = LL.dominio.idioma(this.p);
      this.itens = o.itens.map((it) => ({
        frase: it.frase, cena: it.cena, nivel: LL.dominio.nivel(this.p, it.frase.id),
        primeira: null, refeitos: 0, errou: false
      }));
      this.fila = LL.u.embaralhar(this.itens);
      this.total = this.itens.length;
      this.feitos = 0;
      this.estado = 'pergunta'; /* pergunta | resposta | fim */
      this.ex = null;
      this.item = null;
    }

    get corpo() { return LL.u.$('#palco-corpo'); }
    get rodape() { return LL.u.$('#palco-rodape'); }

    iniciar() {
      LL.palco.montar({ etapa: this.etapa, titulo: this.titulo, cores: this.cores });
      LL.ativo = this;
      this.proximo();
    }

    proximo() {
      if (!this.fila.length) { this.concluir(); return; }
      this.item = this.fila[0];
      const ctx = { p: this.p, cena: this.item.cena, idioma: this.idioma };
      this.ex = LL.ex.gerar(ctx, this.item.frase, this.item.nivel, this.item.errou);
      this.estado = 'pergunta';
      this.corpo.innerHTML = '<div class="ex entra">' + LL.ex.html(this.ex) + '</div>';
      this.corpo.scrollTop = 0;
      LL.palco.progresso(this.feitos / this.total * 100, (this.feitos + 1 > this.total ? this.total : this.feitos + 1) + ' de ' + this.total);
      this.desenharRodape();
      const campo = LL.u.$('#resposta');
      if (campo) { campo.focus(); }
      if (this.ex.auto) { window.setTimeout(() => { if (LL.ativo === this && this.ex) { LL.voz.falar(this.ex.frase.alvo); } }, 350); }
    }

    desenharRodape() {
      const pronto = LL.ex.pronto(this.ex);
      this.rodape.className = 'palco-rodape';
      this.rodape.innerHTML =
        '<div class="rodape-in"><button type="button" class="btn fantasma" data-acao="naosei">Não sei</button>' +
        '<button type="button" class="btn primario" id="btn-verificar" data-acao="verificar"' + (pronto ? '' : ' disabled') + '>Verificar</button></div>';
    }

    atualizarBotao() {
      const b = LL.u.$('#btn-verificar');
      if (b) { b.disabled = !LL.ex.pronto(this.ex); }
    }

    /* ----- ações vindas da tela ----- */
    acao(nome, el) {
      if (this.estado === 'fim') { return false; }
      if (nome === 'continuar') { this.continuar(); return true; }
      if (this.estado !== 'pergunta') { return false; }
      const i = el ? parseInt(el.dataset.i, 10) : 0;
      if (nome === 'opcao') { LL.ex.opcao(this.ex, i, this.corpo); this.atualizarBotao(); return true; }
      if (nome === 'tile') { LL.ex.tile(this.ex, i, this.corpo); this.atualizarBotao(); return true; }
      if (nome === 'destile') { LL.ex.destile(this.ex, parseInt(el.dataset.k, 10), this.corpo); this.atualizarBotao(); return true; }
      if (nome === 'verificar') { this.verificar(); return true; }
      if (nome === 'naosei') { this.aplicar({ ok: false, quase: false, pulou: true }); return true; }
      return false;
    }

    entrada(valor) {
      if (this.estado !== 'pergunta' || !this.ex) { return; }
      this.ex.estado.texto = valor;
      this.atualizarBotao();
    }

    tecla(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (this.estado === 'resposta') { this.continuar(); } else if (this.estado === 'pergunta') { this.verificar(); }
        return true;
      }
      if (this.estado === 'pergunta' && LL.ex.ehOpcoes(this.ex) && /^[1-9]$/.test(e.key) && parseInt(e.key, 10) <= this.ex.opcoes.length) {
        LL.ex.opcao(this.ex, parseInt(e.key, 10) - 1, this.corpo);
        this.atualizarBotao();
        return true;
      }
      return false;
    }

    verificar() {
      if (this.estado !== 'pergunta' || !LL.ex.pronto(this.ex)) { return; }
      this.aplicar(LL.ex.avaliar(this.ex));
    }

    aplicar(r) {
      const it = this.item;
      this.estado = 'resposta';
      LL.ex.revelar(this.ex, this.corpo, r);
      LL.dominio.registrarEstudo(this.p, 1);
      if (it.primeira === null) { it.primeira = r.ok; }

      this.fila.shift();
      if (r.ok) {
        this.feitos++;
      } else {
        it.errou = true;
        it.refeitos++;
        if (it.refeitos <= 2) { this.fila.splice(Math.min(2, this.fila.length), 0, it); } else { this.feitos++; }
      }
      LL.palco.progresso(this.feitos / this.total * 100, Math.min(this.feitos + 1, this.total) + ' de ' + this.total);
      this.mostrarResultado(r);
      if (this.ex.tipo !== 'ouvir') { LL.voz.falar(it.frase.alvo); }
    }

    mostrarResultado(r) {
      const f = this.item.frase;
      let classe, titulo, icon;
      if (r.ok && !r.quase) { classe = 'ok'; titulo = ELOGIOS[Math.floor(Math.random() * ELOGIOS.length)]; icon = 'check'; }
      else if (r.quase) { classe = 'quase'; titulo = 'Quase lá! Repare na escrita'; icon = 'check'; }
      else { classe = 'erro'; titulo = r.pulou ? 'Sem problema, olha como é' : 'Não foi dessa vez'; icon = 'x'; }

      const mostrarCerta = !r.ok || r.quase;
      const certaHtml = (this.ex.tipo === 'escrever' || this.ex.tipo === 'montar') && mostrarCerta && r.resposta
        ? LL.ex.destacarErros(f.alvo, r.resposta) : esc(f.alvo);

      this.rodape.className = 'palco-rodape resultado ' + classe;
      this.rodape.innerHTML =
        '<div class="rodape-in"><div class="resultado-txt" role="status" aria-live="polite">' +
        '<div class="resultado-ico">' + icone(icon, 20) + '</div><div><strong>' + titulo + '</strong>' +
        '<p class="resultado-frase">' + certaHtml + ' ' + LL.voz.botao(f.alvo) + '</p>' +
        (this.p.config.traducao ? '<p class="resultado-base">' + esc(f.base) + '</p>' : '') + '</div></div>' +
        '<button type="button" class="btn primario" data-acao="continuar" id="btn-continuar">Continuar</button></div>';
      const c = LL.u.$('#btn-continuar');
      if (c) { c.focus(); }
    }

    continuar() {
      if (this.estado !== 'resposta') { return; }
      LL.voz.parar();
      this.proximo();
    }

    /* ----- fim ----- */
    concluir() {
      this.estado = 'fim';
      const p = this.p;
      const mudancas = this.itens.map((it) => {
        const r = LL.dominio.resultado(p, it.frase, it.primeira === true);
        return { frase: it.frase, antes: r.antes, depois: r.depois, ok: it.primeira === true };
      });
      let ganhouCarimbo = false;
      if (this.modo === 'cena') { ganhouCarimbo = LL.dominio.concluirEtapa(p, this.cena.id, 'treinos'); }
      LL.db.salvar();
      LL.app.atualizarShell();

      const acertos = mudancas.filter((m) => m.ok).length;
      const pct = Math.round(acertos / this.total * 100);
      const circ = 2 * Math.PI * 42;
      const titulo = pct === 100 ? 'Sessão perfeita' : pct >= 70 ? 'Muito bem' : 'Bom treino';
      const sub = pct === 100 ? 'Todas de primeira. Dá para ir para a conversa com confiança.'
        : pct >= 70 ? 'As frases que escaparam voltam mais cedo no Caderno.'
        : 'Errar faz parte: as frases difíceis voltam logo na revisão.';

      const linhas = mudancas.map((m) =>
        '<li><div class="resumo-frase"><strong>' + esc(m.frase.alvo) + '</strong><small>' + esc(m.frase.base) + '</small></div>' +
        '<div class="resumo-nivel">' + LL.ui.nivel(m.depois) +
        '<small class="' + (m.depois > m.antes ? 'sobe' : m.depois < m.antes ? 'desce' : '') + '">' +
        (m.depois > m.antes ? '↑ subiu' : m.depois < m.antes ? '↓ voltou' : 'manteve') + '</small></div></li>').join('');

      let acoes;
      if (this.modo === 'cena') {
        const st = LL.dominio.statusCena(p, this.cena);
        acoes = (st.conversas === 0
          ? '<a class="btn primario" href="#/cena/' + this.cena.id + '/conversar">' + icone('chat', 18) + ' Conversar agora</a>'
          : '<a class="btn primario" href="#/cena/' + this.cena.id + '">Voltar à cena</a>') +
          '<button type="button" class="btn secundario" data-acao="repetir">Treinar de novo</button>' +
          '<a class="btn fantasma" href="#/destinos">' + icone('compass', 18) + ' Menu principal</a>';
      } else {
        acoes = '<a class="btn primario" href="#/caderno">Voltar ao Caderno</a>' + '<a class="btn fantasma" href="#/destinos">' + icone('compass', 18) + ' Menu principal</a>';
      }

      LL.palco.progresso(100, 'Pronto');
      this.rodape.className = 'palco-rodape oculto';
      this.rodape.innerHTML = '';
      this.corpo.innerHTML =
        '<div class="fim entra"><div class="anel" role="img" aria-label="' + pct + '% de acerto de primeira">' +
        '<svg viewBox="0 0 100 100" width="132" height="132"><circle cx="50" cy="50" r="42" class="anel-fundo"/>' +
        '<circle cx="50" cy="50" r="42" class="anel-valor" style="stroke-dasharray:' + circ.toFixed(1) + ';stroke-dashoffset:' + (circ * (1 - pct / 100)).toFixed(1) + '"/></svg>' +
        '<div class="anel-txt"><strong>' + pct + '%</strong><small>de primeira</small></div></div>' +
        '<h1>' + titulo + '</h1><p class="suave">' + sub + '</p>' +
        (ganhouCarimbo ? '<div class="aviso-carimbo">' + icone('award', 20) + ' Você conquistou o carimbo de <strong>' + esc(this.cena.titulo) + '</strong> no passaporte!</div>' : '') +
        '<ul class="resumo-lista">' + linhas + '</ul><div class="fim-acoes">' + acoes + '</div></div>';
    }

    repetir() {
      this.fila = LL.u.embaralhar(this.itens.map((it) => ({
        frase: it.frase, cena: it.cena, nivel: LL.dominio.nivel(this.p, it.frase.id), primeira: null, refeitos: 0, errou: false
      })));
      this.itens = this.fila.slice();
      this.feitos = 0;
      this.iniciar();
    }

    sair() {
      if (this.estado === 'fim' || this.feitos === 0) { window.location.hash = this.voltar; return; }
      LL.ui.modal({
        titulo: 'Sair do treino?', texto: 'O que você respondeu até aqui não será contado.',
        botoes: [{ rotulo: 'Continuar treinando', tipo: 'primario' }, { rotulo: 'Sair', tipo: 'secundario', aoClicar: () => { window.location.hash = this.voltar; } }]
      });
    }

    destruir() { /* nada a limpar */ }
  }

  LL.Sessao = Sessao;
})(window.LL);
