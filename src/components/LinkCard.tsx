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
      className="flex w-full items-center gap-3 rounded-2xl border border-slate-400/25 bg-white/95 p-3.5 shadow-sm transition duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:border-sky-500 hover:shadow-[0_16px_32px_-10px_rgba(14,165,233,0.3)] focus-visible:-translate-y-[3px] focus-visible:border-sky-500 focus-visible:outline-none dark:border-slate-400/15 dark:bg-slate-800/90 dark:hover:border-sky-400 sm:gap-3.5 sm:px-[18px] sm:py-4"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-500/10 text-sky-500 dark:bg-sky-400/10 dark:text-sky-400">
        <Icon name={link.icon} />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-[15px] font-semibold">{link.title}</span>
        {link.desc && (
          <span className="mt-0.5 block truncate text-[13px] text-slate-500 dark:text-slate-400">{link.desc}</span>
        )}
      </span>
      {count !== null && (
        <span
          aria-label={`클릭 ${count}회`}
          className={`shrink-0 rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums transition duration-200 ${
            bumped ? "scale-[1.15] text-sky-500 dark:text-sky-400" : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {fmt.format(count)}회
        </span>
      )}
    </a>
  );
}
