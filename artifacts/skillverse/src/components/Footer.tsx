import { Link } from "wouter";
import { Github, Linkedin, Twitter, Instagram, Mail, Phone, MapPin, Rocket } from "lucide-react";

export default function Footer() {
  return (
    <footer className="glass-panel border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Rocket className="w-6 h-6 text-primary" />
              <span className="font-bold text-xl tracking-tighter gradient-text font-orbitron">SkillVerse</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering the next generation of tech leaders with free, industry-relevant internship programs and certifications. Step into the future of education.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors glow-hover p-2 rounded-full glass-panel">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#0a66c2] transition-colors glow-hover p-2 rounded-full glass-panel">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors glow-hover p-2 rounded-full glass-panel">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors glow-hover p-2 rounded-full glass-panel">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/"><span className="hover:text-primary cursor-pointer transition-colors">Home</span></Link></li>
              <li><Link href="/about"><span className="hover:text-primary cursor-pointer transition-colors">About Us</span></Link></li>
              <li><Link href="/technologies"><span className="hover:text-primary cursor-pointer transition-colors">Technologies</span></Link></li>
              <li><Link href="/register"><span className="hover:text-primary cursor-pointer transition-colors">Apply Now</span></Link></li>
              <li><Link href="/contribution"><span className="hover:text-primary cursor-pointer transition-colors">Support Us</span></Link></li>
              <li><Link href="/experts"><span className="hover:text-primary cursor-pointer transition-colors">Our Experts</span></Link></li>
              <li><Link href="/policy"><span className="hover:text-primary cursor-pointer transition-colors">Terms & Policies</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Top Courses</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/courses/web-development"><span className="hover:text-primary cursor-pointer transition-colors">Web Development</span></Link></li>
              <li><Link href="/courses/digital-marketing"><span className="hover:text-primary cursor-pointer transition-colors">Digital Marketing & SEO</span></Link></li>
              <li><Link href="/courses/gen-ai"><span className="hover:text-primary cursor-pointer transition-colors">Generative AI</span></Link></li>
              <li><Link href="/courses/python"><span className="hover:text-primary cursor-pointer transition-colors">Python Programming</span></Link></li>
              <li><Link href="/courses/java"><span className="hover:text-primary cursor-pointer transition-colors">Java Development</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <span>support@skillverse.edu</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <span>123 Tech Park, Cyber City<br />Bangalore, 560001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; 2025 SkillVerse Internship Hub. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link href="/policy"><span className="hover:text-white transition-colors cursor-pointer">Terms & Policies</span></Link>
            <a href="mailto:skillverse.support@gmail.com" className="hover:text-white transition-colors">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
