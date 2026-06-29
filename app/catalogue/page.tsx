'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { createClientSideClient } from '@/lib/supabase/client';
import { CatalogItem } from '@/types/supabase';
import { CurvedLeafBranch } from '@/components/FloralIllustrations';

// Premium fallback items if Supabase is empty or offline
const FALLBACK_ITEMS: CatalogItem[] = [
  {
    id: '1',
    nom: 'Bouquet Royal Gold',
    description: 'Une création somptueuse alliant des roses crème, des touches dorées et des eucalyptus pour un rendu prestigieux.',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW76G9nIQvncIZD8JDwFZL50gtyunPNP--tXiHwKEkZrXgRAjfybEzscUL_ggv2czJrPpXHaYGaTTTtXLyMGTJ6rmbXNdr3xkhu1B1pHnbAnf2YqaEiQE1BedDeXLP8qg3CUIXz0TrI7ALZ7X9iU1eFZFeGjnR_zzdpc3_KM-y_k9YQSV_vlwlsAo7TB71ggucvqeVkqBdBe2endeGCBYQ2URrYBkT3HyFO-Ygqnu48zTsO6NoEq81SUjyr7-OfQwWshGrndVJXiw',
    categorie: 'bouquet',
    disponible: true,
    created_at: '',
  },
  {
    id: '2',
    nom: 'Élégance de Rose',
    description: 'Roses majestueuses de couleur deep-rose sublimées par un feuillage d\'exception dans un style botanique unique.',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8MxdgD4VgCHvfVQ8VyVg4uYcO9MI4kEZ6jwTTustbeJBIMAaoeH6_55AwyLGlsSACvdT4RTTiSqHBCyc_byfNbEtWGdu4rkRD3QLRnHVQQ533XeCYnecvz7efRNTLioj9ofihw5p-1M5vQhVYknLYflfSKThzbgN5pWFAtoEM5h3YFtkHygv91rfdzmZr5VH_sXV0QiVQd3I8g7C5JDm8WfF2gu7MwdeoKsgBt23ofWLQrrPul2-6AXHKhtDcrs4G1VGHSCj_Bgs',
    categorie: 'bouquet',
    disponible: true,
    created_at: '',
  },
  {
    id: '3',
    nom: 'Le Secret d\'Hassan',
    description: 'Un bouquet asymétrique sauvage avec des fleurs de saison locales, parfait pour exprimer des émotions brutes.',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBllTq6fN63xMrxrsxr3Gibcdsn8W4tlyOyddvokiOu0SJZvUt--gZfhbsWCRTskANmYG7dd0EvhVx9VifipDvWsaU7QGYmaZ4WUOyHildPAcJfTq1dOcJkNf9rl9vihd0cZkr81j8Dz33xH_NtPtc78Y0TgJMFp4v5VXMj4sVsnUdN0b_RzPhjbgfNBkytaPUmzB-CED8puX4u46IEZ60JRKKQpNJrZwMG_xeklUt-fV-2NuHLoCr22yrfRnt8iKl4ctxUvGyEy_4',
    categorie: 'bouquet',
    disponible: true,
    created_at: '',
  },
  {
    id: '4',
    nom: 'Box Chocolat Prestige',
    description: 'Un coffret alliant la gourmandise de chocolats fins et l\'élégance de roses fraîches assorties dans leur boîte signature.',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrrzDI2_WrsNfNwUYluviU8nO5FC_rfZ-mJg9diczBat8fKlEtplillryI7vU9ATYcjQLRBfrOnnwr9co2W7zwYGGZ8kwhSZCburR474EwYRGb5Qz9UrR7AOPLm8Kxpp2M6rbRD7Hp9Rl0hgZsE79tY01U_WPf9fgdEM2-yXQZcbPnDrC6KbBTW-x9FOLjIbKv8dxxZw542IQjZs1wv-YA9HsXdKtZSyPvnCFu01y2lJNXJGTIXEhWpHS-a8FBjoj8QroUgc2hZkw',
    categorie: 'box',
    disponible: true,
    created_at: '',
  },
  {
    id: '5',
    nom: 'Arche Botanique Riad',
    description: 'Une décoration florale majestueuse conçue sur mesure pour habiller vos événements, mariages ou réceptions à Rabat.',
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJZh-5UvkdM_jRH-NxiXmdWLEJsTAZw7UDJM6bCPkbENHeU8lNWeHSEst85O-VKQjbvviV2qUcSU03Am5nJAXuNvUKmD3TvU5OmFryVg9lIEQOTYJbAOt6MiQIZzf9JjEzHAAyA857P6vEcbkT84DQnScpZCJ8tAMpzmMvePERm5uqasBFyr0w7j3aXtJOLjZ_eFlnRAyZBrfwl7iQLjeQgmvVMAXCbuAZQ7u0940u2oemmxmZv4S0Ok1doKZwibjzvBOT-iTzQss',
    categorie: 'evenement',
    disponible: true,
    created_at: '',
  },
];

