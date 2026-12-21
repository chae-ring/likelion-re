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
$('#tracks').append(...TRACKS.map((t, i) => el('details', { open: i === 0 },
  el('summary', {}, el('b', { textContent: t.name }), el('small', { textContent: t.term }), el('span', { textContent: t.summary })),
  el('ul', { className: 'weeks' }, ...t.weeks.map(([w, topic]) => el('li', {}, el('small', { textContent: w }), ' ' + topic))))));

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
function ask(q) {
  const found = search(q);
  $('#answer').replaceChildren(
    el('p', { className: 'lead', textContent: found.length ? `검색 결과 ${found.length}건` : '검색 결과가 없습니다.' }),
    ...found.map(({ d }) => el('article', { className: 'result' },
      el('small', { textContent: d.tag }), el('h3', { textContent: d.name }), el('p', { textContent: d.summary }),
      el('div', { className: 'links' }, ...d.links.map(([l, h]) => {
        const a = linkTo(l, h);
        if (h[0] === '#') a.addEventListener('click', () => { $('#finder').close(); if (h.startsWith('#p-')) show('전체'); });
        return a;
      })))));
}
$('#form').addEventListener('submit', e => { e.preventDefault(); if ($('#q').value.trim()) ask($('#q').value.trim()); });
$('#open').addEventListener('click', () => $('#finder').showModal());
$('#finder').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
