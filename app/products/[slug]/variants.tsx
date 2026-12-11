"use client";

import { useState } from "react";

export default function Variants({variants}: {variants: {id: string; name: string; sku: string}[]}) {
  const [selected, setSelected] = useState(variants[0].id);
  const variant = variants.find(({id}) => id === selected);
  return <div className="variants">
    <label htmlFor="variant">Phiên bản</label>
    <select id="variant" value={selected} onChange={(event) => setSelected(event.target.value)}>
      {variants.map(({id, name, sku}) => <option key={id} value={id}>{name || sku}</option>)}
    </select>
    <div aria-live="polite">Mã phân loại {selected}{variant?.sku && ` · SKU ${variant.sku}`}</div>
  </div>;
}
