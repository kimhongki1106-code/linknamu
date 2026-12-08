"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

const fmt = new Intl.NumberFormat("ko-KR");

interface Props {
  links: LinkItem[];
  /** 카드 위쪽에 들어갈 프로필 영역 (서버 컴포넌트) */
  children: React.ReactNode;
}

export default function LinkBoard({ links, children }: Props) {
  // null: 아직 못 불러왔거나 DB가 연결되지 않음 → 클릭 수 숨김
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [bumped, setBumped] = useState<string | null>(null);
  const bumpTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.counts) setCounts(data.counts);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleOpen = useCallback((id: string) => {
    // 화면은 즉시 +1, 서버 값이 오면 그 값으로 맞춤
    setCounts((prev) => (prev ? { ...prev, [id]: (prev[id] ?? 0) + 1 } : prev));
    setBumped(id);
    clearTimeout(bumpTimer.current);
    bumpTimer.current = setTimeout(() => setBumped(null), 200);

    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 같은 탭에서 페이지를 떠나도 요청이 끝까지 전송되도록
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.count === "number") {
          setCounts((prev) => (prev ? { ...prev, [id]: Math.max(prev[id] ?? 0, data.count) } : prev));
        }
      })
      .catch(() => {});
  }, []);

  const total = counts ? links.reduce((sum, l) => sum + (counts[l.id] ?? 0), 0) : null;

  return (
    <>
      <div className="w-full rounded-3xl border border-slate-400/25 bg-white/70 px-[18px] pb-[22px] pt-9 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.12)] backdrop-blur-xl backdrop-saturate-150 dark:border-slate-400/15 dark:bg-slate-800/60 dark:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_8px_24px_-8px_rgba(0,0,0,0.5)] sm:rounded-[28px] sm:px-6 sm:pb-7 sm:pt-10">
        {children}
        <ul className="flex w-full flex-col gap-4 sm:gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard
                link={link}
                count={counts ? counts[link.id] ?? 0 : null}
                bumped={bumped === link.id}
                onOpen={handleOpen}
              />
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 text-center text-[13px] text-slate-500 dark:text-slate-400">
        {total !== null && (
          <>
            총 클릭 <strong className="font-bold text-sky-500 dark:text-sky-400">{fmt.format(total)}</strong>회 ·{" "}
          </>
        )}
        링크나무
      </p>
    </>
  );
}
