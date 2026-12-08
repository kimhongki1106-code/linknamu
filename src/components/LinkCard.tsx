import type { LinkItem } from "@/data/profile";
import Icon from "./Icon";

const fmt = new Intl.NumberFormat("ko-KR");

interface Props {
  link: LinkItem;
  /** null이면 클릭 수를 표시하지 않음 (DB 미연결 또는 로딩 중) */
  count: number | null;
  bumped: boolean;
  onOpen: (id: string) => void;
}

export default function LinkCard({ link, count, bumped, onOpen }: Props) {
  const external = !link.url.startsWith("mailto:");

  return (
    <a
      href={link.url}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => onOpen(link.id)}
      onAuxClick={(e) => e.button === 1 && onOpen(link.id)} // 가운데 버튼(새 탭)
      className="group flex w-full items-center gap-4 rounded-[22px] border border-white/70 bg-white/45 px-4 py-4 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_10px_30px_-18px_rgba(160,82,45,0.35)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[0_1px_0_rgba(255,255,255,0.7)_inset,0_16px_36px_-18px_rgba(160,82,45,0.45)] focus-visible:-translate-y-0.5 focus-visible:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e08e64]/50 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_1px_0_rgba(255,255,255,0.05)_inset,0_10px_30px_-18px_rgba(0,0,0,0.8)] dark:hover:bg-white/[0.09] sm:px-5"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-[#c4683f] shadow-[0_1px_2px_rgba(160,82,45,0.12)] ring-1 ring-white/80 dark:bg-white/[0.08] dark:text-[#f0a57c] dark:ring-white/10">
        <Icon name={link.icon} />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-[15px] font-semibold tracking-[-0.01em]">{link.title}</span>
        {link.desc && (
          <span className="mt-0.5 block truncate text-[13px] text-stone-500 dark:text-stone-400">{link.desc}</span>
        )}
      </span>
      {count !== null && (
        <span
          aria-label={`클릭 ${count}회`}
          className={`shrink-0 rounded-full bg-white/60 px-2.5 py-1 text-xs font-medium tabular-nums ring-1 ring-white/70 transition duration-200 dark:bg-white/[0.07] dark:ring-white/10 ${
            bumped ? "scale-110 text-[#c4683f] dark:text-[#f0a57c]" : "text-stone-500 dark:text-stone-400"
          }`}
        >
          {fmt.format(count)}회
        </span>
      )}
    </a>
  );
}
