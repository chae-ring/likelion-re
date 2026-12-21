// 커리큘럼 페이지
$('#list').append(...TRACKS.map((t, i) => el('section', { className: 'cur', id: 't' + i },
  el('p', { className: 'kicker', textContent: '커리큘럼' }),
  el('h2', { textContent: t.name }),
  el('p', { textContent: t.summary }),
  el('ul', { className: 'weeks' }, ...t.weeks.map(([when, topic]) => el('li', {}, el('small', { textContent: when }), ' ' + topic))))));

if (location.hash) $(location.hash)?.scrollIntoView({ behavior: 'instant' });
