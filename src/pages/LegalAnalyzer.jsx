import React, { useState } from "react";
import { analyzeLegal } from "../utils/api";
import ResultBox from "../components/ResultBox";
import styles from "./LegalAnalyzer.module.css";

const QUICK_QUESTIONS = [
  { label: "Luật BĐS 2023", q: "Luật Kinh doanh BĐS 2023 có điều khoản nào liên quan đến tokenization không? Việc phát hành token đại diện quyền sở hữu BĐS có được phép không?" },
  { label: "Sandbox FinTech", q: "Sandbox fintech của NHNN ảnh hưởng thế nào đến việc phát hành token bất động sản? Doanh nghiệp cần đáp ứng điều kiện gì để tham gia?" },
  { label: "Nhà đầu tư nước ngoài", q: "Người nước ngoài có thể mua token đại diện quyền sở hữu BĐS tại Việt Nam không? Các hạn chế pháp lý cụ thể là gì?" },
  { label: "Thuế token BĐS", q: "Nghĩa vụ thuế khi phát hành, giao dịch và nhận lợi tức từ token bất động sản tại Việt Nam là gì?" },
  { label: "Smart Contract hợp lệ", q: "Hợp đồng thông minh (smart contract) có giá trị pháp lý tại Việt Nam không? Cần bổ sung gì để được công nhận?" },
  { label: "AML/KYC yêu cầu", q: "Yêu cầu AML (chống rửa tiền) và KYC cho các nền tảng tokenization BĐS tại Việt Nam theo Luật PCRT 2022?" },
];

export default function LegalAnalyzer() {
  const [query, setQuery]   = useState("");
  const [area, setArea]     = useState("quyền sở hữu BĐS");
  const [depth, setDepth]   = useState("chi tiết chuyên sâu");
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState("");

  const handleAnalyze = async () => {
    if (!query.trim()) { setError("Vui lòng nhập câu hỏi pháp lý."); return; }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const { data } = await analyzeLegal({ query, legalArea: area, analysisDepth: depth });
      setResult(data.analysis);
    } catch {
      setError("Không thể kết nối server. Hãy kiểm tra backend đang chạy.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h2 className={styles.pageTitle}>Legal & Regulatory Analyzer</h2>
        <p className={styles.pageDesc}>
          Phân tích khung pháp lý Việt Nam cho tokenization bất động sản
        </p>
      </div>

      <div className={styles.chips}>
        {QUICK_QUESTIONS.map((item) => (
          <button
            key={item.label}
            className={styles.chip}
            onClick={() => setQuery(item.q)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.formGroup}>
          <label>Câu hỏi / Kịch bản pháp lý</label>
          <textarea
            rows={5}
            placeholder="VD: Một công ty muốn phát hành token đại diện quyền sở hữu căn hộ tại TP.HCM cho nhà đầu tư nước ngoài. Những quy định nào cần tuân thủ?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Lĩnh vực pháp lý</label>
            <select value={area} onChange={(e) => setArea(e.target.value)}>
              {["quyền sở hữu BĐS","chứng khoán & phát hành token","thuế & tài chính","nhà đầu tư nước ngoài","hợp đồng thông minh","AML/KYC"].map(v=>(
                <option key={v} value={v}>{v.charAt(0).toUpperCase()+v.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Mức độ phân tích</label>
            <select value={depth} onChange={(e) => setDepth(e.target.value)}>
              {["tổng quan nhanh","chi tiết chuyên sâu","so sánh quốc tế"].map(v=>(
                <option key={v} value={v}>{v.charAt(0).toUpperCase()+v.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <button className={styles.btn} onClick={handleAnalyze} disabled={loading}>
          {loading ? <span className={styles.spinner} /> : "⚖"}
          {loading ? "Đang phân tích pháp lý..." : "Phân tích pháp lý với AI"}
        </button>
      </div>

      <ResultBox
        title="Phân tích pháp lý"
        icon="⚖"
        content={result}
        isLoading={loading}
      />
    </div>
  );
}
