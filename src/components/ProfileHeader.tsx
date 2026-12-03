import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 은은한 후광 + 흰 테두리 + 부드러운 그림자로 살짝 떠 있는 느낌 */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-gradient-to-br from-white/80 to-accent/30 blur-xl"
        />
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={208}
          height={208}
          priority
          className="relative h-28 w-28 rounded-full object-cover ring-4 ring-white/80 shadow-[0_18px_40px_-14px_rgb(140_80_50/0.45)] sm:h-32 sm:w-32"
        />
      </div>

      <h1 className="mt-7 text-[1.375rem] font-bold tracking-tight">
        {profile.name}
      </h1>
      <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-balance text-foreground/60">
        {profile.bio}
      </p>
    </header>
  );
}
