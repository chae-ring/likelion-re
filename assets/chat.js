// 오른쪽 챗봇 패널
const EXAMPLES = ['Spring Boot로 만든 프로젝트 찾아줘', '지도 쓴 프로젝트', '14기 활동을 정리해 줘'];
const SITE = 'https://chae-ring.github.io/likelion-re/';

const text = value => el('p', { textContent: value });

function say(who, ...children) {
  const message = el('div', { className: 'msg ' + who }, ...children);
  $('#log').append(message);
  return message;
}

// 사이트 안 링크는 해당 위치로 이동한다. 휴대폰에서는 패널이 화면을 덮으므로 닫는다.
function go(label, href) {
  const a = linkTo(label, href);
  if (href[0] === '#') a.addEventListener('click', () => {
    if (href.startsWith('#p-')) showProjects('전체');
    if (matchMedia('(max-width:700px)').matches) toggle(false);
  });
  return a;
}

const result = (type, name, summary, links) => el('article', {},
  el('small', { textContent: type }), el('h3', { textContent: name }), text(summary),
  el('div', { className: 'links' }, ...links.map(l => go(...l))));

function localReply(question) {
  if (/^(안녕|하이|ㅎㅇ|hello|hi)/i.test(question)) return say('bot', text('안녕하세요! 프로젝트, 기술, 스터디, 활동 중 궁금한 걸 물어보세요.'));
  const found = search(question);
  return say('bot',
    text(found.length ? `관련 기록 ${found.length}건을 찾았어요.` : '그 내용은 기록에서 찾지 못했어요. 기술 이름이나 주제어로 다시 물어봐 주세요.'),
    ...found.map(({ d }) => result(d.tag, d.name, d.summary, d.links)));
}

// 서버(RAG) 답변. 무료 서버가 깨는 시간을 고려해 70초까지 기다린다.
async function serverReply(question) {
  const res = await fetch(API_URL + '/ai/search', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: question.slice(0, 200) }), signal: AbortSignal.timeout(70000)
  });
  if (!res.ok) throw new Error(res.status);
  const { answer, sources } = await res.json();
  return say('bot', text(answer),
    ...sources.map(s => result(s.type, s.name, s.summary, [['보기', s.link.replace(SITE, '')]])));
}

async function ask(question) {
  say('me', text(question));
  let answer;
  if (API_URL) {
    const waiting = say('bot', text('답변을 준비하고 있어요…'));
    answer = await serverReply(question).catch(() => localReply(question));
    waiting.remove();
  } else {
    answer = localReply(question);
  }
  $('#log').scrollTop = answer.offsetTop - 60; // 답변의 첫 줄부터 보이게
}

function toggle(open) {
  $('#finder').hidden = !open;
  if (!open) return $('#open').focus();
  if (!$('#log').children.length) say('bot', text('안녕하세요! 무엇을 찾고 계세요?'),
    el('div', { className: 'chips' }, ...EXAMPLES.map(q => el('button', { type: 'button', textContent: q, onclick: () => ask(q) }))));
  $('#q').focus();
}

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const question = $('#q').value.trim();
  if (question) { $('#q').value = ''; ask(question); }
});
$('#open').addEventListener('click', () => toggle($('#finder').hidden));
$('#close').addEventListener('click', () => toggle(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#finder').hidden) toggle(false); });
