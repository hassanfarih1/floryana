import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-forest-green text-surface py-24 px-gutter mt-auto">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-surface/20 pb-16 mb-12">
        <div className="md:col-span-2">
          <Link
            className="font-headline text-4xl font-bold tracking-[0.2em] mb-6 block uppercase text-royal-gold"
            href="/"
          >
            FLORYANA
          </Link>
          <p className="text-surface/70 text-base max-w-sm font-light leading-relaxed">
            Votre fleuriste à Rabat, proposant des créations uniques de bouquets de fleurs et box chocolat pour toutes les occasions, avec une touche éditoriale.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-surface mb-8 uppercase tracking-[0.2em] text-xs">
            Contact
          </h4>
          <ul className="space-y-4 text-surface/70 text-sm font-light">
            <li>Hassan, Rabat</li>
            <li>
              <a href="tel:+212619393063" className="hover:text-royal-gold transition-colors">
                0619393063
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-surface mb-8 uppercase tracking-[0.2em] text-xs">
            Suivez-nous
          </h4>
          <div className="flex flex-col gap-4">
            <a
              className="text-surface/70 hover:text-royal-gold transition-colors text-sm font-light uppercase tracking-[0.1em]"
              href="https://www.instagram.com/floryana_rabat?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              className="text-surface/70 hover:text-royal-gold transition-colors text-sm font-light uppercase tracking-[0.1em]"
              href="https://wa.me/212619393063"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center text-surface/40 text-xs font-light tracking-wide">
        <span>© 2026 FLORYANA – Livraison de Fleurs à Rabat</span>
        <span className="mt-4 md:mt-0 uppercase tracking-[0.2em]">
          Bouquets &amp; Box Chocolat Personnalisés
        </span>
      </div>
    </footer>
  );
}
