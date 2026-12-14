import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CerezTercihDugmesi } from "@/components/CerezOnayi";

/**
 * KVKK Aydınlatma Metni — /gizlilik
 *
 * ⚠️ TEYİT GEREKLİ: Bu metin sitenin GERÇEK davranışına göre yazıldı. Hukuki
 * yeterliliği Abdulalim'e / bir hukukçuya teyit ettirilmeden "onaylanmış metin" sayılmaz.
 *
 * 2026-09-22: sitede analitik/çerez YOKTU (o günkü durum; kullanıcı kararı değildi).
 * 2026-11-04 (kullanıcı: "Ads yapacağız, ölçümü ekle, metni düzelt"): Google Analytics 4
 * + Google Ads ölçümü eklendi — YALNIZ onay bandında "Kabul et" denirse yüklenir
 * (src/components/olcum.ts, CerezOnayi.tsx). Reklam kişiselleştirme ve Google sinyalleri kapalı.
 * Yurt dışı aktarım cümlesi açık rızaya (KVKK md.9/6-a, risk bilgilendirmesiyle) dayanır;
 * Google'ın Kurul'a bildirilmiş standart sözleşmesi (md.9/4-c) varsa o yol daha sağlamdır → TEYİT.
 * GA4 mülkünde veri saklama süresi 14 ay seçilmelidir (metin bunu söylüyor).
 *
 * Metin değişirse önce siteyi yeniden denetle: yeni bir analitik, piksel, form
 * arka ucu veya çerez eklendiği anda bu sayfa YANLIŞ olur.
 */
export const metadata: Metadata = {
  title: "Gizlilik ve KVKK Aydınlatma Metni | Cihan Tintin",
  description:
    "Cihan Tintin İnşaat & Mühendislik olarak kişisel verilerinizi nasıl işlediğimize dair KVKK aydınlatma metni.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/gizlilik" },
  // 15.12: og:url kök düzenden "/" olarak geliyordu (kanonikle uyuşmuyordu) — Next openGraph'ı birleştirmez, alanlar tam yazılır
  openGraph: {
    title: "Gizlilik ve KVKK Aydınlatma Metni | Cihan Tintin",
    description: "Cihan Tintin İnşaat & Mühendislik olarak kişisel verilerinizi nasıl işlediğimize dair KVKK aydınlatma metni.",
    url: "https://cihantintin.com/gizlilik", siteName: "Cihan Tintin İnşaat & Mühendislik", locale: "tr_TR", type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cihan Tintin İnşaat & Mühendislik — Çanakkale" }],
  },
};

const guncelleme = "4 Kasım 2026";

