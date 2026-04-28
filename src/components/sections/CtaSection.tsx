import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CtaSectionProps {
  headline?: string;
  subtext?: string;
  phoneCta?: string;
  formCta?: string;
  bgImage?: string;
}

export default function CtaSection({
  headline = 'Ready to Transform Your Outdoor Space?',
  subtext = "Request a free, no-obligation estimate today. We'll get back to you within 24 hours.",
  phoneCta = '(XXX) XXX-XXXX',
  formCta = 'Request an Estimate',
  bgImage,
}: CtaSectionProps) {
  return (
    <section
      className="relative py-20 px-4 overflow-hidden"
      style={bgImage ? { backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: 'linear-gradient(135deg, #15803d 0%, #14532d 100%)' }}
    >
      {bgImage && <div className="absolute inset-0 bg-brand-800/75" />}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">{headline}</h2>
        <p className="mt-4 text-white/80 text-lg">{subtext}</p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a
            href={`tel:${phoneCta.replace(/\D/g, '')}`}
            className="inline-flex items-center gap-2 bg-white text-brand-700 font-bold px-8 py-4 rounded-xl hover:bg-brand-50 transition-colors shadow-lg"
          >
            <Phone size={20} />
            {phoneCta}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl transition-colors"
          >
            {formCta} <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
