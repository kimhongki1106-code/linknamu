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
      <div className="w-full">
        {children}
        <ul className="flex w-full flex-col gap-3.5 sm:gap-4">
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

      <p className="mt-12 text-center text-[12px] tracking-wide text-stone-400 dark:text-stone-500">
        {total !== null && (
          <>
            총 클릭 <strong className="font-semibold text-stone-600 dark:text-stone-300">{fmt.format(total)}</strong>회 ·{" "}
          </>
        )}
        링크나무
      </p>
    </>
  );
}
