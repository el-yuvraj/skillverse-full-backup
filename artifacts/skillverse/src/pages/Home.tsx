import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  Code2,
  BrainCircuit,
  TerminalSquare,
  Coffee,
  CloudCog,
  Headset,
  Image as ImageIcon,
  BookOpen,
  Trophy,
  Briefcase,
  Award,
  Users,
  Star,
  Quote,
  TrendingUp,
  Zap,
  Mail,
  Phone,
  MapPin,
  Send
} from "lucide-react";

const TYPING_PHRASES = [
  "Build Your Future.",
  "Master New Skills.",
  "Get Industry Ready.",
  "Launch Your Career."
];

const COURSES = [
  {
    id: "web-development",
    title: "Web Development",
    icon: Code2,
    description: "Master modern web technologies including React, Node.js, and full-stack architecture.",
    color: "text-blue-400"
  },
  {
    id: "gen-ai",
    title: "Generative AI",
    icon: BrainCircuit,
    description: "Learn to build and deploy advanced AI models, LLMs, and prompt engineering.",
    color: "text-purple-400"
  },
  {
    id: "python",
    title: "Python Programming",
    icon: TerminalSquare,
    description: "From basics to advanced applications in data science and automation.",
    color: "text-yellow-400"
  },
  {
    id: "java",
    title: "Java Development",
    icon: Coffee,
    description: "Enterprise-grade software development using Core Java and Spring Boot.",
    color: "text-red-400"
  },
  {
    id: "devops",
    title: "DevOps",
    icon: CloudCog,
    description: "Streamline development pipelines with Docker, Kubernetes, and CI/CD tools.",
    color: "text-green-400"
  },
  {
    id: "application-support",
    title: "Application Support",
    icon: Headset,
    description: "Master ITIL processes, troubleshooting, and enterprise incident management.",
    color: "text-cyan-400"
  },
  {
    id: "image-generation",
    title: "AI Image Generation",
    icon: ImageIcon,
    description: "Create stunning visuals using Midjourney, Stable Diffusion, and DALL-E.",
    color: "text-pink-400"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & SEO",
    icon: TrendingUp,
    description: "Master SEO, Google Ads, social media, and content marketing strategies.",
    color: "text-pink-400"
  }
];

const FEATURES = [
  { icon: BookOpen, title: "Free Learning Resources", desc: "Access premium content absolutely free." },
  { icon: Briefcase, title: "Industry-Oriented Projects", desc: "Build a portfolio with real-world applications." },
  { icon: Trophy, title: "Internship Opportunity", desc: "Get practical experience upon completion." },
  { icon: Award, title: "Certification", desc: "Earn verified certificates to boost your resume." },
  { icon: Users, title: "Community Support", desc: "Join a thriving network of learners and mentors." }
];

const TESTIMONIALS = [
  { name: "Rahul Sharma", course: "Web Development", text: "The practical projects helped me land my first job as a frontend developer.", rating: 5 },
  { name: "Priya Patel", course: "Generative AI", text: "Incredible curriculum! The AI concepts were explained so clearly.", rating: 5 },
  { name: "Amit Kumar", course: "DevOps", text: "Transitioning to a DevOps role was seamless thanks to the hands-on labs.", rating: 4 },
  { name: "Neha Singh", course: "Python Programming", text: "The perfect start for my data science journey. Highly recommended!", rating: 5 }
];

