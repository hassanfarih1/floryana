'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FloatingPetal } from './FloralIllustrations';

export default function Hero() {
  const words = ["Réinventé", "Sublimé", "Imaginé"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = words[currentWordIndex];
    const speed = isDeleting ? 60 : 120;

    if (!isDeleting && displayedText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentWord.substring(0, prev.length - 1)
            : currentWord.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentWordIndex]);

  // Config for scattered floating petals in the background
  const petals = [
    { left: '8%', delay: 0, scale: 0.7, duration: 20 },
    { left: '20%', delay: 4, scale: 1.1, duration: 24 },
    { left: '38%', delay: 1, scale: 0.5, duration: 18 },
    { left: '55%', delay: 6, scale: 0.9, duration: 26 },
    { left: '72%', delay: 2, scale: 0.6, duration: 22 },
    { left: '88%', delay: 8, scale: 1.2, duration: 25 },
  ];

  // Animation variants for staggered text reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 35 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }, // custom easeOutExpo
    },
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden pt-32 pb-20 bg-surface">
      {/* Background Petals (Always floating at the lowest layer) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        {petals.map((petal, index) => (
          <motion.div
            key={index}
            initial={{ y: -100, x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: '110vh',
              x: [0, 50, -40, 25, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.8, 0.8, 0.3, 0],
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: petal.delay,
            }}
            style={{
              position: 'absolute',
              left: petal.left,
              width: `${25 * petal.scale}px`,
              height: `${35 * petal.scale}px`,
            }}
            className="text-royal-gold"
          >
            <FloatingPetal className="w-full h-full" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-container-max mx-auto w-full px-gutter relative z-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center min-h-[75vh] lg:min-h-0">
          
          {/* Text Content Layer (Overlaid on mobile, Left column on desktop) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="relative z-20 flex flex-col items-center lg:items-start text-center lg:text-left justify-end lg:justify-center h-full pt-32 pb-12 lg:py-0 px-6 lg:px-0 lg:col-span-6 lg:col-start-1 order-2 lg:order-1"
          >
            {/* Tagline */}
            <motion.div
              variants={wordVariants}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 lg:w-12 h-px bg-royal-gold"></div>
              <span className="text-royal-gold font-semibold tracking-[0.25em] text-[10px] md:text-xs uppercase">
                FLORYANA • Livraison de Fleurs à Rabat
              </span>
              <div className="w-8 lg:w-0 h-px bg-royal-gold lg:hidden"></div>
            </motion.div>

            {/* Heading */}
            <h1 className="font-headline text-4xl md:text-6xl lg:text-[5.2rem] font-medium leading-[1.2] lg:leading-[1.1] text-surface lg:text-forest-green mb-6 tracking-tight">
              L'Art Floral,
              <br className="hidden lg:block" />
              <span className="italic text-royal-gold font-light px-2" style={{ textShadow: '1px 1px 0 #fff8f4, -1px -1px 0 #fff8f4' }}>
                {displayedText}
                <span className="animate-pulse inline-block text-royal-gold select-none ml-0.5">|</span>
              </span>{' '}
              pour Vous.
            </h1>

            {/* Description & CTA Block */}
            <motion.div
              variants={wordVariants}
              className="bg-transparent lg:bg-surface p-0 lg:p-8 border-none lg:border lg:border-royal-gold/30 mt-2 lg:mt-8 shadow-none lg:shadow-sm rounded-none lg:rounded-br-[4rem] lg:rounded-tl-[4rem] relative overflow-hidden group max-w-md lg:max-w-none"
            >
              {/* Inner gold border only on desktop */}
              <div className="absolute inset-1.5 border border-royal-gold/15 rounded-br-[3.7rem] rounded-tl-[3.7rem] pointer-events-none hidden lg:block"></div>
              
              <p className="text-surface/85 lg:text-on-surface-variant text-base lg:text-lg mb-8 leading-relaxed font-light relative z-10">
                Chez <strong className="text-royal-gold lg:text-on-surface font-medium">FLORYANA</strong>, nous sommes spécialisés dans la création de bouquets de fleurs uniques et la livraison rapide de fleurs au Maroc.
              </p>

              <Link
                className="group relative inline-flex items-center gap-4 bg-royal-gold lg:bg-forest-green text-forest-green lg:text-surface hover:bg-surface lg:hover:bg-forest-green/90 px-8 py-4 font-semibold tracking-[0.2em] text-xs uppercase transition-all duration-300 rounded-full shadow-lg relative z-10"
                href="/catalogue"
              >
                Découvrir le Catalogue
                <svg
                  className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Layer (Background on mobile, Right column on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1.0, ease: 'easeOut' }}
            className="absolute inset-0 lg:relative lg:inset-auto z-10 lg:col-span-5 lg:col-start-8 h-full lg:h-[85vh] w-full lg:w-auto flex justify-center items-center overflow-hidden lg:overflow-visible order-1 lg:order-2"
          >
            {/* Animated Gold Shadow Frame (Desktop only) */}
            <motion.div
              animate={{ x: [24, 16, 24], y: [24, 16, 24] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 border border-royal-gold/50 arch-clip hidden lg:block translate-x-6 translate-y-6 z-0"
            ></motion.div>

            {/* Image Box (Fullscreen on mobile, Arch Clip on desktop) */}
            <div className="w-full h-full lg:arch-clip overflow-hidden shadow-2xl relative z-10 border-0 lg:border-[8px] border-surface">
              <motion.img
                animate={{ scale: [1.02, 1.06, 1.02] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                alt="Composition florale luxuriante"
                className="w-full h-full object-cover brightness-[0.6] lg:brightness-100"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW76G9nIQvncIZD8JDwFZL50gtyunPNP--tXiHwKEkZrXgRAjfybEzscUL_ggv2czJrPpXHaYGaTTTtXLyMGTJ6rmbXNdr3xkhu1B1pHnbAnf2YqaEiQE1BedDeXLP8qg3CUIXz0TrI7ALZ7X9iU1eFZFeGjnR_zzdpc3_KM-y_k9YQSV_vlwlsAo7TB71ggucvqeVkqBdBe2endeGCBYQ2URrYBkT3HyFO-Ygqnu48zTsO6NoEq81SUjyr7-OfQwWshGrndVJXiw"
              />
              
              {/* Dark forest-green gradient overlay (Mobile only) */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest-green via-forest-green/60 to-transparent lg:hidden z-10 pointer-events-none"></div>
            </div>

            {/* Small glass floating accent (Desktop only) */}
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-10 -left-10 w-32 h-32 bg-royal-gold/10 circle-clip backdrop-blur-md border border-royal-gold/30 z-20 hidden lg:block"
            ></motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
