'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Catalogue', href: '/catalogue' },
    { name: 'À propos', href: '/#a-propos' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 px-gutter ${
          scrolled
            ? 'bg-surface/90 backdrop-blur-md py-4 border-b border-royal-gold/20 shadow-sm'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-container-max mx-auto flex items-center justify-between">
          <Link
            className="font-headline text-2xl font-bold tracking-[0.2em] text-forest-green uppercase"
            href="/"
          >
            FLORYANA
          </Link>
          <nav className="hidden md:flex gap-12 items-center text-xs font-semibold tracking-[0.15em] uppercase">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  className={`text-on-surface-variant hover:text-royal-gold transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-royal-gold after:transition-all after:duration-300 ${
                    isActive ? 'text-royal-gold after:w-full' : 'after:w-0 hover:after:w-full'
                  }`}
                  href={link.href}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <a
            className="hidden md:inline-flex border border-forest-green text-forest-green hover:bg-forest-green hover:text-surface px-8 py-3 text-xs tracking-[0.2em] uppercase font-semibold transition-colors rounded-full"
            href="https://wa.me/212619393063"
            target="_blank"
            rel="noopener noreferrer"
          >
            Commander
          </a>
          <button
            className="md:hidden text-forest-green p-2 cursor-pointer focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Animated Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-x-0 top-[73px] z-40 bg-surface border-b border-royal-gold/20 shadow-xl md:hidden overflow-hidden"
          >
            <div className="px-gutter py-8 flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-forest-green text-lg font-headline hover:text-royal-gold transition-colors tracking-wide"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/212619393063"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full text-center border border-forest-green text-forest-green hover:bg-forest-green hover:text-surface px-8 py-3 text-xs tracking-[0.2em] uppercase font-semibold transition-colors rounded-full mt-4"
              >
                Commander
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
