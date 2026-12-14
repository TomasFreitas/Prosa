/* Utilitários gerais. Tudo fica no objeto global LL (um único "namespace" para o projeto). */
window.LL = window.LL || {};

(function (LL) {
  'use strict';

  const $ = (seletor, raiz) => (raiz || document).querySelector(seletor);
  const $$ = (seletor, raiz) => Array.from((raiz || document).querySelectorAll(seletor));

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

  /* Comparação "tolerante": ignora maiúsculas, acentos e pontuação. */
  function normalizar(s) {
    return String(s)
      .toLowerCase()
      .replace(/œ/g, 'oe')
      .replace(/æ/g, 'ae')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* Chave de dicionário: minúscula, sem pontuação, mantém acentos e apóstrofo. */
  const limpar = (t) => String(t).toLowerCase().replace(/[.,!?¿¡;:…]/g, '').trim();

  /* Palavras de uma frase, sem sinais de pontuação soltos (útil para o banco de palavras). */
  const palavras = (frase) =>
    String(frase)
      .split(/\s+/)
      .map((t) => t.replace(/^[¿¡]+/, '').replace(/[.,!?;:…]+$/, ''))
      .filter(Boolean);

  function embaralhar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const amostra = (lista, n) => embaralhar(lista).slice(0, n);

  /* Datas no formato AAAA-MM-DD, no horário local. */
  function dataISO(d) {
    const m = d.getMonth() + 1;
    const dia = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dia < 10 ? '0' : '') + dia;
  }
  function hoje(deslocamento) {
    const d = new Date();
    d.setDate(d.getDate() + (deslocamento || 0));
    return dataISO(d);
  }
  function somarDias(iso, n) {
    const [a, m, d] = iso.split('-').map(Number);
    return dataISO(new Date(a, m - 1, d + n));
  }
  function diasEntre(a, b) {
    const [a1, m1, d1] = a.split('-').map(Number);
    const [a2, m2, d2] = b.split('-').map(Number);
    return Math.round((new Date(a2, m2 - 1, d2) - new Date(a1, m1 - 1, d1)) / 86400000);
  }
  function dataCurta(iso) {
    const [, m, d] = iso.split('-');
    return d + '/' + m;
  }

  /* Distância de edição: usada para aceitar erros de digitação pequenos. */
  function distancia(a, b) {
    const m = a.length;
    const n = b.length;
    let anterior = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const atual = [i];
      for (let j = 1; j <= n; j++) {
        atual[j] = Math.min(
          anterior[j] + 1,
          atual[j - 1] + 1,
          anterior[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
      anterior = atual;
    }
    return anterior[n];
  }

  const iniciais = (nome) => (nome || '?').trim().charAt(0).toUpperCase();

  function saudacao() {
    const h = new Date().getHours();
    return h < 5 ? 'Boa madrugada' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  }

  const pausa = (ms) => new Promise((r) => window.setTimeout(r, ms));

  LL.u = { $, $$, esc, normalizar, limpar, palavras, embaralhar, amostra, hoje, somarDias, diasEntre, dataCurta, distancia, iniciais, saudacao, pausa };
})(window.LL);
