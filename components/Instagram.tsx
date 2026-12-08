import { useId } from "react";
import { ArrowRight } from "@/components/icons";

/** Instagram のマーク（グラデーションの線画） */
function InstagramGlyph({ size }: { size: number }) {
  const id = useId();
  const paint = `url(#${id})`;
  return (
    <svg viewBox="0 0 24 24" fill="none" width={size} height={size} aria-hidden="true" className="ig-glyph shrink-0">
      <defs>
        <linearGradient id={id} x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFD776" />
          <stop offset="0.25" stopColor="#F58529" />
          <stop offset="0.5" stopColor="#DD2A7B" />
          <stop offset="0.75" stopColor="#8134AF" />
          <stop offset="1" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke={paint} strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4" stroke={paint} strokeWidth="1.9" />
      <circle cx="17.2" cy="6.8" r="1.2" fill={paint} />
    </svg>
  );
}

const href = (handle: string) => `https://www.instagram.com/${handle}/`;
const NewTab = () => <span className="sr-only">（Instagram・新しいタブで開きます）</span>;

/** 記事の頭に置く、小さな丸いリンク（マーク＋@アカウント） */
export function InstagramPill({ handle }: { handle: string }) {
  return (
    <a
      href={href(handle)}
      target="_blank"
      rel="noopener noreferrer"
      className="ig-card inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-[5px] text-[0.78125rem] font-bold shadow-[0_2px_8px_rgb(0_0_0/0.05)]"
    >
      <InstagramGlyph size={18} />
      <span>@{handle}</span>
      <NewTab />
    </a>
  );
}

/** 記事の終わりに置く、横長のリンクカード */
export function InstagramCard({ handle, label }: { handle: string; label: string }) {
  return (
    <a
      href={href(handle)}
      target="_blank"
      rel="noopener noreferrer"
      className="ig-card group flex items-center gap-3 rounded-2xl border border-line bg-paper p-4 shadow-[0_4px_14px_rgb(0_0_0/0.05)]"
    >
      <InstagramGlyph size={32} />
      <span className="flex min-w-0 flex-1 flex-col">
        <b className="text-[0.9375rem] font-bold">{label}</b>
        <small className="text-[0.8125rem] text-sub transition-colors duration-300">@{handle}</small>
      </span>
      <ArrowRight size={16} className="ig-arrow shrink-0 text-sub transition-[transform,color] duration-300 group-hover:translate-x-1" />
      <NewTab />
    </a>
  );
}