export default function Catalogue() {
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function fetchCatalog() {
      try {
        const supabase = createClientSideClient();
        const { data, error } = await supabase
          .from('catalog_items')
          .select('*')
          .eq('disponible', true)
          .order('created_at', { ascending: false });

        if (error) {
          console.warn('Error fetching catalog, falling back to static items:', error.message);
          setItems(FALLBACK_ITEMS);
        } else if (data && data.length > 0) {
          setItems(data as CatalogItem[]);
        } else {
          setItems(FALLBACK_ITEMS);
        }
      } catch (err) {
        console.error('Network error fetching catalog:', err);
        setItems(FALLBACK_ITEMS);
      } finally {
        setLoading(false);
      }
    }

    fetchCatalog();
  }, []);

  const categories = [
    { id: 'all', label: 'Tout' },
    { id: 'bouquet', label: 'Bouquets' },
    { id: 'box', label: 'Box Chocolat' },
    { id: 'evenement', label: 'Événements' },
  ];

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.categorie === selectedCategory;
    const matchesSearch = item.nom.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Framer Motion container staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  };

  return (
    <div className="min-h-screen bg-surface pt-40 pb-32">
      {/* Decorative leaf background */}
      <div className="absolute right-0 top-[20%] w-60 h-[400px] text-royal-gold/10 pointer-events-none opacity-50 z-0 overflow-hidden">
        <CurvedLeafBranch className="w-full h-full rotate-[15deg]" />
      </div>
      <div className="absolute left-0 bottom-[10%] w-60 h-[400px] text-royal-gold/10 pointer-events-none opacity-50 z-0 overflow-hidden">
        <CurvedLeafBranch className="w-full h-full -rotate-[15deg] scale-x-[-1]" />
      </div>

      <div className="max-w-container-max mx-auto px-gutter relative z-10">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-royal-gold font-semibold tracking-[0.3em] text-xs uppercase mb-6 block">
            Créations Artisanales
          </span>
          <h1 className="font-headline text-5xl md:text-6xl text-forest-green mb-8 leading-tight">
            Notre Collection Florale
          </h1>
          <p className="text-on-surface-variant text-lg font-light leading-relaxed">
            Consultez nos réalisations signatures conçues dans notre atelier à Rabat. Chaque création est façonnée à la main pour capturer l'émotion de vos instants précieux.
          </p>
        </div>

        {/* Filter Navigation & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 pb-8 border-b border-royal-gold/20">
          {/* Categories Tab */}
          <div className="flex gap-2 sm:gap-6 items-center flex-wrap justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] relative transition-colors duration-300 cursor-pointer ${
                  selectedCategory === cat.id ? 'text-forest-green' : 'text-on-surface-variant/60 hover:text-royal-gold'
                }`}
              >
                {cat.label}
                {selectedCategory === cat.id && (
                  <motion.div
                    layoutId="activeCategoryBorder"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-royal-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Minimal Search Bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Rechercher une création..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-royal-gold/50 focus:border-forest-green focus:ring-0 focus:outline-none px-0 py-3 text-forest-green placeholder-forest-green/45 transition-colors font-light"
            />
            <svg
              className="absolute right-0 top-3 w-5 h-5 text-royal-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z"
              />
            </svg>
          </div>
        </div>

        {/* Cards Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-4">
            <div className="w-12 h-12 border-2 border-royal-gold border-t-transparent rounded-full animate-spin"></div>
            <p className="text-on-surface-variant text-sm font-light tracking-widest uppercase">
              Chargement de la collection...
            </p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-32"
              >
                <p className="text-on-surface-variant text-lg font-light">
                  Aucun modèle ne correspond à votre recherche.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-6 text-royal-gold border-b border-royal-gold hover:text-forest-green hover:border-forest-green text-sm uppercase tracking-wider font-semibold pb-1 transition-colors"
                >
                  Réinitialiser les filtres
                </button>
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16"
              >
                {filteredItems.map((item, index) => {
                  // Alternate shape styles based on card index to match the organic layout theme
                  const shapeStyles = [
                    'organic-clip', // item 1
                    'arch-clip',    // item 2
                    'circle-clip',  // item 3
                  ];
                  const activeShape = shapeStyles[index % 3];

                  return (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      layout
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="group flex flex-col bg-surface p-4 border border-royal-gold/20 hover:border-royal-gold/60 shadow-sm hover:shadow-xl rounded-br-[3rem] rounded-tl-[3rem] relative transition-all duration-300"
                    >
                      {/* Inner gold border details */}
                      <div className="absolute inset-1.5 border border-royal-gold/10 rounded-br-[2.7rem] rounded-tl-[2.7rem] pointer-events-none"></div>

                      {/* Image container */}
                      <div
                        className={`relative w-full aspect-[4/5] overflow-hidden bg-surface-container mb-6 p-2 border border-royal-gold/20 ${activeShape}`}
                      >
                        <div className={`w-full h-full overflow-hidden ${activeShape}`}>
                          <motion.img
                            alt={item.nom}
                            className="w-full h-full object-cover"
                            src={item.image_url || ''}
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>

                      {/* Card Info */}
                      <div className="flex-1 flex flex-col justify-between px-4 pb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-[10px] font-semibold tracking-widest text-royal-gold uppercase bg-royal-gold/10 px-2.5 py-0.5 rounded-full">
                              {item.categorie === 'bouquet'
                                ? 'Bouquet'
                                : item.categorie === 'box'
                                ? 'Box Chocolat'
                                : 'Événement'}
                            </span>
                          </div>
                          <h3 className="font-headline text-2xl text-forest-green mb-3 group-hover:text-royal-gold transition-colors duration-300">
                            {item.nom}
                          </h3>
                          <p className="text-on-surface-variant text-sm font-light leading-relaxed mb-6">
                            {item.description}
                          </p>
                        </div>

                        {/* CTA Link to Pre-fill Main Form */}
                        <Link
                          href={`/?model=${encodeURIComponent(item.nom)}&category=${encodeURIComponent(
                            item.categorie
                          )}#contact`}
                          className="w-full text-center inline-block bg-forest-green hover:bg-forest-green/90 text-surface text-xs font-semibold uppercase tracking-[0.2em] py-3.5 rounded-full transition-all cursor-pointer"
                        >
                          Demander ce modèle
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
