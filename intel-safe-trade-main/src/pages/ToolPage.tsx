import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Upload, Link as LinkIcon, Loader2, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

type RiskLevel = "Low" | "Medium" | "High";

interface ScanResult {
  riskLevel: RiskLevel;
  probability: number;
  reasons: string[];
  advice: string;
}

const scannerMessages = [
  "[ ANALYZING PATTERNS ]",
  "[ CHECKING PAYMENT FRAUD SIGNALS ]",
  "[ SCANNING FOR PHISHING INDICATORS ]",
  "[ CROSS-REFERENCING DATABASE ]",
];

const transition = { duration: 0.4, ease: [0.4, 0, 0.2, 1] };

const mockAnalysis = (text: string): ScanResult => {
  const lower = text.toLowerCase();
  const signals: string[] = [];
  let score = 10;

  if (lower.includes("otp") || lower.includes("code") || lower.includes("verify")) {
    signals.push("OTP/verification code request detected");
    score += 25;
  }
  if (lower.includes("payment") || lower.includes("paid") || lower.includes("sent") || lower.includes("transfer")) {
    signals.push("Fake payment confirmation pattern detected");
    score += 20;
  }
  if (lower.includes("urgent") || lower.includes("now") || lower.includes("immediately") || lower.includes("asap")) {
    signals.push("Urgent delivery pressure tactics detected");
    score += 15;
  }
  if (lower.includes("link") || lower.includes("http") || lower.includes("click")) {
    signals.push("Suspicious link sharing detected");
    score += 20;
  }
  if (lower.includes("ship") || lower.includes("deliver") || lower.includes("send")) {
    signals.push("Premature shipping pressure detected");
    score += 10;
  }
  if (lower.includes("whatsapp") || lower.includes("telegram") || lower.includes("outside")) {
    signals.push("Attempt to move conversation off-platform");
    score += 15;
  }

  if (signals.length === 0) {
    signals.push("No major scam indicators found");
    signals.push("Message appears to be standard buyer communication");
  }

  score = Math.min(score, 98);

  const riskLevel: RiskLevel = score >= 60 ? "High" : score >= 35 ? "Medium" : "Low";

  const adviceMap: Record<RiskLevel, string> = {
    High: "Do NOT ship the product until the payment is verified in your bank account. Block this buyer and report to the platform.",
    Medium: "Proceed with caution. Verify payment independently before shipping. Do not share any personal codes or OTPs.",
    Low: "This message appears safe, but always verify payment in your bank account before shipping any items.",
  };

  return { riskLevel, probability: score, reasons: signals, advice: adviceMap[riskLevel] };
};

const riskConfig: Record<RiskLevel, { color: string; bg: string; border: string; Icon: typeof CheckCircle }> = {
  Low: { color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20", Icon: CheckCircle },
  Medium: { color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20", Icon: AlertTriangle },
  High: { color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", Icon: XCircle },
};

const ToolPage = () => {
  const [chatText, setChatText] = useState("");
  const [suspiciousLink, setSuspiciousLink] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanMsgIndex, setScanMsgIndex] = useState(0);
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleAnalyze = useCallback(() => {
    if (!chatText.trim() && !suspiciousLink.trim()) return;
    setResult(null);
    setIsScanning(true);
    setScanMsgIndex(0);

    const interval = setInterval(() => {
      setScanMsgIndex((prev) => {
        if (prev >= scannerMessages.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            const analysisResult = mockAnalysis(chatText + " " + suspiciousLink);
            setResult(analysisResult);
            setIsScanning(false);
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
  }, [chatText, suspiciousLink]);

  const riskBarColor = result
    ? result.riskLevel === "High"
      ? "bg-red-500"
      : result.riskLevel === "Medium"
      ? "bg-amber-400"
      : "bg-emerald-400"
    : "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container max-w-3xl mx-auto pt-24 pb-16 px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
          <div className="text-center mb-10">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Diagnostic Tool</span>
            <h1 className="text-3xl md:text-4xl font-bold mt-2">AI Scam Detection</h1>
            <p className="text-muted-foreground mt-2">Paste suspicious content below for instant analysis</p>
          </div>

          {/* Input Card */}
          <div className="card-surface p-6 mb-6">
            <label className="block text-sm font-medium mb-2">Suspicious Chat Message</label>
            <textarea
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              placeholder="Paste suspicious buyer chat message..."
              className="w-full h-32 bg-input rounded-xl p-4 text-sm font-mono text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
            />

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium mb-2">Upload Screenshot</label>
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/40 transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" strokeWidth={1.5} />
                  <p className="text-xs text-muted-foreground">Drop image or click to upload</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Suspicious Link</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <input
                    type="text"
                    value={suspiciousLink}
                    onChange={(e) => setSuspiciousLink(e.target.value)}
                    placeholder="Paste suspicious link..."
                    className="w-full h-11 bg-input rounded-xl pl-10 pr-4 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                  />
                </div>
              </div>
            </div>

            <Button
              variant="hero"
              size="lg"
              className="w-full mt-6 gap-2"
              onClick={handleAnalyze}
              disabled={isScanning || (!chatText.trim() && !suspiciousLink.trim())}
            >
              {isScanning ? (
                <Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.5} />
              ) : (
                <Shield className="w-5 h-5" strokeWidth={1.5} />
              )}
              {isScanning ? "Scanning..." : "Analyze Scam Risk"}
            </Button>
          </div>

          {/* Scanner Animation */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="card-surface p-6 mb-6 overflow-hidden"
              >
                <div className="relative h-2 bg-secondary rounded-full mb-4 overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-1/3 bg-primary rounded-full glow-line scan-animation" />
                </div>
                <p className="text-primary font-mono text-sm text-center">
                  {scannerMessages[scanMsgIndex]}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="card-surface p-6"
              >
                {/* Verdict Badge */}
                {(() => {
                  const cfg = riskConfig[result.riskLevel];
                  return (
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${cfg.bg} ${cfg.color} border ${cfg.border} mb-6`}>
                      <cfg.Icon className="w-5 h-5" strokeWidth={1.5} />
                      <span className="font-bold text-sm uppercase tracking-wider">{result.riskLevel} Risk</span>
                    </div>
                  );
                })()}

                {/* Probability */}
                <div className="mb-6">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-sm font-medium">Scam Probability</span>
                    <span className="font-mono text-2xl font-bold">{result.probability}%</span>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.probability}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                      className={`h-full rounded-full ${riskBarColor}`}
                    />
                  </div>
                </div>

                {/* Reasons */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3">Detection Reasons</h3>
                  <ul className="space-y-2">
                    {result.reasons.map((r, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {r}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Advice */}
                <div
                  className={`p-4 rounded-xl bg-foreground/5 border-l-4 ${
                    result.riskLevel === "High"
                      ? "border-red-500"
                      : result.riskLevel === "Medium"
                      ? "border-amber-400"
                      : "border-emerald-400"
                  }`}
                >
                  <h3 className="text-sm font-semibold mb-1">Safety Advice</h3>
                  <p className="text-sm text-muted-foreground">{result.advice}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default ToolPage;
