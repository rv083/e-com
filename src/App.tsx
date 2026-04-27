import { CategorySection } from "./components/CategorySection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { NewsletterSection } from "./components/NewsletterSection";
import { ProductSection } from "./components/ProductSection";
import { PromoBannerSection } from "./components/PromoBannerSection";
import { featuredProducts, trendingProducts } from "./data/store";

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      <main>
        <HeroSection />
        <CategorySection />
        <ProductSection
          eyebrow="Editor picks"
          title="Featured Products"
          products={featuredProducts}
        />
        <PromoBannerSection />
        <ProductSection
          eyebrow="Popular now"
          title="Trending Products"
          products={trendingProducts}
        />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
