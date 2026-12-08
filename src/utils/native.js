// RushTube's own Android bridge (MainActivity → window.RushTubeApp).
// In a browser (npm run dev) these quietly do the web equivalent.

const app = () => (typeof window !== "undefined" ? window.RushTubeApp : null);

// Back on the Home feed: leave the app (Android keeps it in recent apps).
export function exitApp() {
  try { app()?.exitApp(); } catch { /* browser */ }
}

// Opens an https link in the phone's browser (e.g. yt.be/activate for sign-in).
export function openUrl(url) {
  if (!/^https:\/\//.test(String(url))) return;
  try {
    if (app()?.openUrl) { app().openUrl(url); return; }
  } catch { /* fall through */ }
  window.open(url, "_blank", "noopener");
}

// Sign-in page: the YouTube app if installed (already signed in there), else the browser.
export function openInYouTube(url) {
  if (!/^https:\/\//.test(String(url))) return;
  try {
    if (app()?.openInYouTube) { app().openInYouTube(url); return; }
  } catch { /* fall through */ }
  openUrl(url);
}
