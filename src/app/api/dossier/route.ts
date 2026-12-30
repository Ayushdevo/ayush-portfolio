import { queryDossier } from "@/lib/dossierService";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const payload = queryDossier({
    section: searchParams.get("section"),
    category: searchParams.get("category"),
    q: searchParams.get("q"),
    educationDegree: "B.Tech in Data Science and AI (DSAI)",
  });

  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
