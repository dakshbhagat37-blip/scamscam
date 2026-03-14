import { motion } from "framer-motion";
import { MessageSquareWarning, Image, Gauge } from "lucide-react";

const features = [
  {
    icon: MessageSquareWarning,
    title: "Chat Scam Detection",
    description: "AI analyzes buyer messages to detect common scam patterns like fake payments, OTP requests, and social engineering.",
  },
  {
    icon: Image,
    title: "Screenshot Analysis",
    description: "Upload chat screenshots and automatically extract text for comprehensive scam detection.",
  },
  {
    icon: Gauge,
    title: "AI Risk Score",
    description: "Get a scam probability score from 0–100% with detailed reasons and safety recommendations instantly.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};

const FeaturesSection = () => {
  return (
    <section className="py-24 px-4">
      <div className="container max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            Core Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            How ScamShield Protects You
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              whileHover={{ y: -4 }}
              className="card-surface-hover p-6 border-t border-foreground/5"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <f.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
