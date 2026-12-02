import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/data/catalog";

export function SiteFooter() {
  const hello = encodeURIComponent("Hello Parthana Products, I would like to ask about an order.");
  return (
    <footer id="contact" className="bg-deep text-cream">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-lg font-semibold">Parthana Products</p>
          <p className="mt-1 text-sm text-cream/70" lang="si">
            ස්වාභාවික ශ්‍රී ලාංකික ගුණය
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-cream/80">
            Sri Lankan spices, traditional flours, and coconut oil. Orders are confirmed on WhatsApp
            after you send your delivery details.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">Order & contact</p>
          <a className="mt-3 block text-lg font-semibold" href={`tel:+${WHATSAPP_NUMBER}`}>
            {WHATSAPP_DISPLAY}
          </a>
          <a
            className="mt-4 inline-flex rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-deep"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${hello}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <p className="mx-auto w-full max-w-6xl px-4 py-4 text-xs text-cream/60 sm:px-6">
          © Parthana Products
        </p>
      </div>
    </footer>
  );
}
