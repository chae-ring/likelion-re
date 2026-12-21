// 첫 화면: data.js 의 내용을 그린다.
const FILTERS = ['전체', '학교대항전', '아이디어톤', '중앙해커톤'];

const card = p => el('article', { className: 'card', id: 'p-' + p.id },
  el('img', { src: `img/${p.id}.jpg`, alt: p.name + ' 화면', loading: 'lazy' }),
  el('small', { textContent: `${p.event} · ${p.field}` }),
  el('h3', { textContent: p.name }),
  el('p', { textContent: p.summary }),
  el('ul', {}, ...p.features.map(f => el('li', { textContent: f }))),
  el('div', { className: 'links' }, ...p.links.map(l => linkTo(...l))));

function showProjects(filter) {
  $('#grid').replaceChildren(...PROJECTS.filter(p => filter === '전체' || p.event === filter).map(card));
  for (const button of $('#filters').children) button.setAttribute('aria-pressed', button.textContent === filter);
}

$('#filters').append(...FILTERS.map(f => el('button', { type: 'button', textContent: f, onclick: () => showProjects(f) })));
showProjects('전체');

$('#timeline-list').append(...TIMELINE.map(([date, name, note]) => el('li', {},
  el('time', { textContent: date }), el('b', { textContent: name }), note && el('span', { textContent: note }))));

$('#awards').append(...AWARDS.map(([label, result, note]) => el('article', {},
  el('small', { textContent: label }), el('h3', { textContent: result }), el('p', { textContent: note }))));

$('#tracks').append(...TRACKS.map((t, i) => el('a', { href: 'curriculum.html#t' + i },
  el('h3', { textContent: t.name }), el('p', { textContent: t.summary }), el('span', { textContent: '→', ariaHidden: 'true' }))));

$('#gallery-list').append(...GALLERY.map(([file, alt, caption]) => el('figure', {},
  el('img', { src: `img/${file}.jpg`, alt, loading: 'lazy' }), el('figcaption', { textContent: caption }))));

// 방문자 수: 같은 브라우저는 처음 한 번만 올리고, 그다음부터는 읽기만 한다.
async function showVisitors() {
  const first = location.hostname === 'chae-ring.github.io' && !localStorage.getItem('visited');
  const res = await fetch(`https://abacus.jasoncameron.dev/${first ? 'hit' : 'get'}/chae-ring-likelion-re/visitors`);
  if (!res.ok) return;
  if (first) localStorage.setItem('visited', '1');
  const { value } = await res.json();
  $('#visitors').replaceChildren('visitor', el('b', { textContent: value.toLocaleString() }));
}
showVisitors().catch(() => {}); // 세지 못해도 사이트는 그대로 보인다
