'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-8 right-8 z-50 max-w-sm w-full"
        >
          <div
            className={`p-6 border shadow-2xl rounded-br-[2rem] rounded-tl-[2rem] relative bg-surface ${
              type === 'success' ? 'border-royal-gold/40' : 'border-error/40'
            }`}
          >
            <div
              className={`absolute inset-1.5 border pointer-events-none rounded-br-[1.7rem] rounded-tl-[1.7rem] ${
                type === 'success' ? 'border-royal-gold/20' : 'border-error/20'
              }`}
            ></div>
            <div className="flex items-start gap-4 relative z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  type === 'success' ? 'bg-royal-gold/10 text-royal-gold' : 'bg-error/10 text-error'
                }`}
              >
                {type === 'success' ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                    />
                  </svg>
                )}
              </div>
              <div className="flex-1 pt-1">
                <h4
                  className={`text-xs font-semibold uppercase tracking-[0.15em] mb-1 ${
                    type === 'success' ? 'text-forest-green' : 'text-error'
                  }`}
                >
                  {type === 'success' ? 'Succès' : 'Erreur'}
                </h4>
                <p className="text-on-surface-variant text-sm font-light leading-relaxed">
                  {message}
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-on-surface-variant/40 hover:text-on-surface-variant transition-colors flex-shrink-0 cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
