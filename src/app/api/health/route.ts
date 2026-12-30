import { SITE } from "@/data/portfolio";
import { computePortfolioStats } from "@/lib/portfolioStats";
import { getRagCorpusStats } from "@/lib/ragEngine";

export async function GET() {
  return Response.json(
    {
      status: "ok",
      service: "ayush-portfolio",
      siteUrl: SITE.siteUrl,
      lastUpdated: SITE.lastUpdated,
      portfolio: computePortfolioStats(),
      ragCorpus: getRagCorpusStats(),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=1800",
      },
    }
  );
}
