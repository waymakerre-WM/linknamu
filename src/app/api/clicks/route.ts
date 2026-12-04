import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

// GET /api/clicks → 모든 링크의 클릭수를 한 번에 돌려줍니다.
// 응답 예: { "counts": { "github": 42, "blog": 7, "email": 0 } }
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 최신 값을 읽습니다.
  await connection();

  try {
    const collection = await getClicksCollection();
    const docs = await collection
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();

    // 아직 한 번도 클릭되지 않은 링크는 0으로 채웁니다.
    const counts: Record<string, number> = Object.fromEntries(
      links.map((link) => [link.id, 0]),
    );
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json({ counts });
  } catch (error) {
    console.error("클릭수 조회 실패:", error);
    return Response.json({ error: "클릭수를 불러오지 못했습니다." }, { status: 500 });
  }
}
