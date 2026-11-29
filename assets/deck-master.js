// 슬라이드 마스터 — 좌표·색·글자 크기를 한 곳에 둡니다(notes/deck-analysis/01-마스터플랜.md 2·4절).
// HTML 렌더러(deck.js)와 PPTX 내보내기가 같은 숫자를 씁니다. 단위는 1920×1080 캔버스의 px (PPT pt = px ÷ 2, in = px ÷ 144).
window.PFMaster = Object.freeze({
  W: 1920, H: 1080,
  chrome: {
    strip: { x: 0, y: 0, w: 1920, h: 6 },
    chapter: { x: 96, y: 64, w: 1728, h: 28 },
    title: { x: 96, y: 104, w: 1728, h: 64 },
    sub: { x: 96, y: 180, w: 1728, h: 40 },
    rule: { x: 96, y: 248, w: 1728, h: 1 },
    body: { x: 96, y: 280, w: 1728, h: 696 },
    take: { x: 96, y: 888, w: 1728, h: 88 },
    footer: { x: 96, y: 1000, w: 1728, h: 32 },
  },
  grid: { cols: 12, col: 122, gap: 24, span: (n) => n * 122 + (n - 1) * 24 },
  fill: { floorMin: 904, floor: 976, coverage: 0.7 },
  upscaleMax: 1.25,
  color: {
    primary: '#533afd', primaryDeep: '#4434d4', primaryPress: '#2e2b8c', primarySoft: '#665efd', primaryBg: '#ebe9fe', primarySubdued: '#b9b9f9',
    dark: '#1c1e54', ink: '#0d253d', ink2: '#273951', mute: '#64748d',
    canvas: '#ffffff', soft: '#f6f9fc', hairline: '#e3e8ee',
    ruby: '#ea2261', rubyDeep: '#c41a52', rubyBg: '#fdeaf0', magenta: '#f96bee',
  },
  type: {
    cover: 96, stat: 72, title: 56, statSm: 48, head: 36, sub: 28, bodyLg: 28, body: 24, table: 22, code: 22, label: 20, caption: 18, tag: 16,
  },
  // 장 이름(머리의 "03  설계" · 목차). 2026-11-27 사용자 피드백으로 '왜 필요·동작·문제 해결·한계·결론'을 흔히 쓰는 이름으로 바꿈
  chapters: ['프로젝트 소개', '문제 정의', '설계', '구현', '트러블슈팅', '결과', '회고'],
});
