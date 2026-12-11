import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { QRCodeSVG } from "qrcode.react";
import { ytSignIn } from "../youtube-core/youtube";
import { openInYouTube } from "../utils/native";
import { initialOf } from "../utils/feed";
import { CheckIcon } from "./Icons";
import { sendFeedback, FEEDBACK_TYPES, FEEDBACK_MAX } from "../utils/feedback";

export function Sheet({ label, onClose, children }) {
  return createPortal(
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={label}>
        <div className="sheet-grip" />
        {children}
      </div>
    </>,
    document.body,
  );
}

export function Avatar({ account, size }) {
  const style = size ? { width: size, height: size } : undefined;
  if (account?.avatar) return <img className="avatar" src={account.avatar} alt="" style={style} />;
  return <span className="avatar avatar--letter" style={style}>{initialOf(account?.name)}</span>;
}

// Sign-in with YouTube's device code: open yt.be/activate (on this phone or any
// other device), enter the code, pick the account. The engine waits for it.
export function SignInSheet({ onClose, onSigned }) {
  const [state, setState] = useState({ status: "waiting" }); // waiting | code | error
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const cancel = ytSignIn((e) => {
      if (e.type === "code") setState({ status: "code", code: e.code, url: e.url, qr: e.qr });
      else if (e.type === "signed") onSigned();
      else if (e.type === "error") setState({ status: "error", message: e.message });
    });
    return cancel;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const copy = async () => {
    try { await navigator.clipboard.writeText(state.code.replace(/\s/g, "")); setCopied(true); } catch { /* no clipboard */ }
  };

  return (
    <Sheet label="Sign in" onClose={onClose}>
      <h2>Sign in to YouTube</h2>
      {state.status === "waiting" && <p>Getting a sign-in code…</p>}
      {state.status === "error" && (
        <>
          <p>{state.message || "Sign-in didn't work."}</p>
          <div className="sheet-actions"><button className="btn btn--quiet press" onClick={onClose}>Close</button></div>
        </>
      )}
      {state.status === "code" && (
        <>
          <ol className="steps">
            <li>Tap the button below. It opens the YouTube app (or yt.be/activate in your browser).</li>
            <li>Paste or type this code, choose your account, then come back here.</li>
          </ol>
          <div className="code" aria-label={`Code ${state.code}`}>{state.code}</div>
          <div className="sheet-actions">
            <button className="btn btn--solid btn--wide press" onClick={() => { copy(); openInYouTube("https://www.youtube.com/activate"); }}>
              Copy code and open YouTube
            </button>
            <button className="btn btn--quiet btn--wide press" onClick={copy}>{copied ? "Code copied" : "Copy code"}</button>
          </div>
          {state.qr ? (
            <div className="qr">
              <span className="qr-box"><QRCodeSVG value={state.qr} size={168} bgColor="#FFFFFF" fgColor="#0A0A0A" level="M" /></span>
              <p>Or scan this with another phone: it opens the sign-in page with the code filled in.</p>
            </div>
          ) : null}
          <p style={{ marginTop: 16, fontSize: 13 }}>RushTube waits here and signs you in as soon as you finish.</p>
        </>
      )}
    </Sheet>
  );
}

// "Send feedback": what kind + a message → a GitHub issue on Rush-Tube (via the relay).
export function FeedbackSheet({ version, onClose }) {
  const [type, setType] = useState("bug");
  const [text, setText] = useState("");
  const [state, setState] = useState({ status: "idle" }); // idle | sending | sent | error

  const send = async () => {
    if (!text.trim() || state.status === "sending") return;
    setState({ status: "sending" });
    try {
      await sendFeedback({ type, text, version });
      setState({ status: "sent" });
    } catch (e) {
      setState({ status: "error", message: e.message });
    }
  };

  if (state.status === "sent") {
    return (
      <Sheet label="Feedback sent" onClose={onClose}>
        <h2>Thanks!</h2>
        <p>Your feedback was sent.</p>
        <div className="sheet-actions"><button className="btn btn--solid btn--wide press" onClick={onClose}>Done</button></div>
      </Sheet>
    );
  }

  return (
    <Sheet label="Send feedback" onClose={onClose}>
      <h2>Send feedback</h2>
      <p>Tell us what went wrong or what you'd like. No account needed.</p>
      <div className="fb-types" role="radiogroup" aria-label="Kind of feedback">
        {FEEDBACK_TYPES.map((t) => (
          <button key={t.value} className="chip press" role="radio" aria-checked={type === t.value}
            aria-pressed={type === t.value} onClick={() => setType(t.value)}>{t.label}</button>
        ))}
      </div>
      <textarea className="fb-text" rows={5} maxLength={FEEDBACK_MAX} value={text}
        placeholder="Describe it here…" aria-label="Your feedback"
        onChange={(e) => { setText(e.target.value); if (state.status === "error") setState({ status: "idle" }); }} />
      <div className="fb-count">{text.length}/{FEEDBACK_MAX}</div>
      {state.status === "error" ? <p className="fb-error" role="alert">{state.message}</p> : null}
      <div className="sheet-actions">
        <button className="btn btn--solid btn--wide press" disabled={!text.trim() || state.status === "sending"} onClick={send}>
          {state.status === "sending" ? "Sending…" : "Send"}
        </button>
        <button className="btn btn--quiet btn--wide press" onClick={onClose}>Cancel</button>
      </div>
    </Sheet>
  );
}

export function AccountSheet({ account, onClose, onSwitch, onAdd, onSignOut }) {
  return (
    <Sheet label="Accounts" onClose={onClose}>
      <h2>Accounts</h2>
      <div style={{ margin: "8px -8px 16px" }}>
        {account.accounts.map((a) => (
          <button key={a.id} className="account press" onClick={() => onSwitch(a)}>
            <Avatar account={a} />
            <span>
              <div className="account-name">{a.name || "YouTube account"}</div>
              {a.email ? <div className="account-email">{a.email}</div> : null}
            </span>
            {a.selected ? <span className="account-tick" aria-label="Current account"><CheckIcon /></span> : null}
          </button>
        ))}
      </div>
      <div className="sheet-actions">
        <button className="btn btn--quiet btn--wide press" onClick={onAdd}>Add an account</button>
        <button className="btn btn--quiet btn--wide press" onClick={onSignOut}>Sign out of this account</button>
      </div>
    </Sheet>
  );
}
