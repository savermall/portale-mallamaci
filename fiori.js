/* Illustrazioni disegnate a mano in SVG (nessuna foto, nessun file esterno). */
(function () {
  const r = (x) => Math.round(x * 100) / 100;

  function stellaDiNatale() {
    let s = '<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stella di Natale">';
    for (let i = 0; i < 6; i++)
      s += `<path transform="rotate(${i * 60 + 30})" d="M0 0C-17 -22 -19 -62 0 -94C19 -62 17 -22 0 0Z" fill="#2a7a4a"/>` +
           `<path transform="rotate(${i * 60 + 30})" d="M0 -8L0 -76" stroke="#1b5a35" stroke-width="2" opacity=".6"/>`;
    for (let i = 0; i < 8; i++)
      s += `<g transform="rotate(${i * 45})"><path d="M0 0C-19 -20 -23 -58 0 -90C23 -58 19 -20 0 0Z" fill="#c8202b"/>` +
           `<path d="M0 -8L0 -72" stroke="#8c1019" stroke-width="2" opacity=".55"/>` +
           `<path d="M0 -20L-9 -36M0 -34L9 -50" stroke="#8c1019" stroke-width="1.5" opacity=".4"/></g>`;
    for (let i = 0; i < 8; i++)
      s += `<g transform="rotate(${i * 45 + 22.5})"><path d="M0 0C-14 -14 -16 -42 0 -64C16 -42 14 -14 0 0Z" fill="#e5383f"/>` +
           `<path d="M0 -6L0 -50" stroke="#a31620" stroke-width="1.5" opacity=".45"/></g>`;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2, d = i ? 11 : 0;
      s += `<circle cx="${r(Math.cos(a) * d)}" cy="${r(Math.sin(a) * d)}" r="${i ? 5.5 : 7}" fill="${i % 2 ? '#f2b21c' : '#d9a516'}"/>`;
    }
    return s + '</svg>';
  }

  function crisantemo(c1, c2, c3, centro) {
    let s = '<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crisantemo">';
    const strati = [
      { n: 30, cy: -66, rx: 7, ry: 30, f: c1, off: 0 },
      { n: 26, cy: -52, rx: 6.5, ry: 26, f: c2, off: 6 },
      { n: 22, cy: -38, rx: 6, ry: 22, f: c3, off: 0 },
      { n: 16, cy: -24, rx: 5, ry: 16, f: c2, off: 11 },
      { n: 12, cy: -13, rx: 4.5, ry: 11, f: c1, off: 0 },
    ];
    for (const L of strati)
      for (let i = 0; i < L.n; i++)
        s += `<ellipse cx="0" cy="${L.cy}" rx="${L.rx}" ry="${L.ry}" fill="${L.f}" stroke="rgba(0,0,0,.12)" stroke-width=".8" transform="rotate(${r((360 / L.n) * i + L.off)})"/>`;
    s += `<circle r="8" fill="${centro}"/><circle r="3.5" fill="rgba(0,0,0,.18)"/>`;
    return s + '</svg>';
  }

  function margherita(x, y, sc, petalo, cuore) {
    let s = `<g transform="translate(${x} ${y}) scale(${sc})">`;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      s += `<circle cx="${r(Math.cos(a) * 9)}" cy="${r(Math.sin(a) * 9)}" r="6.5" fill="${petalo}"/>`;
    }
    return s + `<circle r="5.5" fill="${cuore}"/></g>`;
  }

  function eden() {
    let s = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spugna per fiori">';
    // steli
    s += '<g stroke="#2a7a4a" stroke-width="3" stroke-linecap="round" fill="none">' +
         '<path d="M72 112C70 86 62 66 56 52"/><path d="M100 120C100 90 104 66 108 44"/>' +
         '<path d="M130 112C134 90 146 74 152 60"/><path d="M88 116C82 98 78 90 70 84"/></g>';
    s += '<path d="M62 78C48 76 42 66 44 58C54 60 62 68 62 78Z" fill="#3b9a5a"/>' +
         '<path d="M140 88C152 86 160 78 160 68C150 70 142 78 140 88Z" fill="#3b9a5a"/>';
    s += margherita(56, 50, 1.25, '#ff8fb1', '#f2b21c') + margherita(108, 42, 1.5, '#ffd24a', '#c8202b') +
         margherita(152, 58, 1.2, '#ffffff', '#f2b21c') + margherita(70, 82, .9, '#c9a2ff', '#f2b21c');
    // blocco
    s += '<polygon points="28,116 100,92 172,116 100,142" fill="#bfe8c4"/>' +
         '<polygon points="28,116 100,142 100,186 28,160" fill="#4fae64"/>' +
         '<polygon points="100,142 172,116 172,160 100,186" fill="#3b8f4f"/>';
    const pori = [[48,126],[66,140],[82,136],[40,146],[60,156],[84,160],[90,172],[112,150],[130,142],[150,128],[140,160],[120,170],[158,142],[100,112],[130,116],[70,116]];
    for (const [px, py] of pori)
      s += `<ellipse cx="${px}" cy="${py}" rx="3.2" ry="2" fill="rgba(0,0,0,.2)"/>`;
    return s + '</svg>';
  }

  function foglie() {
    let s = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Foglie">';
    const f = (rot, col, sc) => `<g transform="translate(100 176) rotate(${rot}) scale(${sc})"><path d="M0 0C-34 -34 -34 -104 0 -156C34 -104 34 -34 0 0Z" fill="${col}"/><path d="M0 -6L0 -140M0 -40L-16 -62M0 -64L16 -88M0 -90L-13 -108" stroke="rgba(0,0,0,.25)" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
    s += f(-48, '#2f8a55', .86) + f(48, '#2f8a55', .86) + f(-22, '#46a96b', 1) + f(22, '#46a96b', 1) + f(0, '#63c286', 1.08);
    // monete
    s += '<g><circle cx="150" cy="150" r="22" fill="#f2b21c" stroke="#b9820a" stroke-width="3"/><text x="150" y="159" text-anchor="middle" font-size="26" font-weight="700" font-family="Georgia,serif" fill="#8a5d05">€</text></g>';
    return s + '</svg>';
  }

  function marchio() {
    return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="30" fill="#1f6b45"/><circle cx="32" cy="32" r="30" fill="none" stroke="#f2b21c" stroke-width="2.5"/>' +
      '<path d="M32 50C14 42 14 20 32 11C50 20 50 42 32 50Z" fill="#a8e0b8"/><path d="M32 49V19M32 36L24 28M32 30L40 22" stroke="#1f6b45" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M50 9l1.6 3.6 3.9.4-2.9 2.6.8 3.8-3.4-1.9-3.4 1.9.8-3.8-2.9-2.6 3.9-.4z" fill="#f2b21c"/></svg>';
  }

  window.FIORI = {
    redfox: stellaDiNatale,
    eden: eden,
    valdiflora: () => crisantemo('#f0a3c2', '#e0679a', '#f5c14b', '#8a4b08'),
    crisantemoGiallo: () => crisantemo('#ffd24a', '#f7a823', '#fde58a', '#8a4b08'),
    crisantemoBronzo: () => crisantemo('#e8964a', '#c9622a', '#f3c07c', '#6b2d0a'),
    hr: foglie,
    marchio: marchio,
  };
})();
