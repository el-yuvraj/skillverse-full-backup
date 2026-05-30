import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, Briefcase, Award, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const TOPICS = [
  "Midjourney Basics to Mastery",
  "Leonardo AI Workflows",
  "Flux and Stable Diffusion",
  "Advanced Prompt Engineering",
  "Parameters & Variations",
  "Lighting & Composition in AI",
  "Consistent Character Creation",
  "Image Editing & Upscaling"
];

const OUTCOMES = [
  "Generate photorealistic and stylized images using Midjourney and Flux.",
  "Write complex prompts targeting specific art styles and camera angles.",
  "Maintain character and style consistency across multiple generations.",
  "Incorporate AI image generation into professional design workflows.",
  "Upscale and edit generated images for production use."
];

export default function ImageGeneration() {
  return (
    <div className="min-h-screen bg-[#050a15] text-white pt-16">
      {/* Hero Banner */}
      <section className="relative py-20 px-4 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-900/20 to-purple-900/20" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-400 text-sm font-semibold mb-6">
              Creative Tech Path
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">AI Image Generation</h1>
            <p className="text-xl text-gray-300 max-w-2xl mb-8 leading-relaxed">
              Turn imagination into reality. Master Midjourney, Flux, and Leonardo AI to create stunning professional-grade artwork and assets.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-primary" />
                <span>8 Weeks</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg">
                <Award className="w-5 h-5 text-yellow-400" />
                <span>Certificate Included</span>
              </div>
            </div>

            <Link href="/register">
              <Button size="lg" className="bg-pink-600 text-white hover:bg-pink-700 glow-hover text-lg px-8">
                Apply Now <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold mb-4 text-pink-400">What is this course?</h2>
              <p className="text-gray-300 leading-relaxed">
                This course is a deep dive into the rapidly evolving world of AI artistry. We go beyond basic prompts to teach you how to control composition, lighting, style, and parameters to produce exactly what you envision. You will learn workflows combining multiple tools to create production-ready assets.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold mb-4 text-pink-400">Why Learn This?</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Visual content creation has been revolutionized. Marketers, game developers, authors, and designers are using AI to generate high-quality assets in a fraction of the time. Mastering these tools gives you a massive competitive advantage in any creative or digital marketing role.
              </p>
              
              <h3 className="text-xl font-semibold mb-4 text-white mt-8">Career Opportunities</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {['AI Concept Artist', 'Digital Marketing Creator', 'Game Asset Designer', 'Creative Technologist'].map((role, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10">
                    <Briefcase className="w-5 h-5 text-pink-400" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold mb-6 text-pink-400">Learning Outcomes</h2>
              <ul className="space-y-4">
                {OUTCOMES.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{outcome}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="md:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
              className="sticky top-24 space-y-8"
            >
              <div className="p-6 rounded-2xl glass-panel border border-pink-500/20">
                <h3 className="text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">Topics Covered</h3>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic, i) => (
                    <span key={i} className="px-3 py-1.5 bg-pink-500/10 text-pink-300 text-sm rounded-md border border-pink-500/20">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl glass-panel border border-yellow-500/20 text-center">
                <Award className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2 text-white">Certification</h3>
                <p className="text-gray-400 text-sm mb-6">Receive an industry-recognized certificate upon successful completion of all projects.</p>
                <Link href="/register">
                  <Button className="w-full bg-pink-600 text-white hover:bg-pink-700">Enroll Now</Button>
                </Link>
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </div>
  );
}
