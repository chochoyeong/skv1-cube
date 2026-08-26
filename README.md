# CUBE — SK V1 딜러 미니홈피 프로토타입

딜러 개인 브랜드 페이지 'CUBE'의 클릭 가능한 프로토타입입니다. Next.js 14 (App Router) + Tailwind CSS로 만들어졌습니다.

## 포함된 화면

- `/` — 고객이 보는 CUBE 미니홈피
  - 딜러 프로필 + AI 판매이력 요약 PR 태그
  - 차량 큐레이션 (추천 컨셉 / 딜러 자체 컨셉)
  - 숏폼 영상 그리드
  - 외부 채널 연동 (유튜브·인스타·블로그)
  - 찜/조회 이력 기반 AI 매물 추천
  - 판매 완료 히스토리
  - 딜러 개인 이벤트존
  - FAQ 아코디언
  - QR 포함 전자명함 모달
- `/admin` — 딜러가 보는 관리 화면
  - 애널리틱스 (방문·체류시간·전자명함 스캔·전환율, 블록별 성과, 유입 경로)
  - FAQ 관리
  - 이벤트존 관리

모든 데이터는 목업(mock) 데이터이며, 실제 SK V1 데이터/디자인 시스템과는 별개의 초안입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인, http://localhost:3000/admin 에서 관리 화면 확인.

## Vercel에 배포하기

**방법 A — GitHub 연동 (권장)**
1. 이 폴더를 GitHub 저장소로 push
2. [vercel.com](https://vercel.com) → New Project → 방금 만든 저장소 선택 → Deploy
   (Framework Preset은 Next.js로 자동 인식됩니다)

**방법 B — Vercel CLI로 바로 배포**
```bash
npm i -g vercel
vercel
```
질문에 기본값으로 답하면 됩니다. 완료되면 배포 URL이 출력됩니다.

## 다음에 다듬으면 좋을 것

- 실제 딜러/차량/후기 데이터 연결
- AI PR 태그·AI 추천 매물의 실제 로직 붙이기 (지금은 고정 텍스트)
- 전자명함 QR을 실제 vCard/딥링크로 생성
- 딜러가 큐레이션 블록 순서를 드래그로 재배열하는 기능
