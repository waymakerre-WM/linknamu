"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열리면 모든 링크의 클릭수를 한 번에 가져옵니다.
  useEffect(() => {
    let cancelled = false;

    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Counts }) => {
        if (cancelled) return;
        // 불러오는 사이에 이미 클릭한 수(+1)가 있다면 그만큼 더해 둡니다.
        setCounts((prev) => {
          const next: Counts = { ...data.counts };
          for (const [id, pending] of Object.entries(prev)) {
            next[id] = (next[id] ?? 0) + pending;
          }
          return next;
        });
      })
      .catch((error) => console.error("클릭수를 불러오지 못했습니다:", error));

    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 +1 반영하고,
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    // 서버에 저장합니다. keepalive 덕분에 같은 탭에서 페이지를 떠나도 요청이 끝까지 전송됩니다.
    fetch(`/api/clicks/${encodeURIComponent(id)}`, {
      method: "POST",
      keepalive: true,
    }).catch((error) => console.error("클릭수를 저장하지 못했습니다:", error));
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-3.5 sm:mt-14">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
