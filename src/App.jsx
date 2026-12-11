import { useCallback, useEffect, useRef, useState } from "react";
import {
  youtubeAvailable, ytHome, ytTrending, ytSearch, ytSection, ytSubscriptions,
  ytChannel, ytAccount, ytSelectAccount, ytSignOut, ytPlay, ytPlayShorts,
} from "./youtube-core/youtube";
import { CHIPS, toBlocks } from "./utils/feed";
import { exitApp } from "./utils/native";
import Feed, { FeedPlaceholder, ShortsGrid } from "./components/Feed";
import YouPage from "./components/YouPage";
import UpdateSheet from "./components/UpdateSheet";
import { APP_VERSION, checkForUpdates, rememberUpdate, startupUpdateCheck } from "./utils/updateChecker";
import { SignInSheet, AccountSheet, FeedbackSheet, Avatar } from "./components/Sheets";
import { SearchIcon, BackIcon, CloseIcon, UserIcon, HomeIcon, ShortsIcon } from "./components/Icons";

export default function App() {
  const [tab, setTab] = useState("home"); // home | shorts | you
  const [chip, setChip] = useState("all");
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState("");
  const [channel, setChannel] = useState(null); // { channelId, title }
  const [list, setList] = useState(null); // an opened playlist: { title, items }
  const [blocks, setBlocks] = useState(null); // null = loading
  const [error, setError] = useState(null);
  const [account, setAccount] = useState({ signed: false, accounts: [] });
  const [sheet, setSheet] = useState(null); // null | "signin" | "account" | "update"
  const [update, setUpdate] = useState(null); // a newer release: { latest, apkUrl, releaseNotes }
  const [checkNote, setCheckNote] = useState(""); // result of "Check for updates"
  const loadSeq = useRef(0);

  const refreshAccount = useCallback(() => ytAccount().then(setAccount).catch(() => {}), []);
  useEffect(() => { refreshAccount(); }, [refreshAccount]);

  // Start-up update check (at most every 6 h, never blocks).
  useEffect(() => { startupUpdateCheck().then((r) => { if (r) setUpdate(r); }); }, []);

  const checkNow = async () => {
    setCheckNote("Checking…");
    try {
      const r = await checkForUpdates();
      rememberUpdate(r);
      if (r.hasUpdate && r.apkUrl) { setUpdate(r); setCheckNote(""); setSheet("update"); }
      else if (r.hasUpdate) setCheckNote(`${r.latest} is out, but its APK isn't attached yet.`);
      else setCheckNote("You're on the latest version.");
    } catch (e) {
      setCheckNote(e.message);
    }
  };

  // What the screen shows right now.
  const view = list ? "list" : channel ? "channel" : searched ? "search" : tab;
  const chips = account.signed ? [CHIPS[0], { id: "subs", label: "Subscriptions" }, ...CHIPS.slice(1)] : CHIPS;

  const load = useCallback(() => {
    if (view === "you" || view === "list") return;
    const n = ++loadSeq.current;
    setBlocks(null);
    setError(null);
    let job;
    if (view === "channel") job = ytChannel(channel.channelId);
    else if (view === "search") job = ytSearch(searched);
    else if (view === "shorts") job = ytSection("shorts");
    else if (chip === "subs") job = account.signed ? ytSubscriptions() : Promise.resolve([]);
    else if (chip !== "all") job = ytSection(chip);
    else job = ytHome().then((r) => (r && r.length ? r : ytTrending()));
    job
      .then((rows) => { if (n === loadSeq.current) setBlocks(toBlocks(rows, view === "shorts" ? "shorts" : view === "home" ? chip : "all")); })
      .catch((e) => { if (n === loadSeq.current) { setError(e.message); setBlocks([]); } });
  }, [view, channel, searched, chip, account.signed]);

  useEffect(() => { load(); window.scrollTo(0, 0); }, [load]);

  const leaveSubpages = () => { setList(null); setChannel(null); setSearched(""); setQuery(""); setSearching(false); };
  const goTab = (id) => { leaveSubpages(); if (id === "home" && tab === "home") setChip("all"); setTab(id); };

  // Android Back (MainActivity → "rushtube:back"): close the top-most thing, else leave.
  const back = useRef(() => {});
  back.current = () => {
    if (sheet) setSheet(null);
    else if (list) setList(null);
    else if (channel) setChannel(null);
    else if (searching || searched) { setSearching(false); setSearched(""); setQuery(""); }
    else if (tab !== "home" || chip !== "all") { setTab("home"); setChip("all"); }
    else exitApp();
  };
  useEffect(() => {
    const h = () => back.current();
    window.addEventListener("rushtube:back", h);
    return () => window.removeEventListener("rushtube:back", h);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    document.activeElement?.blur();
    setList(null);
    setChannel(null);
    setSearched(q);
  };

  const me = account.accounts.find((a) => a.selected) || account.accounts[0];

  const onSigned = () => { setSheet(null); refreshAccount().then(() => load()); };
  const onSwitch = (a) => { setSheet(null); ytSelectAccount(a.id).then(refreshAccount).then(() => load()).catch(() => {}); };
  const onSignOut = () => { setSheet(null); ytSignOut().then(refreshAccount).then(() => load()).catch(() => {}); };
  const openChannel = (c) => { setList(null); setChannel({ channelId: c.channelId, title: c.title }); };

  if (!youtubeAvailable()) {
    return (
      <div className="app">
        <div className="note"><h2>RushTube</h2><p>RushTube runs in its Android app.</p></div>
      </div>
    );
  }

  const subTitle = list ? list.title : channel ? channel.title : null;

  return (
    <div className="app">
      <header className="topbar">
        {subTitle !== null || searching || searched ? (
          <div className="search">
            <button className="icon-btn press" aria-label="Back" onClick={() => back.current()}><BackIcon /></button>
            {subTitle !== null ? (
              <span className="wordmark" style={{ flex: 1, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{subTitle || "Playlist"}</span>
            ) : (
              <form onSubmit={submitSearch} style={{ flex: 1, display: "flex" }} role="search">
                <input
                  type="search" enterKeyHint="search" autoFocus={!searched} placeholder="Search YouTube"
                  aria-label="Search YouTube" value={query} onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setSearching(true)}
                />
              </form>
            )}
            {subTitle === null && query ? (
              <button className="icon-btn press" aria-label="Clear search" onClick={() => { setQuery(""); setSearched(""); }}><CloseIcon /></button>
            ) : null}
          </div>
        ) : (
          <>
            <button className="brand press" onClick={() => goTab("home")} aria-label="RushTube home">
              <img src="icon-96.png" alt="" />
              <span className="wordmark">RUSH<b>TUBE</b></span>
            </button>
            <button className="icon-btn press" aria-label="Search" onClick={() => setSearching(true)}><SearchIcon /></button>
            {!account.signed ? (
              <button className="icon-btn press" aria-label="Sign in" onClick={() => setSheet("signin")}><UserIcon /></button>
            ) : null}
          </>
        )}
      </header>

      {view === "home" && (
        <nav className="chips" aria-label="Topics">
          {chips.map((c) => (
            <button key={c.id} className="chip press" aria-pressed={chip === c.id} onClick={() => setChip(c.id)}>{c.label}</button>
          ))}
        </nav>
      )}

      <main>
        {view === "home" && update ? (
          <div className="update-banner" role="status">
            <span>RushTube {update.latest} is available</span>
            <button className="btn btn--solid press" onClick={() => setSheet("update")}>Update</button>
          </div>
        ) : null}
        {view === "you" ? (
          <>
            <YouPage account={account} onAccounts={() => setSheet("account")} onSignIn={() => setSheet("signin")}
              onPlay={(v) => ytPlay(v)} onOpenList={setList} />
            <div className="app-info">
              <span className="app-info-text"><strong>RushTube v{APP_VERSION}</strong>{checkNote || "Updates install inside the app; your sign-in is kept."}</span>
              {update ? (
                <button className="btn btn--solid press" onClick={() => setSheet("update")}>Update to {update.latest}</button>
              ) : (
                <button className="btn btn--quiet press" onClick={checkNow}>Check for updates</button>
              )}
              <button className="btn btn--quiet press" onClick={() => setSheet("feedback")}>Send feedback</button>
            </div>
          </>
        ) : view === "list" ? (
          list.items.length ? (
            <Feed blocks={[{ type: "videos", title: "", items: list.items }]} showTitles={false}
              onPlay={(v) => ytPlay(v)} onPlayShorts={ytPlayShorts} onOpenChannel={openChannel} />
          ) : <div className="note"><p>This playlist is empty.</p></div>
        ) : chip === "subs" && view === "home" && !account.signed ? (
          <div className="note">
            <h2>Your subscriptions</h2>
            <p>Sign in to see new videos from the channels you follow.</p>
            <button className="btn btn--solid press" onClick={() => setSheet("signin")}>Sign in</button>
          </div>
        ) : error ? (
          <div className="note"><h2>Couldn't load this</h2><p>{error}</p><button className="btn btn--solid press" onClick={load}>Try again</button></div>
        ) : blocks === null ? (
          <FeedPlaceholder />
        ) : blocks.length === 0 ? (
          <div className="note"><p>{view === "search" ? "No results." : "Nothing here yet."}</p></div>
        ) : view === "shorts" ? (
          <ShortsGrid items={blocks.flatMap((b) => (b.type === "channels" ? [] : b.items))} onPlayShorts={ytPlayShorts} />
        ) : (
          <>
            {view === "search" && <h2 className="row-title" style={{ margin: "12px 16px 14px" }}>Results for "{searched}"</h2>}
            <Feed
              blocks={blocks}
              showTitles={view !== "search"}
              onPlay={(v) => ytPlay(v)}
              onPlayShorts={(items, i) => ytPlayShorts(items, i)}
              onOpenChannel={openChannel}
            />
          </>
        )}
      </main>

      {/* Floating glass bar: Home, Shorts, You (the account picture once signed in). */}
      <nav className="dock" aria-label="Main">
        <button className="dock-btn press" aria-label="Home" aria-current={view === "home" ? "page" : undefined} onClick={() => goTab("home")}>
          <HomeIcon />
        </button>
        <button className="dock-btn press" aria-label="Shorts" aria-current={view === "shorts" ? "page" : undefined} onClick={() => goTab("shorts")}>
          <ShortsIcon />
        </button>
        <button className="dock-btn dock-btn--you press" aria-label="You" aria-current={view === "you" ? "page" : undefined} onClick={() => goTab("you")}>
          {account.signed && me ? <Avatar account={me} /> : <UserIcon />}
        </button>
      </nav>

      {sheet === "signin" && <SignInSheet onClose={() => setSheet(null)} onSigned={onSigned} />}
      {sheet === "update" && update && <UpdateSheet info={update} onClose={() => setSheet(null)} />}
      {sheet === "feedback" && <FeedbackSheet version={APP_VERSION} onClose={() => setSheet(null)} />}
      {sheet === "account" && (
        <AccountSheet account={account} onClose={() => setSheet(null)} onSwitch={onSwitch}
          onAdd={() => setSheet("signin")} onSignOut={onSignOut} />
      )}
    </div>
  );
}
