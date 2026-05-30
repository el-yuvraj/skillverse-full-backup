import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Quote, Star, CheckCircle2 } from "lucide-react";

const EXPERTS = [
  {
    name: "Arjun Mehta",
    title: "Web Development Expert",
    exp: "8",
    bio: "Full Stack Architect | Ex-Google India | Open Source Contributor",
    domain: "arjunmehta.dev",
    glow: "#00d4ff",
    bgGradient: "linear-gradient(135deg, #00d4ff, #0077ff)",
    quote: "The web is a canvas — every line of code you write is a brushstroke that shapes someone's experience. I didn't just learn to code; I learned to build worlds. And I'm here to teach you how to do the same.",
    expertise: ["React & Next.js Architecture", "Node.js & REST APIs", "Full Stack System Design", "Open Source Development", "Performance Optimization", "GitHub & CI/CD Workflows"]
  },
  {
    name: "Priya Sharma",
    title: "AI & Machine Learning",
    exp: "6",
    bio: "AI Research Lead | LLM Specialist | Published Researcher",
    domain: "priyasharma.ai",
    glow: "#a855f7",
    bgGradient: "linear-gradient(135deg, #a855f7, #7e22ce)",
    quote: "AI is not magic — it's mathematics with imagination. I've spent 6 years decoding the language of machines, and now I want to give you the power to speak it fluently. The future belongs to those who understand intelligence.",
    expertise: ["Large Language Models (LLMs)", "Prompt Engineering", "Machine Learning Pipelines", "NLP & Transformers", "AI Research & Publishing", "Python for AI/ML"]
  },
  {
    name: "Rahul Gupta",
    title: "DevOps & Cloud",
    exp: "10",
    bio: "Senior DevOps Engineer | AWS Certified | Platform Architect",
    domain: "rahulgupta.cloud",
    glow: "#22c55e",
    bgGradient: "linear-gradient(135deg, #22c55e, #15803d)",
    quote: "In the world of DevOps, speed and stability aren't opposites — they're partners. I've scaled systems that serve millions of users. My mission is to show you how infrastructure can be your greatest competitive advantage.",
    expertise: ["Docker & Kubernetes", "AWS & Cloud Architecture", "CI/CD Pipeline Design", "Linux & Shell Scripting", "Jenkins & GitLab CI", "Site Reliability Engineering"]
  },
  {
    name: "Sneha Reddy",
    title: "Python & Data Science",
    exp: "7",
    bio: "Data Engineer | Kaggle Grandmaster | Python Core Contributor",
    domain: "snehareddy.io",
    glow: "#eab308",
    bgGradient: "linear-gradient(135deg, #eab308, #a16207)",
    quote: "Data is the new oil, but raw data is worthless without insight. I've competed on Kaggle, contributed to Python's core, and built data pipelines serving Fortune 500 companies. Let me show you how to turn numbers into decisions.",
    expertise: ["Python Programming", "Data Analysis & Pandas", "Machine Learning with Scikit-learn", "Data Visualization", "SQL & Database Management", "Kaggle Competition Strategy"]
  },
  {
    name: "Vikram Nair",
    title: "Java & Backend",
    exp: "9",
    bio: "Java Architect | Spring Boot Expert | Microservices Specialist",
    domain: "vikramnair.dev",
    glow: "#f97316",
    bgGradient: "linear-gradient(135deg, #f97316, #c2410c)",
    quote: "Java is the backbone of enterprise software — it powers banks, hospitals, and governments. In 9 years I've architected systems that process billions of transactions. I'll teach you to build software that lasts decades, not just months.",
    expertise: ["Core Java & OOP Mastery", "Spring Boot & Spring MVC", "Microservices Architecture", "REST & GraphQL APIs", "JPA, Hibernate & JDBC", "Exception Handling & Design Patterns"]
  },
  {
    name: "Divya Kapoor",
    title: "Digital Marketing",
    exp: "5",
    bio: "SEO Strategist | Growth Hacker | Google Ads Certified",
    domain: "divyakapoor.in",
    glow: "#ec4899",
    bgGradient: "linear-gradient(135deg, #ec4899, #be185d)",
    quote: "Marketing in 2025 is a science — every click, every keyword, every campaign can be measured and optimised. I've grown brands from zero to 100K monthly visitors using nothing but smart strategy and data. I'll show you how to make the internet work for you.",
    expertise: ["SEO & On-Page Optimisation", "Google Ads & PPC Campaigns", "Social Media Marketing", "Content Strategy & Copywriting", "Google Analytics & Data Insights", "Email Marketing & Automation"]
  }
];

