import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { classifyMessage, demoMessages } from "./model.js";
import "./style.css";

function ShieldMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 40" className="shield-mark">
      <path d="M18 2 32 7v11c0 9-5.8 15.5-14 20C9.8 33.5 4 27 4 18V7l14-5Z" fill="currentColor" />
      <path d="m11.5 19 4.2 4.2 9-9" fill="none" stroke="#fffdf8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.7" />
    </svg>
  );
}

function Result({ result }) {
  if (!result) return null;

  return (
    <section className={`result result--${result.labelKey}`} aria-live="polite">
      <div className="result-heading">
        <span className="result-kicker">YOUR CHECK</span>
        <span className={`risk-pill risk-pill--${result.labelKey}`}>{result.label}</span>
      </div>
      <h2>{result.headline}</h2>
      {result.cues.length > 0 ? (
        <div className="cues-block">
          <p className="section-label">What we noticed</p>
          <ul className="cue-list">
            {result.cues.map((cue) => (
              <li key={cue.label}>
                <span className="cue-dot" />
                <span>{cue.label}: <q>{cue.match}</q></span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="no-cues">No common scam signals spotted. Stay cautious with unexpected messages.</p>
      )}
      <div className="next-step">
        <span className="next-step-icon" aria-hidden="true">→</span>
        <div>
          <p className="section-label">A safe next step</p>
          <p>{result.nextStep}</p>
        </div>
      </div>
      <p className="disclaimer">This is an estimate, not a bank verification.</p>
    </section>
  );
}

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function checkMessage(event) {
    event.preventDefault();
    if (!message.trim()) {
      setError("Paste a message first, then check it.");
      setResult(null);
      return;
    }
    setError("");
    setResult(classifyMessage(message));
  }

  function clearMessage() {
    setMessage("");
    setResult(null);
    setError("");
  }

  function useSample() {
    setMessage(demoMessages[0].text);
    setResult(null);
    setError("");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="KYC Pause home" onClick={(event) => event.preventDefault()}>
          <ShieldMark />
          <span>KYC<span className="brand-light"> PAUSE</span></span>
        </a>
        <span className="local-badge"><span /> Runs on this device</span>
      </header>

      <main>
        <section className="intro">
          <p className="eyebrow"><span /> STAGE 1 <span className="eyebrow-divider">/</span> THE APPROACH</p>
          <h1>A pause can<br />protect your <em>money.</em></h1>
          <p className="intro-copy">Got a bank KYC text that feels off? Check it here before you tap, reply, or share anything.</p>
        </section>

        <section className="checker-card" aria-labelledby="checker-title">
          <div className="card-title-row">
            <div className="card-title-icon"><span>01</span></div>
            <div>
              <p className="section-label">MESSAGE CHECK</p>
              <h2 id="checker-title">What did the SMS say?</h2>
            </div>
          </div>
          <form onSubmit={checkMessage}>
            <label className="visually-hidden" htmlFor="sms-message">Paste the SMS message</label>
            <textarea
              id="sms-message"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (error) setError("");
              }}
              placeholder="Paste the message here…"
              rows="5"
              maxLength="2000"
              spellCheck="false"
            />
            <div className="input-meta">
              <span>Only checked here. Never sent or saved.</span>
              <span>{message.length}/2000</span>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-actions">
              <button className="button button-primary" type="submit">
                Check message <span aria-hidden="true">↗</span>
              </button>
              <button className="button button-text" type="button" onClick={useSample}>Try a fictional sample</button>
              <button className="button button-clear" type="button" onClick={clearMessage} disabled={!message && !result}>Clear</button>
            </div>
          </form>
          <Result result={result} />
        </section>

        <section className="examples" aria-labelledby="examples-title">
          <div className="examples-heading">
            <div>
              <p className="section-label">A QUICK LOOK</p>
              <h2 id="examples-title">Three messages. Three checks.</h2>
            </div>
            <span className="model-tag"><span /> MODEL PREVIEW</span>
          </div>
          <p className="examples-intro">These fictional examples show the model’s actual predictions. Links are displayed as plain text.</p>
          <div className="example-grid">
            {demoMessages.map((example) => {
              const prediction = classifyMessage(example.text);
              return (
                <article className="example-card" key={example.id}>
                  <div className="example-meta">
                    <span className="example-type">{example.type}</span>
                    <span className={`mini-pill mini-pill--${prediction.labelKey}`}>{prediction.label}</span>
                  </div>
                  <p className="example-message">{example.text}</p>
                  <p className="example-hint">{example.hint}</p>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <footer>
        <span>KYC PAUSE <span className="footer-dot">•</span> A safety-first demo</span>
        <span>Fictional examples · No message leaves this device</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
