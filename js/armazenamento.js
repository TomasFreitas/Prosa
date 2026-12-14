/*
 * Persistência em localStorage (JSON) e acesso ao perfil atual.
 *
 * estado = {
 *   versao, perfilAtual,
 *   perfis: { id: {
 *     id, nome, base, destino, criadoEm,
 *     config: { traducao, voz },
 *     dias:   { "AAAA-MM-DD": exercícios feitos no dia },
 *     progresso: { "pt-en": {
 *        cenas:  { cafe: { assistida, treinos, conversas, carimbo } },
 *        frases: { "cafe:0": { nivel, prox, vezes, erros } }
 *     } }
 *   } }
 * }
 */
(function (LL) {
  'use strict';

  const CHAVE = 'linguaLivre2011';
  const VERSAO = 3;

  const vazio = () => ({ versao: VERSAO, perfilAtual: null, perfis: {} });

  function novoPerfil(id, nome, destino, criadoEm) {
    return {
      id: id, nome: nome, base: 'pt', destino: destino, criadoEm: criadoEm || LL.u.hoje(),
      config: { traducao: true, voz: true }, dias: {}, progresso: {}
    };
  }

  function carregar() {
    try {
      const bruto = window.localStorage.getItem(CHAVE);
      if (!bruto) { return vazio(); }
      const obj = JSON.parse(bruto);
      if (!obj || typeof obj !== 'object' || !obj.perfis) { return vazio(); }
      if (obj.versao !== VERSAO) {
        /* versões antigas: mantém quem é quem e recomeça o progresso */
        const novo = vazio();
        Object.keys(obj.perfis).forEach((id) => {
          const p = obj.perfis[id];
          novo.perfis[id] = novoPerfil(id, p.nome || 'Aluno', p.destino || 'en', p.criadoEm);
        });
        novo.perfilAtual = obj.perfis[obj.perfilAtual] ? obj.perfilAtual : null;
        return novo;
      }
      return obj;
    } catch (e) {
      return vazio();
    }
  }

  const db = {
    estado: carregar(),

    salvar() {
      try { window.localStorage.setItem(CHAVE, JSON.stringify(db.estado)); } catch (e) { /* sem localStorage: segue sem salvar */ }
    },

    perfil() { return db.estado.perfis[db.estado.perfilAtual] || null; },
    perfis() { return Object.keys(db.estado.perfis).map((id) => db.estado.perfis[id]); },
    par(p) { return p.base + '-' + p.destino; },

    /* progresso do idioma atual do perfil (criado sob demanda) */
    prog(p) {
      const k = db.par(p);
      if (!p.progresso[k]) { p.progresso[k] = { cenas: {}, frases: {} }; }
      return p.progresso[k];
    },

    criarPerfil(nome, destino) {
      const id = 'p' + new Date().getTime();
      db.estado.perfis[id] = novoPerfil(id, nome, destino);
      db.estado.perfilAtual = id;
      db.salvar();
      return db.estado.perfis[id];
    },

    entrar(id) {
      if (db.estado.perfis[id]) { db.estado.perfilAtual = id; db.salvar(); }
    },

    sair() { db.estado.perfilAtual = null; db.salvar(); },

    apagarTudo() { db.estado = vazio(); db.salvar(); },

    json() { return JSON.stringify(db.estado, null, 2); }
  };

  LL.db = db;
})(window.LL);
