import { Benefits } from "@/components/benefits";
import { CartDrawer } from "@/components/cart-drawer";
import { Hero } from "@/components/hero";
import { ProductGrid } from "@/components/product-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ProductGrid />
        <Benefits />
      </main>
      <SiteFooter />
      <CartDrawer />
    </>
  );
}
