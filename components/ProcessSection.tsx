'use client';

import { motion } from 'framer-motion';

export default function ProcessSection() {
  const steps = [
    {
      number: '01.',
      title: 'Sélection des Fleurs',
      desc: 'Nous sélectionnons avec soin les meilleures fleurs fraîches pour garantir des bouquets élégants et durables.',
      imgSrc:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBllTq6fN63xMrxrsxr3Gibcdsn8W4tlyOyddvokiOu0SJZvUt--gZfhbsWCRTskANmYG7dd0EvhVx9VifipDvWsaU7QGYmaZ4WUOyHildPAcJfTq1dOcJkNf9rl9vihd0cZkr81j8Dz33xH_NtPtc78Y0TgJMFp4v5VXMj4sVsnUdN0b_RzPhjbgfNBkytaPUmzB-CED8puX4u46IEZ60JRKKQpNJrZwMG_xeklUt-fV-2NuHLoCr22yrfRnt8iKl4ctxUvGyEy_4',
      clipClass: 'organic-clip',
      offsetClass: 'pt-12',
    },
    {
      number: '02.',
      title: 'Création Personnalisée',
      desc: 'Chaque bouquet est conçu sur mesure selon vos préférences pour anniversaires, mariages et surprises romantiques.',
      imgSrc:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCrrzDI2_WrsNfNwUYluviU8nO5FC_rfZ-mJg9diczBat8fKlEtplillryI7vU9ATYcjQLRBfrOnnwr9co2W7zwYGGZ8kwhSZCburR474EwYRGb5Qz9UrR7AOPLm8Kxpp2M6rbRD7Hp9Rl0hgZsE79tY01U_WPf9fgdEM2-yXQZcbPnDrC6KbBTW-x9FOLjIbKv8dxxZw542IQjZs1wv-YA9HsXdKtZSyPvnCFu01y2lJNXJGTIXEhWpHS-a8FBjoj8QroUgc2hZkw',
      clipClass: 'arch-clip',
      offsetClass: 'pt-12 md:mt-24',
    },
    {
      number: '03.',
      title: 'Livraison Rapide',
      desc: 'Nous assurons une livraison rapide et fiable à Rabat, Témara, Salé et régions voisines.',
      imgSrc:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAJZh-5UvkdM_jRH-NxiXmdWLEJsTAZw7UDJM6bCPkbENHeU8lNWeHSEst85O-VKQjbvviV2qUcSU03Am5nJAXuNvUKmD3TvU5OmFryVg9lIEQOTYJbAOt6MiQIZzf9JjEzHAAyA857P6vEcbkT84DQnScpZCJ8tAMpzmMvePERm5uqasBFyr0w7j3aXtJOLjZ_eFlnRAyZBrfwl7iQLjeQgmvVMAXCbuAZQ7u0940u2oemmxmZv4S0Ok1doKZwibjzvBOT-iTzQss',
      clipClass: 'circle-clip',
      offsetClass: 'pt-12 md:mt-12',
    },
  ];

  return (
    <section className="py-32 px-gutter bg-surface relative" id="a-propos">
      {/* Decorative vertical line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-royal-gold"></div>

      <div className="max-w-container-max mx-auto pt-12">
        
        {/* Animated Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-end justify-between mb-24 border-b border-royal-gold/20 pb-12"
        >
          <div className="max-w-2xl">
            <span className="text-royal-gold font-semibold tracking-[0.3em] text-xs uppercase mb-6 block">
              Notre Processus
            </span>
            <h2 className="font-headline text-5xl md:text-6xl text-forest-green mb-6 leading-tight">
              L'Art de l'Émotion Florale
            </h2>
          </div>
          <p className="text-on-surface-variant text-lg leading-relaxed font-light max-w-md md:text-right">
            De la sélection des fleurs fraîches à la livraison rapide à Rabat, Témara et Salé, chaque étape est conçue pour vous offrir une expérience exceptionnelle et mémorable.
          </p>
        </motion.div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className={`md:col-span-4 group relative cursor-pointer ${step.offsetClass}`}
            >
              {/* Giant number */}
              <span className="absolute top-0 left-0 text-royal-gold font-headline text-5xl italic opacity-50 block transition-transform group-hover:scale-110 group-hover:text-royal-gold/80 duration-500">
                {step.number}
              </span>

              {/* Clip-pathed Image Container */}
              <div
                className={`relative w-full aspect-[3/4] ${
                  idx === 2 ? 'aspect-square' : ''
                } mb-8 p-3 border border-royal-gold/30 bg-surface shadow-sm group-hover:shadow-xl group-hover:border-royal-gold transition-all duration-500 ${
                  step.clipClass
                }`}
              >
                <div className={`w-full h-full overflow-hidden ${step.clipClass}`}>
                  <motion.img
                    alt={step.title}
                    className="w-full h-full object-cover"
                    src={step.imgSrc}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>

              {/* Title & Desc */}
              <h3 className="font-headline text-2xl text-forest-green mb-4 text-center transition-colors group-hover:text-royal-gold duration-300">
                {step.title}
              </h3>
              <p className="text-on-surface-variant text-base leading-relaxed font-light text-center">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
