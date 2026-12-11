import { useState, useEffect, useCallback } from "react";

// Bridges window.RushTubeUpdater (ApkUpdaterPlugin.java) into React state.
// Same messages as Rush Flix's updater; no-ops in a browser.
export function useApkUpdater() {
  const [state, setState] = useState("idle");
  // 'idle' | 'permission_needed' | 'downloading' | 'installing' | 'error'
  const [percent, setPercent] = useState(0);
  const [downloaded, setDownloaded] = useState(0);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    function onMessage(e) {
      // Only the app's own messages (the updater posts from the top frame); a frame
      // inside the page could otherwise fake progress or "done".
      if (e.source !== window) return;
      const d = e.data;
      if (!d || typeof d.type !== "string") return;
      switch (d.type) {
        case "rushtube_update_progress":
          setState("downloading");
          setPercent(d.percent ?? 0);
          setDownloaded(d.downloaded ?? 0);
          setTotal(d.total ?? 0);
          setRetrying(!!d.retrying);
          break;
        case "rushtube_update_complete":
          setState("installing");
          break;
        case "rushtube_update_error":
          setState("error");
          setError(d.message ?? "Unknown error");
          break;
        case "rushtube_update_permission_needed":
          setState("permission_needed");
          break;
        case "rushtube_update_cancelled":
          setState("idle");
          break;
        default:
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const download = useCallback((url) => {
    setState("downloading");
    setPercent(0);
    setError(null);
    window.RushTubeUpdater?.downloadAndInstall(url);
  }, []);

  const cancel = useCallback(() => {
    window.RushTubeUpdater?.cancelDownload();
    setState("idle");
  }, []);

  return { state, percent, downloaded, total, error, retrying, download, cancel };
}
