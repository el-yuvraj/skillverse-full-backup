import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Upload, CheckCircle2, Clock, ShieldCheck,
  MessageCircle, KeyRound, Eye, EyeOff, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// ── Admin config ─────────────────────────────────────────────────────────────
const ADMIN_WHATSAPP = "919876543210"; // 👈 Replace with your actual WhatsApp number
const VERIFY_CODE    = "SVPAY2025";    // 👈 Secret code admin sends to students after verifying

type Stage = "form" | "pending" | "verified";

export default function Contribution() {
  const [, setLocation] = useLocation();
  const [file, setFile]           = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stage, setStage]         = useState<Stage>("form");
  const [courseName, setCourseName] = useState("");
  const [studentName, setStudentName] = useState("");

  // Code input state
  const [code, setCode]           = useState("");
  const [showCode, setShowCode]   = useState(false);
  const [codeError, setCodeError] = useState("");
  const [codeAttempts, setCodeAttempts] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const course = params.get("course");
    if (course) {
      setCourseName(decodeURIComponent(course));
      sessionStorage.setItem("paidCourse", decodeURIComponent(course));
    }
    const name = sessionStorage.getItem("studentName") || "";
    setStudentName(name);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStage("pending");
    }, 1500);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hi SkillVerse! 🙏\n\nI have made the ₹50 payment for the *${courseName || "SkillVerse"} Course*.\n\nName: ${studentName || "Student"}\n\nPlease verify my payment and send me the verification code. 🎯`
    );
    window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${msg}`, "_blank");
  };

  const handleVerifyCode = () => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === VERIFY_CODE) {
      sessionStorage.setItem("paymentVerified", "true");
      setStage("verified");
      setCodeError("");
    } else {
      setCodeAttempts(a => a + 1);
      setCodeError(
        codeAttempts >= 2
          ? "Incorrect code. Please contact us on WhatsApp for assistance."
          : "Incorrect code. Please check the code sent by our team on WhatsApp."
      );
      setCode("");
    }
  };

  return (
    <div className="min-h-screen bg-[#050a15] py-24 px-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <AnimatePresence mode="wait">

        {/* ─── FORM ─── */}
        {stage === "form" && (
          <motion.div key="form"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg relative z-10"
          >
            <Card className="glass-panel border-primary/20 shadow-[0_0_30px_rgba(0,212,255,0.1)]">
              <CardHeader className="text-center pb-6">
                <div className="mx-auto w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mb-4 text-purple-400">
                  <Heart className="w-8 h-8 fill-current" />
                </div>
                <CardTitle className="text-2xl font-bold text-white mb-2">Support Our Free Learning Initiative</CardTitle>
                <CardDescription className="text-gray-400">
                  {courseName ? `You registered for ${courseName}. ` : ""}
                  A ₹50 contribution helps us keep the platform running.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* QR */}
                <div className="mb-8 p-6 rounded-xl border border-white/10 bg-white/5 text-center">
                  <h3 className="text-3xl font-bold text-white mb-1">₹ 50</h3>
                  <p className="text-sm text-gray-400 mb-5">Scan & Pay via UPI</p>
                  <div className="mx-auto w-44 h-44 bg-white p-2 rounded-lg flex items-center justify-center">
                    <div className="w-full h-full border-4 border-black border-dashed rounded relative">
                      <div className="absolute top-2 left-2 w-8 h-8 bg-black" />
                      <div className="absolute top-2 right-2 w-8 h-8 bg-black" />
                      <div className="absolute bottom-2 left-2 w-8 h-8 bg-black" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black rounded" />
                      <div className="absolute top-12 left-12 right-12 bottom-12 border-[6px] border-black border-dotted" />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-gray-500">skillverse@upi</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-2 block">
                      Upload Payment Screenshot <span className="text-red-400">*</span>
                    </label>
                    <input type="file" accept="image/*" onChange={handleFileChange} id="ss-upload" className="hidden" required />
                    <label htmlFor="ss-upload"
                      className={`flex flex-col items-center justify-center w-full h-28 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${
                        file ? "border-primary bg-primary/5" : "border-white/20 bg-white/5 hover:border-primary/50"
                      }`}
                    >
                      {file ? (
                        <div className="flex flex-col items-center text-primary">
                          <CheckCircle2 className="w-7 h-7 mb-1" />
                          <span className="text-sm font-medium">{file.name}</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center text-gray-400">
                          <Upload className="w-7 h-7 mb-1" />
                          <span className="text-sm">Click to upload screenshot</span>
                          <span className="text-xs mt-1 opacity-60">PNG, JPG · max 5MB</span>
                        </div>
                      )}
                    </label>
                  </div>
                  <Button type="submit" disabled={!file || isSubmitting}
                    className="w-full h-12 text-base font-semibold bg-primary text-black hover:bg-primary/90 glow-hover rounded-lg"
                  >
                    {isSubmitting ? "Submitting…" : "Submit & Request Verification"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ─── PENDING (WhatsApp + Code) ─── */}
        {stage === "pending" && (
          <motion.div key="pending"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md relative z-10"
          >
            <Card className="glass-panel border-yellow-500/30">
              <CardContent className="pt-8 pb-8 space-y-6">
                {/* Icon */}
                <div className="text-center">
                  <div className="mx-auto w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-400 mb-4"
                    style={{ boxShadow: "0 0 30px rgba(234,179,8,0.3)" }}
                  >
                    <Clock className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Payment Under Review</h2>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                    Your payment screenshot has been received. Our team will verify it manually.
                    <span className="text-yellow-400 font-semibold"> This may take a few minutes.</span>
                  </p>
                </div>

                {/* Step 1: WhatsApp */}
                <div className="p-4 rounded-2xl border border-green-500/20 bg-green-500/5">
                  <p className="text-xs uppercase tracking-widest text-green-400 font-semibold mb-2">Step 1 — Notify Us</p>
                  <p className="text-gray-300 text-sm mb-4">
                    Send us your payment screenshot on WhatsApp. Our team will review and send you a <strong className="text-white">verification code</strong>.
                  </p>
                  <button onClick={handleWhatsApp}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 active:scale-95"
                    style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
                  >
                    <MessageCircle className="w-5 h-5" />
                    Send Screenshot on WhatsApp
                  </button>
                </div>

                {/* Step 2: Enter Code */}
                <div className="p-4 rounded-2xl border border-primary/20 bg-primary/5">
                  <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Step 2 — Enter Verification Code</p>
                  <p className="text-gray-300 text-sm mb-4">
                    Once our team verifies your payment, they will send you a secret code on WhatsApp. Enter it below to unlock your assessment.
                  </p>

                  <div className="relative mb-3">
                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-primary/50 transition-all">
                      <KeyRound className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <input
                        type={showCode ? "text" : "password"}
                        value={code}
                        onChange={e => { setCode(e.target.value.toUpperCase()); setCodeError(""); }}
                        onKeyDown={e => e.key === "Enter" && code.trim() && handleVerifyCode()}
                        placeholder="Enter code from WhatsApp"
                        className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm tracking-widest font-mono"
                        maxLength={20}
                      />
                      <button onClick={() => setShowCode(s => !s)} className="text-gray-400 hover:text-white transition-colors">
                        {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {codeError && (
                      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-1.5 mt-2 text-red-400 text-xs"
                      >
                        <AlertCircle className="w-3.5 h-3.5" /> {codeError}
                      </motion.div>
                    )}
                  </div>

                  <button
                    onClick={handleVerifyCode}
                    disabled={!code.trim()}
                    className="w-full py-3 rounded-xl font-semibold text-sm text-black transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: "linear-gradient(135deg, #00d4ff, #8b5cf6)" }}
                  >
                    Verify & Unlock Assessment
                  </button>
                </div>

                <p className="text-center text-xs text-gray-500">
                  Having issues? Contact us at{" "}
                  <a href="mailto:skillverse.support@gmail.com" className="text-primary hover:underline">
                    skillverse.support@gmail.com
                  </a>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ─── VERIFIED ─── */}
        {stage === "verified" && (
          <motion.div key="verified"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md relative z-10"
          >
            <Card className="glass-panel border-green-500/30 text-center py-10">
              <CardContent className="space-y-6">
                <motion.div
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="mx-auto w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400"
                  style={{ boxShadow: "0 0 30px rgba(34,197,94,0.3)" }}
                >
                  <ShieldCheck className="w-10 h-10" />
                </motion.div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Payment Verified! ✅</h2>
                  <p className="text-gray-300 text-sm">
                    Your payment has been confirmed by our team. You may now take the skill assessment.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-green-500/20 bg-green-500/5 text-left space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                    Course: <span className="text-white font-medium">{courseName || "Selected Course"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                    Assessment: <span className="text-white font-medium">25 Questions Unlocked</span>
                  </div>
                </div>
                <button onClick={() => setLocation("/assessment")}
                  className="btn-apply w-full justify-center text-base" style={{ display: "flex" }}
                >
                  <ShieldCheck className="w-5 h-5" /> Start Skill Assessment
                </button>
                <Button onClick={() => setLocation("/")} variant="ghost" className="text-gray-500 hover:text-white text-sm w-full">
                  Go to Home
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
