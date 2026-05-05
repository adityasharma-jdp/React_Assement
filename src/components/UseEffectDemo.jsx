// ============================================================
// useEffect DEMO
// useEffect runs side-effects after render.
// Controlled by the dependency array [].
// ============================================================

import { useState, useEffect } from "react";

// --- Example 1: No deps → runs after every render ---
function RenderCounter() {
  const [count, setCount] = useState(0);
  const [renderLog, setRenderLog] = useState([]);

  useEffect(() => {
    // Runs after EVERY render (no dependency array)
    setRenderLog((prev) => [
      ...prev.slice(-4),
      `Render #${prev.length + 1} — count is ${count}`,
    ]);
  }); // ← no array

  return (
    <div className="hook-example">
      <h4>No Deps — Runs After Every Render</h4>
      <div className="counter-display small">{count}</div>
      <button className="counter-btn plus" onClick={() => setCount((c) => c + 1)}>
        Click Me
      </button>
      <div className="log-box">
        {renderLog.map((log, i) => (
          <div key={i} className="log-entry">
            {log}
          </div>
        ))}
      </div>
      <p className="hint"><code>useEffect(() =&gt; {"{ ... }"})</code></p>
    </div>
  );
}

// --- Example 2: [] → runs once on mount (like componentDidMount) ---
function MountTimer() {
  const [mountTime] = useState(() => new Date().toLocaleTimeString());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    // Runs only once when component mounts
    const interval = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(interval); // cleanup on unmount
  }, []); // ← empty array

  return (
    <div className="hook-example">
      <h4>Empty Deps [] — Runs Once on Mount</h4>
      <div className="timer-display">
        <span className="timer-big">{elapsed}s</span>
        <span className="timer-label">since mount</span>
      </div>
      <p className="mount-time">Component mounted at: <strong>{mountTime}</strong></p>
      <p className="hint"><code>useEffect(() =&gt; {"{ ... }"}, [])</code></p>
    </div>
  );
}

// --- Example 3: [dep] → runs when dep changes ---
function TitleUpdater() {
  const [username, setUsername] = useState("Guest");
  const [effectLog, setEffectLog] = useState(["Initial: title set to Guest"]);

  useEffect(() => {
    // Runs whenever `username` changes
    document.title = `👤 ${username} — React Demo`;
    setEffectLog((prev) => [
      ...prev.slice(-3),
      `Effect ran: title → "👤 ${username}"`,
    ]);
  }, [username]); // ← watches username

  const names = ["Guest", "Arjun", "Priya", "Rohan", "Meera"];

  return (
    <div className="hook-example">
      <h4>[username] Dep — Runs When username Changes</h4>
      <div className="name-chips">
        {names.map((n) => (
          <button
            key={n}
            className={`name-chip ${username === n ? "active" : ""}`}
            onClick={() => setUsername(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="log-box">
        {effectLog.map((log, i) => (
          <div key={i} className="log-entry">
            {log}
          </div>
        ))}
      </div>
      <p className="hint"><code>useEffect(() =&gt; {"{ ... }"}, [username])</code></p>
    </div>
  );
}

export default function UseEffectDemo() {
  return (
    <div className="demo-container">
      <div className="concept-header">
        <span className="concept-badge">⚡ useEffect</span>
        <h2>Running Side Effects After Render</h2>
        <p className="concept-desc">
          <code>useEffect</code> handles anything outside React's render cycle —
          API calls, timers, subscriptions, and DOM updates. The{" "}
          <strong>dependency array</strong> controls when it runs.
        </p>
      </div>

      <div className="code-hint">
        <pre>{`// 1. No array → after every render
useEffect(() => { ... });

// 2. Empty array → once on mount
useEffect(() => {
  // start timer, fetch data...
  return () => { /* cleanup */ };
}, []);

// 3. With deps → when value changes
useEffect(() => {
  document.title = username;
}, [username]);`}</pre>
      </div>

      <div className="dep-table">
        <div className="dep-row header-row">
          <span>Dependency Array</span>
          <span>Runs When?</span>
        </div>
        {[
          ["useEffect(() => { })", "After every render"],
          ["useEffect(() => { }, [])", "Once — on mount only"],
          ["useEffect(() => { }, [val])", "When val changes"],
        ].map(([code, desc]) => (
          <div className="dep-row" key={code}>
            <code>{code}</code>
            <span>{desc}</span>
          </div>
        ))}
      </div>

      <div className="hooks-grid">
        <RenderCounter />
        <MountTimer />
        <TitleUpdater />
      </div>
    </div>
  );
}
