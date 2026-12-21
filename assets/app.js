const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };
const linkTo = (label, href) => el('a', { href, textContent: label + ' ↗', ...(href[0] === '#' ? {} : { target: '_blank', rel: 'noopener' }) });

function card(p) {
  return el('article', { className: 'card', id: 'p-' + p.id },
    el('img', { src: `img/${p.id}.jpg`, alt: p.name + ' 화면', loading: 'lazy' }),
    el('small', { textContent: `${p.event} · ${p.field}` }),
    el('h3', { textContent: p.name }),
    el('p', { textContent: p.summary }),
    el('ul', {}, ...p.features.map(f => el('li', { textContent: f }))),
    el('div', { className: 'links' }, ...p.links.map(l => linkTo(...l))));
}
function show(filter) {
  $('#grid').replaceChildren(...PROJECTS.filter(p => filter === '전체' || p.event === filter).map(card));
  [...$('#filters').children].forEach(b => b.setAttribute('aria-pressed', b.textContent === filter));
}
const chip = (text, onclick) => el('button', { type: 'button', textContent: text, onclick });
$('#filters').append(...['전체', '학교대항전', '아이디어톤', '중앙해커톤'].map(t => chip(t, () => show(t))));
show('전체');
$('#tracks').append(...TRACKS.map((t, i) => el('a', { href: 'curriculum.html#t' + i },
  el('h3', { textContent: t.name }), el('p', { textContent: t.summary }), el('span', { textContent: '→', ariaHidden: 'true' }))));

// 검색: 질문에서 의미 없는 말과 조사를 걷어내고, 기록의 필드별 가중치로 점수를 매긴다.
const STOP = new Set(['프로젝트','서비스','찾아줘','찾아','알려줘','보여줘','정리해','해줘','만든','만들었던','있어','있나','있는','비슷한','같은','관련','어떻게','무엇','뭐','줘','선배','선배들','사용한','쓴']);
const SYNONYM = { '스프링':'spring', '부트':'boot', '리액트':'react', '맵':'지도', '예약':'좌석', '약속장소':'약속' };
function terms(q) {
  return [...new Set((q.toLowerCase().match(/[a-z0-9]+|[가-힣]+/g) || [])
    .map(w => /^[가-힣]/.test(w) && w.length > 2 ? w.replace(/(으로|에서|한테|이랑|랑|로|을|를|은|는|이|가|의|에|과|와|도)$/, '') : w)
    .filter(w => w.length > 1 && !STOP.has(w))
    .map(w => SYNONYM[w] || w))];
}
const DOCS = [
  ...PROJECTS.map(p => ({ name: p.name, tag: p.event, summary: p.summary, extra: p.features.join(' ') + ' ' + p.field, keywords: p.keywords, links: [['카드 보기', '#p-' + p.id], ...p.links] })),
  ...RECORDS.map(r => ({ ...r, extra: '', links: [['원문 보기', r.href]] }))
];
function search(q) {
  const t = terms(q);
  const scored = DOCS.map(d => {
    let score = 0; const hit = [];
    for (const w of t) {
      const s = [[d.name + ' ' + d.tag, 5], [d.keywords, 3], [d.summary, 2], [d.extra, 1]]
        .reduce((a, [text, weight]) => a + (text.toLowerCase().includes(w) ? weight : 0), 0);
      if (s) { score += s; hit.push(w); }
    }
    return { d, score: score * hit.length, hit };
  }).filter(r => r.score).sort((a, b) => b.score - a.score);
  const best = scored[0]?.score || 0;
  return scored.filter(r => r.score >= best * 0.25).slice(0, 5);
}
function say(who, ...kids) {
  const m = el('div', { className: 'msg ' + who }, ...kids);
  $('#log').append(m);
  return m;
}
function go(label, href) {
  const a = linkTo(label, href);
  if (href[0] === '#') a.addEventListener('click', () => {
    if (href.startsWith('#p-')) show('전체');
    if (matchMedia('(max-width:700px)').matches) toggle(false);
  });
  return a;
}
// 서버가 있으면 RAG 답변을, 없거나 실패하면 브라우저 검색 결과를 쓴다.
async function remote(q) {
  const res = await fetch(API_URL + '/ai/search', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: q.slice(0, 200) }), signal: AbortSignal.timeout(70000) });
  if (!res.ok) throw new Error(res.status);
  return res.json();
}
function source(s) {
  return el('article', {}, el('small', { textContent: s.type }), el('h3', { textContent: s.name }), el('p', { textContent: s.summary }),
    el('div', { className: 'links' }, go('보기', s.link.replace('https://chae-ring.github.io/likelion-re/', ''))));
}
function reply(q) {
  if (/^(안녕|하이|ㅎㅇ|hello|hi)/i.test(q)) return say('bot', el('p', { textContent: '안녕하세요! 프로젝트, 기술, 스터디, 활동 중 궁금한 걸 물어보세요.' }));
  const found = search(q);
  return say('bot',
    el('p', { textContent: found.length ? `관련 기록 ${found.length}건을 찾았어요.` : '그 내용은 기록에서 찾지 못했어요. 기술 이름이나 주제어로 다시 물어봐 주세요.' }),
    ...found.map(({ d }) => el('article', {},
      el('small', { textContent: d.tag }), el('h3', { textContent: d.name }), el('p', { textContent: d.summary }),
      el('div', { className: 'links' }, ...d.links.map(l => go(...l))))));
}
async function ask(q) {
  say('me', el('p', { textContent: q }));
  let answer;
  if (API_URL) {
    const waiting = say('bot', el('p', { textContent: '답변을 준비하고 있어요…' }));
    try {
      const data = await remote(q);
      answer = say('bot', el('p', { textContent: data.answer }), ...data.sources.map(source));
    } catch {
      answer = reply(q);
    }
    waiting.remove();
  } else {
    answer = reply(q);
  }
  $('#log').scrollTop = answer.offsetTop - 60; // 답변의 첫 줄부터 보이게
}
function toggle(open) {
  $('#finder').hidden = !open;
  if (!open) return $('#open').focus();
  if (!$('#log').children.length) say('bot',
    el('p', { textContent: '안녕하세요! 무엇을 찾고 계세요?' }),
    el('div', { className: 'chips' }, ...['Spring Boot로 만든 프로젝트 찾아줘', '지도 쓴 프로젝트', '14기 활동을 정리해 줘'].map(t => el('button', { type: 'button', textContent: t, onclick: () => ask(t) }))));
  $('#q').focus();
}
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#q').value.trim();
  if (q) { $('#q').value = ''; ask(q); }
});
$('#open').addEventListener('click', () => toggle($('#finder').hidden));
$('#close').addEventListener('click', () => toggle(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#finder').hidden) toggle(false); });