export default function Experts() {
  const [selectedExpert, setSelectedExpert] = useState<typeof EXPERTS[0] | null>(null);

  return (
    <div className="min-h-screen bg-[#050a15] text-white pt-24 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 font-orbitron tracking-tight"
          >
            Meet Our <span className="gradient-text">Expert Mentors</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-8"
          >
            Learn directly from industry professionals with proven track records.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex flex-wrap justify-center gap-4 px-6 py-3 rounded-2xl glass-panel border border-white/10"
          >
            <div className="flex items-center gap-2"><span className="text-primary font-bold text-xl">50+</span><span className="text-gray-400 text-sm uppercase tracking-wider">Experts</span></div>
            <div className="w-px h-6 bg-white/20 hidden sm:block"></div>
            <div className="flex items-center gap-2"><span className="text-purple-400 font-bold text-xl">10,000+</span><span className="text-gray-400 text-sm uppercase tracking-wider">Students Taught</span></div>
            <div className="w-px h-6 bg-white/20 hidden sm:block"></div>
            <div className="flex items-center gap-2"><span className="text-green-400 font-bold text-xl">15+</span><span className="text-gray-400 text-sm uppercase tracking-wider">Industries</span></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERTS.map((expert, i) => {
            const initials = expert.name.split(' ').map(n => n[0]).join('');
            return (
              <motion.div
                key={expert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="expert-card glass-panel rounded-2xl p-6 group flex flex-col items-center text-center h-full relative"
                style={{ "--glow-color": expert.glow } as React.CSSProperties}
              >
                <motion.div
                  animate={{ y: [0, -10, 0], opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 w-12 h-12 rounded-full blur-xl"
                  style={{ background: expert.glow }}
                />

                <div className="relative mb-6">
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-lg group-hover:rotate-12 transition-transform duration-500 relative z-10"
                    style={{ background: expert.bgGradient }}
                  >
                    {initials}
                  </div>
                  <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-[#050a15] rounded-full z-20 animate-pulse"></div>
                  <div
                    className="absolute inset-0 rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: expert.glow }}
                  ></div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 font-orbitron">{expert.name}</h3>
                <p className="gradient-text font-semibold mb-3">{expert.title}</p>

                <div className="w-full bg-white/5 rounded-full h-2 mb-4 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(parseInt(expert.exp) * 10, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full rounded-full relative"
                    style={{ background: expert.glow }}
                  >
                    <div className="absolute right-0 top-0 bottom-0 w-10 bg-white/30 blur-sm"></div>
                  </motion.div>
                </div>
                <p className="text-xs text-gray-400 mb-4 uppercase tracking-widest">{expert.exp} Years Experience</p>

                <p className="text-sm text-gray-300 mb-6 flex-grow">{expert.bio}</p>

                <a href={`https://${expert.domain}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors mb-6">
                  {expert.domain} <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  onClick={() => setSelectedExpert(expert)}
                  className="w-full py-2.5 rounded-xl font-bold text-sm text-[#050a15] transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ background: expert.glow, boxShadow: `0 0 15px ${expert.glow}40` }}
                >
                  View Profile
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedExpert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
            onClick={() => setSelectedExpert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 40 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl p-8 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
                border: `1px solid ${selectedExpert.glow}40`,
                boxShadow: `0 0 60px ${selectedExpert.glow}30, 0 0 120px ${selectedExpert.glow}15`
              }}
            >
              {/* Top glow bar */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: selectedExpert.bgGradient }} />

              {/* Close button */}
              <button
                onClick={() => setSelectedExpert(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Avatar + name */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
                  style={{ background: selectedExpert.bgGradient, boxShadow: `0 0 20px ${selectedExpert.glow}60` }}
                >
                  {selectedExpert.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-orbitron">{selectedExpert.name}</h3>
                  <p className="text-sm font-semibold" style={{ color: selectedExpert.glow }}>{selectedExpert.title}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
                    <span className="text-xs text-gray-400 ml-1">{selectedExpert.exp} yrs exp</span>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div
                className="relative rounded-2xl p-5 mb-6"
                style={{ background: `${selectedExpert.glow}10`, border: `1px solid ${selectedExpert.glow}25` }}
              >
                <Quote className="w-8 h-8 absolute -top-3 -left-2 opacity-30" style={{ color: selectedExpert.glow }} />
                <p className="text-gray-200 text-sm leading-relaxed italic pl-4">
                  "{selectedExpert.quote}"
                </p>
              </div>

              {/* Expertise */}
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 font-semibold">Areas of Expertise</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedExpert.expertise.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex items-center gap-2 text-sm text-gray-300"
                    >
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: selectedExpert.glow }} />
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Domain footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <a
                  href={`https://${selectedExpert.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm transition-colors hover:opacity-80"
                  style={{ color: selectedExpert.glow }}
                >
                  {selectedExpert.domain} <ExternalLink className="w-3 h-3" />
                </a>
                <span className="text-xs text-gray-500">SkillVerse Verified Mentor</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
