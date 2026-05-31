import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Award, Download, RefreshCw, ShieldCheck, Star } from "lucide-react";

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

const MSME_REG = "UDYAM-XX-00-0000000"; // Placeholder — replace with actual MSME number

function genCertId() {
  return "SV-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
}

function drawHexPattern(ctx: CanvasRenderingContext2D, W: number, H: number) {
  ctx.save();
  ctx.globalAlpha = 0.04;
  ctx.strokeStyle = "#00d4ff";
  ctx.lineWidth = 0.5;
  const size = 28;
  const rows = Math.ceil(H / (size * 1.5)) + 2;
  const cols = Math.ceil(W / (size * Math.sqrt(3))) + 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * size * Math.sqrt(3) + (r % 2) * (size * Math.sqrt(3)) / 2;
      const y = r * size * 1.5;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + size * Math.cos(angle);
        const py = y + size * Math.sin(angle);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCertificate(
  canvas: HTMLCanvasElement,
  name: string,
  course: string,
  certId: string,
  date: string,
  score: string
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;

  // ── Background ──
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#03070f");
  bg.addColorStop(0.5, "#06111f");
  bg.addColorStop(1, "#03070f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Hexagonal grid watermark
  drawHexPattern(ctx, W, H);

  // ── Glow blobs ──
  const g1 = ctx.createRadialGradient(W * 0.2, H * 0.3, 0, W * 0.2, H * 0.3, 300);
  g1.addColorStop(0, "rgba(0,212,255,0.12)");
  g1.addColorStop(1, "transparent");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(W * 0.8, H * 0.7, 0, W * 0.8, H * 0.7, 280);
  g2.addColorStop(0, "rgba(139,92,246,0.12)");
  g2.addColorStop(1, "transparent");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // ── Outer border ──
  const outerGrad = ctx.createLinearGradient(0, 0, W, H);
  outerGrad.addColorStop(0, "#00d4ff");
  outerGrad.addColorStop(0.33, "#8b5cf6");
  outerGrad.addColorStop(0.66, "#06b6d4");
  outerGrad.addColorStop(1, "#00d4ff");
  ctx.strokeStyle = outerGrad;
  ctx.lineWidth = 4;
  roundRect(ctx, 14, 14, W - 28, H - 28, 18);
  ctx.stroke();

  // Inner thin border
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  roundRect(ctx, 26, 26, W - 52, H - 52, 12);
  ctx.stroke();

  // ── Corner ornaments ──
  const corners = [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]];
  corners.forEach(([cx, cy]) => {
    ctx.strokeStyle = "rgba(0,212,255,0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,212,255,0.3)"; ctx.fill();
  });

  // ── Logo section ──
  ctx.textAlign = "center";
  // Star accent
  ctx.fillStyle = "#00d4ff";
  ctx.font = "14px Arial";
  ctx.fillText("✦  SKILLVERSE INTERNSHIP HUB  ✦", W / 2, 80);

  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.font = "10px Arial";
  ctx.letterSpacing = "3px";
  ctx.fillText("MSME REG: " + MSME_REG, W / 2, 98);
  ctx.letterSpacing = "0px";

  // Divider with gradient
  const div1 = ctx.createLinearGradient(60, 0, W - 60, 0);
  div1.addColorStop(0, "transparent");
  div1.addColorStop(0.3, "#00d4ff80");
  div1.addColorStop(0.7, "#8b5cf680");
  div1.addColorStop(1, "transparent");
  ctx.strokeStyle = div1;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(60, 112); ctx.lineTo(W - 60, 112); ctx.stroke();

  // ── "Certificate of Excellence" ──
  ctx.font = "italic 17px Georgia, serif";
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillText("Certificate of Excellence", W / 2, 148);

  // ── "THIS IS TO CERTIFY THAT" ──
  ctx.font = "11px 'Courier New', monospace";
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillText("T H I S   C E R T I F I E S   T H A T", W / 2, 185);

  // ── Name ──
  ctx.font = "bold 48px Georgia, serif";
  const nameGrad = ctx.createLinearGradient(W / 2 - 220, 0, W / 2 + 220, 0);
  nameGrad.addColorStop(0, "#e2e8f0");
  nameGrad.addColorStop(0.5, "#ffffff");
  nameGrad.addColorStop(1, "#e2e8f0");
  ctx.fillStyle = nameGrad;
  ctx.fillText(name || "Student Name", W / 2, 240);

  // Name underline
  const nw = ctx.measureText(name || "Student Name").width;
  const ul = ctx.createLinearGradient(W / 2 - nw / 2, 0, W / 2 + nw / 2, 0);
  ul.addColorStop(0, "#00d4ff");
  ul.addColorStop(1, "#8b5cf6");
  ctx.strokeStyle = ul;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(W / 2 - nw / 2, 250); ctx.lineTo(W / 2 + nw / 2, 250); ctx.stroke();

  // ── "has successfully completed" ──
  ctx.font = "14px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillText("has successfully completed the internship program in", W / 2, 285);

  // ── Course name ──
  const courseGrad = ctx.createLinearGradient(W / 2 - 180, 0, W / 2 + 180, 0);
  courseGrad.addColorStop(0, "#00d4ff");
  courseGrad.addColorStop(0.5, "#a78bfa");
  courseGrad.addColorStop(1, "#06b6d4");
  ctx.font = "bold 30px Arial, sans-serif";
  ctx.fillStyle = courseGrad;
  ctx.fillText(course || "Course Name", W / 2, 322);

  // ── Score badge (if available) ──
  if (score) {
    const badgeX = W / 2;
    const badgeY = 350;
    ctx.beginPath();
    ctx.roundRect(badgeX - 80, badgeY - 14, 160, 26, 13);
    ctx.fillStyle = "rgba(0,212,255,0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(0,212,255,0.3)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = "11px Arial";
    ctx.fillStyle = "#00d4ff";
    ctx.fillText(`Assessment Score: ${score}/25`, badgeX, badgeY + 4);
  }

  // Divider 2
  ctx.strokeStyle = div1;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(60, 380); ctx.lineTo(W - 60, 380); ctx.stroke();

  // ── Bottom 3-column section ──
  // LEFT: Issue date
  ctx.textAlign = "left";
  ctx.font = "10px Arial";
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillText("DATE OF ISSUE", 70, 405);
  ctx.font = "bold 13px Arial";
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fillText(date, 70, 422);

  // CENTER: Seal
  ctx.textAlign = "center";
  const sealX = W / 2, sealY = 415;
  const sealGrad = ctx.createRadialGradient(sealX, sealY, 0, sealX, sealY, 36);
  sealGrad.addColorStop(0, "rgba(0,212,255,0.25)");
  sealGrad.addColorStop(1, "rgba(139,92,246,0.08)");
  ctx.beginPath(); ctx.arc(sealX, sealY, 36, 0, Math.PI * 2);
  ctx.fillStyle = sealGrad; ctx.fill();
  ctx.strokeStyle = "#00d4ff60"; ctx.lineWidth = 1.5; ctx.stroke();
  // Inner ring
  ctx.beginPath(); ctx.arc(sealX, sealY, 27, 0, Math.PI * 2);
  ctx.strokeStyle = "#8b5cf640"; ctx.lineWidth = 1; ctx.stroke();
  ctx.font = "22px Arial"; ctx.fillStyle = "#00d4ff";
  ctx.fillText("★", sealX, sealY + 7);

  // RIGHT: Certificate ID
  ctx.textAlign = "right";
  ctx.font = "10px Arial";
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillText("CERTIFICATE ID", W - 70, 405);
  ctx.font = "bold 11px 'Courier New', monospace";
  ctx.fillStyle = "rgba(0,212,255,0.8)";
  ctx.fillText(certId, W - 70, 422);

  // ── Watermark footer ──
  ctx.textAlign = "center";
  ctx.font = "9px Arial";
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillText(
    "skillverse.in  ·  MSME Reg: " + MSME_REG + "  ·  Verified Digital Certificate  ·  Not for resale",
    W / 2,
    H - 18
  );
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

export default function Certificate() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [generated, setGenerated] = useState(false);
  const [certId] = useState(genCertId);
  const [date] = useState(() =>
    new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState("");

  useEffect(() => {
    const paid = sessionStorage.getItem("paymentVerified");
    const assessed = sessionStorage.getItem("assessmentCompleted");
    if (!paid || !assessed) {
      setLocation(assessed ? "/contribution" : "/assessment");
    } else {
      const savedCourse = sessionStorage.getItem("paidCourse");
      const savedScore = sessionStorage.getItem("assessmentScore");
      const savedName = sessionStorage.getItem("studentName");
      if (savedCourse) setCourse(savedCourse);
      if (savedScore) setScore(savedScore);
      if (savedName) setName(savedName);
    }
  }, [setLocation]);

  const handleGenerate = () => {
    if (!name.trim() || !course) return;
    sessionStorage.setItem("studentName", name.trim());
    setGenerated(true);
    setTimeout(() => {
      if (canvasRef.current) {
        drawCertificate(canvasRef.current, name.trim(), course, certId, date, score);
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

  return (
    <div className="min-h-screen bg-[#050a15] pt-24 pb-16 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/5 text-green-400 text-sm mb-6">
            <ShieldCheck className="w-4 h-4" />
            Assessment Passed — Certificate Unlocked
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-orbitron mb-4">
            Your <span className="gradient-text">Certificate</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Enter your full name to generate your official SkillVerse certificate with MSME registration.
          </p>
        </motion.div>

        {!generated ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel rounded-3xl p-8 border border-white/10"
          >
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">Full Name (as on certificate)</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-all text-lg"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">Course</label>
                <select
                  value={course}
                  onChange={e => setCourse(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 text-white focus:border-primary focus:outline-none transition-all text-base"
                  style={{ backgroundColor: "#0d1424" }}
                >
                  <option value="">-- Select course --</option>
                  {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Certificate features */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "MSME Certified", icon: "🏛️" },
                  { label: "Unique ID", icon: "🔐" },
                  { label: "Score Printed", icon: "⭐" },
                  { label: "PNG Download", icon: "📥" },
                ].map(item => (
                  <div key={item.label} className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                    <div className="text-xl mb-1">{item.icon}</div>
                    <p className="text-gray-300 text-xs">{item.label}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={handleGenerate}
                disabled={!name.trim() || !course}
                className="btn-apply w-full justify-center text-base disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                style={{ display: "flex" }}
              >
                <Award className="w-5 h-5" /> Generate Certificate
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
            <div className="rounded-2xl overflow-hidden border border-primary/30 shadow-[0_0_60px_rgba(0,212,255,0.15)]">
              <canvas ref={canvasRef} width={900} height={480} className="w-full h-auto block" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleDownload}
                className="btn-apply flex-1 justify-center"
                style={{ display: "flex" }}
              >
                <Download className="w-5 h-5" /> Download Certificate (PNG)
              </button>
              <button
                onClick={() => setGenerated(false)}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-white/20 text-gray-300 hover:bg-white/10 transition-all"
              >
                <RefreshCw className="w-4 h-4" /> Regenerate
              </button>
            </div>

            <div className="text-center space-y-1">
              <p className="text-xs text-gray-500">
                Certificate ID: <span className="text-primary font-mono">{certId}</span>
              </p>
              <p className="text-xs text-gray-500">
                MSME Reg: <span className="text-yellow-400 font-mono">{MSME_REG}</span> · Issued {date}
              </p>
              <div className="flex items-center justify-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                <span className="text-xs text-gray-500 ml-1">SkillVerse Verified</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
