import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Rocket, Zap } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const courses = [
  { name: "Web Development", path: "/courses/web-development" },
  { name: "Generative AI", path: "/courses/gen-ai" },
  { name: "Python", path: "/courses/python" },
  { name: "Java", path: "/courses/java" },
  { name: "DevOps", path: "/courses/devops" },
  { name: "Application Support", path: "/courses/application-support" },
  { name: "AI Image Generation", path: "/courses/image-generation" },
  { name: "Digital Marketing & SEO", path: "/courses/digital-marketing" }
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10 shadow-md backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center space-x-2 cursor-pointer">
              <Rocket className="w-8 h-8 text-primary animate-pulse" />
              <span className="font-bold text-xl tracking-tighter gradient-text font-orbitron">SkillVerse</span>
            </div>
          </Link>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link href="/">
                <span className={`cursor-pointer hover:text-primary transition-colors ${location === '/' ? 'text-primary' : 'text-gray-300'}`}>Home</span>
              </Link>
              
              <div className="relative group" onMouseEnter={() => setIsCoursesOpen(true)} onMouseLeave={() => setIsCoursesOpen(false)}>
                <button className="flex items-center space-x-1 cursor-pointer hover:text-primary transition-colors text-gray-300">
                  <span>Courses</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                <AnimatePresence>
                  {isCoursesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-56 rounded-md shadow-lg glass-panel overflow-hidden"
                    >
                      <div className="py-1">
                        {courses.map((course) => (
                          <Link key={course.path} href={course.path}>
                            <span className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/10 hover:text-primary cursor-pointer transition-colors">
                              {course.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/technologies">
                <span className={`cursor-pointer hover:text-primary transition-colors ${location === '/technologies' ? 'text-primary' : 'text-gray-300'}`}>Technologies</span>
              </Link>
              <Link href="/experts">
                <span className={`cursor-pointer hover:text-primary transition-colors ${location === '/experts' ? 'text-primary' : 'text-gray-300'}`}>Experts</span>
              </Link>
              <Link href="/about">
                <span className={`cursor-pointer hover:text-primary transition-colors ${location === '/about' ? 'text-primary' : 'text-gray-300'}`}>About</span>
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <Link href="/register" className="btn-apply">
              <Zap className="w-4 h-4" /> Apply Now
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass-panel border-t border-white/10"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/">
                <span className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10">Home</span>
              </Link>
              <div className="px-3 py-2 space-y-1">
                <div className="text-base font-medium text-gray-300">Courses</div>
                <div className="pl-4 space-y-1">
                  {courses.map((course) => (
                    <Link key={course.path} href={course.path}>
                      <span className="block px-3 py-2 rounded-md text-sm font-medium text-gray-400 hover:text-white hover:bg-white/10">{course.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/technologies">
                <span className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10">Technologies</span>
              </Link>
              <Link href="/about">
                <span className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10">About</span>
              </Link>
              <Link href="/register">
                <span className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:text-primary/80">Apply Now</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
