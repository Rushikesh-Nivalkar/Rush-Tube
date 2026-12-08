import { useEffect, useState } from "react";
import { ytHistory, ytLibrary, formatDuration } from "../youtube-core/youtube";
import { Avatar } from "./Sheets";
import { ChevronDownIcon, ChevronRightIcon } from "./Icons";

// "You": the signed-in account, recent history and the library (Watch Later,
// Liked videos, playlists). Opening a playlist shows its videos (App: onOpenList).
export default function YouPage({ account, onAccounts, onSignIn, onPlay, onOpenList }) {
  const [history, setHistory] = useState(null);
  const [library, setLibrary] = useState(null);
  const me = account.accounts.find((a) => a.selected) || account.accounts[0];

  useEffect(() => {
    if (!account.signed) return;
    let live = true;
    setHistory(null);
    setLibrary(null);
    ytHistory()
      .then((rows) => { if (live) setHistory(rows.flatMap((r) => r.items || []).filter((v) => v.videoId).slice(0, 24)); })
      .catch(() => { if (live) setHistory([]); });
    ytLibrary()
      .then((rows) => { if (live) setLibrary(rows.filter((r) => (r.items || []).some((v) => v.videoId))); })
      .catch(() => { if (live) setLibrary([]); });
    return () => { live = false; };
  }, [account.signed, me?.id]);

  if (!account.signed) {
    return (
      <div className="note">
        <h2>Your library</h2>
        <p>Sign in for your history, Watch Later, liked videos and playlists.</p>
        <button className="btn btn--solid press" onClick={onSignIn}>Sign in</button>
      </div>
    );
  }

  return (
    <div className="you">
      <button className="pill press" onClick={onAccounts}>Accounts <ChevronDownIcon /></button>

      <div className="you-head">
        <Avatar account={me} size={84} />
        <div className="you-id">
          <h1>{me?.name || "YouTube account"}</h1>
          {me?.email ? <p>{me.email}</p> : null}
        </div>
      </div>

      <section aria-label="History">
        <h2 className="you-title">History <ChevronRightIcon /></h2>
        {history === null ? <div className="shelf"><div className="mini mini--ph" /><div className="mini mini--ph" /></div>
          : history.length === 0 ? <p className="you-empty">Videos you watch show up here.</p>
          : (
            <div className="shelf">
              {history.map((v, i) => (
                <button key={`${v.videoId}_${i}`} className="mini press" onClick={() => onPlay(v)}>
                  <span className="thumb">
                    {v.thumb ? <img src={v.thumb} alt="" loading="lazy" /> : null}
                    {formatDuration(v.durationMs) ? <span className="badge">{formatDuration(v.durationMs)}</span> : null}
                    {v.percent > 0 ? <span className="progress"><span style={{ width: `${Math.min(100, v.percent)}%` }} /></span> : null}
                  </span>
                  <p className="title">{v.title}</p>
                  <p className="sub">{v.author}</p>
                </button>
              ))}
            </div>
          )}
      </section>

      <section aria-label="Library">
        <h2 className="you-title">Library</h2>
        {library === null ? <div className="lib lib--ph" />
          : library.length === 0 ? <p className="you-empty">Your Watch Later, liked videos and playlists show up here.</p>
          : library.map((row, i) => {
            const vids = row.items.filter((v) => v.videoId);
            return (
              <button key={`${row.title}_${i}`} className="lib press" onClick={() => onOpenList({ title: row.title, items: vids })}>
                <span className="lib-art">
                  <span className="lib-back" />
                  <span className="thumb">{vids[0]?.thumb ? <img src={vids[0].thumb} alt="" loading="lazy" /> : null}</span>
                </span>
                <span className="lib-text">
                  <span className="lib-name">{row.title || "Playlist"}</span>
                  <span className="lib-count">{vids.length === 1 ? "1 video" : `${vids.length} videos`}</span>
                </span>
              </button>
            );
          })}
      </section>
    </div>
  );
}
