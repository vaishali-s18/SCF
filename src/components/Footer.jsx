import { Mail, Phone, MapPin, Heart, Share2, Globe, Send, ArrowUpRight } from 'lucide-react';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Get Involved', href: '#get-involved' },
  { label: 'News & Updates', href: '#news' },
];

const programLinks = [
  { label: 'Education & Skills', href: '#education' },
  { label: 'Digital Literacy', href: '#digital' },
  { label: 'Community Service', href: '#community' },
  { label: 'Mentorship', href: '#mentorship' },
  { label: 'Workshops', href: '#workshops' },
];

const socialLinks = [
  { icon: Globe, href: '#', label: 'Twitter' },
  { icon: Heart, href: '#', label: 'Instagram' },
  { icon: Share2, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@shecan.org', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-20 pb-8 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* ── Top Section: 4-Column Grid ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1 — Brand */}
          <div>
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-forest flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-shadow duration-500">
                <span className="text-white font-display font-bold text-lg leading-none select-none">
                  S
                </span>
              </div>
              <span className="text-white font-bold text-xl font-display">
                She Can Foundation
              </span>
            </a>
            <p className="text-gray-400 mt-4 leading-relaxed">
              Empowering young minds through education, digital initiatives, and
              community-driven programs.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-sage-600 hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

      
          <div>
            <h4 className="text-white font-semibold font-display mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-sage-400 hover:translate-x-1 inline-flex transition-all duration-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h4 className="text-white font-semibold font-display mb-6">
              Programs
            </h4>
            <ul className="space-y-3">
              {programLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-sage-400 hover:translate-x-1 inline-flex transition-all duration-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h4 className="text-white font-semibold font-display mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@shecan.org"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300 group"
                >
                  <Mail size={18} className="text-sage-400 flex-shrink-0" />
                  <span>hello@shecan.org</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300 group"
                >
                  <Phone size={18} className="text-sage-400 flex-shrink-0" />
                  <span>+1 (234) 567-890</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin size={18} className="text-sage-400 flex-shrink-0" />
                <span>123 Community Lane, City, State</span>
              </li>
            </ul>
          </div>
        </div>

        
        <div className="mt-16 mb-12">
          <div className="bg-gray-900/80 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Text */}
            <div className="text-center lg:text-left">
              <h3 className="text-white font-display font-bold text-2xl mb-2">
                Stay Updated
              </h3>
              <p className="text-gray-400">
                Get the latest news and updates from She Can Foundation.
              </p>
            </div>

            
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full lg:w-72 bg-gray-800 border border-gray-700 rounded-full px-6 py-3 text-white placeholder-gray-500 outline-none focus:border-sage-500 transition-colors duration-300"
              />
              <button className="bg-gradient-to-r from-sage-500 to-sage-600 text-white rounded-full px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-glow active:scale-95 transition-all duration-300 whitespace-nowrap">
                <span className="hidden sm:inline">Subscribe</span>
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-gray-800" />

        {/* ── Bottom Bar ── */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
             She Can Foundation. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Made for the community
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-500 hover:text-white text-sm transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white text-sm transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
