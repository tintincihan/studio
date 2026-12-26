/**
 * Google ölçümü (GA4 + Google Ads) — YALNIZ ziyaretçinin açık rızasıyla.
 *
 * 2026-11-04 (kullanıcı: "Ads yapacağız, ölçümü ekle, gizlilik metnini düzelt"):
 * - GA4 mülkü 2026-11-04 açıldı (firma hesabı, Search Console'la aynı); veri saklama 14 ay. Ölçüm
 *   kimliği gizli değildir (her sayfanın kaynağında görünür) → varsayılan olarak burada;
 *   NEXT_PUBLIC_GA_ID verilirse onu ezer. Hesap ayrıntısı depo dışında (Abdulzahir/HESAPLAR_VE_KAYITLAR.md).
 * - Google Ads kimliği (AW-…) hesap açılınca NEXT_PUBLIC_GOOGLE_ADS_ID ile gelir.
 *   İkisi de boşsa ölçüm YOK: onay bandı görünmez, çerez yazılmaz, Google'a istek gitmez.
 *   Vercel'de ortam değişkeni değişince yeniden derleme gerekir (NEXT_PUBLIC_ derlemeye gömülür).
 * - Onay verilmeden gtag.js HİÇ yüklenmez ("temel" onay kipi). Gelişmiş kip (onaysız
 *   çerezsiz ping) bilerek seçilmedi: onay öncesi IP'li istek KVKK açık rızasından önce işleme olur.
 * - Reklam kişiselleştirme ve Google sinyalleri KAPALI (ad_personalization denied,
 *   allow_google_signals false). Yeniden pazarlama istenirse önce /gizlilik metni değişir.
 * - Tercih tarayıcıda localStorage'da (kişisel veri değil, zorunlu); 365 günde bir yeniden sorulur.
 *
 * ⚠️ Yeni bir Google ürünü/alan adı eklenirse next.config.ts CSP'si ve /gizlilik birlikte güncellenir.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-YY5EBD49E0";
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const OLCUM_VAR = Boolean(GA_ID || ADS_ID);

export type Karar = "kabul" | "red";

const ANAHTAR = "ct-cerez-tercihi";
const GECERLILIK_MS = 365 * 24 * 60 * 60 * 1000;
export const AC_OLAYI = "ct-cerez-ac";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function kararOku(): Karar | null {
  try {
    const ham = window.localStorage.getItem(ANAHTAR);
    if (!ham) return null;
    const { karar, zaman } = JSON.parse(ham) as { karar?: string; zaman?: number };
    if (karar !== "kabul" && karar !== "red") return null;
    if (typeof zaman !== "number" || Date.now() - zaman > GECERLILIK_MS) return null;
    return karar;
  } catch {
    // gizli pencere / engellenmiş depolama: karar yok sayılır, bant yeniden sorar
    return null;
  }
}

// Depolama engelliyse karar yalnız bu sayfa açıkken geçerli kalsın (bant her tıklamada geri gelmesin)
let bellekteKarar: Karar | null = null;

/** useSyncExternalStore anlık görüntüsü: depodaki karar, yoksa bu sayfada verilen karar. */
export function kararAnlik(): Karar | null {
  return kararOku() ?? bellekteKarar;
}

/**
 * Karar değişince (bu sekme: AC_OLAYI · başka sekme: storage) bildirilir.
 * 2026-12-27: başka sekmede karar değişince bu sekmenin bellekteki kararı da düşer; yoksa tercih orada
 * sıfırlandığında (kayıt silinir) kabulü veren sekme eski "kabul"e dönüp ölçmeye devam ediyordu.
 */
export function kararAboneOl(bildir: () => void) {
  const depo = (e: StorageEvent) => {
    if (e.key !== ANAHTAR && e.key !== null) return; // null = localStorage.clear()
    bellekteKarar = null;
    bildir();
  };
  window.addEventListener(AC_OLAYI, bildir);
  window.addEventListener("storage", depo);
  return () => {
    window.removeEventListener(AC_OLAYI, bildir);
    window.removeEventListener("storage", depo);
  };
}

