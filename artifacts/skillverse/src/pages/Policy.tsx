import { motion } from "framer-motion";
import { Shield, AlertTriangle, CheckCircle2, FileText, Users, CreditCard, Lock, Mail } from "lucide-react";
import { Link } from "wouter";

const sections = [
  {
    icon: AlertTriangle,
    color: "#f59e0b",
    title: "No Job Guarantee Policy",
    content: [
      "SkillVerse Internship Hub does NOT guarantee employment, job placement, or interviews after completion of any course or internship program.",
      "Our programs are designed to enhance your technical skills, build your portfolio, and prepare you for the industry — but final placement depends on your individual performance, market conditions, and employer decisions.",
      "Any claim by third parties suggesting guaranteed placement via SkillVerse is false and not authorised by us.",
      "We strongly advise candidates to continue developing skills, networking, and applying to companies independently alongside their training.",
    ],
  },
  {
    icon: CheckCircle2,
    color: "#22c55e",
    title: "Purpose of Certification",
    content: [
      "The certificate issued by SkillVerse Internship Hub is a skill-completion certificate, not an academic or university-equivalent qualification.",
      "It certifies that the candidate has completed the specified internship program and submitted a project demonstrating their learning.",
      "The certificate is intended to support your resume and portfolio, showcasing your initiative and skill development to potential employers.",
      "SkillVerse certificates are issued as digital documents (PNG format) and carry our MSME registration number as proof of our registered status.",
      "We do not misrepresent our certificates as government-issued or university-affiliated credentials.",
    ],
  },
  {
    icon: CreditCard,
    color: "#00d4ff",
    title: "Payment & Contribution Policy",
    content: [
      "The training, study material, and mentorship provided by SkillVerse are completely free of charge.",
      "A one-time contribution of ₹50 is collected solely to cover website hosting, maintenance, and operational costs — not as a fee for education.",
      "This contribution is non-refundable once the payment has been verified and certificate access has been granted.",
      "We do not collect payments via cash, direct bank transfers outside our verified UPI ID, or third-party agents. Always pay only via the QR code displayed on our official website.",
      "If you have concerns about a payment, contact us at skillverse.support@gmail.com within 48 hours of transaction.",
    ],
  },
  {
    icon: Lock,
    color: "#8b5cf6",
    title: "Data Privacy & Security",
    content: [
      "We collect only the information necessary for program registration: name, email address, WhatsApp number, and city/address.",
      "Your personal information is never sold, rented, or shared with third parties for marketing purposes.",
      "Payment screenshots uploaded for verification are used solely for internal payment confirmation and are not stored beyond 30 days.",
      "We use industry-standard security practices to protect your data. However, no system is 100% secure — please use a strong password and avoid sharing your registration details.",
      "By registering on SkillVerse, you consent to receiving program-related communications via email and WhatsApp. You may unsubscribe at any time.",
    ],
  },
  {
    icon: Users,
    color: "#ec4899",
    title: "Code of Conduct",
    content: [
      "All registered learners are expected to maintain respectful and professional conduct across all SkillVerse platforms and communications.",
      "Sharing of course materials, assessments, or certificate access credentials with non-registered individuals is strictly prohibited.",
      "Any attempt to manipulate, falsify, or plagiarise the skill assessment will result in immediate disqualification and cancellation of certificate.",
      "SkillVerse reserves the right to revoke certificates found to have been obtained through dishonest means.",
      "Harassment, abuse, or inappropriate communication directed at mentors, staff, or fellow learners will result in permanent account suspension.",
    ],
  },
  {
    icon: FileText,
    color: "#f97316",
    title: "Intellectual Property",
    content: [
      "All course content, study materials, video sessions, assessments, and website designs are the intellectual property of SkillVerse Internship Hub.",
      "You may use the materials for personal learning only. Reproducing, redistributing, or selling our content in any form is strictly prohibited.",
      "Project work submitted by learners remains the intellectual property of the respective learner. SkillVerse may feature exemplary projects in promotional materials with prior consent.",
      "The SkillVerse name, logo, and branding may not be used in any personal or commercial projects without written permission.",
    ],
  },
  {
    icon: Shield,
    color: "#06b6d4",
    title: "Disclaimer of Warranties",
    content: [
      "SkillVerse Internship Hub provides its programs and services on an 'as-is' and 'as-available' basis without warranties of any kind.",
      "We do not warrant that the website will be error-free, uninterrupted, or free from viruses or harmful components.",
      "While we strive to keep all course content accurate and up-to-date, we do not guarantee that all information is complete, current, or free from errors.",
      "SkillVerse shall not be liable for any direct, indirect, incidental, or consequential damages arising from use of our platform or reliance on our services.",
      "Career outcomes described in testimonials or success stories are individual results and may not be typical for all learners.",
    ],
  },
  {
    icon: Mail,
    color: "#a78bfa",
    title: "Contact & Grievance Redressal",
    content: [
      "For any queries, concerns, or complaints, reach us at: skillverse.support@gmail.com",
      "We aim to respond to all queries within 2-3 business days.",
      "For payment disputes, please email us with your transaction ID, UPI reference number, and registered email address.",
      "For certificate-related issues, include your full name, course, and certificate ID in your email.",
      "We are committed to resolving all legitimate grievances fairly and transparently.",
    ],
  },
];

export default function Policy() {
  return (
    <div className="min-h-screen bg-[#050a15] text-white pt-24 pb-16 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm mb-6">
            <Shield className="w-4 h-4" />
            Legal & Policy Information
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">
            Terms & <span className="gradient-text">Policies</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Please read these policies carefully before registering on SkillVerse. By using our platform, you agree to all terms stated below.
          </p>
          <p className="text-gray-500 text-sm mt-3">Last updated: May 2025 · MSME Registered Entity</p>
        </motion.div>

        {/* Quick nav */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel rounded-2xl p-5 border border-white/10 mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">Quick Navigation</p>
          <div className="flex flex-wrap gap-2">
            {sections.map(s => (
              <a
                key={s.title}
                href={`#${s.title.replace(/\s+/g, "-").toLowerCase()}`}
                className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-gray-300 hover:border-primary/40 hover:text-primary transition-all"
              >
                {s.title}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.div
                id={section.title.replace(/\s+/g, "-").toLowerCase()}
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel rounded-2xl border border-white/10 overflow-hidden"
              >
                {/* Section header */}
                <div
                  className="px-6 py-4 flex items-center gap-3 border-b border-white/10"
                  style={{ background: `${section.color}10` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${section.color}20`, color: section.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-white font-bold text-lg font-orbitron">{section.title}</h2>
                </div>

                {/* Content */}
                <div className="px-6 py-5 space-y-3">
                  {section.content.map((point, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: section.color }}
                      />
                      <p className="text-gray-300 text-sm leading-relaxed">{point}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 p-6 rounded-2xl border border-primary/20 bg-primary/5 text-center"
        >
          <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-gray-300 text-sm leading-relaxed mb-2">
            SkillVerse Internship Hub is an MSME-registered organisation committed to providing quality skill development to youth across India.
          </p>
          <p className="text-gray-500 text-xs">
            These policies are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in India.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            <Link href="/register">
              <span className="text-primary text-sm hover:underline cursor-pointer">Register Now</span>
            </Link>
            <span className="text-gray-600">|</span>
            <Link href="/about">
              <span className="text-primary text-sm hover:underline cursor-pointer">About Us</span>
            </Link>
            <span className="text-gray-600">|</span>
            <a href="mailto:skillverse.support@gmail.com" className="text-primary text-sm hover:underline">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
