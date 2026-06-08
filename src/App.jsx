import React, { useState } from "react";
import Header from "./components/Header";
import TokenSimulator from "./pages/TokenSimulator";
import LegalAnalyzer from "./pages/LegalAnalyzer";
import ChatPage from "./pages/ChatPage";
import styles from "./App.module.css";

const TABS = [
  { id: "simulator", label: "Token Simulator", icon: "⬡" },
  { id: "legal",     label: "Legal Analyzer",  icon: "⚖" },
  { id: "chat",      label: "AI Chat",          icon: "◈" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("simulator");

  return (
    <div className={styles.app}>
      <Header />

      <nav className={styles.tabs}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className={styles.tabIcon}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      <main className={styles.main}>
        {activeTab === "simulator" && <TokenSimulator />}
        {activeTab === "legal"     && <LegalAnalyzer />}
        {activeTab === "chat"      && <ChatPage />}
      </main>

      <footer className={styles.footer}>
        <span>VietToken AI · Real Estate Tokenization Agent · Vietnam</span>
        <span>Powered by Claude AI (Anthropic)</span>
      </footer>
    </div>
  );
}
