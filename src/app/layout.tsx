import type { Metadata, Viewport } from "next";
import { PROFILE } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${PROFILE.name} | 링크나무`,
  description: PROFILE.bio,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 첫 화면 깜빡임 방지: 저장된 테마(없으면 시스템 설정)를 렌더링 전에 적용
const themeScript = `(function(){try{var s=localStorage.getItem("linknamu-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-sky-100 font-sans text-slate-800 transition-colors duration-300 dark:from-[#0b1120] dark:to-[#0f2a3d] dark:text-slate-200">
        {children}
      </body>
    </html>
  );
}
