'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-32 px-gutter bg-surface-container-low" id="a-propos-detail">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text narrative (Left side) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <span className="text-royal-gold font-semibold tracking-[0.3em] text-xs uppercase mb-6 block">
              À propos de FLORYANA
            </span>
            <h2 className="font-headline text-5xl md:text-6xl text-forest-green mb-8 leading-tight">
              Une Passion pour l'Élégance Florale
            </h2>
            <div className="space-y-6 text-on-surface-variant text-lg font-light leading-relaxed">
              <p>
                FLORYANA est votre fleuriste de choix à Rabat, passionné par la création de bouquets uniques et raffinés.
              </p>
              <p>
                Notre aventure a commencé avec une simple passion pour les fleurs et le souhait de partager leur beauté avec autrui.
              </p>
              <p>
                Nous sommes motivés par l’envie de rendre chaque moment spécial à travers des créations florales d'exception.
              </p>
            </div>
            <div className="mt-12">
              <a
                className="inline-flex items-center gap-4 border border-forest-green text-forest-green hover:bg-forest-green hover:text-surface px-8 py-4 font-medium tracking-[0.2em] text-xs uppercase transition-all rounded-full"
                href="#contact"
              >
                Nous Contacter
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Graphic & Image stack (Right side) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative mt-12 lg:mt-0 order-1 lg:order-2"
          >
            {/* Background gold decorative circle */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-royal-gold/10 circle-clip backdrop-blur-md border border-royal-gold/30 z-0"></div>
            
            {/* Image container */}
            <div className="relative z-10 w-full aspect-[4/5] border-[8px] border-surface shadow-2xl arch-clip overflow-hidden">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.8 }}
                alt="Composition florale élégante"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8MxdgD4VgCHvfVQ8VyVg4uYcO9MI4kEZ6jwTTustbeJBIMAaoeH6_55AwyLGlsSACvdT4RTTiSqHBCyc_byfNbEtWGdu4rkRD3QLRnHVQQ533XeCYnecvz7efRNTLioj9ofihw5p-1M5vQhVYknLYflfSKThzbgN5pWFAtoEM5h3YFtkHygv91rfdzmZr5VH_sXV0QiVQd3I8g7C5JDm8WfF2gu7MwdeoKsgBt23ofWLQrrPul2-6AXHKhtDcrs4G1VGHSCj_Bgs"
              />
            </div>

            {/* Signature Quote Plaque */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-10 -left-10 bg-surface p-8 border border-royal-gold/30 max-w-xs shadow-lg rounded-tl-[3rem] rounded-br-[3rem] z-20"
            >
              <p className="text-forest-green font-headline text-xl italic leading-relaxed">
                "Transformer chaque moment en souvenir inoubliable"
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
