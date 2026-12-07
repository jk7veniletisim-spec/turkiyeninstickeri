import { ArrowUpRight, MessageCircle } from "lucide-react";
import { StickerImage } from "./components/StickerImage";
import { FaqAccordion } from "./components/FaqAccordion";

const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029Vb9FSVLA89MrxQQVso0H";

interface StickerFeatureItem {
  number: string;
  title: string;
  category: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  colSpanClass: string;
}

const STICKER_FEATURES: StickerFeatureItem[] = [
  {
    number: "01.",
    title: "Efsane Dizi ve Film Replikleri",
    category: "Kült Sahneler",
    description:
      "Herkesin ezbere bildiği unutulmaz Türk dizi sahneleri, sokak röportajları ve komedi filmlerinden tam anında atmalık net sesli çıkartmalar.",
    imageSrc: "/src/assets/images/sticker_pack_dizi_1796487510110.jpg",
    imageAlt: "Koyu arka planda nostaljik televizyon ve ince belli Türk çayı",
    colSpanClass: "md:col-span-7",
  },
  {
    number: "02.",
    title: "Oyun ve Yayıncı Tepkileri",
    category: "Ekip Sohbeti",
    description:
      "Arkadaş grubunda veya maç sonrasında tam yerine oturan yayıncı tepkileri, şaşkınlık sesleri ve yüksek enerjili kısa efektler.",
    imageSrc: "/src/assets/images/sticker_pack_gaming_1796487510749.jpg",
    imageAlt: "Yeşil ışıklı yayın mikrofonu ve siyah stüdyo kulaklıkları",
    colSpanClass: "md:col-span-5",
  },
  {
    number: "03.",
    title: "Günlük Hayat ve Grup Yanıtları",
    category: "Anlık Tepki",
    description:
      "Uzun uzun yazmaya üşendiğin anlarda tek dokunuşla cevap vermeni sağlayan eğlenceli ve pratik sesli çıkartmalar.",
    imageSrc: "/src/assets/images/sticker_pack_daily_1796487511222.jpg",
    imageAlt: "Koyu taş yüzeyde retro kaset ve yeşil çerçeveli hoparlör",
    colSpanClass: "md:col-span-5",
  },
  {
    number: "04.",
    title: "Gündemden Aynı Gün Viral Sesler",
    category: "Taze Akımlar",
    description:
      "Sosyal medyada o gün patlayan komik akımlar ve viral replikler, yüksek ses kalitesiyle düzenlenip vakit kaybetmeden kanala eklenir.",
    colSpanClass: "md:col-span-7",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0D0B] text-[#F2F5F3]">
      {/* Üst Gezinme Çubuğu */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0D0B]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#F2F5F3] whitespace-nowrap shrink-0"
          >
            turkiyenin stickeri
          </a>

          <nav
            aria-label="Ana gezinme"
            className="hidden items-center gap-6 text-sm font-medium text-[#A3B1A8] md:flex"
          >
            <a
              href="#ozellikler"
              className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Çıkartmalar
            </a>
            <a
              href="#sss"
              className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Sıkça Sorulanlar
            </a>
            <a
              href="#katil"
              className="transition-colors duration-150 hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Kanal
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#05140A] transition-colors duration-150 hover:bg-[#22c05c] whitespace-nowrap shrink-0 sm:min-h-[40px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Kanala Katıl</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Kahraman / Karşılama Bölümü */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#25D366]">
                <span>WhatsApp Kanalı</span>
                <span aria-hidden="true" className="text-[#5C6B62]">
                  ·
                </span>
                <span className="text-[#A3B1A8]">
                  Eğlenceli ve Sesli Çıkartmalar
                </span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#F2F5F3] [text-wrap:balance]">
                Sohbetlerin Sessiz Kalmasın, Sesli Sticker Zamanı.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B2BFB7] sm:text-lg">
                turkiyenin stickeri WhatsApp kanalında her gün en komik
                replikler, viral internet anları ve grup sohbetlerini
                canlandıran sesli çıkartmalar paylaşılıyor. Tek dokunuşla
                katıl, beğendiklerini favorilerine ekle.
              </p>

              <div className="mt-8">
                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-[#05140A] transition-transform duration-150 hover:bg-[#22c05c] active:scale-[0.98] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Kanala Katıl</span>
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/10 pt-6 text-xs text-[#8C9B92]">
                <span>Tamamen ücretsiz</span>
                <span aria-hidden="true">·</span>
                <span>Telefon numaran gizli kalır</span>
                <span aria-hidden="true">·</span>
                <span>Her gün yeni çıkartmalar</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#111613] sm:min-h-[320px]">
                <StickerImage
                  src="/src/assets/images/hero_sticker_studio_1796487510471.jpg"
                  alt="Koyu stüdyo masasında yeşil ses dalgaları ve komik çıkartmalar gösteren telefon ile mikrofon"
                  fallbackTitle="turkiyenin stickeri"
                  className="h-full min-h-[240px] w-full object-cover sm:min-h-[320px] lg:h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Özellikler / Paylaşılan Çıkartma Türleri */}
        <section
          id="ozellikler"
          className="mx-auto max-w-6xl border-t border-white/10 px-4 py-16 sm:px-6 lg:py-24"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#25D366]">
              Kanalda Neler Var?
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F2F5F3] sm:text-3xl [text-wrap:balance]">
              Kanalda Paylaşılan Sesli Çıkartma Türleri
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3B1A8] sm:text-base">
              Sadece görsel değil; sohbetin ortasında tam yerine oturan komik ve
              sesli WhatsApp çıkartmaları.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {STICKER_FEATURES.map((feature) => (
              <article
                key={feature.number}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111613] ${feature.colSpanClass}`}
              >
                {feature.imageSrc ? (
                  <div className="h-52 w-full overflow-hidden border-b border-white/10 sm:h-56">
                    <StickerImage
                      src={feature.imageSrc}
                      alt={feature.imageAlt ?? feature.title}
                      fallbackTitle={feature.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col justify-center border-b border-white/10 bg-gradient-to-br from-[#121D16] to-[#0E1310] px-6 py-8">
                    <span className="text-xs font-medium text-[#25D366]">
                      Günlük Güncel Paylaşımlar
                    </span>
                    <svg
                      viewBox="0 0 420 64"
                      className="mt-4 h-14 w-full"
                      aria-hidden="true"
                    >
                      {[
                        16, 28, 42, 24, 52, 34, 58, 44, 22, 48, 36, 56, 30, 44,
                        20, 50, 38, 26, 46, 32, 18, 40, 28, 14,
                      ].map((barHeight, idx) => {
                        const x = idx * 17 + 8;
                        const y = (64 - barHeight) / 2;
                        return (
                          <rect
                            key={idx}
                            x={x}
                            y={y}
                            width="8"
                            height={barHeight}
                            rx="4"
                            fill={idx % 3 === 1 ? "#25D366" : "#28362D"}
                          />
                        );
                      })}
                    </svg>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-start p-6">
                  <span className="text-xs text-[#8C9B92]">
                    {feature.category}
                  </span>

                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F2F5F3]">
                    {feature.number} {feature.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3B1A8]">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Sıkça Sorulan Sorular */}
        <div className="border-t border-white/10">
          <FaqAccordion />
        </div>

        {/* Kapanış Yönlendirme Alanı */}
        <section
          id="katil"
          className="mx-auto max-w-6xl border-t border-white/10 px-4 py-16 sm:px-6 lg:py-20"
        >
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/10 bg-[#111613] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#F2F5F3] sm:text-3xl [text-wrap:balance]">
                Yeni Sesli Çıkartmaları Kaçırma.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A3B1A8] sm:text-base">
                Hemen WhatsApp kanalına katıl, paylaşılan tüm sesli çıkartmalara
                anında ulaş.
              </p>
            </div>

            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-7 py-3.5 text-base font-bold text-[#05140A] transition-colors duration-150 hover:bg-[#22c05c] whitespace-nowrap shrink-0 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Kanala Katıl</span>
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* Sade Alt Bilgi (Footer) */}
      <footer className="border-t border-white/10 bg-[#080A09]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#7D8C83] sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-sm font-semibold text-[#E6ECE8]">
              turkiyenin stickeri
            </span>
            <span aria-hidden="true">·</span>
            <span>Sesli WhatsApp Çıkartma Kanalı</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#ozellikler"
              className="transition-colors hover:text-[#F2F5F3]"
            >
              Çıkartmalar
            </a>
            <a href="#sss" className="transition-colors hover:text-[#F2F5F3]">
              Sıkça Sorulanlar
            </a>
            <span>© 2026 turkiyenin stickeri</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
