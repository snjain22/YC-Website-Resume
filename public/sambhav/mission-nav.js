/* Shared top bar for the three-act mission.
   <script src="mission-nav.js" data-act="orbit"></script>   (orbit | land | rove)
   - Left: logo + name. Middle: ORBIT · LAND · ROVE tabs (jump to any act).
   - Right, always visible: CONTACT (opens panel), VIEW RÉSUMÉ (the simple site, with the PDF).
   - Sets --snjnav-h on <html>; pages push their fixed top HUD down by it.
   - window.SNJ: { act, next(), go(act), openContact(), closeContact(), credit }
   - Passes ?skip=1 and ?auto=1 through when moving between acts. */
(function () {
  const ACTS = [
    ['orbit', 'Orbit', 'Act 1', 'mission-orbit.html'],
    ['land', 'Land', 'Act 2', 'mission-land.html'],
    ['rove', 'Rove', 'Act 3', 'mission-rove.html']
  ];
  const SIMPLE = 'mission-control-mockup.html';
  const EMAIL = 'sambhavjain1404@gmail.com';
  const me = document.currentScript;
  const cur = (me && me.dataset.act) || 'orbit';
  const idx = Math.max(0, ACTS.findIndex(a => a[0] === cur));
  const q = new URLSearchParams(location.search);
  const carry = () => { const p = new URLSearchParams(); if (q.has('skip')) p.set('skip', '1'); if (q.has('auto') || (window.SNJ && window.SNJ.autoOn)) p.set('auto', '1'); const s = p.toString(); return s ? '?' + s : ''; };
  const url = a => (ACTS.find(x => x[0] === a) || ACTS[0])[3] + carry();

  // Inside the one-journey page (mission.html) the shell owns the bar: render nothing here.
  const SHELL = q.has('shell') || window.parent !== window;
  if (SHELL) {
    const post = m => { try { window.parent.postMessage(Object.assign({ snj: 1 }, m), '*'); } catch (e) {} };
    document.documentElement.style.setProperty('--snjnav-h', '0px');
    document.documentElement.style.setProperty('--shell-top', '56px');
    window.SNJ = Object.assign(window.SNJ || {}, {
      act: cur, acts: ACTS.map(a => a[0]), credit: "Inspired by ISRO's Chandrayaan programme.", shell: true,
      next() { post({ ev: 'done' }); }, go(a) { post({ ev: 'go', act: a }); },
      openContact() { post({ ev: 'contact' }); }, closeContact() {}, autoOn: false
    });
    return;
  }
  const css = `
:root{--snjnav-h:48px}
#snjnav{position:fixed;top:0;left:0;right:0;height:var(--snjnav-h);z-index:2147483000;display:flex;align-items:center;gap:10px;padding:0 12px;box-sizing:border-box;
 background:linear-gradient(180deg,rgba(3,6,12,.95),rgba(3,6,12,.8));backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid #1c2a40;
 font:500 13px/1 ui-monospace,"JetBrains Mono",Menlo,monospace;letter-spacing:.04em;color:#9fb3cc}
#snjnav *{box-sizing:border-box}
#snjnav a,#snjnav button{color:inherit;text-decoration:none;font:inherit;letter-spacing:inherit;cursor:pointer;background:none;border:0;white-space:nowrap}
#snjnav .id{display:flex;align-items:center;gap:9px;color:#e6f1ff}
#snjnav .id img{height:26px;width:auto;display:block}
#snjnav .id b{font-weight:700;font-size:13px}#snjnav .id i{font-style:normal;color:#6f84a3;font-size:12px}
#snjnav .acts{display:flex;gap:4px;margin-left:8px}
#snjnav .act{padding:8px 12px;border:1px solid #23324a;border-radius:7px;background:rgba(10,18,32,.6)}
#snjnav .act:hover{color:#e6f1ff;border-color:#38bdf8}
#snjnav .act.on{color:#03121f;background:#7dd3fc;border-color:#7dd3fc;font-weight:700}
#snjnav .act small{opacity:.65;margin-right:6px;font-size:11px}
#snjnav .sp{flex:1}
#snjnav .r{display:flex;gap:6px}
#snjnav .btn{padding:9px 13px;border-radius:7px;border:1px solid #2e4566}
#snjnav .btn:hover{color:#e6f1ff;border-color:#7dd3fc}
#snjnav .ct{background:#7dd3fc;color:#03121f;border-color:#7dd3fc;font-weight:800}
#snjnav .cv{background:#f59e0b;color:#1b1000;border-color:#f59e0b;font-weight:800}
#snjnav .s{display:none}
#snjct{position:fixed;top:calc(var(--snjnav-h) + 8px);right:12px;width:340px;max-width:calc(100vw - 24px);z-index:2147483001;display:none;
 background:rgba(7,12,22,.97);border:1px solid #2a3d5c;border-radius:12px;padding:16px;color:#dfe8f5;font:15px/1.5 ui-sans-serif,system-ui,sans-serif;box-shadow:0 20px 50px -10px #000}
#snjct.on{display:block}
#snjct h3{margin:0 0 4px;font-size:17px}#snjct p{margin:0 0 12px;color:#8fa3bf;font-size:14px}
#snjct .row{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid #1f2f48;border-radius:9px;margin-bottom:8px;color:#dfe8f5;text-decoration:none}
#snjct .row:hover{border-color:#7dd3fc}
#snjct .row span{flex:1;overflow:hidden;text-overflow:ellipsis}
#snjct .row em{font-style:normal;font:600 12px ui-monospace,Menlo,monospace;color:#7dd3fc}
#snjct .x{position:absolute;top:8px;right:10px;background:none;border:0;color:#8fa3bf;font-size:20px;cursor:pointer}
#snjct .cr{margin-top:10px;font:12px ui-monospace,Menlo,monospace;color:#6f84a3}
@media (max-width:860px){#snjnav{gap:6px;padding:0 8px}#snjnav .id i,#snjnav .id b{display:none}#snjnav .act small{display:none}
 #snjnav .act{padding:8px 9px}#snjnav .btn{padding:9px 9px}#snjnav .f{display:none}#snjnav .s{display:inline}#snjnav .acts{margin-left:2px}}
@media (max-width:430px){#snjnav .act{padding:8px 7px;font-size:12px}#snjnav .btn{padding:9px 7px;font-size:12px}#snjnav .id img{height:22px}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const bar = document.createElement('nav'); bar.id = 'snjnav'; bar.setAttribute('aria-label', 'Site');
  bar.innerHTML =
    `<a class="id" href="${url('orbit')}" title="Start of the mission"><img src="assets/logo-sambhav-white.svg" alt="Sambhav Jain"><i>AI engineer</i></a>` +
    `<div class="acts">` + ACTS.map((a, i) => `<a class="act${i === idx ? ' on' : ''}" href="${a[3]}" data-act="${a[0]}" ${i === idx ? 'aria-current="page"' : ''}><small>${i + 1}</small>${a[1]}</a>`).join('') + `</div>` +
    `<span class="sp"></span><div class="r">` +
    `<button class="btn ct" type="button" data-snj="contact"><span class="f">CONTACT</span><span class="s">✉</span></button>` +
    `` +
    `<a class="btn" href="${SIMPLE}" title="The résumé as a plain page, with the PDF"><span class="f">VIEW CLASSIC SITE</span><span class="s">SITE</span></a></div>`;
  bar.querySelectorAll('.act').forEach(a => a.addEventListener('click', e => { e.preventDefault(); location.href = url(a.dataset.act); }));

  const ct = document.createElement('div'); ct.id = 'snjct'; ct.setAttribute('role', 'dialog'); ct.setAttribute('aria-label', 'Contact');
  ct.innerHTML = `<button class="x" type="button" aria-label="Close">×</button><h3>Get in touch</h3><p>AI engineer based in Kuwait. Open to AI engineering roles.</p>` +
    `<a class="row" href="mailto:${EMAIL}"><span>${EMAIL}</span><em data-copy>COPY</em></a>` +
    `<a class="row" href="https://www.linkedin.com/in/sambhav-jain-631365215" target="_blank" rel="noopener"><span>LinkedIn</span><em>↗</em></a>` +
    `<a class="row" href="https://github.com/snjain22" target="_blank" rel="noopener"><span>GitHub · snjain22</span><em>↗</em></a>` +
    `<a class="row" href="mission-control-mockup.html" target="_top"><span>View résumé</span><em>↗</em></a>` +
    `<div class="cr">Inspired by ISRO's Chandrayaan programme.</div>`;
  const open = () => ct.classList.add('on'), close = () => ct.classList.remove('on');
  ct.querySelector('.x').onclick = close;
  ct.querySelector('[data-copy]').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); (navigator.clipboard ? navigator.clipboard.writeText(EMAIL) : Promise.reject()).then(() => { e.target.textContent = 'COPIED'; setTimeout(() => e.target.textContent = 'COPY', 1500); }, () => {}); });
  bar.querySelector('[data-snj="contact"]').onclick = () => ct.classList.contains('on') ? close() : open();
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }, true);
  // keep keystrokes/clicks inside the bar and panel from reaching the game
  [bar, ct].forEach(el => ['keydown', 'pointerdown', 'wheel'].forEach(t => el.addEventListener(t, e => e.stopPropagation())));

  window.SNJ = Object.assign(window.SNJ || {}, {
    act: cur, acts: ACTS.map(a => a[0]), credit: "Inspired by ISRO's Chandrayaan programme.",
    next() { const n = ACTS[idx + 1]; if (n) location.href = url(n[0]); },
    go(a) { location.href = url(a); }, openContact: open, closeContact: close, autoOn: false
  });
  const add = () => { document.body.appendChild(bar); document.body.appendChild(ct); };
  document.body ? add() : document.addEventListener('DOMContentLoaded', add);
})();
