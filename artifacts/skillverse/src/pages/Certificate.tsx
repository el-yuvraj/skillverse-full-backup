import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Award, Download, RefreshCw, ShieldCheck } from "lucide-react";

const COURSES = [
  "Web Development",
  "Generative AI",
  "Python Programming",
  "Java Development",
  "DevOps",
  "Application Support",
  "AI Image Generation",
  "Digital Marketing & SEO",
];

function generateCertId() {
  return "SV-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
}

function drawCertificate(canvas: HTMLCanvasElement, name: string, course: string, certId: string, date: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;

  // Background
  ctx.fillStyle = "#050a15";
  ctx.fillRect(0, 0, W, H);

  // Outer border gradient
  const borderGrad = ctx.createLinearGradient(0, 0, W, H);
  borderGrad.addColorStop(0, "#00d4ff");
  borderGrad.addColorStop(0.5, "#8b5cf6");
  borderGrad.addColorStop(1, "#06b6d4");
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, W - 32, H - 32);

  // Inner border
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  // Top glow blob
  const topGlow = ctx.createRadialGradient(W / 2, 0, 0, W / 2, 0, 350);
  topGlow.addColorStop(0, "rgba(0,212,255,0.18)");
  topGlow.addColorStop(1, "rgba(0,212,255,0)");
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, H / 2);

  // Bottom glow blob
  const botGlow = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, 300);
  botGlow.addColorStop(0, "rgba(139,92,246,0.15)");
  botGlow.addColorStop(1, "rgba(139,92,246,0)");
  ctx.fillStyle = botGlow;
  ctx.fillRect(0, H / 2, W, H / 2);

  // Corner decorative circles
  const corners = [[50, 50], [W - 50, 50], [50, H - 50], [W - 50, H - 50]];
  corners.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(0,212,255,0.3)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,212,255,0.15)";
    ctx.fill();
  });

  // Logo text
  ctx.font = "bold 22px 'Courier New', monospace";
  ctx.textAlign = "center";
  const logoGrad = ctx.createLinearGradient(W / 2 - 80, 0, W / 2 + 80, 0);
  logoGrad.addColorStop(0, "#00d4ff");
  logoGrad.addColorStop(0.5, "#a78bfa");
  logoGrad.addColorStop(1, "#06b6d4");
  ctx.fillStyle = logoGrad;
  ctx.fillText("SKILLVERSE", W / 2, 90);

  // Tagline
  ctx.font = "12px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillText("INTERNSHIP HUB  •  CERTIFIED LEARNING PLATFORM", W / 2, 112);

  // Divider line
  const divGrad = ctx.createLinearGradient(80, 0, W - 80, 0);
  divGrad.addColorStop(0, "rgba(0,212,255,0)");
  divGrad.addColorStop(0.3, "#00d4ff");
  divGrad.addColorStop(0.7, "#8b5cf6");
  divGrad.addColorStop(1, "rgba(139,92,246,0)");
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(80, 130);
  ctx.lineTo(W - 80, 130);
  ctx.stroke();

  // "Certificate of Completion"
  ctx.font = "italic 16px Georgia, serif";
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillText("Certificate of Completion", W / 2, 168);

  // "THIS IS TO CERTIFY THAT"
  ctx.font = "12px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.letterSpacing = "4px";
  ctx.fillText("T H I S   I S   T O   C E R T I F Y   T H A T", W / 2, 210);

  // Student name
  ctx.font = "bold 46px Georgia, serif";
  const nameGrad = ctx.createLinearGradient(W / 2 - 200, 0, W / 2 + 200, 0);
  nameGrad.addColorStop(0, "#ffffff");
  nameGrad.addColorStop(0.5, "#e2e8f0");
  nameGrad.addColorStop(1, "#ffffff");
  ctx.fillStyle = nameGrad;
  ctx.fillText(name || "Your Name", W / 2, 268);

  // Name underline
  const nameWidth = ctx.measureText(name || "Your Name").width;
  const lineGrad = ctx.createLinearGradient(W / 2 - nameWidth / 2, 0, W / 2 + nameWidth / 2, 0);
  lineGrad.addColorStop(0, "#00d4ff");
  lineGrad.addColorStop(1, "#8b5cf6");
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - nameWidth / 2, 278);
  ctx.lineTo(W / 2 + nameWidth / 2, 278);
  ctx.stroke();

  // "has successfully completed"
  ctx.font = "15px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillText("has successfully completed the", W / 2, 316);

  // Course name
  ctx.font = "bold 28px Arial, sans-serif";
  const courseGrad = ctx.createLinearGradient(W / 2 - 160, 0, W / 2 + 160, 0);
  courseGrad.addColorStop(0, "#00d4ff");
  courseGrad.addColorStop(0.5, "#a78bfa");
  courseGrad.addColorStop(1, "#06b6d4");
  ctx.fillStyle = courseGrad;
  ctx.fillText(course || "Your Course", W / 2, 356);

  // "Internship Program"
  ctx.font = "14px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillText("Internship Program  •  8 Weeks  •  Industry Certified", W / 2, 384);

  // Second divider
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(80, 410);
  ctx.lineTo(W - 80, 410);
  ctx.stroke();

  // Bottom section: signature + seal
  // Left — Issued date
  ctx.textAlign = "left";
  ctx.font = "11px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.fillText("DATE OF ISSUE", 80, 440);
  ctx.font = "bold 14px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fillText(date, 80, 460);

  // Center — Seal circle
  ctx.textAlign = "center";
  ctx.beginPath();
  ctx.arc(W / 2, 452, 36, 0, Math.PI * 2);
  const sealGrad = ctx.createRadialGradient(W / 2, 452, 0, W / 2, 452, 36);
  sealGrad.addColorStop(0, "rgba(0,212,255,0.25)");
  sealGrad.addColorStop(1, "rgba(139,92,246,0.1)");
  ctx.fillStyle = sealGrad;
  ctx.fill();
  ctx.strokeStyle = "#00d4ff";
  ctx.lineWidth = 2;
  ctx.stroke();
  // Shield icon simulation
  ctx.font = "20px Arial";
  ctx.fillStyle = "#00d4ff";
  ctx.fillText("✦", W / 2, 458);

  // Right — Certificate ID
  ctx.textAlign = "right";
  ctx.font = "11px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.fillText("CERTIFICATE ID", W - 80, 440);
  ctx.font = "bold 12px 'Courier New', monospace";
  ctx.fillStyle = "rgba(0,212,255,0.8)";
  ctx.fillText(certId, W - 80, 460);

  // Bottom watermark
  ctx.textAlign = "center";
  ctx.font = "10px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.15)";
  ctx.fillText("skillverse.in  •  Verified Digital Certificate  •  Not for sale", W / 2, H - 24);
}

