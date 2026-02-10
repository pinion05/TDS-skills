# TDS-skills

이 레포는 Toss Design System (TDS) Mobile 문서를 돌아다니며 정리한 `SKILLS.md` 인덱스와, TDS 컴포넌트를 실제로 사용한 간단한 예제(`Example/`)를 보관합니다.

## 저작권 및 고지 (중요)

- **TDS(Toss Design System), Toss, 관련 상표/로고/명칭, 컴포넌트 UI/UX, 그리고 문서 사이트의 원문 콘텐츠에 대한 권리는 Toss(토스) 측에 있습니다.**
- 본 레포는 **비공식(Non-official)**이며 Toss와의 제휴/승인을 의미하지 않습니다.
- 본 레포의 `SKILLS.md`는 문서 링크와 요약 중심의 “인덱스”로, 원문을 대체하지 않습니다.
- `Example/`의 코드는 학습/실험 목적이며, 실제 서비스 적용 시에는 Toss의 정책과 라이선스, 내부 가이드라인을 따르세요.

## 구성

- `SKILLS.md`: TDS Mobile 문서 인덱스(페이지별 요약/키워드/링크)
- `Example/account-dashboard`: 정적 HTML 목업(레퍼런스)
- `Example/account-dashboard-tds`: `@toss/tds-mobile`를 실제로 import해서 만든 예제(Vite + React + TS)

## SKILLS.md 생성 시 수행한 작업 (요약)

대상 문서:
- https://tossmini-docs.toss.im/tds-mobile/

수행 작업:
1. 레포 상태 확인: 작업 시작 시 레포가 비어 있는 상태였음.
2. 문서 사이트 접속 및 내비게이션 수집:
   - `agent-browser open https://tossmini-docs.toss.im/tds-mobile/`
   - `agent-browser eval`로 `aside a`(좌측 사이드바) 링크를 수집해 사이드바 기준 문서 URL 67개를 확보.
3. 페이지 순회 크롤링 (본문 구조 추출):
   - 각 URL로 이동 후 `agent-browser eval`로 다음 정보를 추출:
     - `article` 기반 `title`(h1/h2), `summary`(첫 p)
     - 문서 내 섹션 헤딩 목록(`h2`, `h3`)
     - 코드블록(`pre code`) 일부
     - `Last updated on ...` 텍스트(있을 경우)
   - 결과를 `/tmp/tds_mobile_pages.json`에 누적 저장(중간 재시작/재개 가능하도록 배치 단위로 저장).
4. 사이드바 정렬 순서 고정:
   - 사이드바 링크 순서를 `/tmp/tds_mobile_sidebar_order.json`에 저장하고, 이 순서대로 페이지를 정렬해 렌더링.
5. `SKILLS.md` 생성:
   - `/tmp/tds_mobile_pages.json` + `/tmp/tds_mobile_sidebar_order.json`을 읽어 섹션별(소개/시작하기/파운데이션/컴포넌트/유틸리티/마이그레이션)로 정리.
   - 각 페이지마다 문서 링크, 요약, 대표 섹션, 대표 예제(첫 코드블록)를 포함하도록 마크다운으로 렌더링.
6. 작업 로그 및 산출물 전달:
   - `daily-memory`에 작업 내역 1건 기록.
   - `telegram-telethon`으로 `SKILLS.md`를 Telegram Saved Messages로 전송.

생성 산출물:
- `SKILLS.md`

## Example 실행 (bun)

`Example/account-dashboard-tds/`에서:

```bash
bun install
bun run dev --host 0.0.0.0 --port 5173
```

빌드/프리뷰:

```bash
bun run build
bun run preview --host 0.0.0.0 --port 4173
```
