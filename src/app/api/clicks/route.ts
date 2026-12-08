import { NextResponse } from "next/server";
import { LINK_IDS } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

/** GET /api/clicks → { counts: { [linkId]: number } } */
export async function GET() {
  try {
    const col = await getClicksCollection();
    if (!col) {
      return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }

    const docs = await col.find({ _id: { $in: Array.from(LINK_IDS) } }).toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json({ counts });
  } catch (err) {
    console.error("[GET /api/clicks]", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** POST /api/clicks  body: { id: string } → { id, count } */
export async function POST(req: Request) {
  let id: unknown;
  try {
    ({ id } = await req.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크만 집계 (임의의 키로 DB가 채워지는 것을 방지)
  if (typeof id !== "string" || !LINK_IDS.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const col = await getClicksCollection();
    if (!col) {
      return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }

    const doc = await col.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );

    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("[POST /api/clicks]", err);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
