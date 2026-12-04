(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const proj = (s) => PROJECTS.find((p) => p.slug === s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- components ---------- */
const map = (light) => `<div class="map" role="group" aria-label="Positioning map: ${esc(GTM.positioning.x)} by ${esc(GTM.positioning.y)}">
  <span class="ax y">${GTM.positioning.y}</span><span class="ax x">${GTM.positioning.x}</span>
  ${GTM.positioning.dots.map(([n, x, y, us]) => `<button class="dot ${us}" style="left:${x}%;bottom:${y}%" aria-label="${n}"><i></i><span>${n}</span></button>`).join("")}</div>`;

const rows = (list) => `<div class="rows">${list.map((p) => `<a class="row" style="--a:${p.accent}" href="#/work/${p.slug}">
  <h3>${p.name}</h3><span>${p.line}</span><span class="muted">${p.cat}, ${p.year}</span><span class="k">${p.kpis[0][0]}</span></a>`).join("")}</div>`;

const tabs = (id, items) => `<div data-tabs="${id}"><div role="tablist" aria-label="${id}">${items.map(([l], i) => `<button role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${l}</button>`).join("")}</div>
  ${items.map(([, h], i) => `<div role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" ${i ? "hidden" : ""}>${h}</div>`).join("")}</div>`;

const split = (t, body) => `<div class="split"><h3>${t}</h3><div>${body}</div></div>`;
const head = (t, p) => `<div class="page-head"><h1>${t}</h1><p>${p}</p></div>`;
const li = (p) => `<div class="li" style="--a:${p.accent}"><header><div class="av">${PROFILE.name[0]}</div><div><b>${PROFILE.name}</b><br><small>${p.name} campaign · Sponsored</small></div></header><p>${esc(p.post)}</p><div class="ad">${esc(p.headline)}</div></div>`;
const deck = (p) => `<div class="deck" data-deck="${p.slug}" data-i="0" style="--a:${p.accent}">
  <div class="thumbs" aria-label="Slides">${p.slides.map((s, i) => `<button data-slide="${i}" ${i ? "" : 'aria-current="true"'}>${i + 1}. ${esc(s[0].slice(0, 34))}…</button>`).join("")}</div>
  <div><div class="stage anim" aria-live="polite"></div><div class="ctrl"><button class="btn ghost" data-act="prev">Previous</button><button class="btn ghost" data-act="next">Next</button><button class="btn" data-act="dl-deck" data-slug="${p.slug}">Download deck</button></div></div></div>`;
const sheet = (p) => `<div style="--a:${p.accent}"><div class="sheet"><small>${p.cat}</small><h3>${p.name}</h3><p class="lead" style="font-size:1.2rem">${p.headline}</p>
  <div class="f">${p.features.map(([t, d]) => `<div><b>${t}</b><p>${d}</p></div>`).join("")}</div>
  <ul>${p.benefits.map((b) => `<li>${b}</li>`).join("")}</ul>
  <div class="kp">${p.kpis.slice(0, 3).map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div></div>
  <div class="ctrl"><button class="btn" data-act="dl-sheet" data-slug="${p.slug}">Download one-pager</button></div></div>`;

/* ---------- pages ---------- */
const pages = {
  "": () => `<section class="hero wrap" style="max-width:none"><div><h1>${PROFILE.headline}</h1><p class="intro">${PROFILE.intro}</p>
    <div class="acts"><a class="btn" href="#/work">View case studies</a><a class="btn ghost" href="#/about#contact">Start a conversation</a></div></div>${map()}</section>
  <section class="light"><div class="wrap"><h2 style="margin-bottom:40px">Selected work</h2>${rows(PROJECTS)}</div></section>
  <section><div class="wrap"><h2 style="margin-bottom:40px">What I do</h2><div class="svc" style="border-color:var(--line)">${SERVICES.map(([t, d, h]) => `<a href="${h}" style="border-color:var(--line)"><h3>${t}</h3><p style="color:var(--mut)">${d}</p></a>`).join("")}</div></div></section>
  <section class="light"><div class="wrap"><h2 style="max-width:18ch">Have a launch coming up?</h2><p class="lead" style="margin:22px 0 30px">Tell me what you’re shipping and who needs to hear about it.</p><a class="btn" style="background:var(--ink);color:var(--paper)!important" href="#/about#contact">Get in touch</a></div></section>`,

  gtm: () => `<section><div class="wrap">${head("GTM strategy", "A launch plan is a set of decisions about who, what and where. These are the frameworks I use, shown with Lattice Ledger.")}
    ${split("Product launch strategy", `<div class="timeline">${GTM.phases.map(([t, w, d]) => `<div><h3>${t}</h3><small>${w}</small><p>${d}</p></div>`).join("")}</div>`)}
    ${split("Target audience", `<div class="g3">${GTM.icp.map(([t, d, c]) => `<div><h3>${t}</h3><p style="margin:8px 0;color:var(--mut)">${d}</p><small>Channels: ${c}</small></div>`).join("")}</div>`)}</div></section>
  <section class="light"><div class="wrap">
    ${split("Market positioning", `<blockquote>${GTM.positioning.statement}</blockquote><div style="margin-top:50px">${map()}</div><p class="muted" style="margin-top:20px">Hover or focus a dot to read it.</p>`)}
    ${split("Competitor analysis", `<div class="tblwrap"><table class="tbl"><thead><tr>${GTM.competitors[0].map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${GTM.competitors.slice(1).map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`)}
    ${split("Messaging framework", `<ul class="plain">${GTM.messaging.map(([k, v]) => `<li><b>${k}.</b> ${v}</li>`).join("")}</ul>`)}</div></section>
  <section><div class="wrap">${split("Funnel and distribution", `<div class="funnel">${GTM.funnel.map(([n, w, c, m], i) => `<button style="--w:${w}%" aria-expanded="false" aria-controls="fn${i}">${n}</button><div class="detail" id="fn${i}" hidden><strong>Channels:</strong> ${c}<br><strong>Signal:</strong> ${m}</div>`).join("")}</div>
    <ul class="plain" style="margin-top:34px">${GTM.distribution.map((d) => `<li>${d}</li>`).join("")}</ul>`)}</div></section>`,

  campaigns: () => `<section><div class="wrap">${head("B2B campaigns", "Concepts, messaging and assets from full launches, LinkedIn programs, announcements and lead generation.")}
    <div data-filter><div role="tablist" aria-label="Filter campaigns">${["All", "SaaS launch", "LinkedIn", "Announcement", "Lead-gen"].map((f, i) => `<button role="tab" aria-selected="${!i}" data-f="${f}">${f}</button>`).join("")}</div>
    <div class="g3">${CAMPAIGNS.map((c) => { const p = proj(c.proj); return `<article class="card" data-type="${c.type}" style="--a:${p.accent}"><span class="tag">${c.type}</span><h3>${c.title}</h3><p style="color:var(--mut)">${c.concept}</p>
      <ul class="plain">${c.assets.map((a) => `<li>${a}</li>`).join("")}</ul><a href="#/work/${p.slug}">Read the ${p.name} case study</a></article>`; }).join("")}</div></div>
    <h2 style="margin:80px 0 30px">LinkedIn campaign previews</h2>
    ${tabs("li", PROJECTS.map((p) => [p.name, li(p)]))}</div></section>`,

  decks: () => `<section><div class="wrap">${head("Pitch decks", "Startup pitch, product introduction and market opportunity decks. Click through each one and download it.")}
    ${tabs("decks", PROJECTS.map((p) => [p.name, deck(p)]))}</div></section>`,

  "one-pagers": () => `<section class="light"><div class="wrap">${head("One-pagers", "Product sheets that turn features into benefits and position the product in one page. Download, then print or save as PDF.")}
    ${tabs("sheets", PROJECTS.map((p) => [p.name, sheet(p)]))}</div></section>`,

  work: (slug) => slug ? caseStudy(slug) : `<section><div class="wrap">${head("Case studies", "Three launches from positioning to pipeline. Each includes the problem, the strategy, and the work shipped.")}${rows(PROJECTS)}</div></section>`,

  about: () => `<section><div class="wrap">${head("About", PROFILE.bio)}
    ${split("Skills", `<div class="chips">${PROFILE.skills.map((s) => `<span>${s}</span>`).join("")}</div>`)}
    ${split("Tools", `<div class="chips">${PROFILE.tools.map((s) => `<span>${s}</span>`).join("")}</div>`)}
    ${split("Links", `<p><a href="${LINKS.linkedin}" rel="noopener" target="_blank">LinkedIn</a> · <a href="mailto:${LINKS.email}">${LINKS.email}</a></p><p style="margin-top:18px"><button class="btn" data-act="dl-resume">Download resume</button></p>`)}
    <div class="split" id="contact"><h3>Contact</h3><div><form novalidate aria-describedby="fmsg">
      <label>Name<input name="name" autocomplete="name" required><span class="err"></span></label>
      <label>Work email<input name="email" type="email" autocomplete="email" required><span class="err"></span></label>
      <label>Company<input name="company" autocomplete="organization"></label>
      <label>What are you launching?<textarea name="message" rows="5" required></textarea><span class="err"></span></label>
      <button class="btn" type="submit">Send message</button><div id="fmsg" role="status"></div></form></div></div></div></section>`,
};

function caseStudy(slug) {
  const i = PROJECTS.findIndex((p) => p.slug === slug); if (i < 0) return pages.work();
  const p = PROJECTS[i], n = PROJECTS[(i + 1) % PROJECTS.length];
  return `<article style="--a:${p.accent}"><section><div class="wrap"><p class="muted"><a href="#/work">Case studies</a> / ${p.cat}, ${p.year}</p><h1 style="margin:14px 0 24px">${p.name}</h1><p class="lead">${p.line}</p></div></section>
  <section style="padding-top:0"><div class="wrap"><div class="kpis">${p.kpis.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
  ${split("Overview", `<p class="lead">${p.overview}</p>`)}${split("Business problem", `<p>${p.problem}</p>`)}${split("Target audience", `<p>${p.audience}</p>`)}
  ${split("Marketing strategy", `<ul class="plain">${p.strategy.map((s) => `<li>${s}</li>`).join("")}</ul>`)}${split("Creative direction", `<p>${p.creative}</p>`)}
  ${split("Final deliverables", `<ul class="plain" style="margin-bottom:30px">${p.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul>${tabs("cs", [["LinkedIn post", li(p)], ["Deck", deck(p)], ["One-pager", sheet(p)]])}`)}
  <a class="next" href="#/work/${n.slug}"><span class="muted">Next case study</span><h2>${n.name}</h2></a></div></section></article>`;
}

/* ---------- downloads ---------- */
const save = (name, html) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([html], { type: "text/html" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
const doc = (t, css, body, js = "") => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t)}</title><style>body{margin:0;font:16px/1.55 system-ui,sans-serif;color:#1c1e1d}${css}</style><body>${body}<script>${js}<\/script></html>`;
function dlDeck(p) {
  const css = `body{background:#1c1e1d;color:#e9e6de;overflow:hidden}section{display:none;height:100vh;padding:8vw;flex-direction:column;justify-content:center;border-left:14px solid ${p.accent};box-sizing:border-box}section.on{display:flex}h1{font:400 clamp(2rem,6vw,4.5rem)/1.05 Georgia,serif;max-width:18ch;margin:0}p{font-size:clamp(1rem,2vw,1.5rem);max-width:40ch;color:#a8aba4}small{position:fixed;right:24px;bottom:18px;color:#888}`;
  const body = p.slides.map((s, i) => `<section class="${i ? "" : "on"}"><h1>${esc(s[0])}</h1><p>${esc(s[1])}</p></section>`).join("") + "<small>Use ← → keys</small>";
  save(`${p.slug}-deck.html`, doc(p.name + " deck", css, body, `let i=0;const s=[...document.querySelectorAll('section')];addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' ')i=Math.min(i+1,s.length-1);else if(e.key==='ArrowLeft')i=Math.max(i-1,0);else return;s.forEach((x,j)=>x.classList.toggle('on',j===i))});addEventListener('click',()=>{i=(i+1)%s.length;s.forEach((x,j)=>x.classList.toggle('on',j===i))})`));
}
function dlSheet(p) {
  const css = `.p{max-width:780px;margin:0 auto;padding:48px;border-top:12px solid ${p.accent}}h1{font:400 2.6rem Georgia,serif;margin:.2em 0}.f{display:grid;grid-template-columns:1fr 1fr;gap:20px}.f div{border-top:2px solid #1c1e1d;padding-top:8px}.k{display:flex;gap:30px;margin-top:24px}.k b{font:400 2rem Georgia,serif;display:block}`;
  save(`${p.slug}-one-pager.html`, doc(p.name + " one-pager", css, `<div class="p"><small>${p.cat}</small><h1>${p.name}</h1><h2 style="font-weight:400">${esc(p.headline)}</h2><div class="f">${p.features.map(([t, d]) => `<div><b>${t}</b><p>${d}</p></div>`).join("")}</div><ul>${p.benefits.map((b) => `<li>${b}</li>`).join("")}</ul><div class="k">${p.kpis.slice(0, 3).map(([v, l]) => `<div><b>${v}</b>${l}</div>`).join("")}</div></div>`));
}
function dlResume() {
  save("ines-calloway-resume.html", doc("Resume", ".p{max-width:760px;margin:auto;padding:48px}h1{font:400 2.4rem Georgia,serif}h2{font-size:1rem;border-bottom:1px solid #999;margin-top:28px}",
    `<div class="p"><h1>${PROFILE.name}</h1><p>${PROFILE.role} · ${LINKS.email}</p><h2>Summary</h2><p>${PROFILE.intro}</p><h2>Selected work</h2>${PROJECTS.map((p) => `<p><b>${p.name}</b> (${p.year}): ${p.line}. ${p.kpis[0][0]} ${p.kpis[0][1]}.</p>`).join("")}<h2>Skills</h2><p>${PROFILE.skills.join(", ")}</p><h2>Tools</h2><p>${PROFILE.tools.join(", ")}</p></div>`));
}

/* ---------- interactions ---------- */
function setSlide(d, i) {
  const p = proj(d.dataset.deck), n = p.slides.length; i = (i + n) % n; d.dataset.i = i;
  const st = $(".stage", d); st.classList.remove("anim"); void st.offsetWidth; st.classList.add("anim");
  st.innerHTML = `<h3>${esc(p.slides[i][0])}</h3><p>${esc(p.slides[i][1])}</p><span class="n">${i + 1} / ${n}</span>`;
  $$(".thumbs button", d).forEach((b, j) => j === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
}
const initDecks = () => $$("[data-deck]").forEach((d) => setSlide(d, 0));

function selectTab(btn) {
  const list = btn.parentElement, wrap = list.parentElement;
  $$("[role=tab]", list).forEach((t) => { const on = t === btn; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
  $$(":scope > [role=tabpanel]", wrap).forEach((p) => (p.hidden = p.id !== btn.getAttribute("aria-controls")));
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("button, a"); if (!t) return;
  if (t.matches("[data-tabs] [role=tab]")) selectTab(t);
  if (t.dataset.f) { const wrap = t.closest("[data-filter]"); $$("[role=tab]", wrap).forEach((b) => b.setAttribute("aria-selected", b === t)); $$(".card", wrap).forEach((c) => (c.hidden = t.dataset.f !== "All" && c.dataset.type !== t.dataset.f)); }
  if (t.dataset.slide) setSlide(t.closest("[data-deck]"), +t.dataset.slide);
  const d = t.closest("[data-deck]");
  if (t.dataset.act === "next") setSlide(d, +d.dataset.i + 1);
  if (t.dataset.act === "prev") setSlide(d, +d.dataset.i - 1);
  if (t.dataset.act === "dl-deck") dlDeck(proj(t.dataset.slug));
  if (t.dataset.act === "dl-sheet") dlSheet(proj(t.dataset.slug));
  if (t.dataset.act === "dl-resume") dlResume();
  if (t.matches(".funnel button")) { const open = t.getAttribute("aria-expanded") !== "true"; $$(".funnel button").forEach((b) => { b.setAttribute("aria-expanded", "false"); $("#" + b.getAttribute("aria-controls")).hidden = true; }); t.setAttribute("aria-expanded", open); $("#" + t.getAttribute("aria-controls")).hidden = !open; }
  if (t.matches(".burger")) { const o = t.getAttribute("aria-expanded") !== "true"; t.setAttribute("aria-expanded", o); $("#menu").classList.toggle("open", o); }
  if (t.closest("nav") && t.tagName === "A") { $("#menu").classList.remove("open"); $(".burger").setAttribute("aria-expanded", "false"); }
});
document.addEventListener("keydown", (e) => {
  const tab = e.target.closest?.("[role=tab]");
  if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft") && tab.closest("[data-tabs]")) {
    const all = $$("[role=tab]", tab.parentElement), n = all[(all.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length]; n.focus(); selectTab(n); return;
  }
  const vis = $$("[data-deck]").find((x) => !x.closest("[hidden]"));
  if (vis && !/INPUT|TEXTAREA/.test(e.target.tagName) && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !tab) setSlide(vis, +vis.dataset.i + (e.key === "ArrowRight" ? 1 : -1));
});

document.addEventListener("submit", (e) => {
  const f = e.target; if (!f.matches("form")) return; e.preventDefault();
  const v = Object.fromEntries(new FormData(f)), errs = {};
  if (v.name.trim().length < 2) errs.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errs.email = "Enter a valid work email, like name@company.com.";
  if (v.message.trim().length < 20) errs.message = "Write at least 20 characters so I can see what you need.";
  ["name", "email", "message"].forEach((k) => { const i = f.elements[k]; i.setAttribute("aria-invalid", !!errs[k]); i.nextElementSibling.textContent = errs[k] || ""; });
  const first = Object.keys(errs)[0]; if (first) return f.elements[first].focus();
  const body = `${v.message}\n\n${v.name}${v.company ? ", " + v.company : ""}`;
  f.outerHTML = `<div class="ok" role="status"><h3>Message ready</h3><p style="margin-top:8px">Your email app should open with the message filled in. If it doesn’t, write to <a href="mailto:${LINKS.email}">${LINKS.email}</a>.</p></div>`;
  location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent("Project enquiry from " + v.name)}&body=${encodeURIComponent(body)}`;
});

/* ---------- router ---------- */
const titles = { "": "GTM & B2B Marketing Strategist", gtm: "GTM strategy", campaigns: "B2B campaigns", decks: "Pitch decks", "one-pagers": "One-pagers", work: "Case studies", about: "About & contact" };
function route() {
  const [path, anchor] = location.hash.replace(/^#\/?/, "").split("#"), [r, slug] = path.split("/");
  const page = pages[r] ? r : "";
  app.innerHTML = pages[page](slug);
  const pr = slug && proj(slug);
  document.title = `${pr ? pr.name + " case study" : titles[page]} — ${PROFILE.name}`;
  $$("nav a").forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === `#/${page}`));
  initDecks();
  const el = anchor && document.getElementById(anchor);
  el ? el.scrollIntoView() : window.scrollTo(0, 0);
  if (!anchor) app.focus({ preventScroll: true });
}
addEventListener("hashchange", route);
route();
})();
