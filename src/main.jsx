import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { classifyMessage, demoMessages } from "./model.js";
import "./style.css";

const messageLimit = 2000;
const additionalExamples = demoMessages.slice(1).map((example) => ({
  ...example,
  prediction: classifyMessage(example.text),
}));

function ShieldMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 40" className="shield-mark">
      <path d="M18 2 32 7v11c0 9-5.8 15.5-14 20C9.8 33.5 4 27 4 18V7l14-5Z" fill="currentColor" />
      <path d="m11.5 19 4.2 4.2 9-9" fill="none" stroke="#fffaf0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.7" />
    </svg>
  );
}

function HighlightedMessage({ message, cues }) {
  const normalizedMessage = message.toLowerCase();
  const ranges = cues
    .map((cue) => {
      const start = normalizedMessage.indexOf(cue.match.toLowerCase());
      return start < 0 ? null : { start, end: start + cue.match.length };
    })
    .filter(Boolean)
    .sort((left, right) => left.start - right.start)
    .reduce((merged, range) => {
      const previous = merged[merged.length - 1];
      if (previous && range.start <= previous.end) {
        previous.end = Math.max(previous.end, range.end);
      } else {
        merged.push({ ...range });
      }
      return merged;
    }, []);

  if (ranges.length === 0) return <>{message}</>;

  const parts = [];
  let cursor = 0;
  for (const range of ranges) {
    if (cursor < range.start) parts.push(message.slice(cursor, range.start));
    parts.push(<mark key={`${range.start}-${range.end}`}>{message.slice(range.start, range.end)}</mark>);
    cursor = range.end;
  }
  if (cursor < message.length) parts.push(message.slice(cursor));
  return <>{parts}</>;
}

