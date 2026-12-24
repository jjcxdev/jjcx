import { channels } from "../channels";

export const dynamic = "force-static";

export function GET() {
  const entries = channels.map(
    (c) =>
      `#EXTINF:-1 tvg-id="${c.id}" tvg-chno="${c.number}" tvg-name="${c.name}" group-title="Test Channels",${c.name}\n${c.url}`
  );
  return new Response(["#EXTM3U", ...entries, ""].join("\n"), {
    headers: { "Content-Type": "audio/x-mpegurl; charset=utf-8" },
  });
}
