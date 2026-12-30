import { MAX_MATCH_QUERY_LENGTH, matchRoleOrQuestion } from "@/lib/roleMatcher";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();

  if (!query) {
    return Response.json(
      {
        error: "Missing required query parameter `q`",
        usage: `/api/match?q=LangGraph+RAG+Python+SQL`,
        maxQueryLength: MAX_MATCH_QUERY_LENGTH,
      },
      { status: 400 }
    );
  }

  const result = matchRoleOrQuestion(query);
  return Response.json(result, {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=1800",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
