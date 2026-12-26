"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  OLCUM_VAR,
  etiketiYukle,
  iletisimOlayi,
  kararAboneOl,
  kararAnlik,
  kararYaz,
  rizayiGeriCek,
  tercihiSifirla,
  type Karar,
} from "./olcum";

// Sunucuda ve hidrasyon sırasında karar bilinmez → bant hiç çizilmez (hidrasyon uyuşmazlığı yok)
const SUNUCU = "sunucu" as const;
const sunucuAnlik = () => SUNUCU;

/**
 * Çerez onay bandı — ölçüm kimliği yoksa hiç görünmez (bkz. olcum.ts).
 * "Reddet" ve "Kabul et" aynı boyut ve aynı görünüşte: ret, kabul kadar kolay olmalı.
 * Kabul edilince iletişim tıklamaları (wa.me / tel: / mailto:) tek bir belge dinleyicisiyle
 * sayılır — ana sayfa üretilmiş HTML olduğu için bağlantılara tek tek dokunulmaz.
 */
export default function CerezOnayi() {
  const karar: Karar | null | typeof SUNUCU = useSyncExternalStore(kararAboneOl, kararAnlik, sunucuAnlik);

  // 2026-12-25 S7: telefonda WhatsApp düğmesi "Kabul et"in üstüne biniyordu → kutu açıkken yüksekliği CSS'e yazılır
  const kutu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = kutu.current;
    if (!el) return;
    const kok = document.documentElement;
    const yaz = () => kok.style.setProperty("--cerez-yukseklik", `${el.offsetHeight}px`);
    yaz();
    kok.dataset.cerezAcik = "1";
    const izle = new ResizeObserver(yaz);
    izle.observe(el);
    return () => {
      izle.disconnect();
      delete kok.dataset.cerezAcik;
      kok.style.removeProperty("--cerez-yukseklik");
    };
  }, [karar]);

  useEffect(() => {
    // Kabul yoksa (ret, sıfırlama, süresi dolmuş; başka sekmede verilmiş olsa da) yüklü etikete bildirilir ve
    // önceki oturumdan kalan Google çerezleri silinir. Etiket yüklü değilse yalnız çerez temizliğidir.
    if (OLCUM_VAR && (karar === "red" || karar === null)) rizayiGeriCek();
  }, [karar]);

  useEffect(() => {
    if (!OLCUM_VAR || karar !== "kabul") return;
    etiketiYukle();
    const tikla = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) iletisimOlayi("whatsapp");
      else if (href.startsWith("tel:")) iletisimOlayi("telefon");
      else if (href.startsWith("mailto:")) iletisimOlayi("eposta");
    };
    // S1: ana sayfadaki form WhatsApp penceresini betikle açar, bağlantı tıklaması oluşmaz → ayrı olay (kage-seo.js)
    const form = () => iletisimOlayi("form");
    document.addEventListener("click", tikla, true);
    document.addEventListener("ct-iletisim", form);
    return () => {
      document.removeEventListener("click", tikla, true);
      document.removeEventListener("ct-iletisim", form);
    };
  }, [karar]);

  if (!OLCUM_VAR || karar !== null) return null;

  const sec = (k: Karar) => {
    const etiketYuklu = window.gtag !== undefined;
    kararYaz(k);
    if (k === "red" && etiketYuklu) {
      // yüklenmiş etiket sayfada kalır; onayı geri çekip çerezleri silmek ve sayfayı yenilemek tek temiz yol
      rizayiGeriCek();
      window.location.reload();
    }
  };

  const dugme =
    "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ege focus-visible:ring-offset-2";
  // Ana sayfanın üretilmiş kage-seo.css'i katmansız `button{background:none;color:inherit}` taşır ve
  // Tailwind'in katmanlı sınıflarını ezer → renk satır içi (kage-seo.css elle düzenlenmez)
  const dugmeRengi = { backgroundColor: "#023E8A", color: "#ffffff" };

  return (
    <div
      ref={kutu}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cerez-baslik"
      className="fixed inset-x-4 bottom-4 z-[60] sm:inset-x-auto sm:left-6 sm:max-w-md rounded-2xl bg-white p-5 text-[#1f2937] shadow-2xl ring-1 ring-black/10"
    >
      <p id="cerez-baslik" className="mb-2 text-base font-bold text-deniz">
        Çerez tercihiniz
      </p>
      <p className="mb-4 text-sm leading-relaxed">
        İzin verirseniz, sitenin nasıl kullanıldığını ve Google reklamlarımızın işe yarayıp
        yaramadığını ölçmek için Google çerezlerini kullanırız. Reddederseniz hiçbir ölçüm
        yapılmaz, site aynı şekilde çalışır.{" "}
        <a
          href="/gizlilik#cerezler"
          className="font-medium underline"
          style={{ color: "#0077A8", textDecoration: "underline" }}
        >
          Ayrıntılar
        </a>
      </p>
      <div className="flex gap-3">
        <button type="button" className={dugme} style={dugmeRengi} onClick={() => sec("red")}>
          Reddet
        </button>
        <button type="button" className={dugme} style={dugmeRengi} onClick={() => sec("kabul")}>
          Kabul et
        </button>
      </div>
    </div>
  );
}

/** /gizlilik sayfasında: verilen rızayı geri almak ya da tercihi değiştirmek için. */
export function CerezTercihDugmesi() {
  if (!OLCUM_VAR) return null;
  return (
    <button
      type="button"
      onClick={tercihiSifirla}
      className="rounded-lg border border-deniz px-4 py-2 text-sm font-semibold text-deniz hover:bg-deniz hover:text-white"
    >
      Çerez tercihimi değiştir
    </button>
  );
}
