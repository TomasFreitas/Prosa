/*
 * Regras do curso: cenas e frases do idioma atual, nível de domínio de cada frase,
 * revisão espaçada, carimbos e estatísticas.
 *
 * Cada frase tem um nível de 0 a 5. Acertar de primeira sobe um nível, errar desce um.
 * O nível define quando a frase volta para revisão: quanto mais alto, mais tarde.
 */
(function (LL) {
  'use strict';

  const INTERVALOS = [0, 1, 2, 4, 7, 14]; /* dias até a próxima revisão, por nível */
  const NIVEL_MAX = 5;
  const NIVEL_DOMINADA = 4;
  const { hoje, somarDias } = LL.u;

  const idioma = (p) => LL.dados.idiomas.find((i) => i.codigo === p.destino);
  const texto = (p, s) => String(s).replace(/\{nome\}/g, p.nome);

  function montarCena(p, c) {
    const d = LL.dados.linhas[p.destino][c.id];
    return Object.assign({}, c, {
      glossario: d.glossario,
      frases: d.falas.map((f, i) => ({
        id: c.id + ':' + i, i: i, cenaId: c.id, o: f[0] === 'o', alvo: texto(p, f[1]), base: texto(p, f[2])
      }))
    });
  }

  const cenas = (p) => LL.dados.cenas.filter((c) => LL.dados.linhas[p.destino] && LL.dados.linhas[p.destino][c.id]).map((c) => montarCena(p, c));
  const cena = (p, id) => cenas(p).find((c) => c.id === id) || null;

  const estadoFrase = (p, id) => LL.db.prog(p).frases[id] || null;
  const nivel = (p, id) => { const s = estadoFrase(p, id); return s ? s.nivel : 0; };

  /* Depois de assistir à conversa, as frases entram no Caderno. */
  function marcarAssistida(p, c) {
    const prog = LL.db.prog(p);
    c.frases.forEach((f) => {
      if (!prog.frases[f.id]) { prog.frases[f.id] = { nivel: 0, prox: hoje(), vezes: 0, erros: 0 }; }
    });
    prog.cenas[c.id] = Object.assign({ treinos: 0, conversas: 0, carimbo: null }, prog.cenas[c.id], { assistida: true });
    LL.db.salvar();
  }

  /* Registra o resultado de uma frase (só a primeira tentativa de cada exercício vale). */
  function resultado(p, frase, acertou) {
    const prog = LL.db.prog(p);
    const s = prog.frases[frase.id] || (prog.frases[frase.id] = { nivel: 0, prox: hoje(), vezes: 0, erros: 0 });
    const antes = s.nivel;
    s.vezes++;
    if (acertou) { s.nivel = Math.min(NIVEL_MAX, s.nivel + 1); } else { s.erros++; s.nivel = Math.max(0, s.nivel - 1); }
    s.prox = somarDias(hoje(), INTERVALOS[s.nivel]);
    return { antes: antes, depois: s.nivel };
  }

  function registrarEstudo(p, n) {
    p.dias[hoje()] = (p.dias[hoje()] || 0) + (n || 1);
  }

  /* Conta o treino ou a conversa; devolve true se esta conclusão rendeu o carimbo da cena. */
  function concluirEtapa(p, cenaId, etapa) {
    const prog = LL.db.prog(p);
    const c = prog.cenas[cenaId] || (prog.cenas[cenaId] = { assistida: false, treinos: 0, conversas: 0, carimbo: null });
    c[etapa] = (c[etapa] || 0) + 1;
    let ganhou = false;
    if (c.assistida && c.treinos > 0 && c.conversas > 0 && !c.carimbo) { c.carimbo = hoje(); ganhou = true; }
    LL.db.salvar();
    return ganhou;
  }

  function todasAsFrases(p) {
    const out = [];
    cenas(p).forEach((c) => c.frases.forEach((f) => out.push({ frase: f, cena: c })));
    return out;
  }

  const vistas = (p) => todasAsFrases(p).filter((x) => estadoFrase(p, x.frase.id));

  /* Frases que pedem revisão hoje: as mais fracas primeiro. */
  function pendentes(p) {
    return vistas(p)
      .filter((x) => estadoFrase(p, x.frase.id).prox <= hoje())
      .sort((a, b) => nivel(p, a.frase.id) - nivel(p, b.frase.id));
  }

  function fracas(p, n) {
    return LL.u.embaralhar(vistas(p)).sort((a, b) => nivel(p, a.frase.id) - nivel(p, b.frase.id)).slice(0, n);
  }

  function dominioCena(p, c) {
    const soma = c.frases.reduce((t, f) => t + nivel(p, f.id), 0);
    return Math.round(soma / (NIVEL_MAX * c.frases.length) * 100);
  }

  function statusCena(p, c) {
    const s = LL.db.prog(p).cenas[c.id] || {};
    const st = { assistida: !!s.assistida, treinos: s.treinos || 0, conversas: s.conversas || 0, carimbo: s.carimbo || null, dominio: dominioCena(p, c) };
    st.proximo = !st.assistida ? 'assistir' : st.treinos === 0 ? 'treinar' : st.conversas === 0 ? 'conversar' : null;
    return st;
  }

  /* Cena sugerida para continuar: a primeira que ainda tem etapa por fazer. */
  function proximaCena(p) {
    const lista = cenas(p);
    return lista.find((c) => statusCena(p, c).proximo) || lista[0];
  }

  function sequencia(p) {
    let d = hoje();
    if (!p.dias[d]) { d = hoje(-1); }
    let n = 0;
    while (p.dias[d]) { n++; d = somarDias(d, -1); }
    return n;
  }

  function semana(p, n) {
    const out = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = hoje(-i);
      out.push({ data: d, ativo: !!p.dias[d], hoje: i === 0, dia: new Date(d + 'T12:00:00').getDay() });
    }
    return out;
  }

  function totais(p) {
    const t = { dominadas: 0, aprendendo: 0, novas: 0, carimbos: 0, dias: Object.keys(p.dias).length };
    vistas(p).forEach((x) => {
      const n = nivel(p, x.frase.id);
      if (n >= NIVEL_DOMINADA) { t.dominadas++; } else if (n >= 1) { t.aprendendo++; } else { t.novas++; }
    });
    cenas(p).forEach((c) => { if (statusCena(p, c).carimbo) { t.carimbos++; } });
    return t;
  }

  LL.dominio = {
    INTERVALOS, NIVEL_MAX, NIVEL_DOMINADA, idioma, texto, cenas, cena, estadoFrase, nivel, marcarAssistida, resultado,
    registrarEstudo, concluirEtapa, todasAsFrases, vistas, pendentes, fracas, dominioCena, statusCena, proximaCena,
    sequencia, semana, totais
  };
})(window.LL);
