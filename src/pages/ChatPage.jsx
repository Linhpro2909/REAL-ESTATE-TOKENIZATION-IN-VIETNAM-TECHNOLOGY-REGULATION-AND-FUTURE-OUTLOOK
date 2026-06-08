import React, { useState, useRef, useEffect } from "react";
import { sendChatMessage } from "../utils/api";
import styles from "./ChatPage.module.css";

const STARTER_CHIPS = [
  "Real estate tokenization là gì và hoạt động thế nào?",
  "So sánh tokenization BĐS Việt Nam với Singapore và Thái Lan",
  "Rủi ro khi đầu tư token BĐS tại Việt Nam là gì?",
  "Tương lai thị trường tokenization BĐS Việt Nam đến 2030",
  "ERC-20 vs ERC-3643 token standards cho BĐS?",
  "Fractional ownership token hoạt động thế nào?",
];

const BOT_INTRO = {
  role: "assistant",
  content:
    "Xin chào! Tôi là VietToken AI — chuyên gia về Real Estate Tokenization tại Việt Nam 🇻🇳\n\nTôi có thể giúp bạn:\n• Hiểu công nghệ blockchain trong BĐS\n• Phân tích khung pháp lý và quy định\n• Đánh giá cơ hội đầu tư và rủi ro\n• So sánh với thị trường quốc tế\n\nHãy đặt câu hỏi hoặc chọn chủ đề bên dưới!",
};

export default function ChatPage() {
  const [messages, setMessages] = useState([BOT_INTRO]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMsg = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput("");

    const userMsg = { role: "user", content: msg };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setLoading(true);

    // Only send real user/assistant messages to API
    const apiMsgs = updated.filter((m) => m.role !== "system");

    try {
      const { data } = await sendChatMessage(apiMsgs);
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Lỗi kết nối server. Hãy kiểm tra backend đang chạy và thử lại." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h2 className={styles.pageTitle}>AI Chat</h2>
        <button
          className={styles.clearBtn}
          onClick={() => setMessages([BOT_INTRO])}
        >
          Xóa lịch sử
        </button>
      </div>

      {/* Starter chips — only show when only intro message */}
      {messages.length <= 1 && (
        <div className={styles.chips}>
          {STARTER_CHIPS.map((q) => (
            <button key={q} className={styles.chip} onClick={() => sendMsg(q)}>
              {q}
            </button>
          ))}
        </div>
      )}

      <div className={styles.chatArea}>
        {messages.map((m, i) => (
          <div
            key={i}
            className={`${styles.msg} ${m.role === "user" ? styles.user : styles.bot}`}
          >
            {m.role === "assistant" && (
              <div className={styles.avatar}>AI</div>
            )}
            <div className={styles.bubble}>{m.content}</div>
          </div>
        ))}

        {loading && (
          <div className={`${styles.msg} ${styles.bot}`}>
            <div className={styles.avatar}>AI</div>
            <div className={`${styles.bubble} ${styles.typing}`}>
              <span /><span /><span />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className={styles.inputRow}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMsg()}
          placeholder="Đặt câu hỏi về tokenization BĐS Việt Nam..."
          disabled={loading}
        />
        <button
          className={styles.sendBtn}
          onClick={() => sendMsg()}
          disabled={loading || !input.trim()}
        >
          ➤
        </button>
      </div>
    </div>
  );
}
