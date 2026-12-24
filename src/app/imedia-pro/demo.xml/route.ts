import { demoChannels } from "../demo-lineup";

// Built per request so the guide always covers the current time.
export const dynamic = "force-dynamic";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

const xmltvTime = (ms: number) =>
  `${new Date(ms).toISOString().replace(/[-:T]/g, "").slice(0, 14)} +0000`;

export function GET() {
  const now = Date.now();
  const end = now + 48 * HOUR;

  const listings = demoChannels.map(
    (c) => `  <channel id="${c.slug}.demo"><display-name>${c.name}</display-name></channel>`
  );
  const programmes = demoChannels.flatMap((c) => {
    // Each lineup repeats on a fixed cycle, so times don't shift between refreshes.
    const cycle = c.shows.reduce((sum, [, minutes]) => sum + minutes, 0) * MINUTE;
    let time = Math.floor((now - 2 * HOUR) / cycle) * cycle;
    const rows: string[] = [];
    for (let i = 0; time < end; i++) {
      const [title, minutes, description] = c.shows[i % c.shows.length];
      const stop = time + minutes * MINUTE;
      rows.push(
        `  <programme start="${xmltvTime(time)}" stop="${xmltvTime(stop)}" channel="${c.slug}.demo"><title>${title}</title><desc>${description}</desc></programme>`
      );
      time = stop;
    }
    return rows;
  });

  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', "<tv>", ...listings, ...programmes, "</tv>", ""].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" },
  });
}
