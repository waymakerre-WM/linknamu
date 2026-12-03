import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-6 pt-20 pb-16 sm:pt-28">
      {/* 상단: 원형 프로필 사진, 이름, 한 줄 소개 */}
      <ProfileHeader profile={profile} />

      {/* 하단: 링크 카드 세로 배치 */}
      <ul className="mt-12 flex w-full flex-col gap-3.5 sm:mt-14">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
