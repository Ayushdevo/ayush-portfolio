import {
  MAX_RAG_QUERY_LENGTH,
  runRagQuery,
  summarizeRagTrace,
  type RetrievalMode,
} from "@/lib/ragEngine";

const VALID_MODES = new Set<RetrievalMode>(["bm25", "semantic", "hybrid"]);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();
  const modeParam = (searchParams.get("mode") ?? "hybrid").trim() as RetrievalMode;
  const mode: RetrievalMode = VALID_MODES.has(modeParam) ? modeParam : "hybrid";
  const topK = Number(searchParams.get("topK") ?? 3);
  const rrfK = Number(searchParams.get("rrfK") ?? 60);

  if (!query) {
    return Response.json(
      {
        error: "Missing required query parameter `q`",
        usage: `/api/rag?q=drift+monitoring&mode=hybrid&topK=3`,
        maxQueryLength: MAX_RAG_QUERY_LENGTH,
      },
      { status: 400 }
    );
  }

  const result = runRagQuery(query, mode, topK, rrfK);
  return Response.json(
    {
      ...result,
      trace: summarizeRagTrace(result),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=1800",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
