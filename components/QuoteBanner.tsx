'use client';

import { motion } from 'framer-motion';

export default function QuoteBanner() {
  return (
    <section className="py-40 px-gutter bg-forest-green text-surface relative overflow-hidden">
      {/* Background soft lighting glow */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-royal-gold/50 to-transparent mix-blend-overlay"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center border-y border-royal-gold/40 py-20 relative z-10 bg-forest-green/90 backdrop-blur-sm px-8"
      >
        {/* Floating top badge with botanical icon */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-forest-green px-6 border border-royal-gold/40 rounded-full py-2">
          <svg
            className="w-8 h-8 text-royal-gold animate-pulse"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
            />
          </svg>
        </div>

        {/* Citations Content */}
        <h3 className="font-headline text-4xl md:text-5xl text-royal-gold mb-8 italic">
          L'Art du Détail
        </h3>
        <p className="text-surface/90 text-xl md:text-2xl leading-loose font-light max-w-2xl mx-auto">
          Chaque pétale compte. Nos artisans fleuristes apportent une attention méticuleuse à chaque composition pour refléter la beauté de vos sentiments avec une précision inégalée.
        </p>
      </motion.div>
    </section>
  );
}
