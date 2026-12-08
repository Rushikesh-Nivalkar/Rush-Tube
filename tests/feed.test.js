import { describe, it, expect } from "vitest";
import { toBlocks, isShortsRow, subLine, initialOf } from "../src/utils/feed";

const v = (id, extra = {}) => ({ videoId: id, title: `t${id}`, author: "a", ...extra });

describe("toBlocks", () => {
  it("splits videos, shorts and channels and drops empty rows", () => {
    const rows = [
      { title: "Trending", items: [v("a1"), v("a2")] },
      { title: "Shorts", items: [v("s1"), v("s2")] },
      { title: "Empty", items: [] },
      { title: "Channels", items: [{ kind: "channel", channelId: "UC1", title: "C" }] },
    ];
    const b = toBlocks(rows);
    expect(b.map((x) => x.type)).toEqual(["videos", "shorts", "channels"]);
    expect(b[1].items.map((x) => x.videoId)).toEqual(["s1", "s2"]);
  });

  it("treats every row as Shorts on the Shorts chip", () => {
    expect(toBlocks([{ title: "For you", items: [v("x")] }], "shorts")[0].type).toBe("shorts");
  });

  it("shows a repeated video once per row", () => {
    expect(toBlocks([{ title: "", items: [v("a"), v("a"), v("b")] }])[0].items).toHaveLength(2);
  });

  it("ignores items without an id", () => {
    expect(toBlocks([{ title: "x", items: [{ title: "no id" }] }])).toEqual([]);
  });
});

describe("helpers", () => {
  it("spots Shorts rows by title", () => {
    expect(isShortsRow({ title: "YouTube Shorts" })).toBe(true);
    expect(isShortsRow({ title: "Shortstop highlights" })).toBe(false);
  });
  it("builds the sub line", () => {
    expect(subLine(v("a", { live: true }))).toBe("a · Live");
    expect(subLine(v("a"))).toBe("a");
  });
  it("gives an initial", () => {
    expect(initialOf(" rushi")).toBe("R");
    expect(initialOf("")).toBe("?");
  });
});
