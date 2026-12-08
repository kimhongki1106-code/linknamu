import LinkBoard from "@/components/LinkBoard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { LINKS, PROFILE } from "@/data/profile";

// 와이어프레임(wireframe.png) 구성
// ┌ 카드 ─────────────────┐
// │   (원형 프로필 사진)   │
// │        이름           │
// │      한줄 소개         │
// │  [ GitHub        ]   │
// │  [ LinkedIn      ]   │
// │  [ Blog          ]   │
// └──────────────────────┘
// 내용(이름·소개·사진·링크)은 src/data/profile.ts 에서 수정합니다.
export default function Home() {
  return (
    <>
      <ThemeToggle />
      <main className="mx-auto flex min-h-screen max-w-[420px] flex-col items-center px-4 pb-8 pt-[68px] sm:px-5 sm:pb-10 sm:pt-[72px]">
        <LinkBoard links={LINKS}>
          <ProfileHeader profile={PROFILE} />
        </LinkBoard>
      </main>
    </>
  );
}
