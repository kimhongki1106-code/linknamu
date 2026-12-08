"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // layout의 인라인 스크립트가 이미 적용한 테마를 읽어 상태를 맞춤
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("linknamu-theme", next ? "dark" : "light");
    } catch {
      /* 저장 불가 환경에서는 이번 방문에만 적용 */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "라이트모드로 전환" : "다크모드로 전환"}
      className="fixed right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/45 text-stone-600 shadow-[0_6px_18px_-10px_rgba(160,82,45,0.4)] backdrop-blur-xl transition duration-300 hover:bg-white/65 hover:text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e08e64]/50 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/[0.1] dark:hover:text-white"
    >
      {/* 아이콘은 CSS(dark:)로 전환해 첫 렌더부터 올바르게 표시 */}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] dark:hidden" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
