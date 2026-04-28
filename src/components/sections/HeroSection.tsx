import heroImg from '../../assets/hero.png';
import { Phone, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface CtaButton {
  label: string;
  href: string;
}

interface HeroSectionProps {
  headline?: string;
  subheadline?: string;
  ctaPrimary?: CtaButton;
  ctaSecondary?: CtaButton;
  bgMedia?: string;
}

export default function HeroSection({
  headline = 'Your Trusted Landscaping Experts in [City]',
  subheadline = 'Licensed, insured, and committed to transforming your outdoor space — from design to completion.',
  ctaPrimary = { label: 'Call (XXX) XXX-XXXX', href: 'tel:' },
  ctaSecondary = { label: 'Get a Free Estimate', href: '/contact' },
  bgMedia,
}: HeroSectionProps) {
  const bg = bgMedia || heroImg;
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight"
        >
          {headline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-white/85 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          {subheadline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <a
            href={ctaPrimary.href}
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg transition-all active:scale-95"
          >
            <Phone size={20} />
            {ctaPrimary.label}
          </a>
          <Link
            to={ctaSecondary.href}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border-2 border-white text-white hover:bg-white hover:text-brand-700 font-bold text-lg px-8 py-4 rounded-xl transition-all active:scale-95"
          >
            {ctaSecondary.label}
          </Link>
        </motion.div>
      </div>
      <a
        href="#trust-bar"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
