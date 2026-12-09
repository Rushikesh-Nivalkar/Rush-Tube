import { formatDuration } from "../youtube-core/youtube";
import { subLine } from "../utils/feed";
import { ShortsIcon } from "./Icons";

function VideoCard({ v, onPlay }) {
  const dur = formatDuration(v.durationMs);
  return (
    <button className="card press" onClick={() => onPlay(v)}>
      <span className="thumb">
        {v.thumb ? <img src={v.thumb} alt="" loading="lazy" /> : null}
        {v.live ? <span className="badge badge--live">LIVE</span> : dur ? <span className="badge">{dur}</span> : null}
        {v.percent > 0 && !v.live ? <span className="progress"><span style={{ width: `${Math.min(100, v.percent)}%` }} /></span> : null}
      </span>
      <span className="meta">
        <span className="meta-text">
          <p className="title">{v.title}</p>
          <p className="sub">{subLine(v)}</p>
        </span>
      </span>
    </button>
  );
}

function ShortCard({ v, onPlay }) {
  return (
    <button className="short press" onClick={onPlay}>
      <span className="thumb">{v.thumb ? <img src={v.thumb} alt="" loading="lazy" /> : null}</span>
      <p className="title">{v.title}</p>
    </button>
  );
}

function ChannelItem({ c, onOpen }) {
  return (
    <button className="channel press" onClick={() => onOpen(c)}>
      {c.thumb ? <img src={c.thumb} alt="" loading="lazy" /> : <span className="ph" />}
      <span>{c.title}</span>
    </button>
  );
}

// blocks: from utils/feed toBlocks(). showTitles: section names (Home has several rows).
export default function Feed({ blocks, showTitles, onPlay, onPlayShorts, onOpenChannel }) {
  return (
    <div className="feed">
      {blocks.map((b, bi) => {
        const key = `${b.type}_${bi}`;
        if (b.type === "shorts") {
          return (
            <section key={key} aria-label={b.title || "Shorts"}>
              <h2 className="row-title row-title--shorts"><ShortsIcon />{b.title || "Shorts"}</h2>
              <div className="shelf" style={{ marginTop: 14 }}>
                {b.items.map((v, i) => <ShortCard key={`${v.videoId}_${i}`} v={v} onPlay={() => onPlayShorts(b.items, i)} />)}
              </div>
            </section>
          );
        }
        if (b.type === "channels") {
          return (
            <section key={key} aria-label={b.title || "Channels"}>
              {b.title ? <h2 className="row-title">{b.title}</h2> : null}
              <div className="shelf" style={{ marginTop: 14 }}>
                {b.items.map((c, i) => <ChannelItem key={`${c.channelId}_${i}`} c={c} onOpen={onOpenChannel} />)}
              </div>
            </section>
          );
        }
        return (
          <section key={key} aria-label={b.title || "Videos"} className="feed feed--videos">
            {showTitles && b.title ? <h2 className="row-title">{b.title}</h2> : null}
            {b.items.map((v, i) => <VideoCard key={`${v.videoId}_${i}`} v={v} onPlay={onPlay} />)}
          </section>
        );
      })}
    </div>
  );
}

// Shorts tab: every Short in a two-column grid; opening one queues the rest.
export function ShortsGrid({ items, onPlayShorts }) {
  return (
    <div className="shorts-grid">
      {items.map((v, i) => <ShortCard key={`${v.videoId}_${i}`} v={v} onPlay={() => onPlayShorts(items, i)} />)}
    </div>
  );
}

export function FeedPlaceholder() {
  return (
    <div className="feed feed--videos" aria-busy="true" aria-label="Loading">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="ph-card">
          <div className="thumb" />
          <div style={{ padding: "2px 16px" }}>
            <div className="ph-line" style={{ width: "86%" }} />
            <div className="ph-line" style={{ width: "48%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
