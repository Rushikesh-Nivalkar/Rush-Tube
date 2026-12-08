import { useEffect } from "react";
import { Sheet } from "./Sheets";
import { useApkUpdater } from "../hooks/useApkUpdater";
import { APP_VERSION } from "../utils/updateChecker";

const mb = (n) => (n ? `${(n / 1048576).toFixed(1)} MB` : "");

// Same flow as Rush Flix: opening starts the download (or re-attaches to one
// already running). Closing the sheet keeps it going and the installer opens
// when it's done; only Cancel stops it. Sign-in and settings are kept on update.
export default function UpdateSheet({ info, onClose }) {
  const u = useApkUpdater();
  const native = !!window.RushTubeUpdater;

  useEffect(() => {
    if (native && info.apkUrl) u.download(info.apkUrl);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Sheet label="Update RushTube" onClose={onClose}>
      <h2>Update RushTube</h2>
      <p>v{APP_VERSION} → <strong style={{ color: "var(--rt-ice)" }}>{info.latest}</strong></p>
      {info.releaseNotes ? <div className="notes">{info.releaseNotes}</div> : null}

      {!info.apkUrl && <p>This release has no APK attached yet. Try again later.</p>}

      {u.state === "downloading" && (
        <div className="dl">
          <div className="dl-bar"><span style={{ width: `${u.percent}%` }} /></div>
          <p className="dl-text">
            {u.retrying ? "Connection dropped — resuming…" : "Downloading…"} {u.percent}%
            {u.total > 0 ? ` (${mb(u.downloaded)} of ${mb(u.total)})` : ""}
          </p>
          <p className="dl-text">You can close this: the download carries on and the installer opens when it's done.</p>
        </div>
      )}
      {u.state === "permission_needed" && (
        <p>Allow <strong>Install unknown apps</strong> for RushTube in the Settings screen that just opened, then tap Try again.</p>
      )}
      {u.state === "installing" && <p style={{ color: "var(--accent)" }}>Installing… RushTube restarts on its own.</p>}
      {u.state === "error" && <p>Download failed: {u.error || "unknown error"}.</p>}

      <div className="sheet-actions">
        {(u.state === "error" || u.state === "permission_needed" || (u.state === "idle" && info.apkUrl)) && (
          <button className="btn btn--solid btn--wide press" onClick={() => u.download(info.apkUrl)}>
            {u.state === "idle" ? "Download and install" : "Try again"}
          </button>
        )}
        {u.state === "downloading" ? (
          <button className="btn btn--quiet btn--wide press" onClick={() => { u.cancel(); onClose(); }}>Cancel download</button>
        ) : (
          <button className="btn btn--quiet btn--wide press" onClick={onClose}>{u.state === "installing" ? "Close" : "Later"}</button>
        )}
      </div>
    </Sheet>
  );
}
