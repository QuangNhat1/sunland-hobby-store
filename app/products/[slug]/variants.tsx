"use client";

import {useEffect, useState} from "react";

type Props = {
  id: string; name: string; sku: string; messenger: string;
  variants: {id: string; name: string; sku: string}[];
};

export default function Variants({id, name, sku, variants, messenger}: Props) {
  const [selected, setSelected] = useState(variants[0]?.id);
  const [status, setStatus] = useState("");
  useEffect(() => {
    function readHash() {
      const match = variants.find(v => location.hash === "#variant-" + v.id);
      setSelected(match?.id ?? variants[0]?.id);
      setStatus("");
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [variants]);
  const variant = variants.find(v => v.id === selected);
  const message = [
    "Chào SunLand Hobby, mình muốn được tư vấn về " + name + " (mã " + id + ").",
    variant && "Phiên bản " + variant.name + " · Mã phân loại " + variant.id,
    (variant?.sku || sku) && "SKU " + (variant?.sku || sku),
  ].filter(Boolean).join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Đã sao chép. Hãy dán vào Messenger và nhấn gửi.");
    } catch {
      setStatus("Hãy chọn và sao chép nội dung trên để dán vào Messenger.");
    }
  }

  return <section className="advice">
    <h2>Hỏi shop về mẫu này</h2>
    {variant && <div className="variants">
      <label htmlFor="variant">Phiên bản</label>
      <select id="variant" value={selected} onChange={event => {
        setSelected(event.target.value);
        setStatus("");
        history.replaceState(history.state, "", "#variant-" + event.target.value);
      }}>
        {variants.map(v => <option key={v.id} value={v.id}>{v.name || v.sku || v.id}</option>)}
      </select>
    </div>}
    <p className="draft" aria-live="polite">{message}</p>
    <div className="actions">
      <button type="button" className="button outline" onClick={copy}>Sao chép lời nhắn</button>
      <a className="button" href={messenger} target="_blank" rel="noopener noreferrer">Mở Messenger ↗</a>
    </div>
    <p role="status">{status || "Sao chép lời nhắn rồi dán và gửi trong Messenger."}</p>
  </section>;
}
