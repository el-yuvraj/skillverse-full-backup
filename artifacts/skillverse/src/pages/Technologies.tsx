import { motion } from "framer-motion";
import {
  BrainCircuit, Sparkles, Cpu, ExternalLink, Palette,
  Code2, FileCode, Coffee, Container, Network,
  GitBranch, Github, Terminal, Wrench, Layers,
  Search, TrendingUp, Share2, BookOpen, Send,
  Cloud, Database, Shield, Zap, Globe
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const TECHNOLOGIES = [
  {
    name: "HTML5",
    icon: Code2,
    gradient: "linear-gradient(135deg, #e34f26, #f06529)",
    glow: "#e34f26",
    what: "The standard markup language for documents designed to be displayed in a web browser.",
    why: "It provides the basic structure of sites.",
    advantages: ["Semantic tags", "Accessibility", "SEO friendly"],
    scope: "Frontend Developer, Web Designer",
  },
  {
    name: "CSS3",
    icon: Palette,
    gradient: "linear-gradient(135deg, #1572b6, #33a9dc)",
    glow: "#1572b6",
    what: "Style sheet language used for describing the presentation of a document written in HTML.",
    why: "Essential for visual design and layout.",
    advantages: ["Responsive design", "Animations", "Modular code"],
    scope: "Frontend Developer, UI Developer",
  },
  {
    name: "JavaScript",
    icon: FileCode,
    gradient: "linear-gradient(135deg, #f7df1e, #f0a500)",
    glow: "#f7df1e",
    what: "High-level, often just-in-time compiled language that conforms to the ECMAScript standard.",
    why: "Adds interactivity to web pages.",
    advantages: ["Versatility", "Rich ecosystem", "Full-stack capable"],
    scope: "Full Stack Developer",
  },
  {
    name: "Python",
    icon: Terminal,
    gradient: "linear-gradient(135deg, #3776ab, #ffd343)",
    glow: "#3776ab",
    what: "Interpreted, high-level, general-purpose programming language.",
    why: "Great for data science, AI, and backend.",
    advantages: ["Readability", "Massive libraries", "Rapid development"],
    scope: "Data Scientist, Backend Developer",
  },
  {
    name: "Java",
    icon: Coffee,
    gradient: "linear-gradient(135deg, #e76f00, #5382a1)",
    glow: "#e76f00",
    what: "Class-based, object-oriented programming language.",
    why: "Enterprise-level application development.",
    advantages: ["Platform independent", "Robust security", "Multithreading"],
    scope: "Enterprise Developer, Android Dev",
  },
  {
    name: "Docker",
    icon: Container,
    gradient: "linear-gradient(135deg, #0db7ed, #384d54)",
    glow: "#0db7ed",
    what: "Platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
    why: "Consistent environments across development and production.",
    advantages: ["Portability", "Scalability", "Isolation"],
    scope: "DevOps Engineer, SRE",
  },
  {
    name: "Kubernetes",
    icon: Network,
    gradient: "linear-gradient(135deg, #326ce5, #2e86de)",
    glow: "#326ce5",
    what: "Open-source container-orchestration system for automating application deployment, scaling, and management.",
    why: "Manages complex containerized applications.",
    advantages: ["Auto-scaling", "Self-healing", "Load balancing"],
    scope: "Cloud Engineer, DevOps Architect",
  },
  {
    name: "Jenkins",
    icon: Wrench,
    gradient: "linear-gradient(135deg, #d33833, #ef3d3a)",
    glow: "#d33833",
    what: "Open source automation server.",
    why: "Automates parts of software development related to building, testing, and deploying.",
    advantages: ["Continuous Integration", "Plugins", "Community support"],
    scope: "Release Engineer, DevOps",
  },
  {
    name: "Git",
    icon: GitBranch,
    gradient: "linear-gradient(135deg, #f05032, #e44c2e)",
    glow: "#f05032",
    what: "Distributed version-control system for tracking changes in source code.",
    why: "Essential for team collaboration.",
    advantages: ["Branching", "Speed", "Data integrity"],
    scope: "All Developers",
  },
  {
    name: "GitHub",
    icon: Github,
    gradient: "linear-gradient(135deg, #333333, #666666)",
    glow: "#888888",
    what: "Provider of Internet hosting for software development and version control using Git.",
    why: "Code hosting and CI/CD pipelines.",
    advantages: ["Collaboration", "Actions", "Security"],
    scope: "All Developers",
  },
  {
    name: "Generative AI",
    icon: BrainCircuit,
    gradient: "linear-gradient(135deg, #8b5cf6, #a78bfa)",
    glow: "#8b5cf6",
    what: "Type of artificial intelligence that can create new content.",
    why: "Automating content creation and problem solving.",
    advantages: ["Creativity", "Efficiency", "Personalization"],
    scope: "AI Engineer, Prompt Engineer",
  },
  {
    name: "Prompt Engineering",
    icon: Sparkles,
    gradient: "linear-gradient(135deg, #f59e0b, #fbbf24)",
    glow: "#f59e0b",
    what: "Process of structuring text that can be interpreted and understood by a generative AI model.",
    why: "Maximizing the output quality of LLMs.",
    advantages: ["Precision", "Cost reduction", "Workflow automation"],
    scope: "AI Specialist, Tech Lead",
  },
  {
    name: "Artificial Intelligence",
    icon: Cpu,
    gradient: "linear-gradient(135deg, #06b6d4, #0891b2)",
    glow: "#06b6d4",
    what: "Intelligence demonstrated by machines, as opposed to natural intelligence displayed by animals and humans.",
    why: "Solving complex problems at scale.",
    advantages: ["Pattern recognition", "Predictive modeling", "Automation"],
    scope: "Machine Learning Engineer",
  },
  {
    name: "DevOps",
    icon: Layers,
    gradient: "linear-gradient(135deg, #22c55e, #16a34a)",
    glow: "#22c55e",
    what: "Set of practices combining software development and IT operations to shorten the development lifecycle.",
    why: "Accelerates delivery of high-quality software.",
    advantages: ["Faster releases", "Collaboration", "Reliability"],
    scope: "DevOps Engineer, Platform Engineer",
  },
  {
    name: "SEO",
    icon: Search,
    gradient: "linear-gradient(135deg, #ec4899, #be185d)",
    glow: "#ec4899",
    what: "Search Engine Optimisation — the practice of increasing the quantity and quality of organic traffic to a website through search engine results.",
    why: "Businesses need organic visibility to reduce paid ad spend and build long-term brand authority.",
    advantages: ["Long-term traffic", "High ROI vs paid ads", "Brand credibility"],
    scope: "SEO Specialist, Digital Marketing Executive",
  },
  {
    name: "Google Ads & PPC",
    icon: TrendingUp,
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    glow: "#f59e0b",
    what: "Pay-Per-Click advertising on Google and other platforms, where businesses bid on keywords to show ads to targeted users.",
    why: "Fastest way to drive targeted traffic and conversions for businesses of any size.",
    advantages: ["Immediate results", "Precise targeting", "Measurable ROI"],
    scope: "PPC Specialist, Performance Marketer",
  },
  {
    name: "Social Media Marketing",
    icon: Share2,
    gradient: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    glow: "#8b5cf6",
    what: "Using platforms like Instagram, LinkedIn, Facebook, and YouTube to build brand awareness, engage audiences, and drive conversions.",
    why: "Billions of users spend hours daily on social media — it's where your audience already is.",
    advantages: ["Wide reach", "Community building", "Viral potential"],
    scope: "Social Media Manager, Content Strategist",
  },
  {
    name: "Content Marketing",
    icon: BookOpen,
    gradient: "linear-gradient(135deg, #06b6d4, #0284c7)",
    glow: "#06b6d4",
    what: "Creating and distributing valuable, relevant content to attract, engage, and retain a defined target audience.",
    why: "Content drives SEO, builds trust, and nurtures leads through the buyer journey.",
    advantages: ["Builds authority", "Evergreen traffic", "Low-cost leads"],
    scope: "Content Strategist, Copywriter, Inbound Marketer",
  },
  {
    name: "Email Marketing",
    icon: Send,
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    glow: "#10b981",
    what: "Sending targeted emails to prospects and customers to promote products, nurture leads, and maintain engagement.",
    why: "Email has the highest ROI of any marketing channel — $42 returned per $1 spent on average.",
    advantages: ["Highest ROI", "Direct audience access", "Automation-friendly"],
    scope: "Email Marketer, CRM Specialist, Growth Hacker",
    docs: "https://mailchimp.com/resources/",
  },
];

const AWS_TECHNOLOGIES = [
  {
    name: "Amazon EC2",
    icon: Cpu,
    gradient: "linear-gradient(135deg, #ff9900, #e67300)",
    glow: "#ff9900",
    what: "Elastic Compute Cloud — scalable virtual servers in the cloud. Run applications without buying physical hardware.",
    why: "EC2 powers most cloud-hosted applications. It's the foundation of AWS infrastructure.",
    advantages: ["Auto Scaling", "Pay-as-you-go pricing", "Dozens of instance types"],
    scope: "Cloud Engineer, DevOps Engineer, AWS Solutions Architect",
    docs: "https://docs.aws.amazon.com/ec2/",
  },
  {
    name: "Amazon S3",
    icon: Database,
    gradient: "linear-gradient(135deg, #3f8624, #5cac34)",
    glow: "#5cac34",
    what: "Simple Storage Service — object storage to store and retrieve any amount of data at any time from anywhere.",
    why: "S3 is the most widely used cloud storage service. Used for backups, static websites, media files, and big data.",
    advantages: ["99.999999999% durability", "Lifecycle policies", "Static website hosting"],
    scope: "Cloud Architect, Data Engineer, Full Stack Developer",
    docs: "https://docs.aws.amazon.com/s3/",
  },
  {
    name: "AWS IAM",
    icon: Shield,
    gradient: "linear-gradient(135deg, #dd344c, #a51e30)",
    glow: "#dd344c",
    what: "Identity and Access Management — securely control access to AWS services and resources for your users.",
    why: "IAM is essential for AWS security. Every AWS deployment needs proper IAM configuration to prevent breaches.",
    advantages: ["Fine-grained permissions", "MFA support", "Role-based access"],
    scope: "Cloud Security Engineer, DevSecOps, AWS Administrator",
    docs: "https://docs.aws.amazon.com/iam/",
  },
  {
    name: "AWS Lambda",
    icon: Zap,
    gradient: "linear-gradient(135deg, #ff9900, #c07408)",
    glow: "#ff9900",
    what: "Serverless compute service — run code in response to events without provisioning or managing servers.",
    why: "Lambda enables event-driven architectures. Pay only for the compute time you use — no idle costs.",
    advantages: ["Zero server management", "Automatic scaling", "Supports many runtimes (Python, Node, Java)"],
    scope: "Serverless Developer, Cloud Architect, Backend Engineer",
    docs: "https://docs.aws.amazon.com/lambda/",
  },
  {
    name: "Amazon RDS",
    icon: Database,
    gradient: "linear-gradient(135deg, #527fff, #2250d4)",
    glow: "#527fff",
    what: "Relational Database Service — managed cloud database supporting MySQL, PostgreSQL, Oracle, SQL Server, and Aurora.",
    why: "RDS handles backups, patching, and failover automatically — letting you focus on your application.",
    advantages: ["Automated backups", "Multi-AZ failover", "Read replicas"],
    scope: "Database Administrator, Backend Developer, Cloud Engineer",
    docs: "https://docs.aws.amazon.com/rds/",
  },
  {
    name: "Amazon VPC",
    icon: Globe,
    gradient: "linear-gradient(135deg, #8c4fff, #6a35cc)",
    glow: "#8c4fff",
    what: "Virtual Private Cloud — logically isolated section of the AWS cloud where you launch resources in a virtual network you define.",
    why: "VPC gives you complete control over your virtual networking environment, including IP ranges, subnets, and route tables.",
    advantages: ["Network isolation", "Custom routing", "Security groups & NACLs"],
    scope: "Network Engineer, Cloud Architect, DevOps Engineer",
    docs: "https://docs.aws.amazon.com/vpc/",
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
                <Card 
                  className="glass-panel border-white/10 bg-white/5 h-full flex flex-col group transition-all duration-300 relative tech-card overflow-hidden hover:-translate-y-2"
                  style={{ boxShadow: `0 0 0 rgba(0,0,0,0)` }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 10px 30px -10px ${tech.glow}60, 0 0 15px ${tech.glow}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 0 rgba(0,0,0,0)`;
                  }}
                >
                  <div 
                    className="absolute top-0 left-0 right-0 h-[3px]"
                    style={{ background: tech.glow }}
                  ></div>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div 
                        className="tech-icon-circle text-white shadow-lg"
                        style={{ 
                          background: tech.gradient,
                          boxShadow: `0 0 15px ${tech.glow}60`
                        }}
                      >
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
                    <a href={(tech as { docs?: string }).docs || "#"} target="_blank" rel="noopener noreferrer" className="w-full">
                      <Button variant="ghost" className="w-full justify-between border border-white/10 hover:bg-white/10 hover:text-white text-gray-300">
                        Official Documentation <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </a>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* ── AWS Cloud Section ── */}
        <div className="mt-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff9900]/30 bg-[#ff9900]/10 text-[#ff9900] text-sm font-semibold mb-4">
              <Cloud className="w-4 h-4" /> Cloud Computing — AWS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Amazon Web <span style={{ color: "#ff9900" }}>Services</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Master the world's leading cloud platform. AWS powers 33% of the internet — learn the core services used by every major tech company.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AWS_TECHNOLOGIES.map((tech, i) => {
              const Icon = tech.icon;
              return (
                <motion.div key={tech.name}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Card
                    className="glass-panel border-white/10 bg-white/5 h-full flex flex-col group transition-all duration-300 relative overflow-hidden hover:-translate-y-2"
                    style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 10px 30px -10px ${tech.glow}60, 0 0 15px ${tech.glow}20`; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)"; }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: tech.gradient }} />
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="tech-icon-circle text-white shadow-lg"
                          style={{ background: tech.gradient, boxShadow: `0 0 15px ${tech.glow}60` }}
                        >
                          <Icon className="w-8 h-8" />
                        </div>
                        <CardTitle className="text-xl text-white">{tech.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold mb-1" style={{ color: "#ff9900" }}>What is it?</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">{tech.what}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold mb-1" style={{ color: "#ff9900" }}>Why use it?</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">{tech.why}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold mb-2" style={{ color: "#ff9900" }}>Key Advantages</h4>
                        <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside pl-4">
                          {tech.advantages.map((adv, j) => <li key={j}>{adv}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold mb-1" style={{ color: "#ff9900" }}>Career Scope</h4>
                        <p className="text-gray-300 text-sm font-medium">{tech.scope}</p>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <a href={tech.docs} target="_blank" rel="noopener noreferrer" className="w-full">
                        <Button variant="ghost"
                          className="w-full justify-between text-gray-300 hover:text-white hover:bg-white/10"
                          style={{ border: "1px solid rgba(255,153,0,0.2)" }}
                        >
                          AWS Official Docs <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </a>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
