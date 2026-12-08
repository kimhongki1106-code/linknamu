import { MongoClient, type Collection } from "mongodb";

export interface ClickDoc {
  _id: string; // 링크 id
  count: number;
}

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 캐시
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 없으면 null (클릭 수 기능만 꺼지고 페이지는 정상 동작) */
export async function getClicksCollection(): Promise<Collection<ClickDoc> | null> {
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      globalForMongo._mongoClientPromise = undefined; // 다음 요청에서 다시 시도
      throw err;
    });
  }

  const client = await globalForMongo._mongoClientPromise;
  return client.db(dbName).collection<ClickDoc>("clicks");
}
