// ============================================================
// useState DEMO
// useState is the Hook that gives functional components state.
// Returns [currentValue, setterFunction].
// ============================================================

import { useState } from "react";

// --- Example 1: Number state ---
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="hook-example">
      <h4>Number State — Counter</h4>
      <div className="counter-display">{count}</div>
      <div className="counter-btns">
        <button onClick={() => setCount((c) => c - 1)} className="counter-btn minus">−</button>
        <button onClick={() => setCount(0)} className="counter-btn reset">Reset</button>
        <button onClick={() => setCount((c) => c + 1)} className="counter-btn plus">+</button>
      </div>
      <p className="hint">State: <code>count = {count}</code></p>
    </div>
  );
}

// --- Example 2: String state ---
function NameForm() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="hook-example">
      <h4>String State — Input Field</h4>
      {submitted ? (
        <div className="submitted-msg">
          👋 Hello, <strong>{name}</strong>!
          <button className="link-btn" onClick={() => { setSubmitted(false); setName(""); }}>Reset</button>
        </div>
      ) : (
        <>
          <input
            className="text-input"
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            className="submit-btn"
            disabled={!name.trim()}
            onClick={() => setSubmitted(true)}
          >
            Submit
          </button>
        </>
      )}
      <p className="hint">State: <code>name = "{name}"</code></p>
    </div>
  );
}

// --- Example 3: Object state ---
function ThemeBuilder() {
  const [theme, setTheme] = useState({
    bg: "#1a1a2e",
    text: "#e0e0e0",
    accent: "#e94560",
  });

  const update = (key, value) =>
    setTheme((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="hook-example">
      <h4>Object State — Theme Picker</h4>
      <div
        className="theme-preview"
        style={{ background: theme.bg, color: theme.text, borderColor: theme.accent }}
      >
        <span style={{ color: theme.accent }}>●</span> Preview Card
      </div>
      <div className="color-pickers">
        {[["bg", "Background"], ["text", "Text"], ["accent", "Accent"]].map(
          ([key, label]) => (
            <label key={key} className="color-label">
              {label}
              <input
                type="color"
                value={theme[key]}
                onChange={(e) => update(key, e.target.value)}
              />
            </label>
          )
        )}
      </div>
      <p className="hint">
        State: <code>{`{ bg: "${theme.bg}", text: "${theme.text}", accent: "${theme.accent}" }`}</code>
      </p>
    </div>
  );
}

export default function UseStateDemo() {
  return (
    <div className="demo-container">
      <div className="concept-header">
        <span className="concept-badge">🪝 useState</span>
        <h2>The Hook That Adds State to Functional Components</h2>
        <p className="concept-desc">
          <code>useState(initialValue)</code> returns an array with two items:
          the current value and a setter function. Call the setter to update
          state and trigger a re-render.
        </p>
      </div>

      <div className="code-hint">
        <pre>{`import { useState } from "react";

const [count, setCount] = useState(0);   // Number
const [name,  setName]  = useState("");  // String
const [theme, setTheme] = useState({});  // Object
const [list,  setList]  = useState([]);  // Array

// Update state:
setCount(count + 1);
setCount(prev => prev + 1); // ← safer functional form`}</pre>
      </div>

      <div className="hooks-grid">
        <Counter />
        <NameForm />
        <ThemeBuilder />
      </div>
    </div>
  );
}
