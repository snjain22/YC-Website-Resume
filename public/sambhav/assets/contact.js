/* Contact: one source for the social links and the in-page message form, used by the game panels and the classic site.
   <div data-socials></div>        → a row of social links (LinkedIn, X, Instagram, YouTube, GitHub)
   <div data-contact-form></div>   → a message form that sends through /api/contact (Resend, server-side)
   If sending fails, the visitor is offered their email app with the message already filled in. */
(function () {
  var MAIL = 'sambhavjain1404@gmail.com', API = '/api/contact';
  var I = function (d) { return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="' + d + '"/></svg>'; };
  var SOC = [
    ['LinkedIn', 'https://www.linkedin.com/in/sambhav-jain-631365215', I('M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z')],
    ['X', 'https://x.com/sammbbhhavv', I('M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.2h1.7L7.4 4.73H5.58z')],
    ['Instagram', 'https://www.instagram.com/sammbbhhavv/', I('M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zm0 4.68a5.12 5.12 0 1 0 0 10.24 5.12 5.12 0 0 0 0-10.24zm0 8.45a3.33 3.33 0 1 1 0-6.66 3.33 3.33 0 0 1 0 6.66zm5.33-9.86a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z')],
    ['YouTube', 'https://www.youtube.com/@sambhavjain6830', I('M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z')],
    ['GitHub', 'https://github.com/snjain22', I('M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z')]
  ];
  var css = '.snjs{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 10px}' +
    '.snjs a{display:inline-flex;align-items:center;gap:7px;padding:8px 11px;border:1px solid var(--snj-line,#1f2f48);border-radius:9px;color:var(--snj-fg,#e6eefa);text-decoration:none;font-size:13.5px;background:var(--snj-bg,#07101fcc);transition:border-color .15s,color .15s}' +
    '.snjs a:hover,.snjs a:focus-visible{border-color:var(--snj-acc,#38e1ff);color:var(--snj-acc,#38e1ff)}' +
    '.snjf{display:grid;gap:8px;margin:6px 0 12px}.snjf .r2{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.snjf input,.snjf textarea{width:100%;box-sizing:border-box;font:inherit;font-size:15px;color:var(--snj-fg,#e6eefa);background:var(--snj-in,#040a15);border:1px solid var(--snj-line,#1f2f48);border-radius:9px;padding:10px 12px;outline:none}' +
    '.snjf textarea{min-height:84px;resize:vertical}.snjf input:focus,.snjf textarea:focus{border-color:var(--snj-acc,#38e1ff)}' +
    '.snjf .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '.snjf button{justify-self:start;cursor:pointer;font:700 13px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#02131f;background:var(--snj-acc,#38e1ff);border:0;border-radius:8px;padding:11px 16px}' +
    '.snjf button[disabled]{opacity:.6;cursor:wait}.snjf .st{font-size:13.5px;min-height:1.2em;color:var(--snj-dim,#9fb0c8)}' +
    '.snjf .st.ok{color:#4ade80}.snjf .st.err{color:#fca5a5}.snjf .st a{color:inherit}' +
    '@media(max-width:480px){.snjf .r2{grid-template-columns:1fr}}';
  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  ready(function () {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    document.querySelectorAll('[data-socials]').forEach(function (el) {
      el.classList.add('snjs');
      el.innerHTML = SOC.map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener" aria-label="' + x[0] + '">' + x[2] + '<span>' + x[0] + '</span></a>'; }).join('');
    });
    var n = 0;
    document.querySelectorAll('[data-contact-form]').forEach(function (el) {
      var id = 'snjf' + (++n), ph = el.getAttribute('data-placeholder') || "Hi Sambhav, we're hiring an AI engineer…";
      el.innerHTML = '<form class="snjf" novalidate>' +
        '<div class="r2"><input name="name" autocomplete="name" placeholder="Your name" aria-label="Your name" maxlength="200" required>' +
        '<input name="email" type="email" autocomplete="email" placeholder="Your email" aria-label="Your email" maxlength="254" required></div>' +
        '<textarea name="message" placeholder="' + ph + '" aria-label="Message" maxlength="5000" required></textarea>' +
        '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<button type="submit">SEND MESSAGE ▸</button><div class="st" role="status" aria-live="polite" id="' + id + '"></div></form>';
      var f = el.querySelector('form'), b = f.querySelector('button'), st = f.querySelector('.st');
      var say = function (h, c) { st.className = 'st' + (c ? ' ' + c : ''); st.innerHTML = h; };
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = function (k) { return (f.elements[k].value || '').trim(); }, name = v('name'), email = v('email'), msg = v('message');
        if (!name) { say('Please add your name.', 'err'); f.elements.name.focus(); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('Please add a valid email so I can reply.', 'err'); f.elements.email.focus(); return; }
        if (!msg) { say('Please write a message.', 'err'); f.elements.message.focus(); return; }
        var mailto = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Hello from ' + name) + '&body=' + encodeURIComponent(msg + '\n\n' + name + ' <' + email + '>');
        b.disabled = true; b.textContent = 'SENDING…'; say('');
        fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ to: 'sambhav', name: name, email: email, message: msg, page: location.pathname, website: f.elements.website.value }) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, j: j }; }); })
          .then(function (res) {
            if (res.ok) { f.reset(); say('✓ Message sent. I\'ll reply to ' + email.replace(/[<>&"]/g, '') + ' soon.', 'ok'); }
            else say((res.j.error || 'Couldn\'t send right now.') + ' <a href="' + mailto + '">Email me instead ↗</a>', 'err');
          }, function () { say('Couldn\'t reach the server. <a href="' + mailto + '">Email me instead ↗</a>', 'err'); })
          .then(function () { b.disabled = false; b.textContent = 'SEND MESSAGE ▸'; });
      });
    });
  });
})();
