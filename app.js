/* Green World di Mallamaci — accesso e scelta dell'azienda.
   L'elenco delle aziende (dati.js) e' cifrato (PBKDF2 + AES-GCM): senza utente e password non si legge.
   Niente server: il controllo avviene nel browser. */
(function () {
  const $ = (id) => document.getElementById(id);
  const D = window.GW_DATI;
  const CHIAVE = 'gw-chiave';
  // Sessioni che il portale passa alle app (stesso sito, stesso spazio del browser): vanno tolte all'uscita.
  const SSO_KEYS = ['redfox_accesso', 'gw_hr', 'gw_eden', 'gw_valdiflora', 'gw_sso'];
  const enc = new TextEncoder(), dec = new TextDecoder();
  const daB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const aB64 = (u) => btoa(String.fromCharCode(...u));

  // ---------- cifratura ----------
  async function bitsDa(utente, parola) {
    const base = await crypto.subtle.importKey('raw', enc.encode(parola), 'PBKDF2', false, ['deriveBits']);
    const salt = new Uint8Array([...daB64(D.salt), ...enc.encode(utente)]);
    return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: D.it, hash: 'SHA-256' }, base, 256));
  }
  async function apri(bits) {
    const k = await crypto.subtle.importKey('raw', bits, 'AES-GCM', false, ['decrypt']);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: daB64(D.iv) }, k, daB64(D.ct));
    return JSON.parse(dec.decode(pt));
  }

  function scriviSso(sso, st) {
    try {
      SSO_KEYS.forEach((k) => { sessionStorage.removeItem(k); localStorage.removeItem(k); });
      (sso || []).forEach((x) => st.setItem(x.k, x.v));
      st.setItem('gw_sso', '1');
    } catch (e) { /* storage non disponibile: le app chiederanno la password */ }
  }
  function toglisSso() {
    try { SSO_KEYS.forEach((k) => { sessionStorage.removeItem(k); localStorage.removeItem(k); }); } catch (e) {}
  }

  // ---------- grafica ----------
  function petali(box, n) {
    const col = ['#e5383f', '#f2b21c', '#e0679a', '#46a96b', '#f6c978', '#ff8fb1'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.className = 'petalo';
      const s = 8 + Math.random() * 12;
      p.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s * 1.3}px;background:${col[i % col.length]};` +
        `animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s;--dx:${(Math.random() - .5) * 160}px`;
      box.appendChild(p);
    }
  }
  function stelline(box, n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'stella';
      const z = 8 + Math.random() * 14;
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 90}%;font-size:${z}px;animation-delay:${-Math.random() * 3}s;animation-duration:${2.4 + Math.random() * 2.4}s`;
      s.textContent = '✦';
      box.appendChild(s);
    }
  }
  function decorazioni() {
    const F = window.FIORI;
    $('marchio-login').innerHTML = F.marchio();
    $('marchio-hub').innerHTML = F.marchio();
    $('deco-a').innerHTML = F.redfox();
    $('deco-b').innerHTML = F.valdiflora();
    petali(document.querySelector('.petali'), window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 16);
  }

  // ---------- portale ----------
  function saluto() {
    const h = new Date().getHours();
    $('saluto').textContent = h < 13 ? 'Buongiorno' : h < 18 ? 'Buon pomeriggio' : 'Buonasera';
    const d = new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    $('data-oggi').textContent = d;
  }
  // Loghi delle aziende (file pubblici in logos/, non sono segreti)
  const LOGHI = { redfox: ['logos/dummenorange.svg', 'Dümmen Orange', 'logo-largo'], eden: ['logos/eden.png', 'EDEN Resine Isolanti', ''],
    valdiflora: ['logos/valdiflora.png', 'La Nuova Valdiflora', ''], hr: ['logos/hr.png', 'H&R the wire man', 'logo-largo'] };
  function disegna(aziende) {
    const box = $('aziende');
    box.innerHTML = '';
    aziende.forEach((a, i) => {
      const presto = a.stato === 'presto' || !a.url;
      const el = document.createElement(presto ? 'div' : 'a');
      el.className = `az t-${a.tinta || 'verde'}${presto ? ' presto' : ''}`;
      el.style.animationDelay = `${i * 70}ms`;
      if (!presto) { el.href = a.url; }
      const fiore = (window.FIORI[a.fiore] || window.FIORI.hr)();
      const L = LOGHI[a.id];
      const logo = L ? `<span class="az-logo ${L[2]}"><img src="${L[0]}" alt="${L[1]}" loading="eager"></span>` : '';
      el.innerHTML = `<div class="az-img"><span class="az-fiore">${fiore}</span>${logo}</div>` +
        `<div class="az-corpo"><h3></h3><p></p><div class="az-piede"><span class="chip ${presto ? 'presto' : ''}">${presto ? 'In arrivo' : 'Online'}</span>` +
        `<span class="apri">${presto ? '' : (a.azione || 'Inserisci ordine →')}</span></div></div>`;
      el.querySelector('h3').textContent = a.nome;
      el.querySelector('p').textContent = a.sotto || '';
      box.appendChild(el);
    });
  }
  function mostraHub(dati, st) {
    const aziende = Array.isArray(dati) ? dati : dati.aziende;
    scriviSso(Array.isArray(dati) ? [] : dati.sso, st);
    $('vista-login').hidden = true;
    $('vista-hub').hidden = false;
    document.querySelector('meta[name=theme-color]').content = '#1f6b45';
    saluto();
    stelline(document.querySelector('.stelle'), window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 14);
    disegna(aziende);
    window.scrollTo(0, 0);
  }
  function mostraLogin() {
    $('vista-hub').hidden = true;
    $('vista-login').hidden = false;
    document.querySelector('meta[name=theme-color]').content = '#12271c';
    document.querySelector('.stelle').innerHTML = '';
  }

  // ---------- accesso ----------
  function esci() {
    sessionStorage.removeItem(CHIAVE);
    localStorage.removeItem(CHIAVE);
    toglisSso();
    $('parola').value = '';
    mostraLogin();
  }
  function errore(msg) {
    const e = $('errore');
    e.textContent = msg; e.hidden = false;
    const f = $('form-login');
    f.classList.remove('scossa'); void f.offsetWidth; f.classList.add('scossa');
  }

  async function invio(ev) {
    ev.preventDefault();
    $('errore').hidden = true;
    if (!window.crypto || !crypto.subtle) { errore('Questo browser non supporta l’accesso sicuro. Apri il portale con https.'); return; }
    const utente = $('utente').value.trim().toLowerCase(), parola = $('parola').value;
    if (!utente || !parola) { errore('Inserisci utente e password.'); return; }
    const b = $('entra'); b.disabled = true; b.textContent = 'Controllo…';
    try {
      const bits = await bitsDa(utente, parola);
      const dati = await apri(bits);
      const val = aB64(bits);
      const st = $('ricorda').checked ? localStorage : sessionStorage;
      st.setItem(CHIAVE, val);
      mostraHub(dati, st);
    } catch (e) {
      await new Promise((r) => setTimeout(r, 700));
      errore('Utente o password non corretti.');
    } finally {
      b.disabled = false; b.textContent = 'Entra';
    }
  }

  async function riprendi() {
    const st = sessionStorage.getItem(CHIAVE) ? sessionStorage : localStorage;
    const val = st.getItem(CHIAVE);
    if (!val || !window.crypto || !crypto.subtle) return false;
    try { mostraHub(await apri(daB64(val)), st); return true; }
    catch (e) { sessionStorage.removeItem(CHIAVE); localStorage.removeItem(CHIAVE); toglisSso(); return false; }
  }

  decorazioni();
  $('form-login').addEventListener('submit', invio);
  $('esci').addEventListener('click', esci);
  $('mostra').addEventListener('click', () => {
    const p = $('parola'), nasc = p.type === 'password';
    p.type = nasc ? 'text' : 'password';
    $('mostra').setAttribute('aria-label', nasc ? 'Nascondi la password' : 'Mostra la password');
  });
  riprendi();
})();
