import { motion } from "framer-motion";
import { Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import shieldIcon from "@/assets/shield-icon.png";

const transition = { duration: 0.5, ease: [0.4, 0, 0.2, 1] };

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="container max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.1 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <div className="h-px w-8 bg-primary/50" />
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            AI-Powered Protection
          </span>
          <div className="h-px w-8 bg-primary/50" />
        </motion.div>

        {/* Scanning Hub */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...transition, delay: 0.2 }}
          className="relative w-32 h-32 mx-auto mb-8"
        >
          <div className="absolute inset-0 rounded-full bg-primary/10 pulse-glow" />
          <div className="absolute inset-2 rounded-full bg-primary/5 pulse-glow" style={{ animationDelay: '0.5s' }} />
          <img src={shieldIcon} alt="ScamShield" className="relative w-full h-full object-contain drop-shadow-lg" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.3 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4"
          style={{ textWrap: 'balance' } as React.CSSProperties}
        >
          ScamShield{" "}
          <span className="text-primary">AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mb-3 font-medium"
        >
          Instant Fraud Diagnostics
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.5 }}
          className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Paste suspicious chat messages or upload screenshots to check if a deal is safe.
          Protect yourself from scammers on WhatsApp, Instagram & Facebook Marketplace.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            variant="hero"
            size="lg"
            onClick={() => navigate("/tool")}
            className="gap-2"
          >
            <Shield className="w-5 h-5" strokeWidth={1.5} />
            Check Scam Risk
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
