import Hero from "@/components/Hero";
import FeaturesSection from "@/components/Features";
import MarketTrend from "@/components/MarketTrend";
import NewsletterSection from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturesSection />
      <MarketTrend />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
