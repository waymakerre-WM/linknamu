import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  count: number; // 이 링크의 누적 클릭수
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  // mailto: 링크는 새 탭 대신 메일 앱으로 바로 열리게 합니다.
  const isMail = link.url.startsWith("mailto:");

  return (
    <a
      href={link.url}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      onClick={onClick}
      className="group relative flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-white/70 bg-white/45 px-16 py-4 text-[0.9375rem] font-semibold shadow-[0_8px_24px_-12px_rgb(140_80_50/0.25),inset_0_1px_0_rgb(255_255_255/0.6)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[0_14px_30px_-14px_rgb(140_80_50/0.35),inset_0_1px_0_rgb(255_255_255/0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0"
    >
      {link.icon && (
        <span
          aria-hidden="true"
          className="text-lg leading-none transition-transform duration-300 group-hover:scale-110"
        >
          {link.icon}
        </span>
      )}
      <span>{link.title}</span>

      {/* 제목은 가운데 그대로 두고, 클릭수만 오른쪽 끝에 작게 표시 */}
      <span
        className="absolute right-5 text-xs font-medium tabular-nums text-foreground/45"
      >
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
