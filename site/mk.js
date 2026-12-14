/* MK Watches — «الممر»: data (IndexedDB), store app and dashboard app (plain JS, no libraries) */
(function () {
  const WA = '963957369246';
  const LOGO = '../brand/logo.png';
  // the logo's shape only (alpha), inline so the light running round the dial works even when the page is opened as a file
  const LOGO_MASK = 'data:image/png;base64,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';

  // Sample watches for the design (photos made with ChatGPT, the video is a moving photo):
  // Karim's real photos and videos replace them from the dashboard.
  const SEED = [
    { code: 'MK-01', trend: true, name: 'كلاسيك ستيل', desc: 'ساعة رسمية بتمشي مع البدلة ومع الجينز.\nالقرص الأسود بيلمع مع الضو، والكستك ستيل تقيل ومريح.',
      feats: [{ k: 'نوع الساعة', v: 'كلاسيك' }, { k: 'الكستك', v: 'ستيل' }, { k: 'اللون', v: 'فضي' }, { k: 'القياس', v: '42mm' }],
      media: [{ t: 'img', src: 'img/mk01-wrist.jpg' }, { t: 'vid', src: 'img/mk01-video.mp4' }, { t: 'img', src: 'img/mk01.jpg' }, { t: 'img', src: 'img/mk01-side.jpg' }] },
    { code: 'MK-03', trend: true, name: 'روز ناعمة', desc: 'قرص صدف بيتغيّر لونه مع الضو، وكستك شبك ناعم. هدية حلوة لأي مناسبة.',
      feats: [{ k: 'نوع الساعة', v: 'كلاسيك' }, { k: 'الكستك', v: 'شبك' }, { k: 'اللون', v: 'روز' }],
      media: [{ t: 'img', src: 'img/mk03-wrist.jpg' }, { t: 'img', src: 'img/mk03.jpg' }] },
    { code: 'MK-06', trend: true, name: 'ذهبي ملكي', desc: 'دهبي مع قرص كحلي لمّاع، للي بيحب الساعة تنشاف من بعيد.',
      feats: [{ k: 'نوع الساعة', v: 'كلاسيك' }, { k: 'الكستك', v: 'ستيل' }, { k: 'اللون', v: 'ذهبي' }],
      media: [{ t: 'img', src: 'img/mk06-wrist.jpg' }, { t: 'img', src: 'img/mk06.jpg' }] },
    { code: 'MK-02', trend: true, name: 'كرونو أسود', desc: 'رياضية سودا بثلاث عدّادات صغار، وكستك كاوتشوك مريح.',
      feats: [{ k: 'نوع الساعة', v: 'رياضي' }, { k: 'الكستك', v: 'كاوتشوك' }, { k: 'اللون', v: 'أسود' }],
      media: [{ t: 'img', src: 'img/mk02-wrist.jpg' }, { t: 'img', src: 'img/mk02.jpg' }] },
    { code: 'MK-04', name: 'جلد بني', desc: 'كلاسيكية هادية بقرص كريمي وكستك جلد بني.',
      feats: [{ k: 'نوع الساعة', v: 'كاجوال' }, { k: 'الكستك', v: 'جلد' }, { k: 'اللون', v: 'بني' }],
      media: [{ t: 'img', src: 'img/mk04-wrist.jpg' }, { t: 'img', src: 'img/mk04.jpg' }] },
    { code: 'MK-07', name: 'مينيمال أبيض', desc: 'قرص أبيض بسيط وكستك جلد أسود رفيع، بتمشي مع كل شي.',
      feats: [{ k: 'نوع الساعة', v: 'كاجوال' }, { k: 'الكستك', v: 'جلد' }, { k: 'اللون', v: 'أبيض' }],
      media: [{ t: 'img', src: 'img/mk07-wrist.jpg' }, { t: 'img', src: 'img/mk07.jpg' }] },
  ];
  const clone = d => d.map(w => ({ ...w, feats: (w.feats || []).map(f => ({ ...f })), media: w.media.map(m => ({ ...m })) }));

  // ---------- storage: IndexedDB, because videos are too big for localStorage ----------
  const idb = () => new Promise((res, rej) => {
    const r = indexedDB.open('mk-watches-2', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('w', { keyPath: 'code' });
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  const tx = async (mode, fn) => { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction('w', mode); const out = fn(t.objectStore('w')); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }); };
  const DB = {
    async all() {
      let list = await tx('readonly', s => s.getAll());
      if (!list.length && !localStorage.getItem('mk-seeded-2')) {
        const seed = clone(SEED).map((w, i) => ({ ...w, ord: SEED.length - i }));
        await tx('readwrite', s => seed.forEach(w => s.put(w))); localStorage.setItem('mk-seeded-2', '1'); list = seed;
      }
      if (!localStorage.getItem('mk-trend-1')) { // the trending flag came later: give the sample watches theirs once
        const hot = SEED.filter(w => w.trend).map(w => w.code), fix = list.filter(w => w.trend === undefined && hot.includes(w.code));
        fix.forEach(w => { w.trend = true; }); if (fix.length) await tx('readwrite', s => fix.forEach(w => s.put(w)));
        localStorage.setItem('mk-trend-1', '1');
      }
      return list.sort((a, b) => (b.ord || 0) - (a.ord || 0));
    },
    put: w => tx('readwrite', s => s.put(w)),
    del: code => tx('readwrite', s => s.delete(code)),
  };
  // ---------- on the live site: the shared API (watches in the database, photos and videos uploaded) ----------
  // The live pages set window.MK_API (build.mjs); opened as a local file, the store keeps using this browser's storage with the samples.
  const API = window.MK_API || '';
  const call = async (path, o = {}) => {
    const r = await fetch(API + path, { credentials: 'same-origin', ...o, headers: { 'X-MK': '1', ...(typeof o.body === 'string' ? { 'Content-Type': 'application/json' } : {}), ...(o.headers || {}) } });
    const d = r.headers.get('Content-Type')?.includes('json') ? await r.json().catch(() => ({})) : {};
    if (!r.ok) throw Object.assign(new Error(d.error || 'http ' + r.status), { status: r.status, data: d });
    return d;
  };
  // a new photo or video goes up in parts of the size the server names, then is marked whole
  const upload = async (blob, onPart) => {
    const { id, part, parts } = await call('/media', { method: 'POST', body: JSON.stringify({ type: blob.type || 'application/octet-stream', size: blob.size }) });
    for (let n = 0; n < parts; n++) { await call(`/media/${id}/${n}`, { method: 'PUT', body: blob.slice(n * part, (n + 1) * part), headers: { 'Content-Type': 'application/octet-stream' } }); onPart?.(); }
    return (await call(`/media/${id}/done`, { method: 'POST' })).id;
  };
  const Remote = {
    all: () => call('/watches'),
    async put(w, onProgress) {
      const fresh = (w.media || []).filter(m => m.blob && !m.id);
      let done = 0; onProgress?.(0, fresh.length);
      for (const m of fresh) { m.id = await upload(m.blob); m.src = '/m/' + m.id; onProgress?.(++done, fresh.length); }
      await call('/watches/' + encodeURIComponent(w.code), { method: 'PUT', body: JSON.stringify({ name: w.name, desc: w.desc || '', feats: w.feats || [], trend: !!w.trend, ord: w.ord || 0, media: (w.media || []).map(m => ({ t: m.t, id: m.id })) }) });
    },
    del: code => call('/watches/' + encodeURIComponent(code), { method: 'DELETE' }),
    me: () => call('/me').then(() => true, e => { if (e.status === 401) return false; throw e; }),
    login: password => call('/login', { method: 'POST', body: JSON.stringify({ password }) }),
  };
  const Data = API ? Remote : DB;
  const urls = new WeakMap();
  const src = m => { if (m.src) return m.src; if (m.blob) { if (!urls.has(m.blob)) urls.set(m.blob, URL.createObjectURL(m.blob)); return urls.get(m.blob); } return ''; };

  // ---------- icons ----------
  const I = {
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m5 12 5 5L20 7"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    vid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9 5 6M22 9l-5 6"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 5.5a9 9 0 0 1 0 13"/></svg>',
    fire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5c.8 3.4 5.5 5.6 5.5 10.7a5.5 5.5 0 0 1-11 0c0-2.3 1.1-3.8 2.2-5 .3 1.8 1.2 2.8 2.2 3.3-.1-3.3.2-6 1.1-9z"/><path d="M12 21.5a2.6 2.6 0 0 0 2.6-2.6c0-1.6-1.4-2.6-2.6-4.3-1.2 1.7-2.6 2.7-2.6 4.3a2.6 2.6 0 0 0 2.6 2.6z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4v16l14-8z"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 5-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 5 7 7-7 7"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/></svg>',
  };
  const waIcon = c => I.wa.replace('<svg', `<svg fill="${c}"`);
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // each watch has its own link (the store with ?w=<code> opens that watch), and the order message carries it
  const watchUrl = w => location.origin + location.pathname + '?w=' + encodeURIComponent(w.code);
  const waLink = w => `https://wa.me/${WA}?text=` + encodeURIComponent(w ? `مرحبا MK Watches، بدي اطلب ساعة «${w.name}» (${w.code})\n${watchUrl(w)}` : 'مرحبا MK Watches');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const imgs = w => (w.media || []).filter(m => m.t === 'img');
  const vids = w => (w.media || []).filter(m => m.t === 'vid');
  // the picture that stands for a watch: its photo n (or its first video, paused)
  const cover = (w, n = 0, cls = 'ph') => {
    const m = imgs(w)[n] || (n === 0 && vids(w)[0]);
    if (!m) return `<div class="${cls}" style="display:grid;place-items:center;color:#6f6c66;font-size:13px">بلا صورة</div>`;
    return m.t === 'img' ? `<img class="${cls}" src="${src(m)}" alt="${esc(w.name)}" decoding="async" draggable="false">`
      : `<video class="${cls}" src="${src(m)}#t=0.1" muted playsinline preload="metadata"></video>`;
  };

  // features: free labels and values, typed by Karim in the dashboard
  const COLORS = { 'أسود': '#141414', 'اسود': '#141414', 'أبيض': '#f4f2ec', 'ابيض': '#f4f2ec', 'فضي': '#c9cbcf', 'ذهبي': '#d6b25e', 'دهبي': '#d6b25e', 'روز': '#e2a996', 'روز غولد': '#e2a996', 'بني': '#7a4a2a', 'كحلي': '#1d2a4d', 'أزرق': '#2b5aa8', 'ازرق': '#2b5aa8', 'أخضر': '#2f5a3a', 'اخضر': '#2f5a3a', 'أحمر': '#a32424', 'احمر': '#a32424', 'رمادي': '#7c7c7c', 'زيتي': '#4b5320', 'بيج': '#d9c7a7', 'كريمي': '#efe6cf' };
  const isColor = k => /لون/.test(k || '');
  const dot = v => COLORS[String(v).trim()] ? `<i class="dot" style="background:${COLORS[String(v).trim()]}"></i>` : '';
  // a feature holds any number of values: {k, vs:[…]} (older ones kept one value in v)
  const fv = f => (f.vs || (f.v ? [f.v] : [])).filter(Boolean);
  const feats = w => (w.feats || []).filter(f => f.k && fv(f).length);
  const featVal = f => fv(f).map(v => `${isColor(f.k) ? dot(v) : ''}${esc(v)}`).join('<s>،</s> ');
  // a short line under a card: the first value of the first three features
  const brief = w => feats(w).slice(0, 3).map(f => { const v = fv(f)[0]; return `${isColor(f.k) ? dot(v) : ''}${esc(v)}`; }).join('<b>·</b>');
  // every label and its values across all watches, most used first
  const vocab = list => {
    const m = new Map();
    list.forEach(w => feats(w).forEach(f => { if (!m.has(f.k)) m.set(f.k, new Map()); const vs = m.get(f.k); fv(f).forEach(v => vs.set(v, (vs.get(v) || 0) + 1)); }));
    return [...m.entries()].map(([k, vs]) => ({ k, vs: [...vs.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]) }));
  };
  const scroller = el => { let n = el; while (n && n !== document.body && n !== document.documentElement) { const o = getComputedStyle(n).overflowY; if ((o === 'auto' || o === 'scroll') && n.scrollHeight > n.clientHeight) return n; n = n.parentElement; } return document.scrollingElement; };

  const ART = {
    empty: `<svg viewBox="0 0 200 130"><g fill="none" stroke="#3a3936" stroke-width="2"><path d="M40 118V60a30 30 0 0 1 60 0v58z" stroke-dasharray="5 5"/><path d="M110 118V70a24 24 0 0 1 48 0v48z" opacity=".6" stroke-dasharray="5 5"/></g><circle cx="70" cy="80" r="14" fill="none" stroke="#a9a69e" stroke-width="3"/><path d="M70 80V72M70 80l6 4" stroke="#a9a69e" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    error: `<svg viewBox="0 0 200 130"><circle cx="100" cy="64" r="48" fill="#121211" stroke="#a9a69e" stroke-width="5"/><path d="M100 64 L100 30 M100 64 L74 80" stroke="#f1efe9" stroke-width="4" stroke-linecap="round"/><path d="M118 22 l-8 22 l12 6 l-10 22" stroke="#e5484d" stroke-width="2.5" fill="none" stroke-linejoin="round"/></svg>`,
  };

  // ======================= STORE =======================
  // the new Syrian flag (waves behind the first view) and the real Sham Cash mark from Rysha
  const FLAG = `<svg class="flg" viewBox="-1 -3 62 46" role="img" aria-label="علم سوريا"><defs><clipPath id="fc"><path d="M0,1.70 C20,-1.70 40,1.70 60,-1.70 L60,38.30 C40,41.70 20,38.30 0,41.70 Z"><animate attributeName="d" dur="2.4s" repeatCount="indefinite" values="M0,1.70 C20,-1.70 40,1.70 60,-1.70 L60,38.30 C40,41.70 20,38.30 0,41.70 Z;M0,-1.70 C20,1.70 40,-1.70 60,1.70 L60,41.70 C40,38.30 20,41.70 0,38.30 Z;M0,1.70 C20,-1.70 40,1.70 60,-1.70 L60,38.30 C40,41.70 20,38.30 0,41.70 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></clipPath>
<linearGradient id="fs" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="60" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="-60 0" dur="2.4s" repeatCount="indefinite"/></linearGradient></defs>
<path fill="#007a3d" d="M0,1.70 C20,-1.70 40,1.70 60,-1.70 L60,11.63 C40,15.03 20,11.63 0,15.03 Z"><animate attributeName="d" dur="2.4s" repeatCount="indefinite" values="M0,1.70 C20,-1.70 40,1.70 60,-1.70 L60,11.63 C40,15.03 20,11.63 0,15.03 Z;M0,-1.70 C20,1.70 40,-1.70 60,1.70 L60,15.03 C40,11.63 20,15.03 0,11.63 Z;M0,1.70 C20,-1.70 40,1.70 60,-1.70 L60,11.63 C40,15.03 20,11.63 0,15.03 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path><path fill="#ffffff" d="M0,15.03 C20,11.63 40,15.03 60,11.63 L60,24.97 C40,28.37 20,24.97 0,28.37 Z"><animate attributeName="d" dur="2.4s" repeatCount="indefinite" values="M0,15.03 C20,11.63 40,15.03 60,11.63 L60,24.97 C40,28.37 20,24.97 0,28.37 Z;M0,11.63 C20,15.03 40,11.63 60,15.03 L60,28.37 C40,24.97 20,28.37 0,24.97 Z;M0,15.03 C20,11.63 40,15.03 60,11.63 L60,24.97 C40,28.37 20,24.97 0,28.37 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path><path fill="#111111" d="M0,28.37 C20,24.97 40,28.37 60,24.97 L60,38.30 C40,41.70 20,38.30 0,41.70 Z"><animate attributeName="d" dur="2.4s" repeatCount="indefinite" values="M0,28.37 C20,24.97 40,28.37 60,24.97 L60,38.30 C40,41.70 20,38.30 0,41.70 Z;M0,24.97 C20,28.37 40,24.97 60,28.37 L60,41.70 C40,38.30 20,41.70 0,38.30 Z;M0,28.37 C20,24.97 40,28.37 60,24.97 L60,38.30 C40,41.70 20,38.30 0,41.70 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path><g><polygon fill="#ce1126" points="15.00,15.60 16.06,18.54 19.18,18.64 16.71,20.56 17.59,23.56 15.00,21.80 12.41,23.56 13.29,20.56 10.82,18.64 13.94,18.54"/><polygon fill="#ce1126" points="30.00,15.60 31.06,18.54 34.18,18.64 31.71,20.56 32.59,23.56 30.00,21.80 27.41,23.56 28.29,20.56 25.82,18.64 28.94,18.54"/><polygon fill="#ce1126" points="45.00,15.60 46.06,18.54 49.18,18.64 46.71,20.56 47.59,23.56 45.00,21.80 42.41,23.56 43.29,20.56 40.82,18.64 43.94,18.54"/><animateTransform attributeName="transform" type="translate" values="0 .5;0 -.5;0 .5" dur="2.4s" repeatCount="indefinite"/></g><rect x="-2" y="-4" width="64" height="48" fill="url(#fs)" clip-path="url(#fc)"/></svg>`;
  const SHAM = `<svg viewBox="0 0 417 480" aria-hidden="true"><polygon points="104.25,0 104.25,120 208.5,60" fill="#277EB8" stroke="#277EB8" stroke-width="1" stroke-linejoin="round"/><polygon points="208.5,60 208.5,180 104.25,120" fill="#66A7D2" stroke="#66A7D2" stroke-width="1" stroke-linejoin="round"/><polygon points="208.5,60 208.5,180 312.75,120" fill="#277EB8" stroke="#277EB8" stroke-width="1" stroke-linejoin="round"/><polygon points="312.75,120 312.75,240 208.5,180" fill="#66A7D2" stroke="#66A7D2" stroke-width="1" stroke-linejoin="round"/><polygon points="312.75,120 312.75,240 417,180" fill="#277EB8" stroke="#277EB8" stroke-width="1" stroke-linejoin="round"/><polygon points="417,180 417,300 312.75,240" fill="#66A7D2" stroke="#66A7D2" stroke-width="1" stroke-linejoin="round"/><polygon points="312.75,240 312.75,360 417,300" fill="#277EB8" stroke="#277EB8" stroke-width="1" stroke-linejoin="round"/><polygon points="312.75,240 312.75,360 208.5,300" fill="#66A7D2" stroke="#66A7D2" stroke-width="1" stroke-linejoin="round"/><polygon points="104.25,120 104.25,240 0,180" fill="#78B07E" stroke="#78B07E" stroke-width="1" stroke-linejoin="round"/><polygon points="0,180 0,300 104.25,240" fill="#9FC6A3" stroke="#9FC6A3" stroke-width="1" stroke-linejoin="round"/><polygon points="104.25,240 104.25,360 0,300" fill="#78B07E" stroke="#78B07E" stroke-width="1" stroke-linejoin="round"/><polygon points="104.25,120 104.25,240 208.5,180" fill="#9FC6A3" stroke="#9FC6A3" stroke-width="1" stroke-linejoin="round"/><polygon points="104.25,240 104.25,360 208.5,300" fill="#9FC6A3" stroke="#9FC6A3" stroke-width="1" stroke-linejoin="round"/><polygon points="208.5,300 208.5,420 104.25,360" fill="#78B07E" stroke="#78B07E" stroke-width="1" stroke-linejoin="round"/><polygon points="208.5,300 208.5,420 312.75,360" fill="#9FC6A3" stroke="#9FC6A3" stroke-width="1" stroke-linejoin="round"/><polygon points="312.75,360 312.75,480 208.5,420" fill="#78B07E" stroke="#78B07E" stroke-width="1" stroke-linejoin="round"/></svg>`;
  class Store {
    constructor(el, o = {}) {
      this.el = el; this.o = o; this.s = { i: 0, state: o.state || 'loading', f: {} };
      let intro = o.intro;
      if (intro === undefined) { try { intro = !sessionStorage.getItem('mk-intro'); sessionStorage.setItem('mk-intro', '1'); } catch (e) { intro = true; } }
      this.intro = intro && !reduced();
      this.bind();
      this.data = o.data || [];
      this.render();
      if (o.data) { if (!o.state) this.s.state = 'ready'; this.renderAll(); if (o.open) setTimeout(() => this.openPop(o.open), 50); }
      else this.fetch();
    }
    fetch() { Data.all().then(d => { this.data = d; this.s.state = 'ready'; this.renderAll(); const c = new URLSearchParams(location.search).get('w'); if (c && d.some(w => w.code === c)) setTimeout(() => this.openPop(c), 400); }).catch(() => { this.s.state = 'error'; this.renderAll(); }); }
    render() {
      this.el.innerHTML = `<div class="mk st">
        <header class="st-h">${this.o.logo ? `<a class="logo" href="#" aria-label="MK Watches"><img src="${this.o.logo}" alt="MK Watches"></a>` : (() => { const n = new Date(), s = n.getSeconds(), P = '../brand/logo-parts/'; let d = 608 - ((n.getHours() % 12) * 60 + n.getMinutes() + s / 60); d = d > 360 ? d - 720 : d <= -360 ? d + 720 : d; /* minutes from the visitor's time to 10:08, the K */ return `<a class="logo lg-set" href="#" aria-label="MK Watches" style="--lg:url('${LOGO_MASK}');--m0:${(-d * 6).toFixed(1)}deg;--h0:${(-d / 2).toFixed(1)}deg;--dir:${d < 0 ? -1 : 1};--lg-gd:${s > 54 ? 120 - s : 60 - s}s" onmouseenter="this.classList.remove('lg-wind');void this.offsetWidth;this.classList.add('lg-wind')"><img src="${LOGO}" alt="MK Watches"><span class="lg-parts" aria-hidden="true"><img class="lg-base" src="${P}base.png" alt=""><img class="lg-hr" src="${P}hour.png" alt=""><img class="lg-mn" src="${P}minute.png" alt=""></span><i class="lg-glint"></i></a>`; })()}
          
          <div class="hd-end"><a class="btn btn-ghost btn-sm wa" href="${waLink()}" target="_blank" rel="noopener">${I.wa}<span style="direction:ltr;letter-spacing:.04em">0957 369 246</span></a><span class="prom">توصيل لباب بيتك<i></i><b><span class="tile">${SHAM}</span>شام كاش</b></span></div></header>
        <section class="hero" data-hero></section>
        <div data-rest></div>
        <footer class="st-foot"><img src="${this.o.logo || LOGO}" alt="MK Watches"><span>توصيل ضمن دمشق · شحن فوري لكل المحافظات</span>
          <div class="links"><a class="ico" href="https://instagram.com/mk.watches.sy" target="_blank" rel="noopener" aria-label="إنستغرام">${I.ig}</a><a class="ico" href="https://www.facebook.com/mkwatches.sy" target="_blank" rel="noopener" aria-label="فيسبوك">${I.fb}</a><a class="ico" href="${waLink()}" target="_blank" rel="noopener" aria-label="واتساب">${waIcon('currentColor')}</a></div></footer>
        <div data-layer></div></div>`;
      this.renderAll();
    }
    // the first section shows the trending watches only (all of them if none is marked yet)
    hot() { const h = this.data.filter(w => w.trend); return h.length ? h : this.data; }
    renderAll() {
      const hero = this.el.querySelector('[data-hero]'), rest = this.el.querySelector('[data-rest]'), d = this.data, st = this.s.state;
      if (st === 'loading') { hero.innerHTML = `<div class="runway">${[-1, 1, 0].map(o => `<div class="fr skel" style="--o:${o};--ab:${Math.abs(o)}"></div>`).join('')}</div>`; rest.innerHTML = ''; return; }
      if (st === 'error') { hero.innerHTML = `<div class="state">${ART.error}<h3>ما قدرنا نجيب الساعات</h3><p>جرّب كمان مرة، أو اسألنا دغري عالواتساب.</p><button class="btn btn-silver btn-sm" data-retry>إعادة المحاولة</button></div>`; rest.innerHTML = ''; return; }
      if (st === 'empty' || !d.length) { hero.innerHTML = `<div class="state">${ART.empty}<h3>الساعات عم توصل</h3><p>الموديلات الجديدة نازلة قريباً. بدك موديل معيّن؟ اسألنا.</p><a class="btn btn-wa btn-sm" href="${waLink()}" target="_blank" rel="noopener">${I.wa}اسأل عالواتساب</a></div>`; rest.innerHTML = ''; return; }
      const intro = this.intro; this.intro = false;
      hero.innerHTML = `
        <div class="bgflag" aria-hidden="true">${FLAG}</div><div class="runway ${intro ? 'intro' : ''}" data-runway><div class="dial" aria-hidden="true"><i class="bz"></i><i class="pip"></i></div>${this.hot().map((w, i) => `<div class="fr" data-i="${i}" role="button" aria-label="${esc(w.name)}"><div class="win">${cover(w)}</div></div>`).join('')}
          <div class="hotlay" data-hotlay aria-hidden="true"><i class="rim"></i></div></div>
        <div class="rw-nav"><button class="ico" data-go="-1" aria-label="السابقة">${I.right}</button><small class="tot en" data-tot></small><span class="sd" data-prog><b class="en" data-num></b></span><button class="ico" data-go="1" aria-label="التالية">${I.left}</button></div>
        <div class="hero-tx ${intro ? 'intro' : ''}"><h1 class="sr">MK Watches</h1>
          <div class="cur" data-cur></div>
          <button class="cue" data-cue><em>شو طلبك؟</em><span>عرض كل الساعات</span><span class="n en">${d.length}</span><i class="cue-line"><b></b></i></button></div>`;
      rest.innerHTML = `
        <div class="marq" aria-hidden="true"><div class="marq-in" data-marq>${Array(6).fill('<span>MK WATCHES</span><em>مو بس ساعات</em>').join('')}</div></div>
        <section class="col" data-col><div class="col-h"><h2><small class="en">The collection</small>كل الساعات</h2></div>
          <div class="filters" data-filters></div>
          <div data-grid></div></section>`;
      this.s.i = Math.min(this.s.i, this.hot().length - 1); this.pos = this.s.i;
      this.place(); this.renderFilters(); this.renderGrid(); this.watchScroll();
      // on a phone the flag's cloth wave (redrawn every frame) stops; the whole flag sways instead, which costs the phone nothing (mk.css)
      if (matchMedia('(max-width: 899px)').matches) this.el.querySelector('.bgflag svg')?.pauseAnimations?.();
      // the first-visit entrance holds its last frame (fill: both), which would freeze the dial's turn; once it has played, take it off so every turn animates
      if (intro) setTimeout(() => this.el.querySelectorAll('.runway.intro,.hero-tx.intro').forEach(x => x.classList.remove('intro')), 2600);
    }
    // the dial: each watch sits at its own angle on the bezel; a turn moves them all, and a watch that goes round the back jumps unseen
    place(step = 0) {
      const d = this.hot(), n = d.length, i = this.s.i, pos = this.pos ?? i;
      this.el.querySelector('[data-runway]')?.style.setProperty('--pos', pos);
      // the bezel carries the watches' numbers; the one under the pip is lit
      const bz = this.el.querySelector('.dial .bz');
      if (bz) { const want = new Set(), span = n > 1 ? 5 : 0; for (let k = pos - span; k <= pos + span; k++) want.add(k); // a lone watch shows only its own number
        bz.querySelectorAll('.nu').forEach(x => { if (!want.has(+x.dataset.j)) x.remove(); else want.delete(+x.dataset.j); });
        want.forEach(k => bz.insertAdjacentHTML('beforeend', `<i class="nu" data-j="${k}" style="--j:${k}"><s style="--m:1"></s><s style="--m:2"></s><s style="--m:3"></s><s style="--m:4"></s><b>${String((((k % n) + n) % n) + 1).padStart(2, '0')}</b></i>`));
        bz.querySelectorAll('.nu').forEach(x => x.classList.toggle('on', +x.dataset.j === pos)); }
      const set = (f, o) => { const a = Math.abs(o); f.dataset.o = o; f.style.setProperty('--o', o); f.style.setProperty('--ab', a); f.classList.toggle('front', o === 0); f.classList.toggle('gone', a >= 2); };
      this.el.querySelectorAll('.fr:not(.skel)').forEach(f => {
        let o = ((+f.dataset.i - pos) % n + n) % n; if (o > n / 2) o -= n;
        const was = f.dataset.o === undefined ? null : +f.dataset.o, cont = was === null ? o : was - step;
        if (!step || cont === o || reduced()) return set(f, o);
        set(f, cont); // slide off the edge first, then come round from the other side
        clearTimeout(f.t); f.t = setTimeout(() => { f.classList.add('snap'); set(f, o); void f.offsetWidth; f.classList.remove('snap'); }, 520);
      });
      this.el.querySelectorAll('[data-go]').forEach(b => { b.style.visibility = n > 1 ? '' : 'hidden'; }); // nothing to turn to
      const w = d[i];
      this.el.querySelector('[data-num]').textContent = String(i + 1).padStart(2, '0'); this.el.querySelector('[data-tot]').textContent = '/ ' + String(n).padStart(2, '0');
      this.tk = 0; this.el.querySelector('[data-runway]')?.style.setProperty('--tk', 0);
      // the ring round the number fills over 5 seconds: empty at once on a new watch, then a fifth each second
      const pg = this.el.querySelector('[data-prog]');
      if (pg) { pg.classList.add('rs'); pg.style.setProperty('--rp', 0); void pg.offsetWidth; pg.classList.remove('rs'); if (n > 1 && !reduced()) pg.style.setProperty('--rp', .2); }
      const cur = this.el.querySelector('[data-cur]');
      // a trending watch lights up: a white rim on its arch and a silver name
      const hl = this.el.querySelector('[data-hotlay]');
      if (hl) { hl.classList.toggle('on', !!w.trend); hl.classList.remove('lit'); void hl.offsetWidth; hl.classList.add('lit'); }
      cur.classList.toggle('is-hot', !!w.trend);
      cur.innerHTML = `${w.trend ? `<div class="tt"><span class="fl">${I.fire}</span><b>تريند</b><i class="bar"></i><em class="en">Trending now</em></div>` : ''}<div class="nm">${esc(w.name)}</div>
        ${w.desc ? `<p class="ds">${esc(w.desc)}</p>` : ''}
        ${feats(w).length ? `<div class="sub">${feats(w).flatMap(fv).slice(0, 4).map(esc).join('<b>·</b>')}</div>` : ''}
        <div class="ctas"><a class="btn btn-wa" href="${waLink(w)}" target="_blank" rel="noopener">${I.wa}اطلبها عالواتساب</a></div>`;
      cur.classList.remove('sw'); void cur.offsetWidth; cur.classList.add('sw'); // each new watch's words rise in
    }
    renderFilters() {
      const v = vocab(this.data).filter(g => g.vs.length > 1).slice(0, 1); // one row only: more is clutter
      this.el.querySelector('[data-filters]').innerHTML = v.map(g => `<div class="ask"><b>شو طلبك؟</b><span>اختار ${esc(g.k)} يلي ببالك، ومنطلّعلك ياها</span></div><div class="fg"><div class="chips">
          <button class="chip ${this.s.f[g.k] ? '' : 'on'}" data-fk="${esc(g.k)}" data-fv="">الكل</button>
          ${g.vs.map(x => `<button class="chip ${this.s.f[g.k] === x ? 'on' : ''}" data-fk="${esc(g.k)}" data-fv="${esc(x)}">${isColor(g.k) ? dot(x) : ''}${esc(x)}</button>`).join('')}</div></div>`).join('');
    }
    list() { const f = this.s.f; return this.data.filter(w => Object.entries(f).every(([k, v]) => !v || feats(w).some(x => x.k === k && fv(x).includes(v)))); }
    renderGrid() {
      const l = this.list(), g = this.el.querySelector('[data-grid]');
      if (!l.length) { g.innerHTML = `<div class="state">${ART.empty}<h3>ما في ساعة بهالمواصفات</h3><p>غيّر الفلتر، أو اسألنا عالواتساب عن يلي ببالك.</p><button class="btn btn-ghost btn-sm" data-clear>عرض كل الساعات</button></div>`; return; }
      // every photo is a layer (the hover turns through them one by one), a thin line per photo sits at the bottom, and a video has its own clear button
      const fm = w => { const p = imgs(w), v = vids(w)[0];
        return `<div class="fm">${(p.length ? p : [0]).map((_, k) => `<div class="m mi ${k ? '' : 'm1 on'}">${cover(w, k)}</div>`).join('')}`
          + (v ? `<div class="m mv"><video src="${src(v)}" muted loop playsinline preload="none"></video></div>` : '')
          + (p.length > 1 ? `<div class="pbars" aria-hidden="true">${p.map((_, k) => `<i class="${k ? '' : 'on'}"><b></b></i>`).join('')}</div>` : '')
          + (v ? `<button class="vbtn" data-vplay aria-label="عرض الفيديو"><span class="ic">${I.play}</span><span class="tx">عرض الفيديو</span><i class="vbar"></i></button>` : '') + `</div>`; };
      g.innerHTML = `<div class="grid">${l.map((w, n) => `<div class="card rv ${vids(w).length ? 'vid' : ''}" style="--n:${n % 4}" data-open="${w.code}" role="button" tabindex="0" aria-label="${esc(w.name)}">
            ${fm(w)}
            <div class="lb"><div style="min-width:0"><div class="nm">${esc(w.name)}</div><div class="mini">${brief(w)}</div></div><a class="q" href="${waLink(w)}" target="_blank" rel="noopener" aria-label="اطلبها عالواتساب" title="اطلبها عالواتساب">${I.wa}<span>اطلب</span></a></div></div>`).join('')}</div>`;
      this.reveal();
    }
    // cards rise into their arch as they scroll into view
    reveal() {
      const cards = this.el.querySelectorAll('.rv:not(.in)');
      if (reduced() || !('IntersectionObserver' in window)) { cards.forEach(c => c.classList.add('in')); return; }
      this.io?.disconnect();
      this.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); this.io.unobserve(e.target); } }), { threshold: .15 });
      cards.forEach(c => this.io.observe(c));
      this.media();
    }
    // with a mouse, a card turns through its photos while hovered (the line of the photo on show fills, then the next comes);
    // a video plays only from its button, and stops when the mouse leaves or the card scrolls away
    media() {
      const hover = matchMedia('(hover:hover)').matches;
      this.vio?.disconnect();
      this.el.querySelectorAll('.card').forEach(c => {
        const n = c.querySelectorAll('.mi').length;
        if (!hover) return;
        c.onmouseenter = () => { if (n < 2 || reduced() || c.classList.contains('playing')) return;
          c.classList.remove('cyc'); void c.offsetWidth; c.classList.add('cyc'); this.shot(c, 1);
          clearInterval(c.cy); c.cy = setInterval(() => this.shot(c, ((c.k || 0) + 1) % n), 1500); };
        c.onmouseleave = () => { this.stopCycle(c); this.play(c, false); };
      });
      if ('IntersectionObserver' in window) {
        this.vio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) this.play(e.target, false); }), { threshold: 0 });
        this.el.querySelectorAll('.card.vid').forEach(c => this.vio.observe(c));
      }
    }
    shot(c, k) { c.k = k;
      c.querySelectorAll('.mi').forEach((p, j) => p.classList.toggle('on', j === k));
      c.querySelectorAll('.pbars i').forEach((b, j) => { b.classList.toggle('on', j === k); b.classList.toggle('done', j < k); }); }
    stopCycle(c) { clearInterval(c.cy); c.classList.remove('cyc'); this.shot(c, 0); }
    play(c, on) {
      const v = c?.querySelector('.mv video'); if (!v || (!on && !c.classList.contains('playing'))) return;
      c.classList.toggle('playing', on);
      const b = c.querySelector('.vbtn'), t = on ? 'إيقاف الفيديو' : 'عرض الفيديو'; b.querySelector('.tx').textContent = t; b.setAttribute('aria-label', t);
      v.ontimeupdate = () => c.style.setProperty('--vp', v.duration ? (v.currentTime / v.duration).toFixed(3) : 0);
      if (on) { this.stopCycle(c); v.currentTime = 0; v.play().catch(() => {}); } else { v.pause(); c.style.setProperty('--vp', 0); }
    }
    // scroll drives the hero away and the band of words along
    watchScroll() {
      const sc = scroller(this.el), hero = this.el.querySelector('.hero'), marq = this.el.querySelector('[data-marq]');
      if (!hero || reduced()) return;
      const box = sc === document.scrollingElement ? window : sc;
      if (this.offScroll) this.offScroll();
      // once a frame at most: read first, then write; --sp goes only on the two pieces that move (it does not inherit, see mk.css),
      // so a scroll step no longer restyles every mark on the dial (phones stuttered)
      const fb = this.el.querySelector('[data-filters]'), cue = this.el.querySelector('.cue'), moving = this.el.querySelectorAll('.runway,.hero-tx');
      let raf = 0;
      const update = () => {
        raf = 0;
        const y = sc.scrollTop, h = hero.offsetHeight, p = Math.max(0, Math.min(1, y / h));
        const top = sc === document.scrollingElement ? 0 : sc.getBoundingClientRect().top, stuck = fb ? fb.getBoundingClientRect().top - top <= 1 : false;
        moving.forEach(m => m.style.setProperty('--sp', p.toFixed(3)));
        if (marq) marq.style.transform = `translateX(${(y * .6) % 1200}px)`;
        cue?.classList.toggle('hide', y > 40);
        // «شو طلبك؟» stays pinned at the top once it is reached, and shrinks to its chips
        fb?.classList.toggle('stuck', stuck);
      };
      const on = () => { if (!raf) raf = requestAnimationFrame(update); };
      box.addEventListener('scroll', on, { passive: true }); update();
      this.offScroll = () => box.removeEventListener('scroll', on);
    }
    go(step) {
      const n = this.hot().length; if (n < 2) return;
      this.pos = (this.pos ?? this.s.i) + step; this.s.i = ((this.pos % n) + n) % n; this.place(step);
    }
    bind() {
      const el = this.el;
      el.addEventListener('click', e => {
        if (this.dragged || e.target.closest('a')) return;
        const t = e.target.closest('[data-vt],[data-vs],[data-share],[data-vplay],[data-go],[data-open],[data-retry],[data-close],[data-shot],[data-fk],[data-clear],[data-cue],.fr'); if (!t) return;
        const d = t.dataset;
        if ('vt' in d || (d.shot !== undefined && t.classList.contains('vid'))) { const v = t.closest('.shot').querySelector('video'); if (v.paused) v.play().catch(() => {}); else v.pause(); }
        else if ('vs' in d) { const sh = t.closest('.shot'), v = sh.querySelector('video'); v.muted = !v.muted; sh.classList.toggle('snd', !v.muted); t.setAttribute('aria-label', v.muted ? 'تشغيل الصوت' : 'كتم الصوت'); if (v.paused) v.play().catch(() => {}); }
        else if ('share' in d) { this.share(d.share, t); }
        else if ('vplay' in d) { const c = t.closest('.card'); this.play(c, !c.classList.contains('playing')); }
        else if (d.go) this.go(+d.go);
        else if (d.open) this.openPop(d.open, t.querySelector('.m1 .ph'));
        else if ('cue' in d) { const sc = scroller(el), c = el.querySelector('[data-col]'); sc.scrollTo({ top: c.getBoundingClientRect().top - sc.getBoundingClientRect?.().top + sc.scrollTop - 10 || c.offsetTop, behavior: reduced() ? 'auto' : 'smooth' }); }
        else if (d.fk !== undefined) { this.s.f[d.fk] = d.fv; this.renderFilters(); this.renderGrid();
          // once the bar is pinned, a new choice brings its watches up to just under it
          const fb = el.querySelector('[data-filters]'), g = el.querySelector('[data-grid]');
          if (fb?.classList.contains('stuck') && g) { const sc = scroller(el), y = g.getBoundingClientRect().top - fb.offsetHeight - 8 - (sc === document.scrollingElement ? 0 : sc.getBoundingClientRect().top); sc.scrollBy({ top: y, behavior: reduced() ? 'auto' : 'smooth' }); } }
        else if ('clear' in d) { this.s.f = {}; this.renderFilters(); this.renderGrid(); }
        else if ('retry' in d) { this.s.state = 'loading'; this.renderAll(); this.fetch(); }
        else if (d.shot !== undefined && t.classList.contains('shot')) { if (!matchMedia('(hover:hover)').matches && !t.classList.contains('vid')) t.classList.toggle('zoom'); }
        else if (d.shot !== undefined) this.showShot(+d.shot);
        else if ('close' in d) { if (t === e.target || t.tagName === 'BUTTON') this.close(); }
        else if (t.classList.contains('fr') && !t.classList.contains('skel')) { const i = +d.i; if (i === this.s.i) this.openPop(this.hot()[i].code, t.querySelector('.ph')); else this.go(+d.o); }
      });
      // the dial turns by itself: the line under the number fills over 5 seconds, then the next watch comes round
      // (it holds still under the mouse, while a finger drags it, while a watch is open, and when the tab is hidden)
      if (!reduced()) this.clock = setInterval(() => {
        const rw = el.querySelector('[data-runway]');
        if (!el.isConnected) return clearInterval(this.clock);
        if (!rw || this.hot().length < 2 || document.hidden || this.dr || el.querySelector('.mk-modal')) return;
        if (matchMedia('(hover:hover)').matches && rw.matches(':hover')) return;
        this.tk = (this.tk || 0) + 1;
        if (this.tk >= 5) this.go(1); else { rw.style.setProperty('--tk', this.tk); el.querySelector('[data-prog]')?.style.setProperty('--rp', (this.tk + 1) / 5); }
      }, 1000);
      // the dial follows the finger (Arabic order: the next watch waits on the left, a drag to the right brings it): it turns live while you drag, then settles on the nearest watch (a quick flick turns it on)
      const wrap = (v, n) => { v = ((v % n) + n) % n; return v > n / 2 ? v - n : v; };
      el.addEventListener('pointerdown', e => {
        const rw = e.target.closest('[data-runway]'); if (!rw || e.button > 0 || this.hot().length < 2) return;
        this.dr = { x: e.clientX, y: e.clientY, t: performance.now(), lx: e.clientX, lt: performance.now(), v: 0, on: false, rw, step: rw.offsetWidth * (matchMedia('(min-width:900px)').matches ? .3 : .42) };
        this.dragged = false; this.tk = 0; rw.style.setProperty('--tk', 0);
      });
      addEventListener('pointermove', e => {
        const d = this.dr; if (!d) return;
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (!d.on) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 12) this.dr = null; return; } d.on = true; d.rw.classList.add('dragging'); }
        const now = performance.now(); d.v = (e.clientX - d.lx) / Math.max(1, now - d.lt); d.lx = e.clientX; d.lt = now;
        const n = this.hot().length, live = this.pos + dx / d.step; d.live = live;
        d.rw.style.setProperty('--pos', live);
        d.rw.querySelectorAll('.fr:not(.skel)').forEach(f => { const o = wrap(+f.dataset.i - live, n), a = Math.abs(o);
          f.style.setProperty('--o', o.toFixed(3)); f.style.setProperty('--ab', a.toFixed(3)); f.classList.toggle('gone', a >= 1.8); });
      });
      const end = () => {
        const d = this.dr; this.dr = null; if (!d || !d.on) return;
        this.dragged = true; setTimeout(() => { this.dragged = false; }, 0);
        const n = this.hot().length, moved = d.live - this.pos;
        const lastMove = performance.now() - d.lt < 80 ? d.v : 0;      // a finger that stopped before lifting carries no speed
        let step = Math.round(moved + lastMove * 150 / d.step);         // the speed carries it on, like a flick of the crown
        step = Math.max(-1, Math.min(1, step));                         // one watch per swipe, however hard the flick (Momen: it sometimes jumped more than one)
        const to = this.pos + step;
        // a watch that must come round from the far side jumps there unseen instead of sweeping across
        d.rw.querySelectorAll('.fr:not(.skel)').forEach(f => { const L = +f.style.getPropertyValue('--o'), T = wrap(+f.dataset.i - to, n); if (Math.abs(T - L) > 1.5) f.classList.add('snap'); });
        d.rw.classList.remove('dragging');
        this.pos = to; this.s.i = ((to % n) + n) % n; this.place();
        void d.rw.offsetWidth; d.rw.querySelectorAll('.fr.snap').forEach(f => f.classList.remove('snap'));
      };
      addEventListener('pointerup', end); addEventListener('pointercancel', end); // on the window: the finger may lift outside the store
      el.addEventListener('wheel', e => {
        if (!e.target.closest('[data-runway]') || el.querySelector('.mk-modal')) return;
        e.preventDefault();
        // one move per gesture: nothing moves it again while it turns (.9 s); after the fingers lift a trackpad keeps sending a fading tail of events; that tail never moves the
        // dial again. A new gesture is told by a long pause, or a pause and then a push stronger than the fading tail (a wheel notch is 100)
        const h = Math.abs(e.deltaX) > Math.abs(e.deltaY), d = h ? -e.deltaX : e.deltaY, ad = Math.abs(d), now = Date.now(); // RTL: a swipe to the right (or the wheel down) brings the next watch, which waits on the left
        const gap = now - (this.wlast || 0), prev = this.wprev || 0; this.wlast = now; this.wprev = ad;
        if (this.wl) { if (now - this.wt > 900 && (gap > 500 || (gap > 250 && (ad > prev * 1.3 || ad >= 50)))) { this.wl = false; this.wa = 0; } else return; }
        if (gap > 300) this.wa = 0;
        this.wa = (this.wa || 0) + d;
        if (Math.abs(this.wa) < 24) return;
        this.wl = true; this.wt = now; this.go(this.wa > 0 ? 1 : -1); this.wa = 0;
      }, { passive: false });
      el.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || reduced()) return;
        // a warm light follows the mouse over the hero
        const hero = e.target.closest?.('.hero');
        if (hero) { const r = hero.getBoundingClientRect(); hero.style.setProperty('--lx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--ly', (e.clientY - r.top) + 'px'); hero.classList.add('lit'); }
        // a card tilts toward the mouse, and light slides over its glass
        const card = e.target.closest?.('.card');
        if (this.tc && this.tc !== card) { this.tc.style.removeProperty('--tx'); this.tc.style.removeProperty('--ty'); this.tc.classList.remove('tilt'); }
        if (card) { const r = card.querySelector('.fm').getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          card.style.setProperty('--tx', ((x - .5) * 12).toFixed(2) + 'deg'); card.style.setProperty('--ty', ((.5 - y) * 10).toFixed(2) + 'deg');
          card.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); card.style.setProperty('--gy', (y * 100).toFixed(1) + '%'); card.classList.add('tilt'); }
        this.tc = card;
        // looking through a window: the photo in the front arch moves against the mouse
        const rw = e.target.closest?.('[data-runway]');
        if (rw) { const r = rw.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; rw.style.setProperty('--px', (x * -26).toFixed(1) + 'px'); rw.style.setProperty('--py', (y * -26).toFixed(1) + 'px'); rw.style.setProperty('--rx', (y * -6).toFixed(2) + 'deg'); rw.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg'); }
        // magnifier in the popup: the same photo at 250% inside a circle
        const lens = el.querySelector('.lens'); if (!lens) return;
        const shot = e.target.closest?.('.shot:not(.vid)');
        if (!shot) { lens.classList.remove('on'); return; }
        const im = shot.querySelector('img'); if (!im || !im.naturalWidth) return;
        const r = shot.getBoundingClientRect(), g = el.querySelector('.gal').getBoundingClientRect();
        const k = Math.max(r.width / im.naturalWidth, r.height / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
        const x = e.clientX - (r.left + (r.width - w) / 2), y = e.clientY - (r.top + (r.height - h) / 2);
        if (x < 0 || y < 0 || x > w || y > h) { lens.classList.remove('on'); return; }
        const Z = 2.5;
        lens.style.left = (e.clientX - g.left) + 'px'; lens.style.top = (e.clientY - g.top) + 'px';
        lens.style.backgroundImage = `url("${im.src}")`; lens.style.backgroundSize = `${w * Z}px ${h * Z}px`;
        lens.style.backgroundPosition = `${-(x * Z - 95)}px ${-(y * Z - 95)}px`; lens.classList.add('on');
      });
      el.addEventListener('pointerleave', () => { this.tc?.classList.remove('tilt'); this.el.querySelector('.hero')?.classList.remove('lit'); });
      el.addEventListener('keydown', e => {
        if (e.key === 'Escape') this.close();
        else if (e.key === 'Enter' && e.target.matches('.card')) this.openPop(e.target.dataset.open);
        else if (!el.querySelector('.mk-modal') && e.key === 'ArrowLeft') this.go(1);
        else if (!el.querySelector('.mk-modal') && e.key === 'ArrowRight') this.go(-1);
      });
    }
    openPop(code, fromImg) {
      const w = this.data.find(x => x.code === code); if (!w) return; this.pi = 0;
      const media = w.media?.length ? w.media : [{ t: 'none' }];
      const shot = (m, i) => m.t === 'vid'
        ? `<div class="shot vid paused" data-shot="${i}"><video src="${src(m)}" playsinline muted loop preload="metadata"></video>
            <span class="vchip">${I.play}فيديو</span><span class="vbig" aria-hidden="true">${I.play}</span>
            <div class="vctl"><button class="vt" data-vt aria-label="تشغيل الفيديو"><i></i></button><i class="vline"><b></b></i><button class="vs" data-vs aria-label="تشغيل الصوت">${I.mute}${I.vol}</button></div></div>`
        : m.t === 'img' ? `<div class="shot" data-shot="${i}"><div class="bgb" style="background-image:url('${src(m)}')"></div><img class="ph" src="${src(m)}" alt="${esc(w.name)}"></div>`
        : `<div class="shot">${cover(w)}</div>`;
      // the watch on its own stage: the photo stands in a big arch like the store's front, and its photos ride a bezel over the arch that turns the chosen one to the top
      const n = media.length, hov = matchMedia('(hover:hover)').matches;
      const mark = (m, i) => `<i class="mk2 ${i ? '' : 'on'}" style="--i:${i}"><button data-shot="${i}" aria-label="${m.t === 'vid' ? 'فيديو' : 'صورة'} ${i + 1}">${m.t === 'vid' ? `<video src="${src(m)}#t=0.1" muted preload="metadata"></video><span class="play">${I.play}</span>` : m.t === 'img' ? `<img src="${src(m)}" alt="">` : ''}</button></i>`;
      this.layer(`<div class="mk-modal" data-close><div class="pop vw" role="dialog" aria-label="${esc(w.name)}">
        <button class="ico x" data-close aria-label="إغلاق">${I.x}</button>
        <div class="stage" data-close>
          <div class="aw">
            ${n > 1 ? `<div class="ring"><i class="pip"></i><div class="bzl" data-bzl style="--pi:0">${media.map(mark).join('')}</div></div>` : ''}
            <div class="gal"><div class="track" data-track>${media.map(shot).join('')}</div><div class="lens"></div></div>
          </div>
          <div class="pfoot">${n > 1 ? `<span class="pc en"><b data-pnum>01</b> / ${String(n).padStart(2, '0')}</span>` : ''}<span class="hint" data-hint="${hov ? 'مرّر الماوس عالصورة لتكبّر' : 'كبسة عالصورة بتكبّر'}">${media[0].t === 'vid' ? 'كبسة عالفيديو بتوقّفه' : hov ? 'مرّر الماوس عالصورة لتكبّر' : 'كبسة عالصورة بتكبّر'}</span></div>
        </div>
        <div class="pinfo">
          <div class="ptop"><span class="en">${esc(w.code)}</span>${w.trend ? `<span class="tr">${I.fire}تريند</span>` : ''}</div>
          <h2><span>${esc(w.name)}</span></h2>
          ${w.desc ? `<p class="desc">${esc(w.desc)}</p>` : ''}
          ${feats(w).length ? `<dl class="sheet">${feats(w).map((f, j) => `<div style="--j:${j}"><dt>${esc(f.k)}</dt><i></i><dd>${featVal(f)}</dd></div>`).join('')}</dl>` : ''}
          <div class="acts"><a class="btn btn-wa" href="${waLink(w)}" target="_blank" rel="noopener">${I.wa}اطلبها عالواتساب</a><button class="ico share" data-share="${esc(w.code)}" aria-label="مشاركة رابط الساعة" title="مشاركة رابط الساعة">${I.link}<span>مشاركة</span></button></div>
          <div class="note">توصيل ضمن دمشق · شحن فوري لكل المحافظات</div>
        </div></div></div>`);
      // a video keeps its state on its shot: playing or paused, its line, and whether it has sound at all (the button hides when it has none)
      this.el.querySelectorAll('.shot.vid').forEach(sh => { const v = sh.querySelector('video');
        const st = () => { sh.classList.toggle('paused', v.paused); sh.querySelector('.vt').setAttribute('aria-label', v.paused ? 'تشغيل الفيديو' : 'إيقاف الفيديو'); };
        v.onplay = st; v.onpause = st;
        v.ontimeupdate = () => { sh.style.setProperty('--vp', v.duration ? (v.currentTime / v.duration).toFixed(3) : 0);
          if (v.currentTime > .8 && !sh.dataset.au) { sh.dataset.au = 1; const has = v.mozHasAudio ?? (v.audioTracks ? v.audioTracks.length > 0 : ('webkitAudioDecodedByteCount' in v ? v.webkitAudioDecodedByteCount > 0 : true)); sh.classList.toggle('nosnd', !has); } }; });
      if (media[0].t === 'vid') this.el.querySelector('.shot.vid video')?.play().catch(() => {});
      const tr = this.el.querySelector('[data-track]');
      tr.addEventListener('scroll', () => this.mark(Math.round(Math.abs(tr.scrollLeft) / tr.clientWidth)), { passive: true });
      // the photo flies from the card into the arch
      const to = this.el.querySelector('.pop .gal');
      if (fromImg && to && !reduced() && to.animate) {
        const md = this.el.querySelector('.mk-modal'), o = md.getBoundingClientRect(), sc = o.width / md.offsetWidth || 1;
        const R = r => ({ l: (r.left - o.left) / sc, t: (r.top - o.top) / sc, w: r.width / sc, h: r.height / sc });
        const a = fromImg.getBoundingClientRect(), b = to.getBoundingClientRect();
        if (a.width && b.width) {
          const A = R(a), B = R(b), ghost = fromImg.cloneNode(); ghost.className = 'ghost'; md.appendChild(ghost);
          const pop = this.el.querySelector('.pop'); pop.style.opacity = '0';
          ghost.animate([{ left: A.l + 'px', top: A.t + 'px', width: A.w + 'px', height: A.h + 'px' }, { left: B.l + 'px', top: B.t + 'px', width: B.w + 'px', height: B.h + 'px' }],
            { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })
            .finished.then(() => { pop.style.opacity = ''; pop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 }); setTimeout(() => ghost.remove(), 120); });
        }
      }
    }
    mark(i) {
      if (this.pi === i) return; this.pi = i;
      this.el.querySelectorAll('.mk2').forEach(b => b.classList.toggle('on', +b.querySelector('button').dataset.shot === i));
      this.el.querySelector('[data-bzl]')?.style.setProperty('--pi', i);
      const pn = this.el.querySelector('[data-pnum]'); if (pn) pn.textContent = String(i + 1).padStart(2, '0');
      this.el.querySelectorAll('.shot video').forEach(v => { if (+v.closest('.shot').dataset.shot === i) v.play?.().catch(() => {}); else v.pause?.(); });
      const h = this.el.querySelector('.pop .hint'), vid = this.el.querySelector(`.shot[data-shot="${i}"]`)?.classList.contains('vid');
      if (h) h.textContent = vid ? 'كبسة عالفيديو بتوقّفه' : h.dataset.hint;
    }
    showShot(i) {
      const tr = this.el.querySelector('[data-track]'); if (!tr) return;
      tr.querySelectorAll('.shot.zoom').forEach(s => s.classList.remove('zoom'));
      tr.scrollTo({ left: i * tr.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); this.mark(i);
    }
    // a watch's own link: the phone's share sheet where there is one, otherwise copied
    share(code, btn) {
      const w = this.data.find(x => x.code === code); if (!w) return; const url = watchUrl(w);
      const lb = btn.querySelector('span'), done = () => { btn.classList.add('ok'); lb.textContent = 'انتسخ ✓'; setTimeout(() => { btn.classList.remove('ok'); lb.textContent = 'مشاركة'; }, 1800); };
      if (navigator.share && !matchMedia('(hover:hover)').matches) navigator.share({ title: 'MK Watches · ' + w.name, url }).catch(() => {});
      else navigator.clipboard?.writeText(url).then(done, done);
    }
    layer(h) { this.el.querySelector('[data-layer]').innerHTML = h; }
    close() { this.layer(''); }
  }

  // ======================= DASHBOARD: name, description, features, photos and videos =======================
  class Dash {
    constructor(el, o = {}) {
      this.el = el; this.o = o; this.s = { state: o.state || 'loading' };
      el.addEventListener('click', e => this.click(e));
      el.addEventListener('input', e => {
        const t = e.target; if (!this.f) return;
        if (t.dataset.fld) this.f[t.dataset.fld] = t.value;
        if (t.dataset.fi !== undefined) { const f = this.f.feats[+t.dataset.fi]; f[t.dataset.part] = t.value; if (t.dataset.part === 'k') this.paintFeats(+t.dataset.fi, 'k'); }
      });
      el.addEventListener('change', e => this.files(e));
      el.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !this.el.querySelector('.gate')) this.layer('');
        if (e.key === 'Enter' && e.target.dataset.part === 'nv') { e.preventDefault(); this.addVal(+e.target.dataset.fi); }
      });
      this.data = o.data || [];
      this.render();
      if (o.data) {
        if (!o.state) this.s.state = 'ready'; this.renderList();
        if (o.dialog === 'add') this.form();
        if (o.dialog === 'edit') this.form(this.data[0]);
        if (o.dialog === 'delete') this.confirmDel(this.data[0]?.code);
      } else if (API) Remote.me().then(ok => ok ? this.load() : this.gate(), () => { this.s.state = 'error'; this.renderList(); });
      else this.load();
    }
    load() { Data.all().then(d => { this.data = d; this.s.state = 'ready'; this.renderList(); }).catch(e => { if (e.status === 401) return this.gate(); this.s.state = 'error'; this.renderList(); }); }
    // on the live site the dashboard asks for its password first (it stays signed in for 30 days on that device)
    gate(msg = '') {
      this.layer(`<div class="mk-modal gate"><form class="dlg" data-login aria-label="دخول الداشبورد">
        <div class="dlg-b" style="text-align:center"><img src="${this.o.logo || LOGO}" alt="MK Watches" style="width:120px;margin:6px auto 4px;display:block">
          <h3 style="margin:0 0 4px">دخول الداشبورد</h3><p style="margin:0 0 14px;color:var(--tx3);font-size:13px">لمؤمن وكريم بس</p>
          <input class="in" type="password" name="pw" autocomplete="current-password" placeholder="كلمة السر" required style="width:100%;text-align:center">
          <p class="err" data-gerr style="min-height:18px;margin:8px 0 0;color:#ff8a80;font-size:13px">${esc(msg)}</p></div>
        <div class="dlg-f"><button class="btn btn-silver btn-sm" type="submit">دخول</button></div></form></div>`);
      const fm = this.el.querySelector('[data-login]'); fm.pw.focus();
      fm.onsubmit = e => { e.preventDefault(); const b = fm.querySelector('button'); b.disabled = true; b.textContent = 'لحظة…';
        Remote.login(fm.pw.value).then(() => { this.layer(''); this.load(); }, err => this.gate(err.status === 429 ? `جرّبت كتير غلط. استنّى ${err.data?.minutes || 15} دقيقة وجرّب كمان مرة` : err.status === 401 ? 'كلمة السر غلط' : 'ما في نت، أو في مشكلة. جرّب كمان مرة')); };
    }
    // saving waits for the upload on the live site; a lost session asks for the password again
    save(w, onProgress) { if (this.o.data) return Promise.resolve(); return API ? Remote.put(w, onProgress).catch(e => { if (e.status === 401) this.gate('انتهت الجلسة، فوت كمان مرة'); throw e; }) : DB.put(w); }
    remove(code) { return this.o.data ? Promise.resolve() : Data.del(code).catch(e => { if (e?.status === 401) this.gate('انتهت الجلسة، فوت كمان مرة'); throw e; }); }
    render() {
      const store = this.o.storeUrl || 'index.html';
      this.el.innerHTML = `<div class="mk"><div class="db">
        <div class="db-top"><img src="${this.o.logo || LOGO}" alt="MK Watches"><h1>الساعات</h1>
          <button class="btn btn-silver btn-sm add-d" data-add>${I.plus}إضافة ساعة</button>
          <a class="ico" href="${store}" target="_blank" aria-label="فتح المتجر" title="فتح المتجر">${I.out}</a></div>
        <div data-list></div>
        <button class="btn btn-silver fab" data-add>${I.plus}إضافة ساعة</button>
      </div><div data-layer></div><div data-toast></div></div>`;
      this.renderList();
    }
    renderList() {
      const t = this.el.querySelector('[data-list]'), d = this.data, st = this.s.state;
      if (st === 'loading') { t.innerHTML = `<div class="db-list">${Array(5).fill('<div class="it"><div class="fm skel"></div></div>').join('')}</div>`; return; }
      if (st === 'error') { t.innerHTML = `<div class="state">${ART.error}<h3>ما قدرنا نفتح الساعات</h3><p>جرّب كمان مرة.</p><button class="btn btn-silver btn-sm" onclick="location.reload()">إعادة المحاولة</button></div>`; return; }
      if (st === 'empty' || !d.length) { t.innerHTML = `<div class="state">${ART.empty}<h3>ما في ولا ساعة لسا</h3><p>ضيف أول ساعة: اسمها، كلمتين عنها، وصورها وفيديوهاتها.</p><button class="btn btn-silver" data-add>${I.plus}إضافة أول ساعة</button></div>`; return; }
      t.innerHTML = `<div class="db-list">${d.map(w => `<div class="it ${this.justAdded === w.code ? 'new' : ''}" data-code="${w.code}">
          <div class="fm">${cover(w)}${w.trend ? `<span class="hot">${I.fire}تريند</span>` : ''}<div class="cnt">${imgs(w).length ? `<span>${I.cam}${imgs(w).length}</span>` : ''}${vids(w).length ? `<span>${I.vid}${vids(w).length}</span>` : ''}</div></div>
          <div class="nm">${esc(w.name)}</div>${feats(w).length ? `<div class="mini">${brief(w)}</div>` : ''}
          <div class="acts"><button class="ico tr ${w.trend ? 'on' : ''}" data-trend aria-pressed="${!!w.trend}" aria-label="تريند" title="${w.trend ? 'شيلها من التريند' : 'حطها بالتريند: بتنعرض بأول الموقع'}">${I.fire}</button><button class="ico" data-edit aria-label="تعديل" title="تعديل">${I.edit}</button><button class="ico" data-del aria-label="حذف" title="حذف">${I.trash}</button></div>
        </div>`).join('')}</div>`;
      this.justAdded = null;
    }
    click(e) {
      const b = e.target.closest('button,[data-close]'); if (!b) return;
      const c = e.target.closest('[data-code]'), w = c && this.data.find(x => x.code === c.dataset.code), ds = b.dataset;
      if ('add' in ds) this.form();
      else if ('edit' in ds && w) this.form(w);
      else if ('del' in ds && w) this.confirmDel(w.code);
      else if ('trend' in ds && w) { const n = { ...w, trend: !w.trend }; this.save(n).then(() => { this.data = this.data.map(x => x.code === n.code ? n : x); this.renderList(); this.toast(n.trend ? 'صارت تريند، وبتنعرض بأول الموقع' : 'انشالت من التريند'); }).catch(e => e?.status !== 401 && this.toast('ما انحفظ: تأكد من النت وجرّب كمان مرة')); }
      else if ('tg' in ds) { this.f.trend = !this.f.trend; b.classList.toggle('on', this.f.trend); b.setAttribute('aria-checked', this.f.trend); }
      else if ('close' in ds) { if (b === e.target || b.tagName === 'BUTTON') this.layer(''); }
      else if (ds.yes) this.remove(ds.yes).then(() => { this.data = this.data.filter(x => x.code !== ds.yes); this.layer(''); this.renderList(); this.toast('انحذفت الساعة'); }).catch(e => e?.status !== 401 && this.toast('ما انحذفت: تأكد من النت وجرّب كمان مرة'));
      else if (ds.first) { const m = this.f.media.splice(+ds.first, 1)[0]; this.f.media.unshift(m); this.paintMedia(); }
      else if (ds.rm) { this.f.media.splice(+ds.rm, 1); this.paintMedia(); }
      else if (ds.addv !== undefined) this.addVal(+ds.addv);
      else if (ds.addf !== undefined) { this.f.feats.push({ k: ds.addf, vs: [] }); this.paintFeats(this.f.feats.length - 1, ds.addf ? 'v' : 'k'); }
      else if (ds.rmf !== undefined) { this.f.feats.splice(+ds.rmf, 1); this.paintFeats(); }
      else if (ds.pick !== undefined) { const f = this.f.feats[+ds.pi], i = f.vs.indexOf(ds.pick); if (i < 0) f.vs.push(ds.pick); else f.vs.splice(i, 1); this.paintFeats(); }
      else if ('save' in ds) this.saveForm();
    }
    // features: a label (نوع الساعة، الكستك، اللون…) and a value; past labels and values come back as one-tap chips
    paintFeats(focus, part) {
      const box = this.el.querySelector('[data-feats]'); if (!box) return;
      const fs = this.f.feats, vc = vocab(this.data), used = new Set(fs.map(f => f.k));
      const labels = [...new Set([...vc.map(g => g.k), 'نوع الساعة', 'الكستك', 'اللون'])].filter(k => !used.has(k));
      const vals = k => (vc.find(g => g.k === k)?.vs || []).slice(0, 10);
      const keep = focus === undefined ? null : [focus, part, document.activeElement?.selectionStart];
      box.innerHTML = `${fs.map((f, i) => { const opts = [...new Set([...vals(f.k), ...f.vs])]; return `<div class="feat">
          <div class="fr2"><input class="in k" data-fi="${i}" data-part="k" value="${esc(f.k)}" placeholder="اسم الميزة، مثلاً: اللون" list="mk-labels">
            <button class="ico rmf" data-rmf="${i}" aria-label="حذف الميزة">${I.x}</button></div>
          <div class="picks">${opts.map(v => { const on = f.vs.includes(v); return `<button class="pick ${on ? 'on' : ''}" data-pi="${i}" data-pick="${esc(v)}" aria-pressed="${on}">${isColor(f.k) ? dot(v) : ''}${esc(v)}${on ? I.check : ''}</button>`; }).join('')}
            <span class="nv"><input data-fi="${i}" data-part="nv" value="${esc(f.nv || '')}" placeholder="قيمة جديدة" enterkeyhint="done"><button data-addv="${i}" aria-label="إضافة القيمة">${I.plus}</button></span></div>
        </div>`; }).join('')}
        <div class="addf">${labels.slice(0, 6).map(k => `<button class="chip" data-addf="${esc(k)}">${I.plus}${esc(k)}</button>`).join('')}<button class="chip new-f" data-addf="">${I.plus}ميزة جديدة</button></div>
        <datalist id="mk-labels">${vc.map(g => `<option value="${esc(g.k)}">`).join('')}</datalist>`;
      if (keep) { const inp = box.querySelector(`[data-fi="${keep[0]}"][data-part="${keep[1]}"]`); if (inp) { inp.focus(); if (keep[2] != null && inp.value.length >= keep[2]) inp.setSelectionRange(keep[2], keep[2]); } }
    }
    addVal(i) {
      const f = this.f.feats[i], v = String(f.nv || '').trim(); f.nv = '';
      if (v && !f.vs.includes(v)) f.vs.push(v);
      this.paintFeats(i, 'nv');
    }
    files(e) {
      if (!e.target.matches('[data-file]')) return;
      const list = [...e.target.files]; e.target.value = '';
      // photos shrink to 1600px: sharp enough for the magnifier, light enough to load fast; they keep the order they were picked in
      const shrink = file => new Promise(res => { const img = new Image(), r = new FileReader();
        r.onload = () => { img.onload = () => { const k = Math.min(1, 1600 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
          cv.width = img.width * k; cv.height = img.height * k; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          cv.toBlob(bl => res(bl && { t: 'img', blob: bl }), 'image/jpeg', .86); }; img.onerror = () => res(null); img.src = r.result; };
        r.readAsDataURL(file); });
      const big = list.filter(f => f.type.startsWith('video/') && API && f.size > 100 * 1024 * 1024);
      if (big.length) this.toast('في فيديو أكبر من 100 ميغا: بعته لحالك عالواتساب ونزّله من هنيك، بيصغر');
      Promise.all(list.filter(f => !big.includes(f)).map(f => f.type.startsWith('video/') ? { t: 'vid', blob: f } : shrink(f)))
        .then(ms => { if (!this.f) return; this.f.media.push(...ms.filter(Boolean)); this.paintMedia(); });
    }
    nextCode() { const n = Math.max(0, ...this.data.map(w => +String(w.code).replace(/\D/g, '') || 0)) + 1; return 'MK-' + String(n).padStart(2, '0'); }
    form(w) {
      this.editing = w ? w.code : null;
      this.f = w ? { ...w, feats: (w.feats || []).map(f => ({ k: f.k, vs: fv(f).slice() })), media: [...(w.media || [])] } : { code: this.nextCode(), name: '', desc: '', feats: [{ k: 'نوع الساعة', vs: [] }, { k: 'الكستك', vs: [] }, { k: 'اللون', vs: [] }], media: [] };
      this.layer(`<div class="mk-modal" data-close><div class="dlg ed" role="dialog" aria-label="${w ? 'تعديل ساعة' : 'إضافة ساعة'}">
        <div class="dlg-h"><h3>${w ? 'تعديل ساعة' : 'إضافة ساعة'}</h3><button class="ico" data-close aria-label="إغلاق">${I.x}</button></div>
        <div class="form">
          <label>اسم الساعة<input class="in" data-fld="name" value="${esc(this.f.name)}" placeholder="مثلاً: كلاسيك ستيل"><span class="err" data-err></span></label>
          <label>الوصف<textarea class="in" data-fld="desc" placeholder="كلمتين عن الساعة: شكلها، لمين بتناسب، شو بيميّزها">${esc(this.f.desc)}</textarea></label>
          <button type="button" class="tgl ${this.f.trend ? 'on' : ''}" data-tg role="switch" aria-checked="${!!this.f.trend}"><span class="tx"><b>${I.fire}تريند</b><small>الساعات التريند بس بتنعرض بأول الموقع</small></span><i class="knob"></i></button>
          <div class="grp">المزايا<div class="feats" data-feats></div><span class="hint">كبسة على أي قيمة بتختارها، وكبسة تانية بتشيلها. فيك تختار أكتر من وحدة أو ولا وحدة. قيمة مو موجودة؟ اكتبها واكبس +.</span></div>
          <div class="grp">الصور والفيديوهات<div class="media" data-media></div><span class="hint">قد ما بدك. أول وحدة هي الغلاف، وكبسة على أي وحدة بتخلّيها الغلاف.</span></div>
        </div>
        <div class="dlg-f"><button class="btn btn-silver btn-sm" data-save>حفظ</button><button class="btn btn-ghost btn-sm" data-close>إلغاء</button></div>
      </div></div>`);
      this.paintFeats(); this.paintMedia();
    }
    paintMedia() {
      const m = this.f.media;
      this.el.querySelector('[data-media]').innerHTML = m.map((x, i) => `<div class="md ${i ? '' : 'first'}">
          <button class="mv" data-first="${i}" aria-label="خلّيها الغلاف">${x.t === 'vid' ? `<video src="${src(x)}#t=0.1" muted preload="metadata"></video><span class="play">${I.play}</span>` : `<img src="${src(x)}" alt="">`}</button>
          <button class="rm" data-rm="${i}" aria-label="إزالة">${I.x}</button>${i ? '' : '<span class="tg">الغلاف</span>'}</div>`).join('')
        + `<label class="md add">${I.plus}إضافة<small>صور أو فيديو</small><input type="file" accept="image/*,video/*" multiple data-file hidden></label>`;
    }
    saveForm() {
      const f = this.f, name = String(f.name).trim();
      this.el.querySelector('[data-err]').textContent = name ? '' : 'اكتب اسم الساعة';
      if (!name) return;
      const w = { ...f, name, desc: String(f.desc || '').trim(), feats: (f.feats || []).map(x => ({ k: String(x.k).trim(), vs: [...new Set([...x.vs, x.nv].map(v => String(v || '').trim()).filter(Boolean))] })).filter(x => x.k && x.vs.length) };
      if (!this.editing) w.ord = Math.max(0, ...this.data.map(x => x.ord || 0)) + 1;
      const sb = this.el.querySelector('[data-save]'), sbt = sb?.textContent;
      if (sb) { sb.disabled = true; sb.textContent = 'عم يحفظ…'; }
      this.save(w, (i, n) => { if (sb && n) sb.textContent = `عم يرفع ${i} من ${n}…`; }).then(() => {
        if (this.editing) this.data = this.data.map(x => x.code === this.editing ? w : x);
        else { this.data.unshift(w); this.justAdded = w.code; }
        this.layer(''); this.renderList(); this.toast(this.editing ? 'انحفظ التعديل' : 'انضافت الساعة، وصارت بالمتجر'); this.f = null;
      }).catch(e => { if (sb) { sb.disabled = false; sb.textContent = sbt; } if (e?.status === 401) return;
        this.toast(!API ? 'ما انحفظت: المساحة ما كفّت، جرّب فيديو أقصر' : e?.message === 'size' ? 'ما انحفظت: في فيديو أكبر من 100 ميغا، بعته لحالك عالواتساب وحمّله من هنيك، بيصغر' : 'ما انحفظت: تأكد من النت وجرّب كمان مرة'); });
    }
    confirmDel(code) {
      const w = this.data.find(x => x.code === code); if (!w) return;
      this.layer(`<div class="mk-modal" data-close><div class="dlg" role="dialog" aria-label="حذف الساعة">
        <div class="dlg-h"><h3>حذف الساعة؟</h3></div>
        <div class="dlg-b">رح تنحذف «${esc(w.name)}» مع كل صورها وفيديوهاتها، وما بتعود تبيّن بالمتجر.</div>
        <div class="dlg-f"><button class="btn btn-danger btn-sm" data-yes="${w.code}">تأكيد</button><button class="btn btn-ghost btn-sm" data-close>إلغاء</button></div>
      </div></div>`);
    }
    layer(h) { this.el.querySelector('[data-layer]').innerHTML = h; }
    toast(t) { const el = this.el.querySelector('[data-toast]'); el.innerHTML = `<div class="toast">${I.check}${t}</div>`; clearTimeout(this.tt); this.tt = setTimeout(() => { el.innerHTML = ''; }, 2400); }
  }

  window.MK = { Store, Dash, SEED, clone };
})();
