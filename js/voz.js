/* Voz do navegador (síntese de fala). Opcional: sem ela, o app segue funcionando e esconde os botões de áudio. */
(function (LL) {
  'use strict';

  const disponivel = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);

  const voz = {
    disponivel: disponivel,

    ativa() {
      const p = LL.db.perfil();
      return disponivel && (!p || p.config.voz !== false);
    },

    falar(texto, lento) {
      if (!voz.ativa() || !texto) { return; }
      const p = LL.db.perfil();
      const idioma = LL.dados.idiomas.find((i) => i.codigo === (p ? p.destino : 'en'));
      try {
        const u = new window.SpeechSynthesisUtterance(texto);
        u.lang = idioma ? idioma.voz : 'en-US';
        u.rate = lento ? 0.6 : 0.95;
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
