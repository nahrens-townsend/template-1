import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, Camera, Leaf } from 'lucide-react';

const SERVICE_LINKS = [
  { label: 'Landscape Design', href: '/services/landscape-design' },
  { label: 'Hardscaping', href: '/services/hardscaping' },
  { label: 'Lawn Care', href: '/services/lawn-care' },
  { label: 'Tree Services', href: '/services/tree-services' },
  { label: 'Seasonal Services', href: '/services/seasonal' },
];

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-xl text-white mb-4">
            <Leaf className="text-brand-400" size={22} />
            <span>[Your Company]</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Transforming outdoor spaces across [Region]. Licensed, insured, and committed to quality since [Year].
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="p-2 bg-gray-800 rounded-lg hover:bg-brand-700 transition-colors"><Globe size={16} /></a>
            <a href="#" aria-label="Instagram" className="p-2 bg-gray-800 rounded-lg hover:bg-brand-700 transition-colors"><Camera size={16} /></a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Services</h3>
          <ul className="flex flex-col gap-2">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-400">
            <li className="flex items-center gap-2"><Phone size={14} /><a href="tel:" className="hover:text-white">(XXX) XXX-XXXX</a></li>
            <li className="flex items-center gap-2"><Mail size={14} /><a href="mailto:info@domain.com" className="hover:text-white">info@domain.com</a></li>
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" /><span>[Street Address], [City], [Province]</span></li>
          </ul>
          <p className="mt-4 text-xs text-gray-500">Mon–Fri 7am–6pm · Sat 8am–4pm</p>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap justify-between items-center gap-2 text-xs text-gray-500">
          <span>© {year} [Your Company]. All rights reserved.</span>
          <div className="flex gap-4">
            {NAV_LINKS.map((l) => <Link key={l.href} to={l.href} className="hover:text-gray-300 transition-colors">{l.label}</Link>)}
            <Link to="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
