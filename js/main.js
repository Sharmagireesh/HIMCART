/* HimCart site script: header, footer, lightbox, and the bits built from config.js */
(() => {
  "use strict";
  const C = window.HIMCART;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rupees = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const page = document.body.dataset.page;

  const ICON = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M4.2 2.4c-.3.3-.4.7-.4 1.2v16.8c0 .5.1.9.4 1.2l9.3-9.6z" fill="#3ddc74"/><path d="M16.6 15.1l-3.1-3.1-9.3 9.6c.4.4 1 .4 1.6.1z" fill="#f29a3a"/><path d="M16.6 8.9L5.4 2.3c-.6-.3-1.2-.3-1.6.1l9.3 9.6z" fill="#4be283"/><path d="M20.3 11l-3.7-2.1-3.1 3.1 3.1 3.1 3.7-2.1c.9-.6.9-1.5 0-2z" fill="#f7c948"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.3 21 14.7V21h-4v-5.6c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21H9z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    cam: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  };
  window.HC_ICON = ICON;

  const playButton = (extra = "") =>
    `<a class="play ${extra}" href="${esc(C.links.playStore)}" target="_blank" rel="noopener">${ICON.play}<span><small>Get it on</small><strong>Google Play</strong></span></a>`;

  /* ---------- Header ---------- */
  const NAV = [
    ["home", "index.html", "Home"],
    ["product", "product.html", "Product"],
    ["achievements", "achievements.html", "Achievements"],
    ["contact", "contact.html", "Team & Contact"],
  ];
  const top = $("#top");
  if (top) {
    top.className = "top";
    top.innerHTML = `
      <div class="wrap top__row">
        <a class="brand" href="index.html" aria-label="HimCart home"><img src="assets/images/logo.svg" alt=""><span>HimCart</span></a>
        <button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu">${ICON.menu}</button>
        <ul class="menu" id="menu">
          ${NAV.map(([k, h, l]) => `<li><a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}
          <li><a class="btn btn--green btn--sm" href="${esc(C.links.playStore)}" target="_blank" rel="noopener">Get the app</a></li>
        </ul>
      </div>`;
    const burger = $(".burger", top);
    burger.addEventListener("click", () => {
      const open = top.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open);
      burger.innerHTML = open ? ICON.close : ICON.menu;
    });
    const solid = () => top.classList.toggle("is-solid", scrollY > 30 || page !== "home");
    solid();
    addEventListener("scroll", solid, { passive: true });
  }

  /* ---------- Footer ---------- */
  const foot = $("#foot");
  if (foot) {
    foot.className = "foot";
    foot.innerHTML = `
      <div class="wrap">
        <div class="foot__grid">
          <div>
            <a class="brand" href="index.html"><img src="assets/images/logo.svg" alt=""><span>HimCart</span></a>
            <p>An apple-orchard toolkit for Himachal: counting, grading, disease checks and 360° orchard tours. Built by ${esc(C.team_name)} at ${esc(C.college)}, ${esc(C.place)}.</p>
          </div>
          <div><h4>Site</h4><ul>${NAV.map(([, h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div><h4>Apps</h4><ul>
            <li><a href="${esc(C.links.playStore)}" target="_blank" rel="noopener">Android (Google Play)</a></li>
            <li><a href="product.html#desktop">Desktop control center</a></li>
            <li><a href="product.html#web">Web marketplace</a></li>
          </ul></div>
          <div><h4>Elsewhere</h4><ul>
            <li><a href="${esc(C.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
            ${C.links.email ? `<li><a href="mailto:${esc(C.links.email)}">${esc(C.links.email)}</a></li>` : ""}
            <li><a href="contact.html">Write to us</a></li>
          </ul></div>
        </div>
        <div class="foot__base">
          <span>© ${new Date().getFullYear()} HimCart · ${esc(C.team_name)}</span>
          <span class="hand">made in the hills, one apple at a time</span>
        </div>
      </div>`;
  }

  /* Play buttons placed in pages with data-play */
  $$("[data-play]").forEach((el) => (el.outerHTML = playButton()));
  $$("[data-href]").forEach((a) => {
    const url = C.links[a.dataset.href];
    if (url) { a.href = url; if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; } }
  });

  /* ---------- Achievements ---------- */
  const A = C.achievements || [];
  const total = A.reduce((s, a) => s + (a.prize || 0), 0);
  $$("[data-total]").forEach((el) => (el.dataset.count = total));
  $$("[data-award-count]").forEach((el) => (el.textContent = A.length));

  const polaroid = (a, i, extra = "") =>
    `<figure class="polaroid rv ${extra}" style="--tilt:${[-1.2, 0.9, -0.6, 1.1, -0.9, 0.6, -1][i % 7]}deg" data-lb="${esc(a.photo)}" data-group="awards" data-caption="${esc(a.title)}, ${esc(a.where)}">
       <img src="${esc(a.photo)}" alt="${esc(a.title)}" loading="lazy" style="object-position:${esc(a.focus || "50% 40%")}">
       <figcaption>${esc(a.note || a.where)}</figcaption>
       ${extra.includes("with-meta") ? `<span class="meta">${esc(a.where)}</span>` : ""}
     </figure>`;

  const pile = $("#award-pile");
  if (pile) pile.innerHTML = A.filter((a) => a.photo).slice(0, 3).map((a, i) => polaroid(a, i)).join("");

  const ledger = $("#ledger");
  if (ledger) {
    ledger.innerHTML = `
      <thead><tr><th>#</th><th>Recognition</th><th>Type</th><th style="text-align:right">Grant / prize</th></tr></thead>
      <tbody>${A.map((a, i) => `
        <tr class="${a.photo ? "has-photo" : ""}" ${a.photo ? `data-lb="${esc(a.photo)}" data-group="ledger" data-caption="${esc(a.title)}, ${esc(a.where)}" tabindex="0"` : ""}>
          <td>${String(i + 1).padStart(2, "0")}</td>
          <td><b>${esc(a.title)}${a.photo ? `<span class="cam" title="Photo available">${ICON.cam}</span>` : ""}</b><span class="where">${esc(a.where)}</span></td>
          <td><span class="kind">${esc(a.kind)}</span></td>
          <td class="amt">${a.prize ? rupees(a.prize) : "—"}<small>${esc(a.prizeLabel)}</small></td>
        </tr>`).join("")}
      </tbody>
      <tfoot><tr><td></td><td><b>Total grants & prizes</b><span class="where">across ${A.length} recognitions</span></td><td></td><td class="amt">${rupees(total)}</td></tr></tfoot>`;
  }

  const wall = $("#wall");
  if (wall) wall.innerHTML = A.filter((a) => a.photo).map((a, i) => polaroid(a, i, "with-meta")).join("");

  /* ---------- Team ---------- */
  const team = $("#team");
  if (team) {
    team.innerHTML = C.team.map((m, i) => {
      const ini = m.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
      const icons = [
        m.linkedin && `<a class="ibtn" href="${esc(m.linkedin)}" target="_blank" rel="noopener" aria-label="${esc(m.name)} on LinkedIn">${ICON.linkedin}</a>`,
        m.github && `<a class="ibtn" href="${esc(m.github)}" target="_blank" rel="noopener" aria-label="${esc(m.name)} on GitHub">${ICON.github}</a>`,
      ].filter(Boolean).join("");
      return `<article class="mate rv rv-d${i}">
        <div class="mate__pic">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}">` : esc(ini)}</div>
        <div><h3>${esc(m.name)}</h3><p>${esc(m.role)} · ${esc(C.college)}</p></div>
        ${icons ? `<div class="icons">${icons}</div>` : ""}
      </article>`;
    }).join("");
  }

  /* ---------- Contact ---------- */
  const ways = $("#ways");
  if (ways) {
    const L = C.links;
    ways.innerHTML = [
      L.email && `<a class="way" href="mailto:${esc(L.email)}"><span class="way__ico">${ICON.mail}</span><span><small>Email</small><b>${esc(L.email)}</b></span><span class="arrow">→</span></a>`,
      `<a class="way" href="${esc(L.linkedin)}" target="_blank" rel="noopener"><span class="way__ico">${ICON.linkedin}</span><span><small>LinkedIn</small><b>linkedin.com/company/himcart</b></span><span class="arrow">↗</span></a>`,
      `<a class="way" href="${esc(L.playStore)}" target="_blank" rel="noopener"><span class="way__ico">${ICON.phone}</span><span><small>Try the app</small><b>HimCart on Google Play</b></span><span class="arrow">↗</span></a>`,
      `<div class="way"><span class="way__ico">${ICON.pin}</span><span><small>Where we are</small><b>${esc(C.college)}, ${esc(C.place)}</b></span><span></span></div>`,
    ].filter(Boolean).join("");
  }

  const form = $("#contact-form");
  if (form) {
    const status = $(".form__status", form);
    const btn = $("button[type=submit]", form);
    if (!C.links.email) btn.innerHTML = `Copy message &amp; open LinkedIn ${ICON.linkedin}`;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const f = new FormData(form);
      const who = f.get("who") || "Someone";
      const text = `Hi HimCart team,\n\n${f.get("message")}\n\n— ${f.get("name")} (${who})\n${f.get("email")}${f.get("phone") ? " · " + f.get("phone") : ""}`;
      if (C.links.email) {
        location.href = `mailto:${C.links.email}?subject=${encodeURIComponent(`HimCart enquiry: ${who}`)}&body=${encodeURIComponent(text)}`;
        status.textContent = "Your email app should open with the message ready to send.";
        status.className = "form__status ok";
        return;
      }
      let copied = false;
      try { await navigator.clipboard.writeText(text); copied = true; } catch (_) {}
      window.open(C.links.linkedin, "_blank", "noopener");
      status.textContent = copied
        ? "Message copied. Paste it into a LinkedIn message to HimCart and we'll get back to you."
        : "Opening LinkedIn. Please paste your message there.";
      status.className = "form__status ok";
    });
  }

  /* ---------- Lightbox (any element with data-lb) ---------- */
  let lb, items = [], idx = 0;
  const show = () => {
    const it = items[idx];
    $("img", lb).src = it.dataset.lb;
    $("img", lb).alt = it.dataset.caption || "";
    $("figcaption", lb).textContent = it.dataset.caption || "";
    $$(".lb__nav", lb).forEach((b) => (b.hidden = items.length < 2));
  };
  const openLb = (el) => {
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lb";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML = `<button class="lb__x" aria-label="Close">×</button><button class="lb__nav lb__prev" aria-label="Previous">←</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb__nav lb__next" aria-label="Next">→</button>`;
      document.body.append(lb);
      lb.addEventListener("click", (e) => {
        if (e.target.closest(".lb__prev")) { idx = (idx - 1 + items.length) % items.length; show(); }
        else if (e.target.closest(".lb__next")) { idx = (idx + 1) % items.length; show(); }
        else if (!e.target.closest("img")) closeLb();
      });
      addEventListener("keydown", (e) => {
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLb();
        if (e.key === "ArrowRight") { idx = (idx + 1) % items.length; show(); }
        if (e.key === "ArrowLeft") { idx = (idx - 1 + items.length) % items.length; show(); }
      });
    }
    const g = el.dataset.group;
    items = g ? $$(`[data-lb][data-group="${g}"]`) : [el];
    idx = Math.max(0, items.indexOf(el));
    show();
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    $(".lb__x", lb).focus();
  };
  const closeLb = () => { lb.classList.remove("is-open"); document.body.style.overflow = ""; };
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-lb]");
    if (el && !e.target.closest("a")) openLb(el);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-lb]")) { e.preventDefault(); openLb(e.target); }
  });

  /* ---------- Reveal + count-up ---------- */
  const countUp = (el) => {
    const end = +el.dataset.count, pre = el.dataset.prefix || "", t0 = performance.now(), d = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / d), v = Math.round(end * (1 - Math.pow(1 - p, 4)));
      el.textContent = pre + v.toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-in");
    if (en.target.dataset.count) countUp(en.target);
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".rv, [data-count], .scribble").forEach((el) => io.observe(el));
})();
