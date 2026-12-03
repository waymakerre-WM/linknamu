// 보여 주기용 더미 데이터입니다. 실제 내용은 나중에 채워 주세요.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string; // 제목 앞에 붙는 아이콘(이모지)
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 : 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "https://placehold.co/208x208/orange/white/png",
};

export const links: LinkItem[] = [
  { id: "github", title: "깃허브", url: "http://github.com/waymakerre-WM", icon: "❤️" },
  { id: "blog", title: "블로그", url: "http://example.com", icon: "✍️" }, // TODO: 실제 블로그 주소로 교체
  { id: "email", title: "이메일", url: "mailto:waymakerre@gmail.com", icon: "📧" },
];
