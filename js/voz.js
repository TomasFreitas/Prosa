/* Voz do navegador (síntese de fala). Opcional: sem ela, o app segue funcionando e esconde os botões de áudio. */
(function (LL) {
  'use strict';

  const disponivel = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);

  /* Vozes de melhor qualidade costumam trazer estas palavras no nome (Edge, Chrome, Safari). */
  const BOAS = /natural|neural|online|google|premium|enhanced|siri/i;
  /* Vozes "de efeito" do macOS, que não servem para ensinar pronúncia. */
  const RUINS = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;

  let vozes = [];
  const escolhidas = {};

  function carregarVozes() {
    try { vozes = window.speechSynthesis.getVoices() || []; } catch (e) { vozes = []; }
    Object.keys(escolhidas).forEach((k) => { delete escolhidas[k]; });
  }

  function nota(v, lang) {
    const alvo = lang.toLowerCase().replace('_', '-');
    const vl = (v.lang || '').toLowerCase().replace('_', '-');
    let n = vl === alvo ? 100 : 50;
    if (BOAS.test(v.name)) { n += 30; }
    if (RUINS.test(v.name)) { n -= 80; }
    if (v.localService === false) { n += 5; }
    return n;
  }

  /* Melhor voz instalada para o idioma (ex.: 'en-US'). null se não houver nenhuma desse idioma. */
  function vozPara(lang) {
    if (lang in escolhidas) { return escolhidas[lang]; }
    const prefixo = lang.slice(0, 2).toLowerCase();
    const candidatas = vozes.filter((v) => (v.lang || '').toLowerCase().slice(0, 2) === prefixo);
    candidatas.sort((a, b) => nota(b, lang) - nota(a, lang));
    const v = candidatas[0] || null;
    if (vozes.length) { escolhidas[lang] = v; }
    return v;
  }

  function langAtual() {
    const p = LL.db.perfil();
    const idioma = LL.dados.idiomas.find((i) => i.codigo === (p ? p.destino : 'en'));
    return idioma ? idioma.voz : 'en-US';
  }

  if (disponivel) {
    carregarVozes();
    /* No Chrome a lista chega depois de a página abrir. */
    try { window.speechSynthesis.addEventListener('voiceschanged', carregarVozes); } catch (e) { /* nada */ }
  }

  const voz = {
    disponivel: disponivel,

    /* Sem voz do idioma estudado, é melhor não tocar nada do que ler com sotaque errado. */
    ativa() {
      const p = LL.db.perfil();
      if (!disponivel || (p && p.config.voz === false)) { return false; }
      return !vozes.length || !!vozPara(langAtual());
    },

    falar(texto, lento) {
      if (!voz.ativa() || !texto) { return; }
      const lang = langAtual();
      const v = vozPara(lang);
      if (vozes.length && !v) { return; }
      try {
        const u = new window.SpeechSynthesisUtterance(texto);
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = lang; }
        u.rate = lento ? 0.7 : 0.95;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      } catch (e) { /* sem voz instalada */ }
    },

    parar() {
      if (disponivel) { try { window.speechSynthesis.cancel(); } catch (e) { /* nada */ } }
    },

    /* botão de áudio pronto para usar em qualquer lugar */
    botao(texto, opcoes) {
      if (!voz.ativa()) { return ''; }
      const o = opcoes || {};
      return '<button type="button" class="btn-som' + (o.grande ? ' grande' : '') + (o.lento ? ' lento' : '') + '" data-acao="falar" data-texto="' +
        LL.u.esc(texto) + '"' + (o.lento ? ' data-lento="1"' : '') + ' aria-label="' + (o.lento ? 'Ouvir devagar' : 'Ouvir') + '">' +
        LL.icone(o.lento ? 'slow' : 'volume', o.grande ? 28 : 18) + (o.rotulo ? '<span>' + o.rotulo + '</span>' : '') + '</button>';
    }
  };

  LL.voz = voz;
})(window.LL);
