import { describe, it, expect, vi } from "vitest";
import { sendFeedback, FEEDBACK_RELAY_URL } from "../src/utils/feedback";

// RushTube feedback goes through the relay (no GitHub token in the app).
describe("send feedback", () => {
  it("posts to the relay as RushTube", async () => {
    const f = vi.fn(async () => new Response(JSON.stringify({ url: "https://github.com/x/1" }), { status: 201 }));
    expect(await sendFeedback({ type: "bug", text: "  crash  ", version: "1.2.0" }, "https://relay", f)).toEqual({ url: "https://github.com/x/1" });
    const [url, init] = f.mock.calls[0];
    expect(url).toBe("https://relay");
    expect(JSON.parse(init.body)).toEqual({ app: "rushtube", type: "bug", text: "crash", version: "1.2.0", source: "app" });
    expect(init.headers.Authorization).toBeUndefined();
  });

  it("explains failures", async () => {
    await expect(sendFeedback({ type: "bug", text: "x" }, "https://relay",
      async () => new Response(JSON.stringify({ error: "Too many messages" }), { status: 429 }))).rejects.toThrow("Too many messages");
    await expect(sendFeedback({ type: "bug", text: "x" }, "https://relay",
      async () => { throw new TypeError("offline"); })).rejects.toThrow(/No connection/);
  });

  it("uses the deployed relay", () => {
    expect(FEEDBACK_RELAY_URL).toMatch(/^https:\/\/[\w.-]+\.workers\.dev\/$/);
  });
});
