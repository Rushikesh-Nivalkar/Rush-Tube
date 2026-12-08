// Turns the engine's rows ([{ title, items }]) into what the feed draws.

export const CHIPS = [
  { id: "all", label: "All" },
  { id: "shorts", label: "Shorts" },
  { id: "music", label: "Music" },
  { id: "gaming", label: "Gaming" },
  { id: "news", label: "News" },
  { id: "sports", label: "Sports" },
  { id: "live", label: "Live" },
  { id: "kids", label: "Kids" },
];

export const isShortsRow = (row, chip) => chip === "shorts" || /\bshorts\b/i.test(row?.title || "");

const isVideo = (it) => it && it.kind !== "channel" && !!it.videoId;
const isChannel = (it) => it && it.kind === "channel" && !!it.channelId;

// Each block: { type: "videos" | "shorts" | "channels", title, items }.
// Empty rows are dropped; the same video twice in a row is shown once.
export function toBlocks(rows, chip = "all") {
  const out = [];
  for (const row of rows || []) {
    const channels = (row.items || []).filter(isChannel);
    const seen = new Set();
    const videos = (row.items || []).filter((it) => isVideo(it) && !seen.has(it.videoId) && seen.add(it.videoId));
    if (channels.length) out.push({ type: "channels", title: row.title || "", items: channels });
    if (videos.length) out.push({ type: isShortsRow(row, chip) ? "shorts" : "videos", title: row.title || "", items: videos });
  }
  return out;
}

// "1.2M"-style count is not given by the engine, so the sub line is author + duration state.
export function subLine(v) {
  if (v.live) return [v.author, "Live"].filter(Boolean).join(" · ");
  return v.author || "";
}

export function initialOf(name) {
  const c = String(name || "").trim().charAt(0);
  return c ? c.toUpperCase() : "?";
}
