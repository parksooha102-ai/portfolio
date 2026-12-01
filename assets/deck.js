// 슬라이드 렌더러 — project.html?p=<폴더>. decks/<폴더>/deck.json을 1920×1080 마스터(assets/deck-master.js) 위에 그립니다.
// 배치(layout): cover · closing · aside(L5) · hero(L1) · wide(L2) · compare(L3) · options(L4) · code(L6) · table(L7) · cards(L9) · steps(L10)
// 규칙: notes/deck-analysis/01-마스터플랜.md — 머리 고정, 본문은 위에 붙여 바닥까지, 그림은 원본 1.25배까지.
// 점검: await PFDeck.whenReady(); PFDeck.report() → { slides, overflow[], fill[], header[], images.broken[], errors[] }
(() => {
  const M = window.PFMaster;
  const { W, H } = M;
  const root = document.getElementById('deck');
  const id = new URLSearchParams(location.search).get('p') || '';
  const base = `decks/${encodeURIComponent(id)}/`;
  const errors = [];
  let slides = [], cur = 0, readyResolve, deck;
  const ready = new Promise((r) => (readyResolve = r));

  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // `code` → <code>, **굵게** 없음. 구절 안 클래스 이름만 고정폭으로.
  const fmt = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const pill = (p) => (p ? `<span class="dk-pill ${esc(p.tone || '')}">${esc(p.text ?? p)}</span>` : '');
  // 동그라미 안 번호: ①②③ 같은 원 문자는 원이 겹쳐 작아 보이므로 보통 숫자로(여럿이면 "2·3")
  const plainNo = (s) => String(s ?? "").match(/[①-⑳]/g)?.map((c) => c.charCodeAt(0) - 0x245f).join("·") || String(s ?? "");

  // ── 시각 자료 ──
  let svgSeq = 0;
  async function loadSvg(src) {
    const txt = await fetch(base + src).then((r) => { if (!r.ok) throw new Error(`${src}: ${r.status}`); return r.text(); });
    const svg = new DOMParser().parseFromString(txt, 'image/svg+xml').documentElement;
    const pre = `s${++svgSeq}-`;
    svg.querySelectorAll('[id]').forEach((n) => { n.id = pre + n.id; });
    // 클래스도 그림마다 따로: 인라인 SVG의 <style>은 페이지 전체에 걸리므로, 다른 장 그림의 .t·.m 같은 같은 이름 클래스가 글자 크기를 덮어씀
    svg.querySelectorAll('style').forEach((st) => { st.textContent = st.textContent.replace(/\.([A-Za-z_][\w-]*)(?=[^{}]*\{)/g, `.${pre}$1`); });
    svg.querySelectorAll('[class]').forEach((n) => { n.setAttribute('class', n.getAttribute('class').trim().split(/\s+/).map((c) => pre + c).join(' ')); });
    svg.querySelectorAll('*').forEach((n) => {
      for (const a of ['marker-end', 'marker-start', 'clip-path', 'fill', 'href', 'filter']) {
        const v = n.getAttribute(a);
        if (v && v.includes('url(#')) n.setAttribute(a, v.replace(/url\(#/g, `url(#${pre}`));
      }
    });
    const vb = (svg.getAttribute('viewBox') || '0 0 680 380').split(/\s+/).map(Number);
    svg.removeAttribute('width'); svg.removeAttribute('height');
    return { node: document.importNode(svg, true), ratio: vb[2] / vb[3] };
  }
  function figure(v) {
    const wrap = el('div', 'dk-figwrap');
    if (v.label) wrap.insertAdjacentHTML('beforeend', pill({ text: v.label, tone: v.tone }).replace('dk-pill', 'dk-pill lg'));
    const fig = el('div', 'dk-fig');
    fig.dataset.ratio = v.w && v.h ? v.w / v.h : 16 / 9;
    if (v.w) fig.dataset.maxw = v.w * M.upscaleMax; // 래스터는 원본 1.25배까지
    if (v.svg) {
      fig.dataset.pending = '1';
      loadSvg(v.svg).then(({ node, ratio }) => {
        node.setAttribute('role', 'img'); node.setAttribute('aria-label', v.alt || '');
        fig.prepend(node); fig.dataset.ratio = ratio; delete fig.dataset.pending; layoutSlide(fig.closest('.dk-slide'));
      }).catch((e) => errors.push(String(e)));
    } else {
      const img = el('img'); img.src = v.src; img.alt = v.alt || ''; img.decoding = 'async';
      img.addEventListener('error', () => errors.push(`이미지 없음: ${v.src}`));
      fig.prepend(img);
    }
    for (const c of v.callouts || []) {
      const co = el('div', `dk-co${c.dot ? ' dot' : ''}${c.align === 'right' ? ' r' : c.align === 'left' ? ' l' : ''}`, esc(c.dot ? plainNo(c.text) : c.text));
      co.style.left = c.x + '%'; co.style.top = c.y + '%';
      fig.append(co);
    }
    wrap.append(fig);
    return wrap;
  }
  const visBox = (list) => { const b = el('div', 'dk-vis'); for (const v of list) b.append(figure(v)); return b; };
  const visualsOf = (s) => s.visuals || (s.visual ? [s.visual] : []);

  // 그림 크기: 상자(bw × bh) 안에 비율대로 최대한 크게, 래스터는 원본 1.25배까지. 여러 장이면 같은 높이로 나란히.
  function fitVis(box, bw, bh) {
    const wraps = [...box.querySelectorAll(':scope > .dk-figwrap')];
    if (!wraps.length) return 0;
    const figs = wraps.map((w) => w.querySelector('.dk-fig'));
    const lab = wraps.some((w) => w.querySelector('.dk-pill')) ? 52 : 0;
    const gap = 24 * (figs.length - 1);
    const sum = figs.reduce((a, f) => a + Number(f.dataset.ratio), 0);
    let h = Math.min(bh - lab, (bw - gap) / sum);
    for (const f of figs) if (f.dataset.maxw) h = Math.min(h, Number(f.dataset.maxw) / Number(f.dataset.ratio));
    h = Math.max(40, Math.floor(h));
    figs.forEach((f) => { f.style.height = h + 'px'; f.style.width = Math.floor(h * Number(f.dataset.ratio)) + 'px'; });
    return Math.ceil(h * sum + gap);
  }
  function layoutSlide(slide) {
    if (!slide) return;
    const was = slide.classList.contains('on');
    if (!was) slide.classList.add('on');
    const main = slide.querySelector('.dk-main');
    if (main) {
      const mh = main.clientHeight, mw = main.clientWidth;
      if (main.classList.contains('L-aside')) {
        const left = main.querySelector('.dk-left'), vis = left.querySelector('.dk-vis');
        const under = left.querySelector(':scope > .dk-card');
        const maxW = Number(main.dataset.maxw || M.grid.span(8));
        // 아래 카드가 있으면 그 카드의 실제 높이만큼 그림을 줄임(카드는 내용 크기)
        let w = fitVis(vis, maxW, under ? mh - 32 - 140 : mh);
        left.style.width = Math.max(w, under ? M.grid.span(6) : 0) + 'px';
        if (under) {
          w = fitVis(vis, maxW, mh - 24 - under.offsetHeight);
          left.style.width = Math.max(w, M.grid.span(6)) + 'px';
        }
      } else if (main.classList.contains('L-wide')) {
        const vis = main.querySelector(':scope > .dk-vis'), r = main.querySelector(':scope > .dk-row');
        fitVis(vis, mw, mh - 32 - (r ? r.offsetHeight : 0));
      } else {
        main.querySelectorAll('.dk-vis').forEach((vis) => fitVis(vis, vis.clientWidth, vis.clientHeight));
      }
    }
    if (!was) slide.classList.remove('on');
  }

  // ── 카드 ──
  function card(c, extra = '') {
    if (typeof c === 'string') c = { text: c };
    const k = el('div', `dk-card ${c.style || ''} ${extra}`);
    let h = '';
    if (c.tag) h += pill(c.tag);
    if (c.stat) h += `<div class="stat">${esc(c.stat)}${c.statLabel ? `<small>${esc(c.statLabel)}</small>` : ''}</div>`;
    if (c.num || c.head) h += `<div class="hd">${c.num ? `<i class="num">${esc(plainNo(c.num))}</i>` : ''}${c.head ? `<h3>${fmt(c.head)}</h3>` : ''}</div>`;
    let mid = '';
    if (c.chips) mid += c.chips.map((r) => `<div class="dk-chips">${r.map((t) => (/^[→=+]$/.test(t) ? `<em>${t}</em>` : `<span>${esc(t)}</span>`)).join('')}</div>`).join('');
    if (c.kv) mid += `<dl class="dk-kv">${c.kv.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${fmt(b)}</dd>`).join('')}</dl>`;
    if (c.text) mid += `<div class="txt">${fmt(c.text)}</div>`;
    if (c.list) mid += `<ul>${c.list.map((t) => `<li>${fmt(t)}</li>`).join('')}</ul>`;
    if (mid) h += `<div class="mid">${mid}</div>`;
    if (c.pin) h += `<div class="pin">${fmt(c.pin)}</div>`;
    k.innerHTML = h;
    return k;
  }
  const row = (items, f = card) => { const r = el('div', 'dk-row'); items.forEach((x) => r.append(f(x))); return r; };

  // ── 배치 ──
  const layouts = {
    aside(s, main) { // L5: 자료(최대 8단) + 오른쪽 카드가 높이를 나눔
      main.classList.add('L-aside');
      if (s.maxCols) main.dataset.maxw = M.grid.span(s.maxCols);
      const left = el('div', 'dk-col dk-left');
      left.append(visBox(visualsOf(s)));
      if (s.under) left.append(card(s.under));
      const right = el('div', 'dk-col dk-right');
      (s.cards || []).forEach((c) => right.append(card(c)));
      main.append(left, right);
    },
    hero(s, main) { main.classList.add('L-hero'); main.append(visBox(visualsOf(s))); },
    wide(s, main) { // L2: 넓은 자료(위) + 카드 줄이 바닥까지
      main.classList.add('L-wide');
      if (s.rowMin) main.dataset.rowmin = s.rowMin;
      main.append(visBox(visualsOf(s)), row(s.cards || []));
    },
    compare(s, main) { // L3: 두 칸, 칸 위 라벨, 칸 바닥 결론 한 줄
      main.classList.add('L-compare');
      for (const p of s.panes) {
        const col = el('div', 'dk-col');
        col.insertAdjacentHTML('beforeend', pill({ text: p.label, tone: p.tone }).replace('dk-pill', 'dk-pill lg'));
        col.append(visBox([p.visual]));
        if (p.pin) col.append(card({ text: p.pin })); // 다른 카드와 같은 옅은 바탕(흰 테두리 카드는 빈 상자처럼 보임)
        main.append(col);
      }
    },
    options(s, main) { // L4: 고른 안은 진남색 카드
      main.classList.add('L-options');
      s.options.forEach((o) => main.append(card({ ...o, style: o.pick ? 'dark' : 'line' })));
    },
    cards(s, main) { main.classList.add('L-cards'); s.cards.forEach((c) => main.append(card(c))); },
    steps(s, main) { // L10: 번호 단계 줄 + 단계마다 카드가 바닥까지
      main.classList.add('L-steps');
      s.steps.forEach((st, i) => {
        const col = el('div', 'dk-col');
        col.append(el('div', `dk-step ${st.tone || ''}`, `<i>${i + 1}</i><b>${esc(st.head)}</b>`));
        col.append(card({ list: st.list, text: st.text, pin: st.pin, style: st.tone === 'pick' ? 'line' : '' }));
        main.append(col);
      });
    },
    code(s, main) { // L6: 코드 판 + 아래 번호 카드
      main.classList.add('L-code');
      const r = el('div', 'dk-row');
      for (const c of s.code) {
        const box = el('div', `dk-code ${c.tone || ''}`);
        box.append(el('header', '', `${pill({ text: c.label, tone: c.tone })}<span>${esc(c.name)}</span>`));
        let html = c.lines.map(esc);
        if (window.hljs) { try { html = hljs.highlight(c.lines.join('\n'), { language: c.lang || 'csharp' }).value.split('\n'); } catch (e) { errors.push(String(e)); } }
        const marks = c.mark || {};
        box.append(el('pre', '', html.map((h, i) => { const m = marks[String(i + 1)]; return `<span class="dk-ln${m ? ' mark' : ''}">${m ? `<i class="no">${esc(plainNo(m))}</i>` : ''}${h || ' '}</span>`; }).join('')));
        r.append(box);
      }
      main.append(r, row(s.cards || []));
    },
    toc(s, main) { // 목차: deck.json의 장 번호(ch)로 장마다 쪽 범위를 세어 만듦 — 장을 더하거나 빼도 따로 고칠 것 없음
      main.classList.add('L-toc');
      const names = deck.chapters || M.chapters;
      names.forEach((name, k) => {
        const pages = deck.slides.map((x, i) => (Number(x.ch) === k + 1 ? i + 1 : 0)).filter(Boolean);
        if (!pages.length) return;
        const a = String(pages[0]).padStart(2, '0'), b = String(pages[pages.length - 1]).padStart(2, '0');
        main.append(el('div', 'dk-toc-row', `<b>${String(k + 1).padStart(2, '0')}</b><span class="nm">${esc(name)}</span><span class="pg">${a === b ? a : `${a} – ${b}`}</span>`));
      });
    },
    table(s, main) { // L7: 행이 바닥까지 늘어남
      main.classList.add('L-table');
      const t = s.table, tb = el('table', 'dk-table');
      const cls = (i) => (i === t.pick ? 'pick' : '');
      const cell = (c) => (Array.isArray(c) ? `${fmt(c[0])}<small>${fmt(c[1])}</small>` : fmt(c));
      tb.append(el('thead', '', `<tr>${t.head.map((h, i) => `<th class="${cls(i)}${i === t.sym ? ' sym' : ''}">${typeof h === 'object' ? `${esc(h.text)} ${pill(h.pill)}` : esc(h)}</th>`).join('')}</tr>`));
      tb.append(el('tbody', '', t.rows.map((r) => `<tr>${r.map((c, i) => (i === t.sym ? `<td class="sym${/[△×]/.test(c) ? ' part' : /^[–-]$/.test(c) ? ' none' : ''}">${esc(c)}</td>` : `<td class="${cls(i)}">${cell(c)}</td>`)).join('')}</tr>`).join('')));
      main.append(tb);
      if (s.legend) main.append(el('div', 'dk-legend', esc(s.legend)));
    },
  };

  const MESH = `<svg class="dk-mesh" viewBox="0 0 1920 620" preserveAspectRatio="none" aria-hidden="true"><defs>
    <filter id="mesh-blur" filterUnits="userSpaceOnUse" x="-600" y="-600" width="3120" height="1820"><feGaussianBlur stdDeviation="120"/></filter>
    <linearGradient id="mesh-fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
    <g filter="url(#mesh-blur)"><ellipse cx="420" cy="80" rx="520" ry="220" fill="#f5e9d4"/><ellipse cx="900" cy="200" rx="420" ry="230" fill="#ffc2a1"/>
    <ellipse cx="1240" cy="140" rx="460" ry="240" fill="#c9b8ff"/><ellipse cx="1560" cy="250" rx="400" ry="230" fill="#533afd"/>
    <ellipse cx="1820" cy="90" rx="300" ry="200" fill="#ea2261"/><ellipse cx="1380" cy="380" rx="320" ry="160" fill="#f96bee"/></g>
    <rect width="1920" height="620" fill="url(#mesh-fade)"/></svg>`;

  function build() {
    document.title = `${deck.title} · 슬라이드`;
    const stage = el('div', 'dk-stage');
    const chapters = deck.chapters || M.chapters;
    const pages = deck.slides.length;
    deck.slides.forEach((s, i) => {
      const sl = el('section', 'dk-slide');
      sl.dataset.n = i + 1; sl.dataset.layout = s.layout;
      sl.setAttribute('aria-label', `${i + 1}. ${s.title}`);
      if (s.layout === 'closing') {
        // 닫는 장: 표지와 반대로 어두운 바탕 + 아래에서 올라오는 빛. "감사합니다"로 끝맺고, 결론 한 줄 · 링크 · 연락처를 둠
        sl.classList.add('dk-closing');
        // 빛은 흐림 필터 대신 원형 그라데이션(투명도 0까지 부드럽게) — 필터 영역에서 잘려 생기던 경계선이 없음
        const rg = (n, cx, cy, rx, ry, c, a) => `<radialGradient id="gl${n}-${i}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${rx}" gradientTransform="translate(${cx} ${cy}) scale(1 ${ry / rx}) translate(${-cx} ${-cy})">`
          + `<stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".45" stop-color="${c}" stop-opacity="${a * 0.55}"/><stop offset=".75" stop-color="${c}" stop-opacity="${a * 0.18}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
        sl.innerHTML = `<svg class="dk-glow" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true"><defs>`
          + rg(1, 1560, 1120, 900, 520, '#533afd', 0.7) + rg(2, 1880, 980, 620, 460, '#f96bee', 0.45) + rg(3, 1180, 1140, 640, 360, '#ea2261', 0.4) + `</defs>`
          + `<rect width="1920" height="1080" fill="url(#gl1-${i})"/><rect width="1920" height="1080" fill="url(#gl3-${i})"/><rect width="1920" height="1080" fill="url(#gl2-${i})"/></svg>`
          + `<div class="dk-chap"><span>${esc(deck.short || deck.title)}</span></div>`
          + `<div class="dk-end">${s.lead ? `<p class="dk-end-lead">${fmt(s.lead)}</p>` : ''}<h1 class="dk-end-title">${fmt(s.title)}</h1>${s.sub ? `<p class="dk-end-sub">${fmt(s.sub)}</p>` : ''}</div>`
          + '<div class="dk-end-row"><div class="dk-end-links" data-links></div><div class="dk-end-contact" data-contact></div></div>';
        stage.append(sl); return;
      }
      if (s.layout === 'cover') {
        sl.classList.add('dk-cover');
        sl.innerHTML = MESH.replace(/mesh-(blur|fade)/g, `mesh-$1-${i}`)
          + `<div class="dk-chap"><span>${esc(s.label || deck.coverLabel || '')}</span></div>`
          + `<h1 class="dk-cover-title">${fmt(s.title)}</h1>`
          + (s.layout === 'cover' && deck.titleEn ? `<div class="dk-cover-en">${esc(deck.titleEn)}</div>` : '')
          + `<p class="dk-cover-sub">${fmt(s.sub || '')}</p>`
          + (s.layout === 'closing' ? '<div class="dk-cover-links" data-links></div>' : '')
          + `<div class="dk-foot"><span>${esc(s.foot || deck.byline || '')}</span><span></span></div>`;
        stage.append(sl); return;
      }
      const ch = Number(s.ch) || 1;
      sl.append(el('div', 'dk-strip'));
      const chapLabel = s.layout === 'toc' ? '<b>00</b>목차' : `<b>${String(ch).padStart(2, '0')}</b>${esc(chapters[ch - 1] || '')}`;
      // 트러블슈팅 사례: 장 이름 옆에 "사례 N 이름", 오른쪽에 그 사례의 흐름(문제 › 원인 › 시도 › 해결)과 지금 위치
      const cs = s.case && deck.cases && deck.cases[s.case.id];
      const at = cs ? [].concat(s.case.at || []) : [];
      const caseLabel = cs ? `<i class="dk-case-sep">/</i><em class="dk-case">사례 ${esc(s.case.id)}  ${esc(cs.name)}</em>` : '';
      const right = cs
        ? `<span class="dk-arc">${cs.steps.map((st) => `<span class="${at.includes(st) ? 'on' : ''}">${esc(st)}</span>`).join('<i>›</i>')}</span>`
        : `<span>${esc(deck.short || deck.title)}</span>`;
      sl.append(el('div', 'dk-chap', `<span>${chapLabel}${caseLabel}</span>${right}`));
      sl.append(el('h2', 'dk-title', fmt(s.title)));
      sl.append(el('p', 'dk-sub', fmt(s.sub || '')));
      sl.append(el('div', 'dk-rule'));
      const body = el('div', 'dk-body'), main = el('div', 'dk-main');
      (layouts[s.layout] || layouts.hero)(s, main);
      body.append(main);
      if (s.take) body.append(el('div', `dk-take${s.takeDark ? ' dark' : ''}`, `${pill(s.takeTag || '핵심')}<span>${fmt(s.take)}</span>`));
      sl.append(body);
      sl.append(el('div', 'dk-foot', `<span></span><span>${String(i + 1).padStart(2, '0')} / ${String(pages).padStart(2, '0')}</span>`));
      stage.append(sl);
    });
    root.replaceChildren(stage);
    slides = [...stage.children];
  }

  function scale() {
    const stage = root.querySelector('.dk-stage');
    if (!stage) return;
    const k = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = `scale(${k})`;
    stage.style.left = (innerWidth - W * k) / 2 + 'px';
    stage.style.top = (innerHeight - H * k) / 2 + 'px';
  }
  function go(i, push = true) {
    if (!slides.length) return;
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, k) => s.classList.toggle('on', k === cur));
    layoutSlide(slides[cur]);
    if (push) history.replaceState(null, '', `#${cur + 1}`);
  }
  const fromHash = () => Math.max(0, (parseInt(location.hash.slice(1), 10) || 1) - 1);
  addEventListener('keydown', (e) => {
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(slides.length - 1);
  });
  addEventListener('click', (e) => { if (e.target.closest('a, button') || !slides.length) return; go(e.clientX < innerWidth / 3 ? cur - 1 : cur + 1); });
  addEventListener('resize', scale);
  addEventListener('hashchange', () => go(fromHash(), false));
  addEventListener('beforeprint', () => slides.forEach(layoutSlide));

  // ── 점검 ── 넘침 · 머리 한 줄 · 빈 상자/한쪽 쏠림 · 깨진 그림
  function report() {
    const out = { slides: slides.length, overflow: [], header: [], fill: [], images: { broken: [] }, errors: [...errors] };
    slides.forEach((s, i) => {
      const was = s.classList.contains('on'); s.classList.add('on'); layoutSlide(s);
      const n = i + 1, sr = s.getBoundingClientRect(), k = sr.height / H;
      const y = (node) => (node.getBoundingClientRect().bottom - sr.top) / k;
      for (const sel of ['.dk-title', '.dk-sub']) { const t = s.querySelector(sel); if (t && t.scrollWidth > t.clientWidth + 1) out.header.push({ slide: n, what: sel.slice(4), over: t.scrollWidth - t.clientWidth }); }
      s.querySelectorAll('.dk-card, .dk-code pre, .dk-take, .dk-table, .dk-main').forEach((node) => {
        if (node.scrollHeight > node.clientHeight + 2 || node.scrollWidth > node.clientWidth + 2) out.overflow.push({ slide: n, what: node.className.split(' ').slice(0, 2).join(' '), over: [node.scrollWidth - node.clientWidth, node.scrollHeight - node.clientHeight] });
      });
      // 채움: 상자 안이 비었나(내용 < 상자 높이 60%) · 내용이 한쪽에 몰렸나(왼쪽에 붙고 본문 폭 70% 못 미침)
      const body = s.querySelector('.dk-body');
      if (body) {
        const br = body.getBoundingClientRect();
        body.querySelectorAll('.dk-card').forEach((c) => {
          const used = [...c.children].reduce((a, x) => a + x.offsetHeight, 0) + 18 * (c.children.length - 1) + 80;
          if (used < c.clientHeight * 0.6) out.fill.push({ slide: n, what: 'empty-box', fill: Math.round((used / c.clientHeight) * 100) + '%' });
        });
        const blocks = [...body.querySelectorAll('.dk-fig, .dk-card, .dk-code, .dk-table')].map((b) => b.getBoundingClientRect());
        if (blocks.length) {
          const l = Math.min(...blocks.map((r) => r.left)), r = Math.max(...blocks.map((r) => r.right));
          if (l - br.left < 4 && (r - br.left) / br.width < 0.7) out.fill.push({ slide: n, what: 'one-sided', width: Math.round(((r - l) / br.width) * 100) + '%' });
        }
      }
      s.querySelectorAll('img').forEach((im) => { if (im.complete && !im.naturalWidth) out.images.broken.push({ slide: n, src: im.getAttribute('src') }); });
      if (!was) s.classList.remove('on');
    });
    return out;
  }
  window.PFDeck = { whenReady: () => ready, report, go: (n) => go(n - 1), get deck() { return deck; } };

  async function main() {
    try {
      const r = await fetch(base + 'deck.json');
      if (!r.ok) throw new Error(r.status);
      deck = await r.json();
    } catch {
      root.innerHTML = `<div class="dk-empty">이 프로젝트의 슬라이드는 아직 준비 중입니다.<br><br><a href="doc.html?p=${encodeURIComponent(id)}">상세 문서 열기</a></div>`;
      readyResolve(); return;
    }
    build();
    scale();
    go(fromHash(), false);
    fetch(`data/projects/${encodeURIComponent(id)}.json`).then((r) => (r.ok ? r.json() : null)).then((p) => {
      const L = [[`doc.html?p=${encodeURIComponent(id)}`, '상세 문서', 'primary']];
      if (p?.links?.github) L.push([p.links.github, 'GitHub']);
      if (p?.links?.video) L.push([p.links.video, '시연 영상']);
      document.querySelectorAll('[data-links]').forEach((box) => { box.innerHTML = L.map(([u, t, c]) => `<a class="${c || ''}" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join(''); });
    }).catch(() => {});
    // 닫는 장 연락처: profile.md에서 빌드한 data/portfolio.json의 이름 · 이메일 · GitHub
    fetch('data/portfolio.json').then((r) => (r.ok ? r.json() : null)).then((d) => {
      const p = d?.profile; if (!p) return;
      const gh = (p.github || '').replace(/^https?:\/\//, '');
      const items = [p.name, p.email, gh].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join('<i>·</i>');
      document.querySelectorAll('[data-contact]').forEach((box) => { box.innerHTML = items; });
    }).catch(() => {});
    await document.fonts?.ready;
    await Promise.all([...document.images].map((im) => (im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
    await new Promise((r) => setTimeout(r, 300));
    slides.forEach(layoutSlide);
    readyResolve();
  }
  main();
})();
