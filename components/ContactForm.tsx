'use client';

import { Suspense, useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { submitInquiry } from '@/app/actions';
import Toast from './ui/Toast';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [vision, setVision] = useState('');
  const [typeDemande, setTypeDemande] = useState('');
  const [pending, setPending] = useState(false);
  const [toast, setToast] = useState({
    message: '',
    type: 'success' as 'success' | 'error',
    visible: false,
  });

  // Pre-fill "Votre Vision" and "Type de commande" when redirected from catalogue
  useEffect(() => {
    const modelParam = searchParams.get('model');
    const categoryParam = searchParams.get('category');
    
    if (modelParam) {
      setVision(
        `Bonjour FLORYANA,\n\nJe souhaiterais commander ou en savoir plus sur votre création "${modelParam}". Pouvez-vous me recontacter pour en discuter ?`
      );
      
      // Auto-select type based on category parameter if present
      if (categoryParam) {
        const cat = categoryParam.toLowerCase();
        if (cat.includes('bouquet')) setTypeDemande('bouquet');
        else if (cat.includes('box')) setTypeDemande('box');
        else if (cat.includes('evenement') || cat.includes('événement')) setTypeDemande('evenement');
        else setTypeDemande('autre');
      } else {
        setTypeDemande('bouquet');
      }
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);

    const formData = new FormData(e.currentTarget);
    const result = await submitInquiry(formData);

    setPending(false);
    setToast({
      message: result.message,
      type: result.success ? 'success' : 'error',
      visible: true,
    });

    if (result.success) {
      formRef.current?.reset();
      setVision('');
      setTypeDemande('');
    }
  };

  return (
    <section className="py-32 px-gutter bg-surface relative" id="contact">
      {/* Absolute background organic shapes */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-surface-container-low opacity-50 rounded-l-[10rem] pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row gap-16 items-center">
        
        {/* Contact info panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <span className="text-royal-gold font-semibold tracking-[0.3em] text-xs uppercase mb-6 block">
            Consultation Privée
          </span>
          <h2 className="font-headline text-5xl md:text-6xl text-forest-green mb-8 leading-tight">
            Créez des souvenirs inoubliables
          </h2>
          <p className="text-on-surface-variant text-lg font-light leading-relaxed">
            Contactez-nous dès aujourd'hui pour commander votre bouquet ou box chocolat, et rendez vos moments encore plus spéciaux avec nos créations florales sur mesure.
          </p>
        </motion.div>

        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2"
        >
          <div className="bg-surface p-12 shadow-xl border border-royal-gold/30 relative rounded-tl-[4rem] rounded-br-[4rem]">
            {/* Double border style effect */}
            <div className="absolute inset-3 border border-royal-gold/20 pointer-events-none rounded-tl-[3.5rem] rounded-br-[3.5rem]"></div>
            
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-10 relative z-10 pt-4"
            >
              {/* Nom Complet Input */}
              <div className="relative">
                <input
                  className="peer w-full bg-transparent border-0 border-b border-royal-gold/50 focus:border-forest-green focus:ring-0 focus:outline-none px-0 py-3 text-forest-green transition-colors placeholder-transparent text-lg font-light"
                  id="nom"
                  name="nom"
                  placeholder="Nom Complet"
                  required
                  type="text"
                />
                <label
                  className="absolute left-0 -top-3.5 text-xs font-semibold tracking-[0.15em] uppercase text-royal-gold transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-forest-green/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-royal-gold pointer-events-none"
                  htmlFor="nom"
                >
                  Nom Complet
                </label>
              </div>

              {/* Contact (Phone) Input */}
              <div className="relative">
                <input
                  className="peer w-full bg-transparent border-0 border-b border-royal-gold/50 focus:border-forest-green focus:ring-0 focus:outline-none px-0 py-3 text-forest-green transition-colors placeholder-transparent text-lg font-light"
                  id="contact_field"
                  name="contact"
                  placeholder="Téléphone"
                  required
                  type="text"
                />
                <label
                  className="absolute left-0 -top-3.5 text-xs font-semibold tracking-[0.15em] uppercase text-royal-gold transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-forest-green/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-royal-gold pointer-events-none"
                  htmlFor="contact_field"
                >
                  Téléphone
                </label>
              </div>

              {/* Type de Demande Dropdown */}
              <div className="relative pt-2">
                <label
                  className="block text-xs font-semibold tracking-[0.15em] uppercase text-royal-gold mb-2"
                  htmlFor="type_demande"
                >
                  Type de commande
                </label>
                <select
                  className="w-full bg-transparent border-0 border-b border-royal-gold/50 focus:border-forest-green focus:ring-0 focus:outline-none px-0 py-3 text-forest-green transition-colors font-light appearance-none"
                  id="type_demande"
                  name="type_demande"
                  required
                  value={typeDemande}
                  onChange={(e) => setTypeDemande(e.target.value)}
                >
                  <option className="bg-surface text-forest-green" value="" disabled>
                    Sélectionnez une option
                  </option>
                  <option className="bg-surface text-forest-green" value="bouquet">
                    Bouquets sur Mesure
                  </option>
                  <option className="bg-surface text-forest-green" value="box">
                    Box Chocolat
                  </option>
                  <option className="bg-surface text-forest-green" value="evenement">
                    Fleurs pour Événements
                  </option>
                  <option className="bg-surface text-forest-green" value="autre">
                    Autre demande
                  </option>
                </select>
              </div>

              {/* Votre Vision Textarea */}
              <div className="relative pt-2">
                <textarea
                  className="peer w-full bg-transparent border-0 border-b border-royal-gold/50 focus:border-forest-green focus:ring-0 focus:outline-none px-0 py-3 text-forest-green transition-colors resize-none placeholder-transparent font-light text-lg"
                  id="vision"
                  name="vision"
                  placeholder="Votre Vision"
                  required
                  rows={3}
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                ></textarea>
                <label
                  className="absolute left-0 top-2 text-xs font-semibold tracking-[0.15em] uppercase text-royal-gold transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-forest-green/50 peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-royal-gold pointer-events-none"
                  htmlFor="vision"
                >
                  Votre Vision
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  className="inline-flex items-center justify-center bg-forest-green text-surface px-10 py-4 font-semibold tracking-[0.2em] uppercase text-xs transition-all hover:bg-forest-green/90 w-full rounded-full cursor-pointer disabled:opacity-50"
                  type="submit"
                  disabled={pending}
                >
                  {pending ? 'Envoi en cours...' : 'Commander maintenant'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Action status Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </section>
  );
}

export default function ContactForm() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-20 text-on-surface-variant font-light">
          Chargement du formulaire...
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
