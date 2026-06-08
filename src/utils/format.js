/**
 * Format a number in VND, collapsing large values.
 * @param {number} vnd  — amount in VNĐ (not billions)
 */
export function fmtVND(vnd) {
  if (vnd >= 1e12) return (vnd / 1e12).toFixed(2) + " nghìn tỷ";
  if (vnd >= 1e9)  return (vnd / 1e9).toFixed(2)  + " tỷ";
  if (vnd >= 1e6)  return (vnd / 1e6).toFixed(2)  + " triệu";
  return vnd.toLocaleString("vi-VN") + " đ";
}

/**
 * Format billions of VND
 */
export function fmtBillion(b) {
  if (b >= 1000) return (b / 1000).toFixed(1) + " nghìn tỷ VNĐ";
  return b.toFixed(1) + " tỷ VNĐ";
}

/**
 * Format a plain VNĐ integer with locale separator
 */
export function fmtDong(n) {
  return Math.round(n).toLocaleString("vi-VN") + " đ";
}
