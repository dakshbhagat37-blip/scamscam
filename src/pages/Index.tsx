import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <footer className="py-10 text-center border-t border-border/50">
        <p className="text-sm text-muted-foreground">
          © 2026 ScamShield AI · Protecting online sellers everywhere
        </p>
      </footer>
    </div>
  );
};

export default Index;
