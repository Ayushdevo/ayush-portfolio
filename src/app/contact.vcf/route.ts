import { generateVcard } from "@/lib/vcard";

export async function GET() {
  const vcard = generateVcard();
  return new Response(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Ayush_Tiwari.vcf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
