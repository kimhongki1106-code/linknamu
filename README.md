# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다. (기획: [prd.md](prd.md))

## 시작하기

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 채우기 (클릭 수 집계용)
npm run dev                  # http://localhost:3000
```

`MONGODB_URI`가 없어도 페이지는 동작하며, 클릭 수 표시만 숨겨집니다.

## 내 정보 바꾸기

`src/data/profile.ts`의 `PROFILE`과 `LINKS`만 수정하면 됩니다.
프로필 사진은 `public/`에 넣고 `photo: "/profile.jpg"`처럼 적으세요.

## 구조

| 경로 | 역할 |
|---|---|
| `src/app/page.tsx` | 메인 페이지 |
| `src/app/api/clicks/route.ts` | 클릭 수 조회(GET)·기록(POST) API |
| `src/components/` | 프로필, 링크 카드, 다크모드 토글 |
| `src/lib/mongodb.ts` | MongoDB Atlas 연결 |
| `src/data/profile.ts` | 프로필·링크 데이터 |

## 배포 (Vercel)

저장소를 Vercel에 연결하고, 프로젝트 환경 변수에 `MONGODB_URI`(필요하면 `MONGODB_DB`)를 추가하세요.
