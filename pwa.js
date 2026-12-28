/* Yalnızca yayınlanan telefon sürümünde yüklenir (tools/telefon.py ekler): kurulum satırı, seslerin indirilmesi, yedek paylaşma. */
{
  const SES = 'almanca-ses', standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const touch = matchMedia('(pointer: coarse)').matches;
  const box = document.createElement('div'); box.className = 'wrap'; box.id = 'pwa';
  document.querySelector('header').after(box);
  let prompt = null, need = null, total = 0, got = 0, busy = false, err = '';
  const mb = n => Math.round(n / 1e6);

  async function scan() {
    const idx = await (await fetch('ses/index.json')).json(), c = await caches.open(SES);
    const want = new Map(idx.packs.map(([n, s]) => [new URL('ses/' + n, location.href).href, s])), have = new Set();
    for (const r of await c.keys()) want.has(r.url) ? have.add(r.url) : await c.delete(r);
    total = 0; got = 0; need = [];
    for (const [u, s] of want) { total += s; have.has(u) ? got += s : need.push([u, s]); }
    paint();
  }
  async function pull() {
    if (busy || !need) return; busy = true; err = ''; paint();
    try { navigator.storage && navigator.storage.persist && await navigator.storage.persist(); } catch (e) {}
    const c = await caches.open(SES), q = need.slice();
    const work = async () => {
      while (q.length && !err) {
        const [u, s] = q.shift();
        try {
          const r = await fetch(u); if (!r.ok) throw new Error(r.status);
          const b = await r.blob(); if (b.size !== s) throw new Error('eksik');
          await c.put(u, new Response(b)); got += s;
        } catch (e) { err = e && e.name === 'QuotaExceededError' ? 'Telefonda yeterli yer yok.' : 'İndirme yarıda kaldı. Devam edersen kaldığı yerden sürer.'; }
        paint();
      }
    };
    await Promise.all([work(), work(), work()]);
    busy = false; await scan();
  }
  function paint() {
    let h = '';
    const home = tab === 'today' && !session;
    if (home && !standalone && ios) h += '<p class="box">Telefona kurmak için Safari\'de <b>Paylaş</b> simgesine, sonra <b>Ana Ekrana Ekle</b> satırına dokun. Çalışmaya oradaki simgeden başla.</p>';
    else if (home && !standalone && prompt) h += '<div class="box"><p>Ana ekrana kurulabilir.</p><button class="btn quiet sm" id="pwaI">Telefona kur</button></div>';
    else if (home && !standalone && touch) h += '<p class="box">Telefona kurmak için Chrome menüsünden (üç nokta) <b>Ana ekrana ekle</b> satırını seç.</p>';
    if (home && need && need.length && (standalone || !ios)) {
      h += '<div class="box"><p>' + (busy ? `Sesler iniyor: ${mb(got)} / ${mb(total)} MB. Uygulamayı açık tut.` : (err || 'Sesler henüz bu cihazda değil, internetten çalınıyor.') + (got ? ` ${mb(got)} / ${mb(total)} MB indi.` : ` ${mb(total)} MB, Wi-Fi'dayken indir.`)) + '</p>';
      h += busy ? `<div class="lead-progress" style="margin:0"><div style="width:${got / total * 100}%"></div></div>` : `<button class="btn quiet sm" id="pwaD">${got ? 'Devam et' : 'Sesleri indir'}</button>`;
      h += '</div>';
    }
    box.innerHTML = h;
    const d = document.getElementById('pwaD'), i = document.getElementById('pwaI');
    if (d) d.onclick = pull;
    if (i) i.onclick = async () => { const p = prompt; prompt = null; await p.prompt(); paint(); };
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; paint(); });
  addEventListener('appinstalled', () => { prompt = null; paint(); });
  addEventListener('pagehide', save);

  const draw = window.render; window.render = function () { draw(); paint(); };
  /* telefonda yedek: paylaşma penceresi (Dosyalar, Drive, WhatsApp...) */
  const dl = window.exportData;
  window.exportData = async function () {
    const f = new File([JSON.stringify(S)], 'almanca-yedek-' + keyOf(dayNum()) + '.json', { type: 'application/json' });
    if (!touch || !navigator.canShare || !navigator.canShare({ files: [f] })) return dl();
    try { await navigator.share({ files: [f] }); } catch (e) { if (e.name !== 'AbortError') dl(); }
  };
  paint();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(e => console.warn('sw', e));
    navigator.serviceWorker.ready.then(scan).catch(() => {});
  }
}
