import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const linkIds = new Set(links.map((link) => link.id));

// POST /api/clicks/:id → 해당 링크의 클릭수를 1 늘리고 새 값을 돌려줍니다.
export async function POST(_request: Request, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // 등록된 링크가 아닌 id로 아무 문서나 만들어지지 않게 막습니다.
  if (!linkIds.has(id)) {
    return Response.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    const collection = await getClicksCollection();
    // 문서가 없으면 새로 만들고(upsert), 있으면 count를 원자적으로 1 증가시킵니다.
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );

    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭수 증가 실패:", error);
    return Response.json({ error: "클릭수를 저장하지 못했습니다." }, { status: 500 });
  }
}