function Madde({
  baslik,
  children,
}: {
  baslik: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-xl lg:text-2xl font-bold text-deniz mb-3">{baslik}</h2>
      <div className="text-metin-hafif leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function GizlilikPage() {
  return (
    <>
      <Navbar />
      <main className="bg-kumsal">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <p className="text-sm font-semibold text-[#A84B33] uppercase tracking-wide mb-3">
            Yasal Bilgilendirme
          </p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-deniz mb-3">
            Gizlilik ve KVKK Aydınlatma Metni
          </h1>
          <p className="text-metin-hafif mb-12">
            Son güncelleme: {guncelleme}
          </p>

          <Madde baslik="1. Veri Sorumlusu">
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;)
              uyarınca veri sorumlusu:
            </p>
            <div className="bg-white rounded-xl p-5 text-metin not-italic">
              <p className="font-semibold mb-1">
                CİHAN TİNTİN MİMARLIK MÜHENDİSLİK GAYRİMENKUL İNŞAAT SANAYİ VE
                TİCARET LİMİTED ŞİRKETİ
              </p>
              <p className="text-sm text-metin-hafif">
                İsmetpaşa Mah. İleri Sk. No:15/1 Merkez / Çanakkale
                <br />
                Çanakkale Vergi Dairesi · VKN: 6311332207
                <br />
                Telefon: 0286 212 68 78 · 0532 634 86 64
                <br />
                E-posta:{" "}
                <a
                  href="mailto:cihantintin@gmail.com"
                  className="text-ege font-medium hover:underline"
                >
                  cihantintin@gmail.com
                </a>
              </p>
            </div>
          </Madde>

          <Madde baslik="2. Hangi verileri işliyoruz?">
            <p>
              Sitemizi nasıl kullandığınızı ölçmek için Google çerezleri{" "}
              <strong className="text-metin">yalnızca sizin izninizle</strong>{" "}
              kullanılır. Siteye ilk girişinizde çıkan bantta &ldquo;Reddet&rdquo;i
              seçerseniz ya da hiçbir seçim yapmazsanız{" "}
              <strong className="text-metin">
                hiçbir analitik veya reklam takip kodu yüklenmez
              </strong>
              . Ayrıntılar aşağıdaki &ldquo;Çerezler ve ölçüm&rdquo; bölümündedir.
              Reklam amaçlı kişiselleştirme ve profilleme yapılmaz.
            </p>
            <p>
              İletişim formunu doldurduğunuzda girdiğiniz{" "}
              <strong className="text-metin">
                ad soyad, telefon numarası, görüşme konusu ve notunuz
              </strong>{" "}
              yalnızca kendi tarayıcınızda tutulur. &ldquo;Gönder&rdquo;e
              bastığınızda bu bilgiler hazır bir WhatsApp mesajına dönüştürülür ve
              WhatsApp penceresi açılır.{" "}
              <strong className="text-metin">
                Mesajı gönderme kararı ve eylemi size aittir
              </strong>
              ; siz göndermedikçe bize hiçbir veri ulaşmaz. Form verileri bu sitenin
              sunucusunda saklanmaz.
            </p>
          </Madde>

          <Madde baslik="3. Verileriniz nereye gidiyor?">
            <p>
              Mesajı gönderdiğinizde iletişim WhatsApp üzerinden kurulur; bu
              aşamada verileriniz WhatsApp&apos;ı işleten{" "}
              <strong className="text-metin">Meta Platforms</strong> altyapısından
              geçer ve WhatsApp&apos;ın kendi gizlilik politikasına tabi olur.
              Bize ulaşan mesaj, talebinizi karşılamak amacıyla firmamızın
              telefonunda saklanır.
            </p>
            <p>
              Sitenin barındırıldığı altyapı olan{" "}
              <strong className="text-metin">Vercel</strong>, teknik zorunluluk
              gereği standart sunucu kayıtları (IP adresi, tarayıcı bilgisi, istek
              zamanı) tutar. Bu kayıtlar pazarlama amacıyla kullanılmaz.
            </p>
            <p>
              Çerezlere izin verdiyseniz, ölçüm verileri{" "}
              <strong className="text-metin">Google</strong>&apos;a (Google
              Analytics ve Google Ads) iletilir.
            </p>
            <p>
              Kişisel verileriniz bunların dışında{" "}
              <strong className="text-metin">
                hiçbir üçüncü kişiye satılmaz, kiralanmaz veya devredilmez.
              </strong>
            </p>
          </Madde>

          <Madde baslik="4. İşleme amacı ve hukuki sebep">
            <p>
              Verileriniz yalnızca{" "}
              <strong className="text-metin">
                talebinize dönüş yapmak, görüşme ayarlamak ve hizmetimiz hakkında
                bilgi vermek
              </strong>{" "}
              amacıyla işlenir. Hukuki sebep, talebinizi bize kendi iradenizle
              iletmeniz ve sözleşme öncesi görüşmelerin yürütülmesidir.
            </p>
            <p>
              Bize ulaşan iletişim bilgileriniz, ilgili iş süreci sona erdikten
              sonra makul süre içinde silinir; yasal saklama yükümlülüğü bulunan
              hâller saklıdır.
            </p>
          </Madde>

          <section id="cerezler" className="mb-10 scroll-mt-24">
            <h2 className="text-xl lg:text-2xl font-bold text-deniz mb-3">
              5. Çerezler ve ölçüm
            </h2>
            <div className="text-metin-hafif leading-relaxed space-y-3">
              <p>
                <strong className="text-metin">Ne için?</strong> Hangi sayfaların
                okunduğunu, sitenin hangi cihazlarda açıldığını ve Google
                reklamlarımızdan gelen ziyaretçilerin bizimle iletişime geçip
                geçmediğini görmek için. Böylece reklamın işe yarayıp yaramadığını
                ölçeriz.
              </p>
              <p>
                <strong className="text-metin">Hangi veriler?</strong> Ziyaret
                ettiğiniz sayfalar, cihaz ve tarayıcı türü, yaklaşık konum (şehir
                düzeyinde), bir Google reklamına tıklayarak geldiyseniz reklam
                tıklama kimliği ve WhatsApp, telefon, e-posta ya da iletişim formu
                düğmelerine tıklayıp tıklamadığınız. Formda yazdığınız ad, telefon
                ve not Google&apos;a <strong className="text-metin">gönderilmez</strong>.
              </p>
              <p>
                <strong className="text-metin">Hangi çerezler?</strong>{" "}
                <code>_ga</code> ve <code>_ga_…</code> (Google Analytics,
                ziyaretçileri birbirinden ayırmak için, 2 yıl) ·{" "}
                <code>_gcl_au</code> ve <code>_gcl_aw</code> (Google Ads, reklam
                tıklamasını iletişimle eşleştirmek için; süresini Google belirler).
                Seçiminiz
                tarayıcınızda ayrıca saklanır; bu kayıt kişisel veri içermez ve
                bir yıl sonra yeniden sorulur.
              </p>
              <p>
                <strong className="text-metin">Ne yapılmaz?</strong> Reklam
                kişiselleştirme ve Google sinyalleri kapalıdır; verileriniz size
                özel reklam göstermek için kullanılmaz. Google Analytics verileri
                en fazla 14 ay saklanır.
              </p>
              <p>
                <strong className="text-metin">Hukuki sebep ve yurt dışı:</strong>{" "}
                Bu ölçüm yalnızca bantta verdiğiniz{" "}
                <strong className="text-metin">açık rızaya</strong> dayanır (KVKK
                m.5/1). Google&apos;ın sunucuları yurt dışında bulunduğundan veriler
                yurt dışına aktarılır; bu ülkelerde Türkiye&apos;deki koruma
                düzeyi bulunmayabilir. Bu aktarım da açık rızanıza dayanır (KVKK
                m.9). Rıza vermemeniz hiçbir hizmetimizi etkilemez.
              </p>
              <p>
                <strong className="text-metin">Rızanızı geri almak:</strong>{" "}
                Aşağıdaki düğmeyle tercihinizi istediğiniz zaman değiştirebilirsiniz;
                &ldquo;Reddet&rdquo;i seçtiğinizde Google çerezleri silinir ve ölçüm
                durur.
              </p>
              <CerezTercihDugmesi />
            </div>
          </section>

          <Madde baslik="6. Haklarınız">
            <p>
              KVKK&apos;nın 11. maddesi uyarınca; kişisel verilerinizin işlenip
              işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını
              öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri
              bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, silinmesini
              veya yok edilmesini isteme ve işlemenin kanuna aykırı olması hâlinde
              zararınızın giderilmesini talep etme haklarına sahipsiniz.
            </p>
            <p>
              Taleplerinizi yukarıdaki adrese yazılı olarak veya{" "}
              <a
                href="mailto:cihantintin@gmail.com"
                className="text-ege font-medium hover:underline"
              >
                cihantintin@gmail.com
              </a>{" "}
              adresine e-posta göndererek iletebilirsiniz.
            </p>
          </Madde>

          <Madde baslik="7. Değişiklikler">
            <p>
              Bu metin, sitenin işleyişi değiştiğinde güncellenir. Siteye yeni bir
              form altyapısı, analitik aracı veya çerez eklenmesi hâlinde metin
              yenilenir ve güncelleme tarihi değiştirilir.
            </p>
          </Madde>

          <div className="pt-6 border-t border-kumsal-dark">
            <Link
              href="/"
              className="text-ege font-semibold hover:underline inline-flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              Ana sayfaya dön
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
