import { motion } from "framer-motion";
import { ExternalLink, Zap } from "lucide-react";
import { Link } from "wouter";

const EXPERTS = [
  {
    name: "Arjun Mehta",
    title: "Web Development Expert",
    exp: "8",
    bio: "Full Stack Architect | Ex-Google India | Open Source Contributor",
    domain: "arjunmehta.dev",
    glow: "#00d4ff",
    bgGradient: "linear-gradient(135deg, #00d4ff, #0077ff)"
  },
  {
    name: "Priya Sharma",
    title: "AI & Machine Learning",
    exp: "6",
    bio: "AI Research Lead | LLM Specialist | Published Researcher",
    domain: "priyasharma.ai",
    glow: "#a855f7",
    bgGradient: "linear-gradient(135deg, #a855f7, #7e22ce)"
  },
  {
    name: "Rahul Gupta",
    title: "DevOps & Cloud",
    exp: "10",
    bio: "Senior DevOps Engineer | AWS Certified | Platform Architect",
    domain: "rahulgupta.cloud",
    glow: "#22c55e",
    bgGradient: "linear-gradient(135deg, #22c55e, #15803d)"
  },
  {
    name: "Sneha Reddy",
    title: "Python & Data Science",
    exp: "7",
    bio: "Data Engineer | Kaggle Grandmaster | Python Core Contributor",
    domain: "snehareddy.io",
    glow: "#eab308",
    bgGradient: "linear-gradient(135deg, #eab308, #a16207)"
  },
  {
    name: "Vikram Nair",
    title: "Java & Backend",
    exp: "9",
    bio: "Java Architect | Spring Boot Expert | Microservices Specialist",
    domain: "vikramnair.dev",
    glow: "#f97316",
    bgGradient: "linear-gradient(135deg, #f97316, #c2410c)"
  },
  {
    name: "Divya Kapoor",
    title: "Digital Marketing",
    exp: "5",
    bio: "SEO Strategist | Growth Hacker | Google Ads Certified",
    domain: "divyakapoor.in",
    glow: "#ec4899",
    bgGradient: "linear-gradient(135deg, #ec4899, #be185d)"
  }
];

export default function Experts() {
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
            <div className="flex items-center gap-2"><span className="text-primary font-bold text-xl">50+</span> <span className="text-gray-400 text-sm uppercase tracking-wider">Experts</span></div>
            <div className="w-px h-6 bg-white/20 hidden sm:block"></div>
            <div className="flex items-center gap-2"><span className="text-purple-400 font-bold text-xl">10,000+</span> <span className="text-gray-400 text-sm uppercase tracking-wider">Students Taught</span></div>
            <div className="w-px h-6 bg-white/20 hidden sm:block"></div>
            <div className="flex items-center gap-2"><span className="text-green-400 font-bold text-xl">15+</span> <span className="text-gray-400 text-sm uppercase tracking-wider">Industries</span></div>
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
                {/* Floating particles */}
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
                  {/* Online indicator */}
                  <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-[#050a15] rounded-full z-20 animate-pulse"></div>
                  {/* Avatar Glow */}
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
                  className="w-full py-2.5 rounded-xl font-bold text-sm text-[#050a15] transition-all duration-300 hover:scale-105"
                  style={{ background: expert.glow, boxShadow: `0 0 15px ${expert.glow}40` }}
                >
                  View Profile
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
