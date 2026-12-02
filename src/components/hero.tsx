import { products } from "@/data/catalog";
import { PackArt } from "@/components/pack-art";

const featured = ["chilli-flakes", "roasted-curry", "coconut-oil"]
  .map((id) => products.find((product) => product.id === id))
  .filter((product) => product !== undefined);

export function Hero() {
  return (
    <section className="hero-wash bg-deep text-cream">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Spices · Flours · Coconut oil
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Natural Sri Lankan Goodness
          </h1>
          <p className="mt-3 text-lg text-cream/80" lang="si">
            ස්වාභාවික ශ්‍රී ලාංකික ගුණය
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-cream/85">
            Chilli, curry powders, traditional flours, and coconut oil, packed for home kitchens.
            Choose a size, add it to your order, and send the details on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-deep hover:brightness-95"
            >
              Explore Products
              <span className="ml-2 font-medium" lang="si">
                නිෂ්පාදන බලන්න
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold text-cream hover:bg-cream/10"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="relative mx-auto h-80 w-full max-w-md">
          <div className="absolute inset-6 rounded-full bg-brand/80" />
          <div className="absolute left-4 top-10 -rotate-6">
            {featured[0] ? (
              <PackArt
                kind={featured[0].kind}
                tone={featured[0].tone}
                accent={featured[0].accent}
                title={featured[0].name}
                subtitle={featured[0].nameSi}
              />
            ) : null}
          </div>
          <div className="absolute right-2 top-6 rotate-6">
            {featured[1] ? (
              <PackArt
                kind={featured[1].kind}
                tone={featured[1].tone}
                accent={featured[1].accent}
                title={featured[1].name}
                subtitle={featured[1].nameSi}
              />
            ) : null}
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
            {featured[2] ? (
              <PackArt
                kind={featured[2].kind}
                tone={featured[2].tone}
                accent={featured[2].accent}
                title={featured[2].name}
                subtitle={featured[2].nameSi}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
