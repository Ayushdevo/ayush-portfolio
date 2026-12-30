import { findProjectBySlug } from "@/lib/dossierService";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const project = findProjectBySlug(slug);
  if (!project) {
    return Response.json(
      { error: "Project not found", slug },
      { status: 404 }
    );
  }
  return Response.json(project, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
