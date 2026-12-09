// custom/resume.html · custom/cover.html 공용 — 수강생 md 읽기, 머리 띠, 실패 안내
(function () {
  'use strict';
  const esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  // `코드`와 **굵게**만
  const inline = function (s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong class="ink">$1</strong>');
  };

  // 아주 작은 md 해석: # 제목(무시) · > 안내(무시) · ## 절 · ### 소제목 · 표 · - 목록 · 빈 줄로 나눈 문단
  function parseMd(text) {
    const lines = String(text).replace(/^﻿/, '').split(/\r?\n/);
    const sections = []; let cur = null; let para = [];
    const push = function (b) { if (!cur) { cur = { title: '', blocks: [] }; sections.push(cur); } cur.blocks.push(b); };
    const flush = function () { if (para.length) { push({ type: 'p', text: para.join(' ') }); para = []; } };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) { flush(); continue; }
      if (/^>/.test(line) || /^#\s/.test(line) || /^<!--/.test(line)) { flush(); continue; }
      let m;
      if ((m = line.match(/^##\s+(.+)/)) && !/^###/.test(line)) { flush(); cur = { title: m[1].trim(), blocks: [] }; sections.push(cur); continue; }
      if ((m = line.match(/^###\s+(.+)/))) { flush(); push({ type: 'h3', text: m[1].trim().replace(/^\[(.*)\]$/, '$1') }); continue; }
      if (/^\|/.test(line)) {
        flush(); const rows = [];
        while (i < lines.length && /^\|/.test(lines[i].trim())) {
          const r = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); });
          if (!r.every(function (c) { return /^:?-+:?$/.test(c); })) rows.push(r);
          i++;
        }
        i--; push({ type: 'table', head: rows[0] || [], rows: rows.slice(1) }); continue;
      }
      if ((m = line.match(/^[-*]\s+(.+)/))) {
        flush(); const last = cur && cur.blocks[cur.blocks.length - 1];
        if (last && last.type === 'list') last.items.push(m[1]); else push({ type: 'list', items: [m[1]] });
        continue;
      }
      para.push(line);
    }
    flush();
    return sections;
  }

  function fetchText(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(url.replace('../', '') + ' ' + r.status); return r.text(); });
  }
  function fetchJson(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(url.replace('../', '') + ' ' + r.status); return r.json(); });
  }

  // 머리 띠(두 줄): 윗줄 = 페이지 탭 + 인쇄, 아랫줄 = 이 페이지의 절 탭.
  // custom/index.html의 Nav도 같은 모양(같은 클래스)으로 그립니다 — 한쪽을 바꾸면 다른 쪽도 맞춥니다.
  const PAGES = [['index.html', '포트폴리오', 'home'], ['resume.html', '이력서', 'resume'], ['cover.html', '자기소개서', 'cover']];
  function header(name, here, sections) {
    return '<header class="no-print site-head sticky top-0 z-20 border-b rule">' +
      '<div class="wrap head-row flex items-center justify-between h-14 gap-4">' +
      '<a href="index.html" class="ink font-bold text-[15px] whitespace-nowrap">' + esc(name) + '</a>' +
      '<nav class="nav page-tabs flex items-center gap-4 sm:gap-6 text-[14px] muted" aria-label="페이지">' +
      PAGES.map(function (it) { return '<a href="' + it[0] + '" class="whitespace-nowrap' + (it[2] === here ? ' is-here' : '') + '"' + (it[2] === here ? ' aria-current="page"' : '') + '>' + it[1] + '</a>'; }).join('') +
      '<button type="button" onclick="window.print()" class="btn btn-line print-btn whitespace-nowrap">인쇄 · PDF</button>' +
      '</nav></div>' +
      ((sections || []).length ? '<div class="border-t rule"><nav class="wrap head-row sec-tabs nav flex items-center justify-start md:justify-end gap-5 h-10 text-[13px] muted overflow-x-auto" aria-label="이 페이지의 절">' +
        sections.map(function (s) { return '<a href="#' + s[0] + '" class="whitespace-nowrap">' + esc(s[1]) + '</a>'; }).join('') + '</nav></div>' : '') +
      '</header>';
  }

  function applyAccent(base) {
    const accent = base && base.settings && base.settings.accent;
    const themed = getComputedStyle(document.documentElement).getPropertyValue('--t-accent').trim();
    if (!themed && accent && /^#[0-9a-f]{3,8}$/i.test(accent)) document.documentElement.style.setProperty('--accent', accent);
  }

  function fail(msg) {
    document.getElementById('root').innerHTML = '<div class="wrap py-24"><p class="ink font-bold text-xl">페이지를 그리지 못했습니다</p><p class="muted mt-2">' + esc(msg) +
      '</p><p class="muted mt-2">로컬 서버로 열었는지, <code>/portfolio-build</code>를 했는지 확인하세요.</p></div>';
  }

  window.PFSub = { esc: esc, inline: inline, parseMd: parseMd, fetchText: fetchText, fetchJson: fetchJson, header: header, applyAccent: applyAccent, fail: fail };
})();
