import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={208}
        height={208}
        priority
        className="h-52 w-52rounded-full border-2 border-foreground/80 object-cover"
      />
      <h1 className="mt-10 pl-[0.4em] text-lg font-medium tracking-[0.4em]">
        {profile.name}
      </h1>
      <p className="mt-4 text-base text-foreground/80">{profile.bio}</p>
    </header>
  );
}
