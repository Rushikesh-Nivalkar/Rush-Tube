/* global __APP_VERSION__ */
// Same mechanism as Rush Flix: the latest GitHub release of this repo, its APK
// asset named exactly Rush-Tube_VX.Y.Z.apk, downloaded and installed in-app.

export const APP_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.2.0";

// Must be api.github.com: it sends Access-Control-Allow-Origin: *.
// (github.com/…/releases.atom sends no CORS header, so a WebView can't read it.)
const GITHUB_RELEASES_URL =
  "https://api.github.com/repos/Rushikesh-Nivalkar/Rush-Tube/releases/latest";

/** Parse "vX.Y.Z" or "X.Y.Z" → [major, minor, patch]. Returns [0,0,0] on failure. */
function parseSemver(str) {
  const parts = (str || "").replace(/^v/, "").trim().split(".").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return [0, 0, 0];
  return parts;
}

/** Returns true only when versionA is strictly greater than versionB. */
export function isNewerVersion(versionA, versionB) {
  const [aMaj, aMin, aPat] = parseSemver(versionA);
  const [bMaj, bMin, bPat] = parseSemver(versionB);
  if (aMaj !== bMaj) return aMaj > bMaj;
  if (aMin !== bMin) return aMin > bMin;
  return aPat > bPat;
}

const REQUEST_HEADERS = { Accept: "application/vnd.github+json" };
const TIMEOUT_MS = 10000;

// Android app: native HTTP, which WebView CORS rules can't block.
// Returns null off-native so the caller falls back to fetch.
async function requestNative() {
  const { Capacitor, CapacitorHttp } = await import("@capacitor/core");
  if (!Capacitor.isNativePlatform()) return null;
  const res = await CapacitorHttp.request({
    method: "GET",
    url: GITHUB_RELEASES_URL,
    headers: REQUEST_HEADERS,
    connectTimeout: TIMEOUT_MS,
    readTimeout: TIMEOUT_MS,
    responseType: "json",
  });
  let data = res.data;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch { data = null; }
  }
  return { status: res.status, data };
}

async function requestWeb() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(GITHUB_RELEASES_URL, { headers: REQUEST_HEADERS, signal: ctrl.signal });
    const data = res.ok ? await res.json().catch(() => null) : null;
    return { status: res.status, data };
  } finally {
    clearTimeout(timer);
  }
}


// Download links the updater accepts: this app's own GitHub release files only.
const OWN_RELEASE = /^https:\/\/github\.com\/Rushikesh-Nivalkar\/Rush-Tube\/releases\/download\/[^/?#]+\/[^/?#]+\.apk$/;
export const isOwnReleaseUrl = (url) => typeof url === "string" && OWN_RELEASE.test(url);

/**
 * Fetch the latest GitHub release. Returns { latest, apkUrl, releaseNotes }.
 * Throws a human-readable Error on any failure. Rate limit: 60 requests/hour
 * per IP — fine for the 6 h start-up cooldown plus manual checks.
 */
export async function fetchLatestRelease() {
  let res = null;
  try { res = await requestNative(); } catch { res = null; } // native failed → try fetch
  if (!res) {
    try { res = await requestWeb(); }
    catch { throw new Error("Couldn't reach GitHub. Check your internet connection."); }
  }
  if (res.status === 403 || res.status === 429)
    throw new Error("GitHub's rate limit was hit. Try again in an hour.");
  if (res.status === 404)
    throw new Error("No releases found on GitHub yet.");
  if (res.status < 200 || res.status >= 300)
    throw new Error(`GitHub returned status ${res.status}.`);

  const data = res.data;
  if (!data || typeof data !== "object")
    throw new Error("Unexpected answer from GitHub.");

  const latest = data.tag_name || "";
  const latestClean = latest.replace(/^v/, "");
  const findAsset = (name) => (data.assets || []).find(
    (a) => a.name?.toLowerCase() === name.toLowerCase()
  )?.browser_download_url ?? null;
  // The app only downloads our own GitHub release files (the Android updater checks
  // the same, then the APK's signature).
  const apk = findAsset(`Rush-Tube_V${latestClean}.apk`);

  return {
    latest,
    apkUrl: isOwnReleaseUrl(apk) ? apk : null,
    releaseNotes: (data.body || "").trim(),
  };
}

/** Full update check: fetch the release and compare with the installed version. */
export async function checkForUpdates() {
  const release = await fetchLatestRelease();
  return { hasUpdate: isNewerVersion(release.latest, APP_VERSION), ...release };
}

// Start-up check, at most every 6 hours. Stores a found update so the Home
// banner can show it; clears it once this version has caught up.
const PENDING_KEY = "rushtube_pendingUpdate";
const CHECKED_KEY = "rushtube_updateCheckTime";
const RECHECK_MS = 6 * 60 * 60 * 1000;

export function storedUpdate() {
  try {
    const raw = localStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const info = JSON.parse(raw);
    if (!isNewerVersion(info.latest, APP_VERSION)) { localStorage.removeItem(PENDING_KEY); return null; }
    return info;
  } catch {
    return null;
  }
}

export async function startupUpdateCheck() {
  try {
    const last = Number(localStorage.getItem(CHECKED_KEY) || 0);
    if (Date.now() - last < RECHECK_MS) return storedUpdate();
    localStorage.setItem(CHECKED_KEY, String(Date.now()));
    const r = await checkForUpdates();
    if (r.hasUpdate && r.apkUrl) { localStorage.setItem(PENDING_KEY, JSON.stringify(r)); return r; }
    localStorage.removeItem(PENDING_KEY);
    return null;
  } catch {
    return storedUpdate(); // never block start-up
  }
}

export function rememberUpdate(r) {
  try {
    if (r?.hasUpdate && r.apkUrl) localStorage.setItem(PENDING_KEY, JSON.stringify(r));
    else localStorage.removeItem(PENDING_KEY);
  } catch { /* storage off */ }
}
