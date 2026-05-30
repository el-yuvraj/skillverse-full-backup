import { motion } from "framer-motion";
import {
  BrainCircuit, Sparkles, Cpu, ExternalLink, Palette,
  Code2, FileCode, Coffee, Container, Network,
  GitBranch, Github, Terminal, Wrench, Layers
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const TECHNOLOGIES = [
  {
    name: "HTML5",
    icon: Code2,
    color: "text-orange-500",
    what: "The standard markup language for documents designed to be displayed in a web browser.",
    why: "It provides the basic structure of sites.",
    advantages: ["Semantic tags", "Accessibility", "SEO friendly"],
    scope: "Frontend Developer, Web Designer",
  },
  {
    name: "CSS3",
    icon: Palette,
    color: "text-blue-500",
    what: "Style sheet language used for describing the presentation of a document written in HTML.",
    why: "Essential for visual design and layout.",
    advantages: ["Responsive design", "Animations", "Modular code"],
    scope: "Frontend Developer, UI Developer",
  },
  {
    name: "JavaScript",
    icon: FileCode,
    color: "text-yellow-400",
    what: "High-level, often just-in-time compiled language that conforms to the ECMAScript standard.",
    why: "Adds interactivity to web pages.",
    advantages: ["Versatility", "Rich ecosystem", "Full-stack capable"],
    scope: "Full Stack Developer",
  },
  {
    name: "Python",
    icon: Terminal,
    color: "text-blue-400",
    what: "Interpreted, high-level, general-purpose programming language.",
    why: "Great for data science, AI, and backend.",
    advantages: ["Readability", "Massive libraries", "Rapid development"],
    scope: "Data Scientist, Backend Developer",
  },
  {
    name: "Java",
    icon: Coffee,
    color: "text-red-500",
    what: "Class-based, object-oriented programming language.",
    why: "Enterprise-level application development.",
    advantages: ["Platform independent", "Robust security", "Multithreading"],
    scope: "Enterprise Developer, Android Dev",
  },
  {
    name: "Docker",
    icon: Container,
    color: "text-blue-400",
    what: "Platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
    why: "Consistent environments across development and production.",
    advantages: ["Portability", "Scalability", "Isolation"],
    scope: "DevOps Engineer, SRE",
  },
  {
    name: "Kubernetes",
    icon: Network,
    color: "text-blue-500",
    what: "Open-source container-orchestration system for automating application deployment, scaling, and management.",
    why: "Manages complex containerized applications.",
    advantages: ["Auto-scaling", "Self-healing", "Load balancing"],
    scope: "Cloud Engineer, DevOps Architect",
  },
  {
    name: "Jenkins",
    icon: Wrench,
    color: "text-red-400",
    what: "Open source automation server.",
    why: "Automates parts of software development related to building, testing, and deploying.",
    advantages: ["Continuous Integration", "Plugins", "Community support"],
    scope: "Release Engineer, DevOps",
  },
  {
    name: "Git",
    icon: GitBranch,
    color: "text-orange-600",
    what: "Distributed version-control system for tracking changes in source code.",
    why: "Essential for team collaboration.",
    advantages: ["Branching", "Speed", "Data integrity"],
    scope: "All Developers",
  },
  {
    name: "GitHub",
    icon: Github,
    color: "text-white",
    what: "Provider of Internet hosting for software development and version control using Git.",
    why: "Code hosting and CI/CD pipelines.",
    advantages: ["Collaboration", "Actions", "Security"],
    scope: "All Developers",
  },
  {
    name: "Generative AI",
    icon: BrainCircuit,
    color: "text-purple-400",
    what: "Type of artificial intelligence that can create new content.",
    why: "Automating content creation and problem solving.",
    advantages: ["Creativity", "Efficiency", "Personalization"],
    scope: "AI Engineer, Prompt Engineer",
  },
  {
    name: "Prompt Engineering",
    icon: Sparkles,
    color: "text-yellow-300",
    what: "Process of structuring text that can be interpreted and understood by a generative AI model.",
    why: "Maximizing the output quality of LLMs.",
    advantages: ["Precision", "Cost reduction", "Workflow automation"],
    scope: "AI Specialist, Tech Lead",
  },
  {
    name: "Artificial Intelligence",
    icon: Cpu,
    color: "text-cyan-400",
    what: "Intelligence demonstrated by machines, as opposed to natural intelligence displayed by animals and humans.",
    why: "Solving complex problems at scale.",
    advantages: ["Pattern recognition", "Predictive modeling", "Automation"],
    scope: "Machine Learning Engineer",
  },
  {
    name: "DevOps",
    icon: Layers,
    color: "text-green-400",
    what: "Set of practices combining software development and IT operations to shorten the development lifecycle.",
    why: "Accelerates delivery of high-quality software.",
    advantages: ["Faster releases", "Collaboration", "Reliability"],
    scope: "DevOps Engineer, Platform Engineer",
  },
];

export default function Technologies() {
  return (
    <div className="min-h-screen bg-[#050a15] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Core <span className="gradient-text">Technologies</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            The tech stack we teach is carefully selected based on current industry demands and future trends.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNOLOGIES.map((tech, i) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="glass-panel border-white/10 bg-white/5 h-full flex flex-col glow-hover group transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${tech.color} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <CardTitle className="text-xl text-white">{tech.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-1">What is it?</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{tech.what}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-1">Why use it?</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{tech.why}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-2">Key Advantages</h4>
                      <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside pl-4">
                        {tech.advantages.map((adv, j) => (
                          <li key={j}>{adv}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-1">Career Scope</h4>
                      <p className="text-gray-300 text-sm font-medium">{tech.scope}</p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="ghost" className="w-full justify-between border border-white/10 hover:bg-white/10 hover:text-white text-gray-300">
                      Explore Resources <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
