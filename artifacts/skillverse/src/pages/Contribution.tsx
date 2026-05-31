import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Upload, CheckCircle2, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type Stage = "form" | "pending" | "verified";

const Confetti = () => (
  <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
    {[...Array(60)].map((_, i) => {
      const left = Math.random() * 100;
      const duration = Math.random() * 3 + 2;
      const delay = Math.random() * 2;
      const colors = ["#00d4ff", "#8b5cf6", "#22c55e", "#f59e0b", "#ec4899"];
      const color = colors[i % colors.length];
      const size = Math.random() * 8 + 4;
      return (
        <div
          key={i}
          className="absolute top-[-10px] rounded-sm"
          style={{
            left: `${left}%`,
            backgroundColor: color,
            width: size,
            height: size,
            animation: `fall ${duration}s linear ${delay}s forwards`,
          }}
        />
      );
    })}
    <style>{`
      @keyframes fall {
        0%   { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
        100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
      }
    `}</style>
  </div>
);

export default function Contribution() {
  const [, setLocation] = useLocation();
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stage, setStage] = useState<Stage>("form");
  const [courseName, setCourseName] = useState("");
  const [countdown, setCountdown] = useState(8);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const course = params.get("course");
    if (course) {
      setCourseName(decodeURIComponent(course));
      sessionStorage.setItem("paidCourse", decodeURIComponent(course));
    }
  }, []);

  // Countdown timer for "pending" stage — simulates payment verification
  useEffect(() => {
    if (stage !== "pending") return;
    if (countdown <= 0) {
      sessionStorage.setItem("paymentVerified", "true");
      setStage("verified");
      return;
    }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [stage, countdown]);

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

  return (
    <div className="min-h-screen bg-[#050a15] py-24 px-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {stage === "verified" && <Confetti />}

      <AnimatePresence mode="wait">

        {/* ─── FORM STAGE ─── */}
        {stage === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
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
                  Our training is completely free. A small ₹50 contribution helps us maintain the platform.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* QR Code */}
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

                {/* Upload */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-2 block">Upload Payment Screenshot <span className="text-red-400">*</span></label>
                    <input type="file" accept="image/*" onChange={handleFileChange} id="ss-upload" className="hidden" required />
                    <label
                      htmlFor="ss-upload"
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

                  <Button
                    type="submit"
                    disabled={!file || isSubmitting}
                    className="w-full h-12 text-base font-semibold bg-primary text-black hover:bg-primary/90 glow-hover rounded-lg"
                  >
                    {isSubmitting ? "Submitting…" : "Submit Payment & Proceed"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ─── PENDING STAGE ─── */}
        {stage === "pending" && (
          <motion.div
            key="pending"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md relative z-10"
          >
            <Card className="glass-panel border-yellow-500/30 text-center py-10">
              <CardContent className="space-y-6">
                {/* Spinning clock */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="mx-auto w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-400"
                  style={{ boxShadow: "0 0 30px rgba(234,179,8,0.3)" }}
                >
                  <Clock className="w-10 h-10" />
                </motion.div>

                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Payment Received</h2>
                  <p className="text-gray-300 text-sm leading-relaxed max-w-xs mx-auto">
                    We have received your payment screenshot. Our team will reach you soon via <span className="text-yellow-400 font-semibold">Email or WhatsApp</span> to verify your payment.
                  </p>
                </div>

                {/* Countdown */}
                <div className="p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5">
                  <p className="text-xs text-gray-400 mb-2">Auto-verifying in</p>
                  <div className="flex items-center justify-center gap-2">
                    <motion.span
                      key={countdown}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-4xl font-bold font-orbitron text-yellow-400"
                    >
                      {countdown}
                    </motion.span>
                    <span className="text-gray-400 text-sm">seconds</span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-3 w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-yellow-400"
                      initial={{ width: "100%" }}
                      animate={{ width: `${(countdown / 8) * 100}%` }}
                      transition={{ duration: 1, ease: "linear" }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-xs justify-center">
                  <ShieldCheck className="w-4 h-4" />
                  Payment details sent to our verification team
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ─── VERIFIED STAGE ─── */}
        {stage === "verified" && (
          <motion.div
            key="verified"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md relative z-10"
          >
            <Card className="glass-panel border-green-500/30 text-center py-10">
              <CardContent className="space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="mx-auto w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400"
                  style={{ boxShadow: "0 0 30px rgba(34,197,94,0.3)" }}
                >
                  <ShieldCheck className="w-10 h-10" />
                </motion.div>

                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Payment Verified!</h2>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Thank you for your contribution! Your payment has been verified. You may now proceed to the skill assessment.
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
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                    Certificate: <span className="text-white font-medium">Will unlock after assessment</span>
                  </div>
                </div>

                <button
                  onClick={() => setLocation("/assessment")}
                  className="btn-apply w-full justify-center text-base"
                  style={{ display: "flex" }}
                >
                  Start Skill Assessment <ArrowRight className="w-5 h-5" />
                </button>

                <Button
                  onClick={() => setLocation("/")}
                  variant="ghost"
                  className="text-gray-500 hover:text-white text-sm w-full"
                >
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