export default function Certificate() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [generated, setGenerated] = useState(false);
  const [certId] = useState(generateCertId);
  const [date] = useState(() => new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }));
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Gate: only accessible after payment
  useEffect(() => {
    const paid = sessionStorage.getItem("paymentVerified");
    if (!paid) {
      setLocation("/contribution");
    } else {
      const savedCourse = sessionStorage.getItem("paidCourse");
      if (savedCourse) setCourse(savedCourse);
    }
  }, [setLocation]);

  const handleGenerate = () => {
    if (!name.trim() || !course) return;
    setGenerated(true);
    setTimeout(() => {
      if (canvasRef.current) {
        drawCertificate(canvasRef.current, name.trim(), course, certId, date);
      }
    }, 100);
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `SkillVerse-Certificate-${name.replace(/\s+/g, "-")}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  const handleReset = () => {
    setGenerated(false);
    setName("");
    setCourse(sessionStorage.getItem("paidCourse") || "");
  };

  return (
    <div className="min-h-screen bg-[#050a15] pt-24 pb-16 px-4 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm mb-6">
            <ShieldCheck className="w-4 h-4" />
            Payment Verified — Certificate Unlocked
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-orbitron mb-4">
            Your <span className="gradient-text">Certificate</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Enter your name and course to generate your official SkillVerse completion certificate.
          </p>
        </motion.div>

        {!generated ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-3xl p-8 border border-white/10"
          >
            <div className="space-y-6">
              {/* Name field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 block">Full Name (as on certificate)</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-lg"
                  data-testid="input-certificate-name"
                />
              </div>

              {/* Course dropdown */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 block">Select Course</label>
                <select
                  value={course}
                  onChange={e => setCourse(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-base"
                  data-testid="select-certificate-course"
                  style={{ backgroundColor: "#0d1424" }}
                >
                  <option value="" disabled>-- Select your course --</option>
                  {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Preview info */}
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "Duration", value: "8 Weeks" },
                  { label: "Type", value: "Internship" },
                  { label: "Format", value: "PNG Download" },
                ].map(item => (
                  <div key={item.label} className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <p className="text-primary font-bold">{item.value}</p>
                    <p className="text-gray-500 text-xs mt-1">{item.label}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={handleGenerate}
                disabled={!name.trim() || !course}
                className="btn-apply w-full justify-center text-base disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                style={{ display: 'flex' }}
                data-testid="button-generate-certificate"
              >
                <Award className="w-5 h-5" />
                Generate Certificate
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
            {/* Certificate canvas */}
            <div className="rounded-2xl overflow-hidden border border-primary/30 shadow-[0_0_60px_rgba(0,212,255,0.15)]">
              <canvas
                ref={canvasRef}
                width={900}
                height={520}
                className="w-full h-auto block"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleDownload}
                className="btn-apply flex-1 justify-center"
                style={{ display: 'flex' }}
                data-testid="button-download-certificate"
              >
                <Download className="w-5 h-5" />
                Download Certificate (PNG)
              </button>
              <button
                onClick={handleReset}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-white/20 text-gray-300 hover:bg-white/10 hover:text-white transition-all"
                data-testid="button-regenerate-certificate"
              >
                <RefreshCw className="w-4 h-4" />
                Generate New
              </button>
            </div>

            <p className="text-center text-xs text-gray-500">
              Certificate ID: <span className="text-primary font-mono">{certId}</span> — Issued on {date}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
