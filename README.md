<div align="center">

<img src="docs/logo.svg" width="260" alt="LIKELION:RE">

# LIKELION:RE

**기록을 넘어, 다음 기수의 시작으로**

단국대 멋쟁이사자처럼의 프로젝트와 활동 기록을 한곳에 모으고, 평소 말로 물어 다시 찾는 아카이브예요.

[서비스 바로가기](https://chae-ring.github.io/likelion-re/) &nbsp;·&nbsp; [커리큘럼](https://chae-ring.github.io/likelion-re/curriculum.html) &nbsp;·&nbsp; [백엔드](backend)

<br>

<img src="docs/main.webp" width="100%" alt="LIKELION:RE 첫 화면. 단체사진 배경 위에 '기록을 넘어, 다음 기수의 시작으로'라는 문구와 서비스 프로젝트 10개 이상, 대회·행사 4, 운영 트랙 4, 연합 대학 5가 보인다">

<br>

![Java](https://img.shields.io/badge/Java%2017-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-20232A?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

2026 백엔드 토이프로젝트 · 멋쟁이사자처럼 단국대학교 14기

</div>

<br>

## 왜 만들었나요

프로젝트와 활동 기록은 여러 곳에 흩어지기 쉬워요. 기수가 바뀌면 다음 사람은 선배들이 무엇을 만들었는지 모른 채 처음부터 시작하게 돼요.

| 불편한 점 | LIKELION:RE의 방법 |
| --- | --- |
| 프로젝트 결과물이 여러 곳에 나뉘어 있음 | 화면, 주요 기능, 서비스 링크를 카드 한 곳에 모았어요 |
| 정확한 이름을 모르면 찾기 어려움 | 챗봇에 평소 말로 물으면 관련 기록을 찾아 줘요 |
| 1년 동안 무엇을 했는지 한눈에 안 보임 | 모집부터 용용톤까지 타임라인으로 정리했어요 |
| 트랙에서 무엇을 배우는지 알기 어려움 | 트랙별 커리큘럼을 주차 단위로 보여 줘요 |

<br>

## 물어보면 찾아 주는 챗봇

오른쪽 위 돋보기를 누르면 채팅창이 열려요. 관련 기록을 먼저 찾고, 그 기록만 근거로 답한 뒤 원문 링크를 함께 보여 줘요.

<div align="center">
<img src="docs/chat.webp" width="820" alt="돋보기를 눌러 채팅창을 열고 '지도를 쓴 프로젝트 알려줘'라고 보내자, 편의점 좌석 공유 지도와 반나나를 소개하는 답변과 근거 기록이 나온다">
</div>

## 프로젝트와 1년의 기록

대회별로 프로젝트를 골라 보고, 타임라인과 성과를 확인한 뒤 트랙별 커리큘럼으로 넘어가요.

<div align="center">
<img src="docs/browse.webp" width="820" alt="프로젝트 목록에서 아이디어톤, 중앙해커톤 필터를 차례로 누르고 타임라인과 스터디를 지나 백엔드 커리큘럼 페이지로 이동한다">
</div>

<br>

## AI가 하는 일

| 단계 | 방법 |
| --- | --- |
| 색인 | 서버가 뜰 때 기록을 `gemini-embedding-001`로 임베딩해 메모리에 담아요 |
| 검색 | 질문과 가장 가까운 기록 5개를 골라요 |
| 답변 | `gemini-3.5-flash-lite`가 그 기록만 근거로 3문장 이내로 답해요. 없으면 찾지 못했다고 해요 |
| 대비 | 임베딩이 안 되면 키워드 검색, 답변 생성이 실패하면 검색 결과만, 서버가 없으면 브라우저 검색을 써요 |

<br>

## 시스템 구성

```mermaid
flowchart LR
    U["브라우저 (HTML · CSS · JS)"] -->|화면 파일| P["GitHub Pages"]
    U -->|REST| API["백엔드<br/>Spring Boot · Render"]
    API --> DB[("H2<br/>Spring Data JPA")]
    API -->|"임베딩 · 답변 생성"| LLM["Gemini API"]
```

| API | 하는 일 |
| --- | --- |
| `GET /projects`, `GET /projects/{id}` | 프로젝트 목록과 상세 |
| `GET /activities`, `GET /study-materials` | 활동 기록과 스터디 자료 |
| `POST /ai/search` | 질문을 받아 답변과 근거 기록 반환 |

- 누구나 부를 수 있는 API라서 질문은 200자, 호출은 전체 1분 10회로 제한해요.
- API 키는 서버 환경변수로만 넣고, 키가 있을 때만 AI 기능을 켜요.

<br>

## 운영하며 확인한 것

| 항목 | 내용 |
| --- | --- |
| 첫 응답 지연 | 무료 서버는 15분 동안 요청이 없으면 잠들어요. 깨는 데 1분 넘게 걸릴 수 있어, 그동안 챗봇은 브라우저 검색으로 답해요 |
| 임베딩 실패 | 서버가 뜰 때 임베딩이 실패하면 키워드 검색으로 넘어가, 상황을 설명하는 질문은 놓칠 수 있어요. 다시 색인하는 기능이 다음 과제예요 |
| 데이터 | DB와 벡터를 메모리에 두어요. 다음에는 PostgreSQL과 pgvector로 옮길 계획이에요 |

<br>

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Frontend | HTML, CSS, JavaScript (프레임워크 없음) |
| Backend | Java 17, Spring Boot 4, Spring Data JPA, Bean Validation |
| Database | H2 (환경변수로 PostgreSQL 전환) |
| AI | Spring AI, Gemini API |
| Infra | Docker, Render, GitHub Pages |

<br>

## 로컬에서 실행

```bash
python -m http.server 8765          # 화면: http://localhost:8765
cd backend && ./gradlew bootRun     # 서버: http://localhost:8080 (GEMINI_API_KEY 가 있으면 AI 사용)
```

| 고치고 싶은 것 | 파일 |
| --- | --- |
| 프로젝트 · 타임라인 · 성과 · 커리큘럼 · 사진 | `assets/data.js` (프로젝트 이미지는 `img/<id>.jpg`) |
| 화면 / 검색 / 챗봇 / 디자인 | `assets/main.js`, `search.js`, `chat.js`, `style.css` |
| 서버 기록 | `backend/src/main/resources/seed.json` |

서버 설정은 [backend/README.md](backend/README.md)에 있어요.
