// ============================================================
// STATE DEMO
// State is data owned by a component that can change over time.
// When state changes, React re-renders the component.
// ============================================================

import { useState } from "react";

// A simple toggle — the component "remembers" whether it's on or off
function LightSwitch() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className={`light-box ${isOn ? "light-on" : "light-dark"}`}>
      <div className="bulb">{isOn ? "💡" : "🌑"}</div>
      <p className="light-label">{isOn ? "Light is ON" : "Light is OFF"}</p>
      <button
        className={`toggle-btn ${isOn ? "btn-off" : "btn-on"}`}
        onClick={() => setIsOn(!isOn)}
      >
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}

// A shopping cart — state holds a list of items
const PRODUCTS = [
  { id: 1, name: "Laptop", price: 55000, emoji: "💻" },
  { id: 2, name: "Phone", price: 18000, emoji: "📱" },
  { id: 3, name: "Headphones", price: 4500, emoji: "🎧" },
  { id: 4, name: "Tablet", price: 32000, emoji: "📟" },
];

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="cart-demo">
      <div className="product-list">
        <h4>🛒 Products</h4>
        {PRODUCTS.map((p) => (
          <div key={p.id} className="product-row">
            <span>
              {p.emoji} {p.name}
            </span>
            <span className="price">₹{p.price.toLocaleString()}</span>
            <button className="add-btn" onClick={() => addToCart(p)}>
              + Add
            </button>
          </div>
        ))}
      </div>
      <div className="cart-panel">
        <h4>🧺 Cart ({cart.length} items)</h4>
        {cart.length === 0 ? (
          <p className="empty-cart">Cart is empty</p>
        ) : (
          <>
            {cart.map((i) => (
              <div key={i.id} className="cart-row">
                <span>
                  {i.emoji} {i.name} ×{i.qty}
                </span>
                <span>₹{(i.price * i.qty).toLocaleString()}</span>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(i.id)}
                >
                  ✕
                </button>
              </div>
            ))}
            <div className="cart-total">Total: ₹{total.toLocaleString()}</div>
          </>
        )}
      </div>
    </div>
  );
}

export default function StateDemo() {
  return (
    <div className="demo-container">
      <div className="concept-header">
        <span className="concept-badge">🔄 State</span>
        <h2>Data That Lives Inside a Component</h2>
        <p className="concept-desc">
          State is the component's own memory. Unlike props, a component{" "}
          <strong>can and does</strong> change its own state. Every change
          triggers a re-render.
        </p>
      </div>

      <div className="code-hint">
        <pre>{`// State lives inside the component
const [isOn, setIsOn] = useState(false);

// Update state → React re-renders
<button onClick={() => setIsOn(!isOn)}>Toggle</button>`}</pre>
      </div>

      <div className="state-examples">
        <div className="example-block">
          <h4 className="example-title">Example 1 — Boolean State (Toggle)</h4>
          <LightSwitch />
        </div>
        <div className="example-block">
          <h4 className="example-title">Example 2 — Array State (Cart)</h4>
          <ShoppingCart />
        </div>
      </div>
    </div>
  );
}