export function kararYaz(karar: Karar) {
  bellekteKarar = karar;
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify({ karar, zaman: Date.now() }));
  } catch {
    // depolanamazsa bellekteKarar kullanılır
  }
  window.dispatchEvent(new Event(AC_OLAYI));
}

/** Ziyaretçi tercihini değiştirmek istediğinde: kayıt silinir, Google çerezleri temizlenir, bant yeniden açılır. */
export function tercihiSifirla() {
  bellekteKarar = null;
  try {
    window.localStorage.removeItem(ANAHTAR);
  } catch {
    // depolama yoksa silinecek kayıt da yok
  }
  rizayiGeriCek();
  window.dispatchEvent(new Event(AC_OLAYI));
}

/**
 * Rıza geri alınınca: önce yüklü etikete "onay yok" denir (yoksa sayfa kapanırken _ga_<kimlik>'i
 * yeniden yazar — 2026-11-04 tarayıcı sınamasında yakalandı), sonra çerezler silinir.
 * Yüklü etiket "onay yok" hâlinde çerezsiz ping atmayı sürdürebilir → GA'nın kendi kapatma anahtarı da konur.
 */
export function rizayiGeriCek() {
  gaKapat(true);
  window.gtag?.("consent", "update", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  googleCerezleriniSil();
}

/** Google'ın belgelediği `window["ga-disable-<kimlik>"]` anahtarı: true iken o mülke hiçbir istek gitmez. */
function gaKapat(kapali: boolean) {
  if (GA_ID) (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = kapali;
}

/** _ga, _ga_<kimlik>, _gcl_* çerezlerini her alan adı biçiminde siler (rıza geri alınınca). */
export function googleCerezleriniSil() {
  const adlar = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((ad) => ad === "_ga" || ad.startsWith("_ga_") || ad.startsWith("_gcl_"));
  const host = window.location.hostname;
  const alanlar = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const ad of adlar) {
    for (const alan of alanlar) {
      document.cookie = `${ad}=; Max-Age=0; path=/${alan ? `; domain=${alan}` : ""}`;
    }
  }
}

let yuklendi = false;

const ONAY_VAR = {
  analytics_storage: "granted",
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "denied",
};

/** Onaydan SONRA çağrılır; gtag.js'i bir kez yükler. Zaten yüklüyse (geri alıp yeniden kabul) onayı tazeler. */
export function etiketiYukle() {
  if (!OLCUM_VAR) return;
  gaKapat(false);
  if (yuklendi) {
    window.gtag?.("consent", "update", ONAY_VAR);
    return;
  }
  yuklendi = true;

  window.dataLayer = window.dataLayer || [];
  // gtag.js `arguments` nesnesini bekler; dizi verilirse komutlar işlenmez
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", ONAY_VAR);
  window.gtag("js", new Date());
  if (GA_ID) {
    window.gtag("config", GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  }
  if (ADS_ID) {
    window.gtag("config", ADS_ID, { allow_ad_personalization_signals: false });
  }

  const betik = document.createElement("script");
  betik.async = true;
  betik.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID || ADS_ID)}`;
  document.head.appendChild(betik);
}

export type IletisimYolu = "whatsapp" | "telefon" | "eposta" | "form";

/**
 * İletişime geçme = dönüşüm. GA4'te `generate_lead` (önerilen olay) olarak gider;
 * Google Ads'e GA4 "temel olay" içe aktarılarak dönüşüm sayılır.
 * Onay yoksa ya da geri alındıysa (başka sekmede bile) hiçbir şey gönderilmez.
 */
export function iletisimOlayi(yol: IletisimYolu) {
  if (kararAnlik() !== "kabul") return;
  window.gtag?.("event", "generate_lead", { iletisim_yolu: yol });
}
