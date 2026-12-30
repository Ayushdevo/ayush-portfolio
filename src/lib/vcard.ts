// Generates a standard RFC 6350 vCard (.vcf) for instant recruiter contact import.

import { SITE } from "@/data/portfolio";

function escapeVcardValue(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

export function generateVcard(): string {
  const parts = SITE.name.trim().split(/\s+/);
  const firstName = parts[0] ?? SITE.name;
  const lastName = parts.slice(1).join(" ");

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVcardValue(lastName)};${escapeVcardValue(firstName)};;;`,
    `FN:${escapeVcardValue(SITE.name)}`,
    `TITLE:${escapeVcardValue(SITE.roleHeadline)}`,
    "ORG:Indian Institute of Technology Guwahati",
    `EMAIL;TYPE=INTERNET:${escapeVcardValue(SITE.email)}`,
    `URL:${SITE.siteUrl}`,
    `NOTE:${escapeVcardValue(`${SITE.availability}. GitHub: ${SITE.github} | LinkedIn: ${SITE.linkedin}`)}`,
    `X-SOCIALPROFILE;type=github:${SITE.github}`,
    `X-SOCIALPROFILE;type=linkedin:${SITE.linkedin}`,
    "END:VCARD",
  ];

  return `${lines.join("\r\n")}\r\n`;
}
