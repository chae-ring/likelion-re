// 사이트에 보이는 내용은 모두 이 파일에 있다. 여기만 고치면 화면과 검색에 함께 반영된다.

// 챗봇 서버 주소. 이 PC에서는 로컬 서버를 쓴다. (비우면 브라우저 검색만 사용)
const API_URL = typeof location !== 'undefined' && ['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://localhost:8080' : 'https://likelion-re.onrender.com';

const PROJECTS = [
  {
    id: 'conv', name: '편(하게) 의(자에 앉을 수 있는) 점', event: '학교대항전', field: '지도',
    summary: '빈 테이블을 미리 알고 가는 편의점 좌석 공유 지도',
    features: ['카카오맵으로 주변 편의점 확인', '좌석 있음·없음·불확실 상태 공유', '방문 후 좌석 현황 제보'],
    keywords: '카카오맵 지도 위치 크라우드소싱 편의점 좌석 공간 자리 캠퍼스',
    links: [['서비스', 'https://convi-seat-finder.vercel.app/']]
  },
  {
    id: 'catchcut', name: 'CATCHCUT', event: '아이디어톤', field: '법률·안전',
    summary: '약관 속 위험 조항을 동의 전에 잡아내는 AI 안전장치',
    features: ['약관·계약서 자동 감지', '위험 조항을 신호등 색으로 표시', '쉬운 말과 4컷 만화로 풀이'],
    keywords: 'AI LLM 크롬 브라우저 확장 프로그램 계약 약관 동의 FastAPI LangGraph',
    links: [['프로토타입', 'https://chae-ring.github.io/catchcut-prototype/']]
  },
  {
    id: 'firstline', name: '첫, 줄', event: '아이디어톤', field: '커리어',
    summary: '기업 실무 과제로 청년의 첫 경력을 만드는 AI 실무 중개 플랫폼',
    features: ['AI 맞춤 로드맵과 사전 교육', '해커톤 방식 과제 수행', '피드백과 결과물이 포트폴리오로 축적'],
    keywords: 'AI 취업 채용 경력 포트폴리오 매칭 교육',
    links: [['프로토타입', 'https://ai-linkedin-inky.vercel.app/']]
  },
  {
    id: 'ieum', name: '이음', event: '아이디어톤', field: '커리어',
    summary: '내 서류를 AI가 읽고 그려 주는 커리어 로드맵',
    features: ['성적표·생기부·자소서 PDF에서 역량 추출', '이번 주에 할 일까지 안내', '쌓인 기록을 이력서로 정리'],
    keywords: 'AI PDF 문서 분석 진로 취업 이력서 로드맵',
    links: [['프로토타입', 'https://amused-spray-27748457.figma.site/']]
  },
  {
    id: 'orbit', name: 'Orbit', event: '아이디어톤', field: '웰빙',
    summary: '차단 대신 “왜 켰나요?”를 묻는 AI 도파민 디톡스',
    features: ['스크린 타임 분석', '앱을 열 때 사용 목적 되묻기', '절제한 시간을 별자리로 기록'],
    keywords: 'AI 모바일 앱 스크린타임 중독 습관 집중',
    links: []
  },
  {
    id: 'memoreal', name: 'Memoreal', event: '아이디어톤', field: '시니어',
    summary: 'AI 자서전 작가와 나누는 인생 이야기, 시니어 외로움 솔루션',
    features: ['가장 빛났던 기억 이야기하기', 'AI가 듣고 기록', '회상치료에서 착안한 대화'],
    keywords: 'AI 음성 대화 챗봇 노인 어르신 자서전 기록',
    links: []
  },
  {
    id: 'tomo', name: 'TOMO', event: '중앙해커톤', field: '생산성',
    summary: '언어를 넘어 협업의 맥락까지 현지화하는 Gmail AI 에이전트',
    features: ['오해 소지가 있는 표현 짚기', '상대에게 맞게 문장 다듬기', 'Gmail 본문에 바로 적용'],
    keywords: 'AI 에이전트 Gmail 메일 이메일 번역 협업 해외',
    links: []
  },
  {
    id: 'mowa', name: 'MOWA', event: '중앙해커톤', field: '라이프스타일',
    summary: '걷기를 알아서 감지해 산책을 추억으로 남기는 기록 앱',
    features: ['걷기를 감지해 기록 제안', '사진과 짧은 입력', 'AI가 산책 일기로 정리'],
    keywords: 'AI 모바일 앱 걷기 산책 일기 센서 사진',
    links: []
  },
  {
    id: 'banana', name: '반나나', event: '중앙해커톤', field: '지역·모임',
    summary: '이동시간과 날씨를 고려해 공평한 만남 장소를 찾는 서비스',
    features: ['링크 공유 후 출발지만 입력', '실제 이동시간 기준 중간지점', '날씨에 맞는 장소 추천'],
    keywords: '약속 모임 지도 위치 장소 추천 날씨 중간지점 공간',
    links: []
  },
  {
    id: 'mcm', name: 'MCMoments', event: '중앙해커톤', field: '브랜드',
    summary: '첫 MCM 구매의 순간을 AI 아트워크로 소장하는 디지털 다이어리',
    features: ['구매 사연 기록', 'AI 아트워크 보증서 생성', 'My Collection과 다음 제품 추천'],
    keywords: 'React Spring Boot 스프링 부트 PostgreSQL OpenAI Google OAuth 구글 로그인 Nginx AI 이미지 생성 백엔드 프론트엔드',
    links: [['GitHub', 'https://github.com/chae-ring/2026_LIKELION_HACKATHON']]
  }
];

const TRACKS = [
  {
    name: '기획 (PM)',
    summary: 'VOD 학습 → 개념 발표 → O/X 퀴즈 → 과제 피드백 → 팀 프로젝트 적용',
    keywords: 'Figma PRD IA 유저플로우 페르소나 기능명세 와이어프레임 화면설계 UX',
    weeks: [
      ['1주', '관심 서비스 역설계'],
      ['2주', '페르소나 · 유저 저니맵 · 북극성 지표'],
      ['3주', 'IA · 유저플로우 역설계'],
      ['4주', '기능 명세서 작성'],
      ['5주', 'Figma 와이어프레임 (디자인 파트와)'],
      ['6주', '아이데이션 · PRD 초안'],
      ['7주', '화면설계서 · UX 분석'],
      ['8주', '프론트·백엔드 기본 용어'],
      ['9–10주', '해커톤 실전 실습']
    ]
  },
  {
    name: '디자인',
    summary: 'Figma 기초부터 반응형 · 프로토타이핑 · 개발 핸드오프까지',
    keywords: 'Figma 피그마 UI UX 디자인시스템 프로토타이핑 DevMode 반응형 와이어프레임 컴포넌트',
    weeks: [
      ['1주', 'Figma 인터페이스 · 도형'],
      ['2주', '색상 · 타이포그래피'],
      ['3주', '컴포넌트 · 아이콘'],
      ['4주', '레이아웃 · 반응형 디자인'],
      ['5주', 'Figma 심화 · 클론 디자인'],
      ['6주', '와이어프레임 실습'],
      ['7주', '프로젝트 디자인 킥오프'],
      ['8주', 'High-Fi UI · 컴포넌트'],
      ['9주', '프로토타이핑'],
      ['10주', '개발 핸드오프 · 디자인 시스템'],
      ['11주', '디자인 고도화 · QA'],
      ['12주', '최종 발표 · 회고']
    ]
  },
  {
    name: '프론트엔드',
    summary: 'Git · HTML · CSS · JavaScript · React 부터 개인 프로젝트까지',
    keywords: 'HTML CSS JavaScript 자바스크립트 React 리액트 Tailwind Git GitHub Vercel Netlify REST API',
    weeks: [
      ['1주', 'Git · 웹 기초'],
      ['2주', 'HTML 기초 · 심화'],
      ['3주', 'CSS · Tailwind · 클론 코딩'],
      ['4–5주', 'JavaScript 기초 · 심화'],
      ['6주', '모던 JS · React 시작'],
      ['7주', '상태 관리 · Hook'],
      ['8주', '서버 연동 · 배포'],
      ['9–11주', '개인 프로젝트 기획 · 개발'],
      ['12주', '발표 · 코드 리뷰']
    ]
  },
  {
    name: '백엔드',
    summary: 'Java 기초부터 Spring Boot · DB · 배포 · 인증까지',
    keywords: 'Java 자바 Spring Boot 스프링 부트 JPA 데이터베이스 AWS 테라폼 EC2 fly.io 배포 인증 쿠키 Token JWT API',
    weeks: [
      ['4.29', 'Java 개발환경 · Git'],
      ['5.6', 'Java 기초'],
      ['5.20', '객체지향 · 예외 처리'],
      ['5.27', 'Spring Boot · DB · CRUD API'],
      ['9.9', '할 일 관리 서비스'],
      ['9.16', 'URL 단축 서비스'],
      ['9.23', 'fly.io 배포'],
      ['9.30', '데이터베이스 기초'],
      ['10.7', 'Spring Data JPA'],
      ['10.28', 'AWS · 테라폼 배포'],
      ['11.11', '회원가입'],
      ['11.18', '사용자 인증 기초'],
      ['기말 기간', '쿠키·토큰 인증 · API 문서화 (자율학습)'],
      ['12.23 예정', '프론트 연동 · 최종 발표']
    ]
  }
];

// 행사 · 회고 기록 (검색용)
const RECORDS = [
  { name: '14기 활동 정리', tag: '회고', summary: 'OT(3.18), 트랙별 스터디, 학교대항전, 아이디어톤(4팀 중 1팀 본선 진출), 중앙해커톤(SJF 트랙 예선 진출), 용용톤 공동 개최(11.15). 서비스 프로젝트 10개 이상 (스터디 실습 포함).', keywords: '14기 활동 회고 정리 요약 성과 올해 수상', href: '#timeline' },
  { name: '용용톤 2026', tag: '행사', summary: '2026.11.15, 5개 대학 연합 해커톤. 트랙: 교통 및 이동수단, 복지, 상권, 여가 생활 및 인프라. 행사 전체 결과: 대상 2번 팀(용인 교통 사각지대 진단), 최우수상 세울까말까·돌봄바톰·유니로·이리로.', keywords: '용용톤 연합 해커톤 용인 교통 복지 상권 여가 시상 대상', href: '#gallery' }
];
RECORDS.push(...TRACKS.map(t => ({
  name: t.name + ' 트랙 스터디', tag: '스터디', href: '#study',
  summary: t.summary + ' · ' + t.weeks.map(w => w[1]).join(', '),
  keywords: t.keywords + ' 스터디 커리큘럼'
})));

// [날짜, 이름, 설명]
const TIMELINE = [
  ['2–3월', '아기사자 모집'],
  ['3.18', 'OT'],
  ['봄–여름', '트랙별 스터디'],
  ['4월 초', '학교대항전'],
  ['4.30–6.1', '아이디어톤', '4팀 중 1팀 본선 진출'],
  ['여름방학', '중앙해커톤', 'SJF 트랙 예선 진출'],
  ['11.15', '용용톤', '5개 대학 공동 개최']
];

// [구분, 결과, 설명]
const AWARDS = [
  ['중앙해커톤 · SJF 트랙', '예선 진출', '팀 「안녕하세요여우원숭이입니다」'],
  ['아이디어톤 · 1차 심사', '본선 진출', '참가 4팀 중 1팀'],
  ['용용톤 2026', '공동 개최', '강남대 · 경희대 · 단국대 · 명지대 · 한국외대']
];

// [img/ 안의 파일 이름, 대체 텍스트, 사진 설명]
const GALLERY = [
  ['ot', 'OT 운영진 소개', 'OT · 운영진 소개'],
  ['ot-clap', 'OT에서 박수 치는 부원들', 'OT'],
  ['fe', '프론트엔드 트랙 학습 발표', '프론트엔드 2주차 발표'],
  ['y-all', '용용톤 행사장 전경', '용용톤 2026'],
  ['y-hall', '용용톤 행사장', '용용톤 2026'],
  ['y-work', '용용톤 팀 작업', '팀 작업'],
  ['y-p1', '용용톤 발표', '발표'],
  ['y-p2', '용용톤 팀 소개', '팀 소개'],
  ['y-note', '용용톤 방명록', '방명록']
];