function Result({ result, message, resultRef }) {
  if (!result) return null;

  return (
    <section ref={resultRef} tabIndex={-1} className={`result result--${result.labelKey}`}
      aria-labelledby="result-label" aria-describedby="result-action">
      <div className="safe-action">
        <span className="safe-action-icon" aria-hidden="true">→</span>
        <div>
          <p className="section-label">SAFEST NEXT ACTION</p>
          <p id="result-action">{result.nextStep}</p>
        </div>
      </div>
      <div className="verdict">
        <div className="verdict-row">
          <p className="section-label">MESSAGE CHECK</p>
          <span id="result-label" className={`risk-pill risk-pill--${result.labelKey}`}>{result.label}</span>
        </div>
        <h2>{result.headline}</h2>
      </div>
      {result.cues.length > 0 ? (
        <div className="evidence">
          <p className="section-label">EVIDENCE IN YOUR MESSAGE</p>
          <ul className="cue-list">
            {result.cues.map((cue) => (
              <li key={`${cue.label}-${cue.match}`}>
                <span className="cue-dot" aria-hidden="true" />
                <span>{cue.label}: <q>{cue.match}</q></span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="no-cues">
          {result.labelKey === "outside"
            ? "This message doesn't appear to be about bank KYC, so KYC scam cues were not assessed."
            : "No matching scam cues were found in this message. Stay cautious with unexpected texts."}
        </p>
      )}
      <div className="original-message">
        <p className="section-label">MESSAGE EXCERPT</p>
        <p><HighlightedMessage message={message} cues={result.cues} /></p>
      </div>
      <p className="disclaimer">This is an estimate, not a bank verification.</p>
    </section>
  );
}

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [showDemos, setShowDemos] = useState(false);
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const clipboardRequest = useRef(0);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  function checkMessage(event) {
    event.preventDefault();
    clipboardRequest.current += 1;
    if (!message.trim()) {
      setError("Paste a message first, then check it.");
      setResult(null);
      inputRef.current?.focus();
      return;
    }
    setError("");
    setNotice("");
    setResult(classifyMessage(message));
  }

  async function pasteFromClipboard() {
    const request = ++clipboardRequest.current;
    setError("");
    setNotice("");
    let timeoutId;
    try {
      if (!navigator.clipboard?.readText) throw new Error("Clipboard reading is not available in this browser.");
      const clipboardText = await Promise.race([
        navigator.clipboard.readText(),
        new Promise((_, reject) => {
          timeoutId = window.setTimeout(() => reject(new Error("Clipboard permission timed out.")), 3000);
        }),
      ]);
      if (request !== clipboardRequest.current) return;
      if (!clipboardText.trim()) {
        setNotice("Your clipboard is empty. You can paste the SMS into the box manually.");
        return;
      }
      if (clipboardText.length > messageLimit) {
        setNotice("This text is too long. Paste only the bank message you want to check.");
        return;
      }
      setMessage(clipboardText);
      setResult(null);
      inputRef.current?.focus();
    } catch {
      if (request === clipboardRequest.current) {
        setNotice("Clipboard access was unavailable. Paste the SMS into the message box manually.");
      }
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  function clearMessage() {
    clipboardRequest.current += 1;
    setMessage("");
    setResult(null);
    setError("");
    setNotice("");
    setShowDemos(false);
    inputRef.current?.focus();
  }

  function runDemo(example) {
    clipboardRequest.current += 1;
    setMessage(example.text);
    setResult(classifyMessage(example.text));
    setError("");
    setNotice("");
    setShowDemos(false);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="KYC Pause home">
          <ShieldMark />
          <span>KYC<span className="brand-light"> PAUSE</span></span>
        </a>
        <span className="local-badge"><span /> On-device check</span>
      </header>

      <main>
        <section className="intro">
          <h1>Check a bank KYC SMS</h1>
          <p className="intro-copy">Paste a real message below to see a risk label, message cues, and a safer next step. It stays on this device.</p>
        </section>

        <section className="checker-card" aria-labelledby="checker-title">
          <div className="card-title-row">
            <div className="card-title-icon"><span>01</span></div>
            <div>
              <p className="section-label">PRIVATE MESSAGE CHECK</p>
              <h2 id="checker-title">Paste a message</h2>
            </div>
          </div>
          <form onSubmit={checkMessage}>
            <label className="visually-hidden" htmlFor="sms-message">Paste the SMS message</label>
            <textarea
              id="sms-message"
              ref={inputRef}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "message-privacy message-error" : "message-privacy"}
              value={message}
              onChange={(event) => {
                clipboardRequest.current += 1;
                setMessage(event.target.value);
                setResult(null);
                setError("");
                setNotice("");
              }}
              placeholder="Paste the full text of the bank message here…"
              rows="6"
              maxLength={messageLimit}
              spellCheck="false"
            />
            <div className="input-meta">
              <span id="message-privacy">Stays on this device. Links and numbers are never opened.</span>
              <span>{message.length}/{messageLimit}</span>
            </div>
            {error && <p id="message-error" className="form-error" role="alert">{error}</p>}
            {notice && <p className="form-notice" role="status">{notice}</p>}
            <div className="form-actions">
              <button className="button button-primary" type="submit">Check message <span aria-hidden="true">↗</span></button>
              <button className="button button-secondary" type="button" onClick={pasteFromClipboard}>Paste from clipboard</button>
              <button className="button button-clear" type="button" onClick={clearMessage}>Clear</button>
            </div>
            <button className="button button-demo" type="button" onClick={() => runDemo(demoMessages[0])}>
              <span>Try an example</span>
              <span className="demo-caption">See how it works with a fictional KYC text</span>
            </button>
          </form>
          <Result result={result} message={message} resultRef={resultRef} />
        </section>

        <section className="demo-area" aria-label="Optional demo messages">
          <button
            className="demo-toggle"
            type="button"
            aria-expanded={showDemos}
            aria-controls="demo-list"
            onClick={() => setShowDemos((shown) => !shown)}
          >
            <span>{showDemos ? "Hide other demos" : "Try benign or ambiguous examples"}</span>
            <span className="demo-toggle-icon" aria-hidden="true">{showDemos ? "−" : "+"}</span>
          </button>
            <div id="demo-list" className="demo-panel" hidden={!showDemos}>
              <p className="demo-intro">Choose a fictional lookalike or ambiguous SMS to run it through the same classifier.</p>
              <div className="demo-grid">
                {additionalExamples.map((example) => (
                    <button className="demo-card" type="button" key={example.id} onClick={() => runDemo(example)}>
                      <span className="demo-card-top">
                        <span className="example-type">{example.type}</span>
                        <span className={`risk-pill risk-pill--${example.prediction.labelKey}`}>{example.prediction.label}</span>
                      </span>
                      <span className="demo-message">{example.text}</span>
                      <span className="demo-hint">{example.hint}</span>
                    </button>
                ))}
              </div>
            </div>
        </section>

        <details className="install-help">
          <summary>About this demo</summary>
          <div>
            <p>Use this checker for English bank KYC messages. Its model was trained and evaluated on synthetic examples.</p>
            <p>Messages are classified in your browser and aren't saved or sent to a server. Links and phone numbers in SMS text are displayed as plain text and never opened.</p>
            <p>Android sharing is not included; it has not been tested on a real phone.</p>
          </div>
        </details>
      </main>
      <footer>
        <span>KYC PAUSE <span className="footer-dot">•</span> English · Indian bank KYC SMS</span>
        <span>No message leaves this device</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
