"use client";

import { useState } from "react";
import { ProductImage } from "../../product-image";

export default function Gallery({images, name}: {images: string[]; name: string}) {
  const [index, setIndex] = useState(0);
  return <div>
    <div className="detail-image"><ProductImage src={images[index]} name={name} sizes="(max-width: 840px) 92vw, 50vw" priority/></div>
    {images[index] && <a className="text-link zoom" href={images[index]} target="_blank" rel="noreferrer">Mở ảnh kích thước đầy đủ <span className="arrow" aria-hidden="true"/></a>}
    {images.length > 1 && <div className="thumbnails">{images.map((src, number) =>
      <button className="thumb" key={src} type="button" aria-pressed={index === number} aria-label={`Xem ảnh ${number + 1}`} onClick={() => setIndex(number)}>
        <ProductImage src={src} name="" sizes="76px"/>
      </button>)}</div>}
  </div>;
}
