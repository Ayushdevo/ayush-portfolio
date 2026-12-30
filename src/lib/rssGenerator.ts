// Generates an RSS 2.0 XML feed for projects and upstream open-source contributions.

import {
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  SITE,
} from "@/data/portfolio";
import { escapeXml } from "@/lib/formatters";

export interface FeedItem {
  title: string;
  link: string;
  guid: string;
  description: string;
  category: string;
}

export function buildFeedItems(): FeedItem[] {
  const projectItems: FeedItem[] = PROJECTS.map((p) => ({
    title: `Case Study: ${p.title}`,
    link: `${SITE.siteUrl}/work/${p.slug}`,
    guid: `${SITE.siteUrl}/work/${p.slug}`,
    description: `${p.tagline} Stack: ${p.stack.join(", ")}.`,
    category: "Project",
  }));

  const ossItems: FeedItem[] = OPEN_SOURCE_CONTRIBUTIONS.map((o) => ({
    title: `Open Source: ${o.repo} (${o.area})`,
    link: o.repoUrl,
    guid: `oss:${o.repo}:${o.commitRef ?? "upstream"}`,
    description: `${o.summary}${o.commitRef ? ` Ref: ${o.commitRef}.` : ""}`,
    category: "Open Source",
  }));

  return [...projectItems, ...ossItems];
}

export function generateRssXml(): string {
  const items = buildFeedItems();
  const itemsXml = items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="${item.guid.startsWith("http") ? "true" : "false"}">${escapeXml(item.guid)}</guid>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
    </item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE.name} — AI, LLM & Data Systems`)}</title>
    <link>${escapeXml(SITE.siteUrl)}</link>
    <description>${escapeXml(SITE.heroLead)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(`${SITE.siteUrl}/feed.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
