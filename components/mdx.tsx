/**
 * インタビュー本文（MDX）で使える部品。地の文＋本人の言葉、で読ませる記事にする。
 *   ## 見出し                章の見出し（内容が分かる一文にする）
 *   > 言葉                   本人の発言（引用）。地の文と交互に置く
 *   <Quote>言葉</Quote>      本文から抜き出した、大きく見せる言葉（1記事に1〜2個）
 *   <Photo src alt caption shape? />  写真（横長 3:2。縦長の写真は shape="tall"、小さい画像は shape="small"）
 *   <PhotoRow>…</PhotoRow>   縦長の写真2枚を横に並べる
 *   <Mark>大事な部分</Mark>  黄色の下線（1章に1か所くらい）
 *   <Readers>- …</Readers>   こんな人に読んでほしい（箇条書き）
 *   <Route title="">1. …</Route>   これまでの歩み（番号付きの箇条書き）
 *   <Point label="" title="">文</Point>   考え方・読みどころの囲み
 *   <Contact line="" instagram="" />   予約・相談のボタン（LINE と Instagram の DM）。囲みの中に置ける
 *   <Q>質問</Q>              一問一答で書くときの質問
 */
import Image from "next/image";
import type { ReactNode } from "react";

export function Q({ children }: { children: ReactNode }) {
  return (
    <h3 className="flex items-start gap-4 border-t border-line pt-8">
      <span aria-hidden="true" className="mt-[0.05em] text-[1.5em] leading-none font-medium text-accent-bright">
        Q
      </span>
      <span>{children}</span>
    </h3>
  );
}

export function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote data-reveal="quick" className="relative !my-14 rounded-2xl bg-accent-soft/60 py-6 pr-6 pl-12 text-[1.25rem] leading-[1.7] font-medium md:py-8 md:pl-20 md:text-[1.625rem]">
      <span aria-hidden="true" className="absolute top-0 left-0 font-serif text-[3.5rem] leading-none text-accent-bright/40 md:text-[5rem]">
        “
      </span>
      {children}
    </blockquote>
  );
}

/**
 * shape: wide = 横長 3:2（既定）／ tall = 縦長 3:4 を中央に小さめに ／ small = 横長のまま小さめ（元の画像が小さいとき）
 */
export function Photo({
  src,
  alt,
  caption,
  shape = "wide",
  focus,
}: {
  src: string;
  alt: string;
  caption?: string;
  shape?: "wide" | "tall" | "small";
  /** 切り抜きで残したい位置（例: "50% 0%" ＝ 上端） */
  focus?: string;
}) {
  const frame = { wide: "", tall: "mx-auto max-w-[26rem]", small: "mx-auto max-w-[38rem]" }[shape];
  return (
    <figure className={`!my-14 ${frame}`}>
      <div
        data-reveal="photo"
        className={`relative overflow-hidden rounded-xl bg-mist ${shape === "tall" ? "aspect-[3/4]" : "aspect-[3/2]"}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={shape === "wide" ? "(min-width: 960px) 880px, 100vw" : "(min-width: 768px) 608px, 100vw"}
          unoptimized={src.endsWith(".svg")}
          style={{ objectPosition: focus }}
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm text-sub" data-reveal="quick">
          ▲{caption}
        </figcaption>
      )}
    </figure>
  );
}

/** 大事な部分に引く、黄色の下線 */
export function Mark({ children }: { children: ReactNode }) {
  return <mark className="iv-mark">{children}</mark>;
}

/** 縦長の写真を2枚、横に並べる。中に <Photo shape="tall" /> を2つ置く */
export function PhotoRow({ children }: { children: ReactNode }) {
  return <div className="iv-photorow">{children}</div>;
}

/** 本文の段落。スクロールで画面に入ったときに現れる */
function Para({ children }: { children?: ReactNode }) {
  return <p data-reveal="quick">{children}</p>;
}

/** 章の見出し。ページの h2（記事タイトル）の下なので h3 にする */
function Section({ children }: { children?: ReactNode }) {
  return (
    <h3 className="iv-section" data-reveal="title">
      <span className="reveal-line">
        <span className="reveal-ink">{children}</span>
      </span>
    </h3>
  );
}

/** 本人の発言 */
function Voice({ children }: { children?: ReactNode }) {
  return (
    <blockquote className="iv-voice" data-reveal="quick">
      {children}
    </blockquote>
  );
}

export function Readers({ children }: { children: ReactNode }) {
  return (
    <aside className="iv-box iv-readers" data-reveal="quick">
      <p className="iv-box-label">こんな人に読んでほしい</p>
      {children}
    </aside>
  );
}

export function Route({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="iv-box iv-route" data-reveal="quick">
      <p className="iv-box-label">{title}</p>
      {children}
    </aside>
  );
}

export function Point({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <aside className="iv-box iv-point" data-reveal="quick">
      <p className="iv-box-label">{label}</p>
      <p className="iv-point-title">{title}</p>
      {children}
    </aside>
  );
}

/**
 * 予約・相談のボタン。line は LINE の URL、instagram はアカウント名（DM の画面を開く）。
 * 片方だけでもよい。色は LINE の緑と Instagram のグラデーション。
 */
export function Contact({ line, instagram }: { line?: string; instagram?: string }) {
  const base =
    "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.9375rem] font-bold !text-white !no-underline shadow-[0_4px_14px_rgb(0_0_0/0.12)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-105 sm:flex-none sm:min-w-[15rem]";
  return (
    <div className="iv-contact flex flex-col gap-3 !mt-6 sm:flex-row">
      {line && (
        <a href={line} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#06C755]`}>
          <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true" className="shrink-0">
            <path d="M12 3C6.48 3 2 6.6 2 11.03c0 3.97 3.57 7.3 8.4 7.93.33.07.77.21.89.49.1.25.07.65.03.9l-.14.85c-.04.25-.2.98.87.53 1.07-.45 5.78-3.37 7.89-5.77C21.4 14.4 22 12.8 22 11.03 22 6.6 17.52 3 12 3Z" />
          </svg>
          LINEで予約・相談する
          <span className="sr-only">（新しいタブで開きます）</span>
        </a>
      )}
      {instagram && (
        <a
          href={`https://ig.me/m/${instagram}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-[linear-gradient(45deg,#F58529_0%,#DD2A7B_45%,#8134AF_75%,#515BD4_100%)]`}
        >
          <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true" className="shrink-0">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
          </svg>
          InstagramのDMで相談する
          <span className="sr-only">（新しいタブで開きます）</span>
        </a>
      )}
    </div>
  );
}

export const mdxComponents = { Contact, Q, Quote, Photo, PhotoRow, Mark, Readers, Route, Point, h2: Section, blockquote: Voice, p: Para };
