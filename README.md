# 🧊 냉파 — 냉장고 파먹기

냉장고 속 식재료를 등록하고 유통기한·보관 위치를 관리해 **버려지는 식재료를 줄이는 웹 서비스**

- 기간: 2026.04 ~ 2026.08 (동아리 솔룩스 31기 팀 프로젝트)
- 팀: 2명 — 이서원(디자인·프론트엔드), 신유진(PM·프론트엔드)

## 화면
<img width="502" height="867" alt="화면 캡처 2026-08-07 083549" src="https://github.com/user-attachments/assets/ddc965dd-b518-4445-a607-591c135afd0b" /><img width="502" height="865" alt="화면 캡처 2026-08-07 083835" src="https://github.com/user-attachments/assets/838135dd-1453-4b4e-8c78-d6e53713e6a8" />
<img width="502" height="867" alt="화면 캡처 2026-08-07 083817" src="https://github.com/user-attachments/assets/d0540eda-0052-40c5-b672-6dfe4b3aebbe" />
<img width="505" height="862" alt="화면 캡처 2026-08-07 083651" src="https://github.com/user-attachments/assets/2ec39abb-c786-4404-811a-5ba62b25fb68" />
<img width="507" height="870" alt="화면 캡처 2026-08-07 083631" src="https://github.com/user-attachments/assets/442efdbc-8c17-4289-ab7e-dcb2ab4f0c7d" />


## 주요 기능
| 기능 | 설명 |
|---|---|
| 홈 | 유통기한 기준 D-Day 자동 계산, 임박·초과 항목 상단 알림, 냉장·냉동 구역별 표시 |
| 실시간 검색 | 입력할 때마다 식재료 목록 필터링 |
| 추가 · 상세 | 모달에서 이름·유통기한·보관 위치 입력, 상세 화면에서 소비/폐기 처리 |
| 삭제 통계 | 소비·폐기 기록을 그래프로 시각화 |
| 도와주세요! 쉐프님 | 레시피 · 영양성분 · 식품 안전 정보로 연결 |

## 기술 스택
React 19 · JavaScript · Vite · CSS · Figma · Git/GitHub


## 협업 방식
- `main` / `develop` / 기능별 브랜치(`Card`, `Chef`, `feature/delete-statistics` 등)로 나눠 개발
- 기능 단위 Pull Request로 리뷰 후 `develop`에 병합 → 완성본을 `main`에 반영
- 주 1회 회의, Notion으로 일정·회의록 관리

## 내 역할 (이서원)
- Figma로 전체 UI 디자인 → 코드로 구현
- 브랜치 전략 · 커밋 규칙 · 폴더 구조 수립, PR 병합 관리
- 홈 화면 기본 구조, 카드 추가 → 홈 연결, 도와주세요! 쉐프님 페이지, 통계 모달 레이아웃

