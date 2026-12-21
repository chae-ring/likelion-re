// 브라우저 검색: 질문에서 의미 없는 말과 조사를 걷어내고, 필드별 가중치로 점수를 매긴다.
const STOP_WORDS = new Set(['프로젝트', '서비스', '찾아줘', '찾아', '알려줘', '보여줘', '정리해', '해줘', '만든', '만들었던',
  '있어', '있나', '있는', '비슷한', '같은', '관련', '어떻게', '무엇', '뭐', '줘', '선배', '선배들', '사용한', '쓴']);
const SYNONYMS = { '스프링': 'spring', '부트': 'boot', '리액트': 'react', '맵': '지도', '예약': '좌석', '약속장소': '약속' };
const PARTICLES = /(으로|에서|한테|이랑|랑|로|을|를|은|는|이|가|의|에|과|와|도)$/;

function terms(question) {
  const words = (question.toLowerCase().match(/[a-z0-9]+|[가-힣]+/g) || [])
    .map(w => /^[가-힣]/.test(w) && w.length > 2 ? w.replace(PARTICLES, '') : w)
    .filter(w => w.length > 1 && !STOP_WORDS.has(w))
    .map(w => SYNONYMS[w] || w);
  return [...new Set(words)];
}

// 검색 대상. fields 는 [글, 가중치] 이고, 소문자 변환은 여기서 한 번만 한다.
const toDoc = (d, extra, links) => ({
  ...d, links,
  fields: [[d.name + ' ' + d.tag, 5], [d.keywords, 3], [d.summary, 2], [extra, 1]]
    .map(([text, weight]) => [text.toLowerCase(), weight])
});

const DOCS = [
  ...PROJECTS.map(p => toDoc({ name: p.name, tag: p.event, summary: p.summary, keywords: p.keywords },
    p.features.join(' ') + ' ' + p.field, [['카드 보기', '#p-' + p.id], ...p.links])),
  ...RECORDS.map(r => toDoc(r, '', [['원문 보기', r.href]]))
];

function search(question) {
  const words = terms(question);
  const scored = DOCS.map(d => {
    let sum = 0, hits = 0;
    for (const w of words) {
      const s = d.fields.reduce((total, [text, weight]) => total + (text.includes(w) ? weight : 0), 0);
      if (s) { sum += s; hits++; }
    }
    return { d, score: sum * hits }; // 여러 단어가 함께 맞을수록 위로
  }).filter(r => r.score).sort((a, b) => b.score - a.score);
  const best = scored[0]?.score || 0;
  return scored.filter(r => r.score >= best * 0.25).slice(0, 5);
}
