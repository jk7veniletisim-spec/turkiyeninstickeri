import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "free",
    question: "turkiyenin stickeri kanalına katılmak ücretli mi?",
    answer:
      "Hayır, tamamen ücretsizdir. Kanala katıldığınızda paylaşılan tüm komik ve sesli WhatsApp çıkartmalarını hiçbir ücret ödemeden favorilerinize ekleyebilirsiniz.",
  },
  {
    id: "how-to-save",
    question: "Sesli çıkartmaları WhatsApp'ta nasıl kaydedip kullanırım?",
    answer:
      "Kanalda paylaşılan çıkartmanın üzerine dokunup 'Favorilere Ekle' seçeneğini seçmeniz yeterlidir. Böylece çıkartma doğrudan WhatsApp çıkartma klavyenize eklenir ve her sohbete tek tıkla gönderebilirsiniz.",
  },
  {
    id: "privacy",
    question: "Kanala katıldığımda telefon numaram görünür mü?",
    answer:
      "Hayır. WhatsApp Kanallar özelliği gereği telefon numaranız, profil fotoğrafınız ve adınız ne kanal yöneticisi ne de diğer takipçiler tarafından görülmez.",
  },
  {
    id: "frequency",
    question: "Kanalda ne sıklıkla yeni sesli sticker paylaşılıyor?",
    answer:
      "Haftanın her günü yeni içerikler eklenir. Sosyal medyada gündem olan yeni replikler ve eğlenceli tepki sesleri çıktıkça aynı gün içerisinde kanala yüklenir.",
  },
  {
    id: "suggest",
    question: "Bildirim seslerinden rahatsız olur muyum?",
    answer:
      "WhatsApp kanallarına katıldığınızda bildirimler varsayılan olarak sessizdedir. Dilerseniz sağ üstteki zil simgesinden yeni sticker bildirimlerini açıp kapatabilirsiniz.",
  },
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="sss"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#25D366]">Merak Edilenler</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F2F5F3] sm:text-3xl [text-wrap:balance]">
            Sıkça Sorulan Sorular
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A3B1A8] sm:text-base">
            Kanala katılım, gizlilik ve sesli WhatsApp çıkartmalarının kullanımıyla
            ilgili en çok sorulan soruların yanıtları.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#F2F5F3] transition-colors duration-150 hover:text-[#25D366] cursor-pointer min-h-[44px]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#8C9B92] transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-[#25D366]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#A3B1A8] sm:text-base"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
