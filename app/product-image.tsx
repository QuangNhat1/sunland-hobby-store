"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductImage({src, name, sizes, priority = false}: {src?: string; name: string; sizes: string; priority?: boolean}) {
  const [failed, setFailed] = useState<string>();
  if (!src || src === failed) {
    return <span className="no-image">{src ? "Ảnh chưa tải được" : "Chưa có ảnh"}</span>;
  }
  return <Image src={src} alt={name} fill sizes={sizes} priority={priority}
    unoptimized={src.startsWith("https://")} onError={() => setFailed(src)}/>;
}
