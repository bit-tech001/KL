import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, ArrowUpRight, Share2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="section-padding py-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-8 group">
              <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">K</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                KRISHNA <span className="text-brand-accent">AI</span> LINKS
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-xs">
              Pioneering the synthesis of human creativity and predictive intelligence to build the world's most effective growth engines.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Twitter, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Share2, href: '#' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-accent hover:border-brand-accent transition-all hover:-translate-y-1"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-sm font-medium text-slate-600 hover:text-brand-accent transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-sm font-medium text-slate-600 hover:text-brand-accent transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="text-sm font-medium text-slate-600 hover:text-brand-accent transition-colors">About the Studio</Link></li>
              <li><Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-brand-accent transition-colors">Free Consultation</Link></li>
              <li><a href="#" className="text-sm font-medium text-slate-600 hover:text-brand-accent transition-colors">Case Studies</a></li>
            </ul>
          </div>

          {/* Services Quick Taps */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Expertise</h4>
            <ul className="space-y-4">
              <li><span className="text-sm font-medium text-slate-600 hover:text-brand-accent cursor-pointer transition-colors">Precision Ads</span></li>
              <li><span className="text-sm font-medium text-slate-600 hover:text-brand-accent cursor-pointer transition-colors">Web Architecture</span></li>
              <li><span className="text-sm font-medium text-slate-600 hover:text-brand-accent cursor-pointer transition-colors">Growth Modeling</span></li>
              <li><span className="text-sm font-medium text-slate-600 hover:text-brand-accent cursor-pointer transition-colors">User Experience</span></li>
              <li><span className="text-sm font-medium text-slate-600 hover:text-brand-accent cursor-pointer transition-colors">Content Intelligence</span></li>
            </ul>
          </div>

          {/* Contact Bar */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Contact Studio</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <Mail className="w-4 h-4 text-brand-accent mt-1" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Inquiries</p>
                  <p className="text-sm font-medium text-slate-600">hello@krishnaailinks.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Phone className="w-4 h-4 text-brand-accent mt-1" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Direct Line</p>
                  <p className="text-sm font-medium text-slate-600">+1 (555) 982-3410</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[11px] font-medium text-slate-400">
            © {currentYear} Krishna AI Links. Designed for the Sovereign Brand. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <a href="#" className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hover:text-brand-accent">Privacy</a>
            <a href="#" className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hover:text-brand-accent">Terms</a>
            <a href="#" className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hover:text-brand-accent">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
