/*
 * Exercícios. Cada frase vira um exercício diferente conforme o nível de domínio:
 *   nível 0-1  reconhecer   (ler a frase e escolher o significado)
 *   nível 1-2  completar    (escolher a palavra que falta)
 *   nível 2-3  montar       (montar a frase com um banco de palavras)
 *   nível 3-4  ouvir        (ouvir e escolher o que foi dito)
 *   nível 4-5  escrever     (traduzir digitando)
 */
(function (LL) {
  'use strict';

  const { esc, limpar, palavras, embaralhar, amostra, normalizar, distancia } = LL.u;
  const icone = LL.icone;

  /* ---------- palavras com dica ao tocar ---------- */
  const glosa = {
    marcar(frase, glossario) {
      const mapa = {};
      glossario.forEach((g) => { mapa[g[0]] = g[1]; });
      const toks = String(frase).split(/\s+/);
      const out = [];
      let i = 0;
      while (i < toks.length) {
        let achou = false;
        for (let n = Math.min(4, toks.length - i); n >= 1 && !achou; n--) {
          const grupo = toks.slice(i, i + n);
          const chave = limpar(grupo.join(' '));
          if (chave && mapa[chave] !== undefined) {
            const pre = grupo[0].match(/^[¿¡"“(]*/)[0];
            const pos = grupo[n - 1].match(/[.,!?;:…"”)]*$/)[0];
            const miolo = grupo.join(' ').replace(/^[¿¡"“(]+/, '').replace(/[.,!?;:…"”)]+$/, '');
            out.push(esc(pre) + '<span class="gl" data-acao="glosa" data-sig="' + esc(mapa[chave]) + '" tabindex="0">' + esc(miolo) + '</span>' + esc(pos));
            i += n;
            achou = true;
          }
        }
        if (!achou) { out.push(esc(toks[i])); i++; }
      }
      return out.join(' ');
    }
  };

  /* ---------- geração ---------- */
  function outras(ctx, frase) { return ctx.cena.frases.filter((f) => f.id !== frase.id); }

  function tiposDoNivel(n) {
    const tabela = [['reconhecer'], ['reconhecer', 'completar'], ['montar', 'completar'], ['ouvir', 'montar'], ['escrever', 'ouvir'], ['escrever']];
    return tabela[Math.min(n, 5)];
  }

  function base(ctx, frase, tipo) {
    return { tipo: tipo, frase: frase, ctx: ctx, estado: { sel: null, montada: [], texto: '' } };
  }

  function gerarReconhecer(ctx, frase) {
    const ex = base(ctx, frase, 'reconhecer');
    const distintas = outras(ctx, frase).filter((f) => f.base !== frase.base);
    ex.opcoes = embaralhar([frase.base].concat(amostra(distintas, 2).map((f) => f.base)));
    ex.correta = ex.opcoes.indexOf(frase.base);
    return ex;
  }

  function gerarOuvir(ctx, frase) {
    const ex = base(ctx, frase, 'ouvir');
    const distintas = outras(ctx, frase).filter((f) => normalizar(f.alvo) !== normalizar(frase.alvo));
    ex.opcoes = embaralhar([frase.alvo].concat(amostra(distintas, 2).map((f) => f.alvo)));
    ex.correta = ex.opcoes.indexOf(frase.alvo);
    ex.auto = true;
    return ex;
  }

  function gerarCompletar(ctx, frase) {
    const gloss = ctx.cena.glossario.map((g) => g[0]).filter((k) => k.indexOf(' ') === -1);
    const toks = frase.alvo.split(/\s+/);
    const candidatos = [];
    toks.forEach((t, idx) => { if (gloss.indexOf(limpar(t)) !== -1) { candidatos.push(idx); } });
    if (!candidatos.length) { return gerarReconhecer(ctx, frase); }

    const pos = amostra(candidatos, 1)[0];
    const certa = limpar(toks[pos]);
    const naFrase = toks.map(limpar);
    let falsas = amostra(gloss.filter((k) => naFrase.indexOf(k) === -1), 2);
    if (falsas.length < 2) {
      const extra = [];
      outras(ctx, frase).forEach((f) => palavras(f.alvo).slice(1).forEach((w) => {
        const l = limpar(w);
        if (l.length > 2 && naFrase.indexOf(l) === -1 && falsas.indexOf(l) === -1 && extra.indexOf(l) === -1) { extra.push(l); }
      }));
      falsas = falsas.concat(amostra(extra, 2 - falsas.length));
    }
    const ex = base(ctx, frase, 'completar');
    ex.pos = pos;
    ex.opcoes = embaralhar([certa].concat(falsas));
    ex.correta = ex.opcoes.indexOf(certa);
    return ex;
  }

  function gerarMontar(ctx, frase) {
    const ex = base(ctx, frase, 'montar');
    const certas = palavras(frase.alvo);
    const usadas = certas.map(normalizar);
    const pool = [];
    outras(ctx, frase).forEach((f) => palavras(f.alvo).slice(1).forEach((w) => {
      const n = normalizar(w);
      if (w === w.toLowerCase() && n && usadas.indexOf(n) === -1 && pool.indexOf(w) === -1) { pool.push(w); }
    }));
    ex.tiles = embaralhar(certas.concat(amostra(pool, certas.length > 4 ? 3 : 2)));
    return ex;
  }

  function gerarEscrever(ctx, frase) { return base(ctx, frase, 'escrever'); }

  /* "facil" = depois de um erro, volta para o tipo mais simples */
  function gerar(ctx, frase, nivel, facil) {
    let tipo = facil ? 'reconhecer' : amostra(tiposDoNivel(nivel), 1)[0];
    if (tipo === 'ouvir' && !LL.voz.ativa()) { tipo = nivel >= 4 ? 'escrever' : 'completar'; }
    switch (tipo) {
      case 'completar': return gerarCompletar(ctx, frase);
      case 'montar': return gerarMontar(ctx, frase);
      case 'ouvir': return gerarOuvir(ctx, frase);
      case 'escrever': return gerarEscrever(ctx, frase);
      default: return gerarReconhecer(ctx, frase);
    }
  }

  /* ---------- desenho ---------- */
  function listaOpcoes(ex) {
    return '<div class="opcoes" role="radiogroup">' + ex.opcoes.map((o, i) =>
      '<button type="button" class="opcao" role="radio" aria-checked="false" data-acao="opcao" data-i="' + i + '">' +
      '<span class="tecla">' + (i + 1) + '</span><span class="opcao-txt">' + esc(o) + '</span></button>').join('') + '</div>';
  }

  function fraseComLacuna(ex) {
    const toks = ex.frase.alvo.split(/\s+/);
    return toks.map((t, i) => {
      if (i !== ex.pos) { return esc(t); }
      const pre = t.match(/^[¿¡"“(]*/)[0];
      const pos = t.match(/[.,!?;:…"”)]*$/)[0];
      return esc(pre) + '<span class="lacuna" aria-label="espaço em branco"></span>' + esc(pos);
    }).join(' ');
  }

  function desenharTiles(ex) {
    const faixa = ex.estado.montada.map((idx, k) =>
      '<button type="button" class="tile" data-acao="destile" data-k="' + k + '">' + esc(ex.tiles[idx]) + '</button>').join('');
    const banco = ex.tiles.map((t, idx) => {
      const usada = ex.estado.montada.indexOf(idx) !== -1;
      return '<button type="button" class="tile' + (usada ? ' usada' : '') + '" data-acao="tile" data-i="' + idx + '"' + (usada ? ' tabindex="-1" aria-hidden="true"' : '') + '>' + esc(t) + '</button>';
    }).join('');
    return { faixa: faixa, banco: banco };
  }

  function html(ex) {
    const nome = ex.ctx.idioma.nome;
    const f = ex.frase;
    switch (ex.tipo) {
      case 'reconhecer':
        return '<h2 class="instr">O que esta frase significa?</h2>' +
          '<div class="enunciado">' + LL.voz.botao(f.alvo) + '<p class="frase-grande">' + glosa.marcar(f.alvo, ex.ctx.cena.glossario) + '</p></div>' +
          '<p class="dica-leve">Toque numa palavra sublinhada para ver o significado.</p>' + listaOpcoes(ex);
      case 'completar':
        return '<h2 class="instr">Complete a frase</h2>' +
          '<div class="enunciado"><p class="frase-grande">' + fraseComLacuna(ex) + '</p></div>' +
          (ex.ctx.p.config.traducao ? '<p class="traducao-leve">' + esc(f.base) + '</p>' : '') + listaOpcoes(ex);
      case 'montar': {
        const t = desenharTiles(ex);
        return '<h2 class="instr">Monte a frase em ' + esc(nome) + '</h2>' +
          '<div class="enunciado"><p class="frase-grande">' + esc(f.base) + '</p></div>' +
          '<div class="faixa" id="faixa" aria-label="Sua frase">' + t.faixa + '</div><div class="banco" id="banco">' + t.banco + '</div>';
      }
      case 'ouvir':
        return '<h2 class="instr">O que você ouviu?</h2>' +
          '<div class="ouvir-topo">' + LL.voz.botao(f.alvo, { grande: true }) + LL.voz.botao(f.alvo, { grande: true, lento: true }) + '</div>' + listaOpcoes(ex);
      default:
        return '<h2 class="instr">Traduza para ' + esc(nome) + '</h2>' +
          '<div class="enunciado"><p class="frase-grande">' + esc(f.base) + '</p></div>' +
          '<input type="text" id="resposta" class="campo" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escreva em ' + esc(nome) + '" aria-label="Sua tradução">' +
          '<p class="dica-leve">Acentos e maiúsculas não importam.</p>';
    }
  }

  /* ---------- interação ---------- */
  function atualizarOpcoes(ex, raiz) {
    raiz.querySelectorAll('.opcao').forEach((b, i) => {
      const sel = i === ex.estado.sel;
      b.classList.toggle('sel', sel);
      b.setAttribute('aria-checked', sel ? 'true' : 'false');
    });
    const lac = raiz.querySelector('.lacuna');
    if (lac) {
      lac.textContent = ex.estado.sel === null ? '' : ex.opcoes[ex.estado.sel];
      lac.classList.toggle('cheia', ex.estado.sel !== null);
    }
  }

  function atualizarTiles(ex, raiz) {
    const t = desenharTiles(ex);
    raiz.querySelector('#faixa').innerHTML = t.faixa;
    raiz.querySelector('#banco').innerHTML = t.banco;
  }

  const ehOpcoes = (ex) => !!ex.opcoes;

  function opcao(ex, i, raiz) { ex.estado.sel = i; atualizarOpcoes(ex, raiz); }
  function tile(ex, i, raiz) {
    if (ex.estado.montada.indexOf(i) !== -1) { return; }
    ex.estado.montada.push(i);
    atualizarTiles(ex, raiz);
  }
  function destile(ex, k, raiz) { ex.estado.montada.splice(k, 1); atualizarTiles(ex, raiz); }

  function pronto(ex) {
    if (ehOpcoes(ex)) { return ex.estado.sel !== null; }
    if (ex.tipo === 'montar') { return ex.estado.montada.length > 0; }
    return normalizar(ex.estado.texto).length > 0;
  }

  /* ---------- correção ---------- */
  function avaliar(ex) {
    const alvo = ex.frase.alvo;
    if (ehOpcoes(ex)) { return { ok: ex.estado.sel === ex.correta, quase: false }; }
    if (ex.tipo === 'montar') {
      const resp = ex.estado.montada.map((i) => ex.tiles[i]).join(' ');
      return { ok: normalizar(resp) === normalizar(alvo), quase: false, resposta: resp };
    }
    const usuario = normalizar(ex.estado.texto);
    const certo = normalizar(alvo);
    if (usuario === certo) { return { ok: true, quase: false, resposta: ex.estado.texto }; }
    const limite = certo.length > 14 ? 2 : 1;
    const quase = usuario.length > 0 && distancia(usuario, certo) <= limite;
    return { ok: quase, quase: quase, resposta: ex.estado.texto };
  }

  /* Mostra a frase certa destacando as palavras que faltaram na resposta. */
  function destacarErros(alvo, resposta) {
    const dela = palavras(resposta || '').map(normalizar);
    return String(alvo).split(/\s+/).map((t) => {
      const n = normalizar(t);
      return (n && dela.indexOf(n) === -1) ? '<mark>' + esc(t) + '</mark>' : esc(t);
    }).join(' ');
  }

  /* Pinta o resultado no próprio exercício. */
  function revelar(ex, raiz, r) {
    if (ehOpcoes(ex)) {
      raiz.querySelectorAll('.opcao').forEach((b, i) => {
        b.classList.remove('sel');
        b.disabled = true;
        if (i === ex.correta) { b.classList.add('certa'); } else if (i === ex.estado.sel) { b.classList.add('errada'); }
      });
      const lac = raiz.querySelector('.lacuna');
      if (lac) { lac.textContent = ex.opcoes[ex.correta]; lac.classList.add('cheia', r.ok ? 'certa' : 'errada'); }
    } else if (ex.tipo === 'montar') {
      raiz.querySelector('#faixa').classList.add(r.ok ? 'certa' : 'errada');
      raiz.querySelectorAll('.tile').forEach((t) => { t.disabled = true; });
    } else {
      const c = raiz.querySelector('#resposta');
      c.readOnly = true;
      c.classList.add(r.ok ? 'certa' : 'errada');
    }
  }

  LL.glosa = glosa;
  LL.ex = { gerar, html, pronto, avaliar, revelar, destacarErros, opcao, tile, destile, ehOpcoes };
})(window.LL);
