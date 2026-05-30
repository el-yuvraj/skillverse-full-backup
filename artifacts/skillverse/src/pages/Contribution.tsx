import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Upload, CheckCircle2, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const Confetti = () => (
  <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
    {[...Array(60)].map((_, i) => {
      const left = Math.random() * 100;
      const duration = Math.random() * 3 + 2;
      const delay = Math.random() * 2;
      const colors = ['#00d4ff', '#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899', '#22c55e'];
      const color = colors[Math.floor(Math.random() * colors.length)];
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
        0%   { transform: translateY(-10vh) rotate(0deg);   opacity: 1; }
        100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
      }
    `}</style>
  </div>
);

export default function Contribution() {
  const [, setLocation] = useLocation();
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [courseName, setCourseName] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const course = params.get('course');
    if (course) setCourseName(decodeURIComponent(course));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setFile(e.target.files[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      sessionStorage.setItem('paymentVerified', 'true');
      if (courseName) sessionStorage.setItem('paidCourse', courseName);
      setShowSuccess(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050a15] py-24 px-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {showSuccess && <Confetti />}

      <AnimatePresence mode="wait">
        {!showSuccess ? (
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
                  {courseName ? `You have registered for ${courseName}. ` : ''}
                  Our training is completely free. Your small contribution of ₹50 helps us maintain the platform.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-8 p-6 rounded-xl border border-white/10 bg-white/5 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <h3 className="text-3xl font-bold text-white mb-2">₹ 50</h3>
                  <p className="text-sm text-gray-400 mb-6">Scan to Pay via UPI</p>
                  <div className="mx-auto w-48 h-48 bg-white p-2 rounded-lg shadow-lg flex items-center justify-center">
                    <div className="w-full h-full border-4 border-black border-dashed rounded relative">
                      <div className="absolute top-2 left-2 w-8 h-8 bg-black" />
                      <div className="absolute top-2 right-2 w-8 h-8 bg-black" />
                      <div className="absolute bottom-2 left-2 w-8 h-8 bg-black" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-black rounded" />
                      <div className="absolute top-12 left-12 right-12 bottom-12 border-[8px] border-black border-dotted" />
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-gray-500">skillverse@upi</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Upload Payment Screenshot</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="screenshot-upload"
                      required
                    />
                    <label
                      htmlFor="screenshot-upload"
                      className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${
                        file ? 'border-primary bg-primary/5' : 'border-white/20 bg-white/5 hover:border-primary/50 hover:bg-white/10'
                      }`}
                    >
                      {file ? (
                        <div className="flex flex-col items-center text-primary">
                          <CheckCircle2 className="w-8 h-8 mb-2" />
                          <span className="text-sm font-medium">{file.name}</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center text-gray-400">
                          <Upload className="w-8 h-8 mb-2" />
                          <span className="text-sm">Click to upload screenshot</span>
                          <span className="text-xs mt-1 opacity-70">PNG, JPG up to 5MB</span>
                        </div>
                      )}
                    </label>
                  </div>

                  <Button
                    type="submit"
                    disabled={!file || isSubmitting}
                    className="w-full h-12 text-lg font-semibold bg-primary text-black hover:bg-primary/90 glow-hover rounded-lg transition-all"
                  >
                    {isSubmitting ? 'Verifying Payment...' : 'Complete Registration'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="success"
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
                  className="mx-auto w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>

                <div>
                  <h2 className="text-3xl font-bold text-white mb-3">Thank You!</h2>
                  <p className="text-gray-300 leading-relaxed text-sm">
                    Thank You For Your Contribution. We have received your details successfully.
                    Our team will reach you soon via Email or WhatsApp.
                  </p>
                </div>

                {/* Certificate CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="p-4 rounded-xl border border-primary/30 bg-primary/5"
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-white font-semibold text-sm">Your Certificate is Ready!</span>
                  </div>
                  <p className="text-gray-400 text-xs mb-4">Generate and download your personalised SkillVerse completion certificate.</p>
                  <button
                    onClick={() => setLocation("/certificate")}
                    className="btn-apply w-full justify-center text-sm"
                    style={{ display: 'flex' }}
                  >
                    <Award className="w-4 h-4" />
                    Get My Certificate
                  </button>
                </motion.div>

                <Button
                  onClick={() => setLocation("/")}
                  variant="ghost"
                  className="text-gray-400 hover:text-white text-sm"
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
