"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    ctKageBaslat?: () => void;
    ctKageDurdur?: () => void;
  }
}

/**
 * Ana sayfa betiğini (public/kage-seo/kage-seo.js) her açılışta başlatır.
 * Tam yüklemede betik kendisi başlar ve bu çağrı etkisizdir. Site içi geçişte (/gizlilik ya da 404 → /) React'in
 * eklediği <script> çalışmaz; betik daha önce yüklendiyse yeniden başlatılır, yüklenmediyse eklenir.
 */
export default function KageBaslat() {
  useEffect(() => {
    const durdur = () => window.ctKageDurdur?.();
    if (window.ctKageBaslat) {
      window.ctKageBaslat();
    } else if (document.readyState === "complete") {
      const betik = document.createElement("script");
      betik.src = "/kage-seo/kage-seo.js";
      document.body.appendChild(betik);
    } // else ilk yükleme: defer betik kendisi başlar
    return durdur;
  }, []);
  return null;
}
