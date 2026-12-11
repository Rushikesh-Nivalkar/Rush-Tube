// "Send feedback" (You page): goes through the Rush feedback relay (a Cloudflare
// Worker, rush-flix/feedback-relay in the Rush Flix repo), which files it as a GitHub
// issue on Rush-Tube. No GitHub token is in the app. The URL is not a secret.
export const FEEDBACK_RELAY_URL = "https://rush-flix-feedback.rushflix.workers.dev/";

export const FEEDBACK_TYPES = [
  { value: "bug", label: "Something's broken" },
  { value: "feature", label: "Idea" },
  { value: "feedback", label: "Other" },
];
export const FEEDBACK_MAX = 2000;

// → { url } on success; throws Error(message) otherwise.
export async function sendFeedback({ type, text, version }, relayUrl = FEEDBACK_RELAY_URL, doFetch = fetch) {
  if (!relayUrl) throw new Error("Feedback isn't set up in this version.");
  let res;
  try {
    res = await doFetch(relayUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ app: "rushtube", type, text: String(text || "").trim(), version, source: "app" }),
    });
  } catch {
    throw new Error("No connection — check the internet and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Couldn't send (${res.status})`);
  return { url: data.url || "" };
}
