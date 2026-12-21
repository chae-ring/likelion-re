# LIKELION:RE 백엔드

Java 17 · Spring Boot · Spring Data JPA · Spring AI

## API
| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| GET | `/projects`, `/projects/{id}` | 프로젝트 (`?event=중앙해커톤`) |
| GET | `/activities`, `/study-materials` | 활동 · 스터디 기록 |
| POST | `/ai/search` `{"question": "..."}` | 기록 검색 · RAG 답변 |

## 실행
    ./gradlew bootRun     # 키 없이: H2 + 키워드 검색
    ./gradlew test

## RAG 켜기
환경변수 `GEMINI_API_KEY`가 있으면 자동으로 켜진다 (키는 커밋하지 않는다)

흐름: 기록을 임베딩 → 질문과 가까운 5건 검색 → 그 기록만 근거로 Gemini 가 답변 → 출처 반환.
임베딩이나 LLM 호출이 실패하면 키워드 검색 결과를 돌려준다.

## 배포 (Render 예시)
1. New → Web Service → 이 저장소, Root Directory `backend`, Runtime Docker
2. 환경변수 `GEMINI_API_KEY`를 넣는다 (저장소의 `render.yaml`을 쓰면 1번은 자동)
3. 배포 주소를 `assets/data.js` 의 `API_URL` 에 넣고 커밋

PostgreSQL(Neon 등)은 `SPRING_DATASOURCE_URL`(`jdbc:postgresql://...`), `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`.

## 아직 안 한 것
pgvector(지금은 벡터를 메모리에 저장), 로그인(JWT), 프로젝트 등록 API
