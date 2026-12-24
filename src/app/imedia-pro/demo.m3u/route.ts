import { demoChannels, demoStream } from "../demo-lineup";

export const dynamic = "force-static";

export function GET() {
  const entries = demoChannels.map(
    (c, i) =>
      `#EXTINF:-1 tvg-id="${c.slug}.demo" tvg-chno="${i + 1}" tvg-name="${c.name}" tvg-logo="https://www.jjcx.dev/images/imedia-pro/${c.slug}.png" group-title="${c.group}",${c.name}\n${demoStream}`
  );
  return new Response(["#EXTM3U", ...entries, ""].join("\n"), {
    headers: { "Content-Type": "audio/x-mpegurl; charset=utf-8" },
  });
}
