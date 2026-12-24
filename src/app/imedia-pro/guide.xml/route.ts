import { channels } from "../channels";

// Built per request so the guide always covers the current time.
export const dynamic = "force-dynamic";

const HOUR = 60 * 60 * 1000;

const xmltvTime = (ms: number) =>
  `${new Date(ms).toISOString().replace(/[-:T]/g, "").slice(0, 14)} +0000`;

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const start = Math.floor(Date.now() / HOUR) * HOUR - 2 * HOUR;

  const listings = channels.map(
    (c) => `  <channel id="${c.id}"><display-name>${escapeXml(c.name)}</display-name></channel>`
  );
  const programmes = channels.flatMap((c) =>
    Array.from({ length: 50 }, (_, i) => {
      const from = start + i * HOUR;
      return `  <programme start="${xmltvTime(from)}" stop="${xmltvTime(from + HOUR)}" channel="${c.id}"><title>${escapeXml(c.programme)}</title><desc>${escapeXml(c.description)}</desc></programme>`;
    })
  );

  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', "<tv>", ...listings, ...programmes, "</tv>", ""].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" },
  });
}