export default function Home() {
  const { toast } = useToast();
  const [typingText, setTypingText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    let timeout: NodeJS.Timeout;

    if (isDeleting) {
      if (typingText.length > 0) {
        timeout = setTimeout(() => setTypingText(currentPhrase.substring(0, typingText.length - 1)), 50);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      }
    } else {
      if (typingText.length < currentPhrase.length) {
        timeout = setTimeout(() => setTypingText(currentPhrase.substring(0, typingText.length + 1)), 100);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    }

    return () => clearTimeout(timeout);
  }, [typingText, isDeleting, phraseIndex]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden animated-gradient-bg">
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Floating Icons */}
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 left-[10%] text-primary/30 hidden md:block">
          <Code2 size={64} />
        </motion.div>
        <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute bottom-1/4 right-[10%] text-purple-500/30 hidden md:block">
          <BrainCircuit size={64} />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight font-orbitron">
              Learn. Build. <br />
              <span className="gradient-text">{typingText}</span>
              <span className="animate-pulse text-primary">|</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join our Free Internship Programs and Enhance Your Career with Industry-Relevant Skills. Step into the command center of your future.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register" className="btn-apply text-lg px-8 py-4">
                <Zap className="w-5 h-5" /> Apply Now
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-lg px-8 glass-panel border-white/20 text-white hover:bg-white/10"
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Courses
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 bg-[#050a15] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured <span className="gradient-text">Programs</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Choose from our intensive tracks designed to make you industry-ready.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {COURSES.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-panel border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 h-full flex flex-col glow-hover group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-500" />
                  <CardHeader>
                    <course.icon className={`w-10 h-10 mb-4 ${course.color}`} />
                    <CardTitle className="text-xl text-white">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription className="text-gray-400 text-sm leading-relaxed">
                      {course.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-3">
                    <Link href={`/courses/${course.id}`} className="w-full">
                      <Button variant="outline" className="w-full border-white/10 hover:bg-white/10 text-white">
                        Learn More
                      </Button>
                    </Link>
                    <Link href="/register" className="btn-apply w-full justify-center">
                      <Zap className="w-4 h-4" /> Apply Now
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-[#050a15] to-[#0a1128] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose <span className="text-primary">SkillVerse?</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-6 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="mx-auto w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#0a1128] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-orbitron">Student <span className="text-purple-400">Success</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-panel p-8 rounded-2xl relative"
              >
                <Quote className="absolute top-4 right-4 text-white/5 w-16 h-16" />
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                <div>
                  <h4 className="text-white font-semibold">{t.name}</h4>
                  <span className="text-primary text-sm">{t.course}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Experts Teaser */}
      <section className="py-24 bg-[#050a15] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-orbitron">
            Learn from the <span className="gradient-text">Best Minds</span> in the Industry
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-16">
            Get mentored by experienced professionals who have built systems at scale.
          </p>

          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {[
              { name: "Arjun Mehta", initial: "A", glow: "#00d4ff", role: "Web Dev" },
              { name: "Priya Sharma", initial: "P", glow: "#a855f7", role: "AI/ML" },
              { name: "Rahul Gupta", initial: "R", glow: "#22c55e", role: "DevOps" }
            ].map((expert, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="expert-card glass-panel p-6 rounded-2xl flex flex-col items-center w-48"
                style={{ "--glow-color": expert.glow } as React.CSSProperties}
              >
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4 shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${expert.glow}, transparent)` }}
                >
                  {expert.initial}
                </div>
                <h4 className="text-white font-bold text-lg font-orbitron">{expert.name}</h4>
                <p className="text-sm text-gray-400">{expert.role}</p>
              </motion.div>
            ))}
          </div>

          <Link href="/experts" className="btn-apply inline-flex">
            View All Experts
          </Link>
        </div>
      </section>

      {/* Contact Us */}
      <section className="py-24 bg-[#0a1128] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-orbitron">
                Get In <span className="gradient-text">Touch</span>
              </h2>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                Have questions about our programs or need guidance on which course to choose? Our team is here to help you navigate your career path.
              </p>

              <div className="space-y-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  className="flex items-center gap-4 glass-panel p-6 rounded-2xl relative overflow-hidden group"
                >
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute right-4 top-4 text-primary/10">
                    <Mail size={64} />
                  </motion.div>
                  <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 relative z-10 group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-white font-semibold mb-1">Email Us</h4>
                    <p className="text-gray-400">support@skillverse.in</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                  className="flex items-center gap-4 glass-panel p-6 rounded-2xl relative overflow-hidden group"
                >
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute right-4 top-4 text-green-500/10">
                    <Phone size={64} />
                  </motion.div>
                  <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0 relative z-10 group-hover:scale-110 transition-transform">
                    <Phone size={24} />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-white font-semibold mb-1">WhatsApp</h4>
                    <p className="text-gray-400">+91 98765 43210</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                  className="flex items-center gap-4 glass-panel p-6 rounded-2xl relative overflow-hidden group"
                >
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className="absolute right-4 top-4 text-pink-500/10">
                    <MapPin size={64} />
                  </motion.div>
                  <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0 relative z-10 group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-white font-semibold mb-1">Location</h4>
                    <p className="text-gray-400">Mumbai, Maharashtra, India</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="glass-panel p-8 rounded-2xl relative"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  form.reset();
                  toast({
                    title: "Message sent!",
                    description: "We'll reply within 24 hours.",
                  });
                }}
                className="space-y-6"
                id="contact-form"
              >
                <div className="relative group pt-4">
                  <input type="text" id="name" required className="neon-input peer" placeholder=" " />
                  <label htmlFor="name" className="absolute left-0 top-6 text-gray-400 transition-all duration-300 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:text-primary cursor-text">
                    Your Name
                  </label>
                </div>
                
                <div className="relative group pt-4">
                  <input type="email" id="email" required className="neon-input peer" placeholder=" " />
                  <label htmlFor="email" className="absolute left-0 top-6 text-gray-400 transition-all duration-300 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:text-primary cursor-text">
                    Email Address
                  </label>
                </div>

                <div className="relative group pt-4">
                  <input type="text" id="subject" required className="neon-input peer" placeholder=" " />
                  <label htmlFor="subject" className="absolute left-0 top-6 text-gray-400 transition-all duration-300 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:text-primary cursor-text">
                    Subject
                  </label>
                </div>

                <div className="relative group pt-4">
                  <textarea id="message" required rows={4} className="neon-input peer resize-none" placeholder=" "></textarea>
                  <label htmlFor="message" className="absolute left-0 top-6 text-gray-400 transition-all duration-300 peer-focus:-top-2 peer-focus:text-primary peer-focus:text-sm peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-sm peer-[:not(:placeholder-shown)]:text-primary cursor-text">
                    Your Message
                  </label>
                </div>

                <button type="submit" className="btn-apply w-full justify-center mt-4">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden animated-gradient-bg">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-orbitron">Ready to Transform Your Career?</h2>
          <p className="text-xl text-gray-300 mb-10">Start Your Learning Journey Today. No hidden fees. Just pure knowledge.</p>
          <Link href="/register" className="btn-apply text-lg px-12 py-4">
            <Zap className="w-5 h-5" /> Apply Now
          </Link>
        </div>
      </section>
    </div>
  );
}
