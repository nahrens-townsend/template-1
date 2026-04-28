import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import type { ProcessStep } from '../../types';

const DEFAULT_STEPS: ProcessStep[] = [
  { number: 1, title: 'Request a Free Quote', description: "Tell us about your project online or by phone. We'll get back to you within 24 hours." },
  { number: 2, title: 'We Design Your Vision', description: 'Our team visits your property and creates a custom plan tailored to your goals and budget.' },
  { number: 3, title: 'We Build & You Enjoy', description: 'Our crew handles everything from start to final cleanup. You just enjoy the results.' },
];

interface ProcessStepsProps {
  steps?: ProcessStep[];
}

export default function ProcessSteps({ steps = DEFAULT_STEPS }: ProcessStepsProps) {
  return (
    <section className="py-20 px-4 bg-brand-700">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="How It Works" subtitle="Simple, stress-free process from quote to completion." titleClassName="text-white" className="mb-12 [&_p]:text-brand-200" />
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-white/15 border-2 border-white/30 flex items-center justify-center mb-5">
                <span className="font-display font-bold text-2xl text-white">{step.number}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-white/20" />
              )}
              <h3 className="font-semibold text-xl text-white mb-2">{step.title}</h3>
              <p className="text-brand-200 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
