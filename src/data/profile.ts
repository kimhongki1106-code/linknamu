// ===== 내 정보와 링크는 여기만 수정하면 됩니다 =====

export type IconName = "github" | "linkedin" | "blog" | "instagram" | "youtube" | "mail" | "link";

export interface Profile {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로(예: "/profile.jpg") 또는 https URL. 비우면 이니셜 표시 */
  photo: string;
  initials: string;
}

export interface LinkItem {
  /** 클릭 수 저장 키. 링크마다 겹치지 않게, 한 번 정하면 바꾸지 마세요. */
  id: string;
  icon: IconName;
  title: string;
  desc?: string;
  url: string;
}

export const PROFILE: Profile = {
  name: "김홍기",
  bio: "풀스택 개발자, 요즘에는 AI 개발에 관심이 많아요",
  photo: "https://placehold.co/300x300/orange/white",
  initials: "HK",
};

// TODO: 더미 링크입니다. url과 설명을 실제 값으로 교체하세요.
export const LINKS: LinkItem[] = [
  { id: "github", icon: "github", title: "GitHub", desc: "만들고 있는 프로젝트", url: "https://github.com/" },
  { id: "blog", icon: "linkedin", title: "블로그", desc: "개발 기록", url: "https://blog.naver.com/99070799" },
  { id: "email", icon: "blog", title: "이메일", desc: "99070799@naver.com", url: "mailto:99070799@naver.com" },
];

export const LINK_IDS = new Set(LINKS.map((l) => l.id));
