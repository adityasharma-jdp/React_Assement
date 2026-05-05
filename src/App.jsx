import { useState, useEffect } from "react";
import PropsDemo from "./components/PropsDemo";
import StateDemo from "./components/StateDemo";
import UseStateDemo from "./components/UseStateDemo";
import UseEffectDemo from "./components/UseEffectDemo";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("props");

  const tabs = [
    { id: "props", label: "Props", emoji: "📦" },
    { id: "state", label: "State", emoji: "🔄" },
    { id: "usestate", label: "useState", emoji: "🪝" },
    { id: "useeffect", label: "useEffect", emoji: "⚡" },
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-text">React Concepts</span>
            <span className="logo-bracket">/&gt;</span>
          </div>
          <p className="subtitle">Props · State · useState · useEffect</p>
        </div>
      </header>

      <nav className="tab-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-emoji">{tab.emoji}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="main-content">
        {activeTab === "props" && <PropsDemo />}
        {activeTab === "state" && <StateDemo />}
        {activeTab === "usestate" && <UseStateDemo />}
        {activeTab === "useeffect" && <UseEffectDemo />}
      </main>
    </div>
  );
}
