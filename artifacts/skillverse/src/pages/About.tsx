import { motion } from "framer-motion";
import { Users, Award, BookOpen, ThumbsUp, Target, Eye, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-[#050a15] text-white">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden border-b border-white/10 animated-gradient-bg">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          >
            About <span className="gradient-text">SkillVerse</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Democratizing technical education and empowering the next generation of digital innovators.
          </motion.p>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 text-primary">Our Story</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Founded in 2024, SkillVerse emerged from a simple observation: the gap between academic learning and industry requirements was widening. Many talented students lacked access to quality, practical training.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We built this platform to provide free, high-quality, hands-on training programs that simulate real-world work environments. We believe that financial constraints should never be a barrier to education and career growth.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-2xl border border-primary/20 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 text-primary/10">
                <Target size={100} />
              </div>
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-white">
                <Target className="text-primary" /> Our Mission
              </h3>
              <p className="text-gray-400">To bridge the skill gap by providing accessible, industry-standard technological training to aspiring professionals worldwide.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 rounded-2xl border border-purple-500/20 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 text-purple-500/10">
                <Eye size={100} />
              </div>
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-white">
                <Eye className="text-purple-400" /> Our Vision
              </h3>
              <p className="text-gray-400">To be the global hub where raw potential meets professional excellence, creating a workforce ready for the future of tech.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#0a1128] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, stat: "10,000+", label: "Students Trained" },
              { icon: Award, stat: "8,500+", label: "Certifications" },
              { icon: BookOpen, stat: "7", label: "Core Tracks" },
              { icon: ThumbsUp, stat: "98%", label: "Satisfaction Rate" }
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto w-16 h-16 rounded-full glass-panel flex items-center justify-center mb-4 text-primary border border-white/10">
                  <s.icon size={28} />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{s.stat}</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Note */}
      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <Globe className="w-16 h-16 mx-auto text-primary mb-6 opacity-80" />
        <h2 className="text-3xl font-bold mb-6">Driven by Experts</h2>
        <p className="text-gray-400 leading-relaxed text-lg">
          Our curriculum is crafted and maintained by a dedicated group of industry professionals from leading tech companies. While we operate anonymously to focus on the mission rather than personal branding, our commitment to your success is absolute.
        </p>
      </section>
    </div>
  );
}
