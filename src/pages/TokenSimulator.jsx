import React, { useState } from "react";
import { analyzeToken } from "../utils/api";
import { fmtDong, fmtBillion } from "../utils/format";
import MetricCard from "../components/MetricCard";
import ResultBox from "../components/ResultBox";
import styles from "./TokenSimulator.module.css";

const DEFAULTS = {
  projectName: "Vinhomes Grand Park Q9",
  propertyType: "căn hộ chung cư",
  assetValueBillion: 500,
  tokenizationPercent: 30,
  totalSupply: 1000000,
  blockchain: "Ethereum (ERC-20)",
  yieldRate: 8,
  investorType: "nhà đầu tư cá nhân trong nước",
};

export default function TokenSimulator() {
  const [form, setForm] = useState(DEFAULTS);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const set = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const tokenizedVal = (form.assetValueBillion * form.tokenizationPercent) / 100;
  const pricePerToken = (tokenizedVal * 1e9) / form.totalSupply;
  const annualIncome = (pricePerToken * form.yieldRate) / 100;

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const { data } = await analyzeToken({
        ...form,
        assetValueBillion: Number(form.assetValueBillion),
        tokenizationPercent: Number(form.tokenizationPercent),
        totalSupply: Number(form.totalSupply),
        yieldRate: Number(form.yieldRate),
      });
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
        <h2 className={styles.pageTitle}>Token Issuance Simulator</h2>
        <p className={styles.pageDesc}>
          Nhập thông số dự án để AI phân tích cấu trúc phát hành token BĐS
        </p>
      </div>

      <div className={styles.grid}>
        {/* ── Form ── */}
        <div className={styles.formCard}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Tên dự án BĐS</label>
              <input value={form.projectName} onChange={set("projectName")} />
            </div>
            <div className={styles.formGroup}>
              <label>Loại BĐS</label>
              <select value={form.propertyType} onChange={set("propertyType")}>
                {["căn hộ chung cư","biệt thự","nhà phố thương mại","văn phòng cho thuê","khu công nghiệp","đất nền"].map(v=>(
                  <option key={v} value={v}>{v.charAt(0).toUpperCase()+v.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Tổng giá trị tài sản (tỷ VNĐ)</label>
              <input type="number" min="1" value={form.assetValueBillion} onChange={set("assetValueBillion")} />
            </div>
            <div className={styles.formGroup}>
              <label>Tỷ lệ token hóa (%)</label>
              <input type="number" min="1" max="100" value={form.tokenizationPercent} onChange={set("tokenizationPercent")} />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Tổng cung token</label>
              <input type="number" min="1000" value={form.totalSupply} onChange={set("totalSupply")} />
            </div>
            <div className={styles.formGroup}>
              <label>Blockchain</label>
              <select value={form.blockchain} onChange={set("blockchain")}>
                {["Ethereum (ERC-20)","Binance Smart Chain (BEP-20)","Polygon","Solana","Hyperledger Fabric (private)"].map(v=>(
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Lợi suất kỳ vọng (%/năm)</label>
              <input type="number" min="0" max="50" value={form.yieldRate} onChange={set("yieldRate")} />
            </div>
            <div className={styles.formGroup}>
              <label>Đối tượng nhà đầu tư</label>
              <select value={form.investorType} onChange={set("investorType")}>
                {["nhà đầu tư cá nhân trong nước","tổ chức trong nước","nhà đầu tư nước ngoài","cả trong và ngoài nước"].map(v=>(
                  <option key={v} value={v}>{v.charAt(0).toUpperCase()+v.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button className={styles.btn} onClick={handleSubmit} disabled={loading}>
            {loading ? <span className={styles.spinner} /> : "⬡"}
            {loading ? "Đang phân tích..." : "Phân tích với AI"}
          </button>
        </div>

        {/* ── Live metrics ── */}
        <div className={styles.metrics}>
          <p className={styles.metricsLabel}>Tính toán realtime</p>
          <div className={styles.metricsGrid}>
            <MetricCard label="Giá trị token hóa" value={fmtBillion(tokenizedVal)} color="blue" />
            <MetricCard label="Giá mỗi token" value={fmtDong(pricePerToken)} color="green" />
            <MetricCard label="Thu nhập/token/năm" value={fmtDong(annualIncome)} color="amber" />
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryRow}>
              <span>Tổng cung</span>
              <span>{Number(form.totalSupply).toLocaleString("vi-VN")} tokens</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Blockchain</span>
              <span>{form.blockchain}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Lợi suất</span>
              <span>{form.yieldRate}% / năm</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Loại BĐS</span>
              <span>{form.propertyType}</span>
            </div>
          </div>
        </div>
      </div>

      <ResultBox
        title="Kết quả phân tích AI"
        icon="◈"
        content={result}
        isLoading={loading}
      />
    </div>
  );
}
