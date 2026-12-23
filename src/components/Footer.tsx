import { Phone, MapPin, Clock, ArrowRight, Star } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t-4 border-red-600 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand & NAP */}
          <div className="lg:col-span-3">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              aria-label={SITE_INFO.brandName}
              className="inline-block mb-4"
            >
              <span className="bg-white rounded px-3 py-2 inline-flex items-center">
                <img
                  src={SITE_INFO.logoUrl}
                  alt={SITE_INFO.brandName}
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </span>
            </a>
            <p className="text-sm leading-relaxed text-neutral-400 mb-4">
              {SITE_INFO.slogan}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 mb-4 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>
                {SITE_INFO.googleRating}/5 · {SITE_INFO.googleReviewCount} avis Google
              </span>
            </div>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white font-bold text-base hover:text-red-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="flex items-start gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-neutral-400">
                <Clock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="tabular-nums">
                  {SITE_INFO.hoursDetail}
                  <br />
                  <span className="text-red-400">{SITE_INFO.emergencyNote}</span>
                </span>
              </p>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-white text-base mb-4">
              Nos prestations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Couverture ardoise
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Réparation &amp; fuites
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Zinguerie &amp; gouttières
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Charpente bois
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Fenêtres de toit / Velux
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Nettoyage &amp; démoussage
                </a>
              </li>
              <li className="pt-2 border-t border-neutral-800">
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Bardage bois &amp; alu
                </a>
              </li>
              <li>
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Maintenance &amp; étanchéité
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SEO Cities Mesh (20 towns in 2 columns) */}
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-white text-base mb-4">
              Communes autour de Quimperlé (29 &amp; 56)
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.route}
                    onClick={(e) => linkClick(e, city.route)}
                    className="inline-flex items-baseline gap-1 text-neutral-300 hover:text-red-400 transition-colors"
                  >
                    <span>{city.name}</span>
                    <span className="text-neutral-500 text-[10px] tabular-nums">({city.postalCode})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation & CTA */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-white text-base mb-4">
              Devis gratuit &amp; contact
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              Particuliers et professionnels autour de Quimperlé (Finistère 29 et Morbihan 56) : diagnostic et devis détaillé avant tout engagement.
            </p>
            <div className="space-y-2.5">
              <a
                href="/contact-devis"
                onClick={(e) => linkClick(e, '/contact-devis')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-red-400" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-neutral-400">
              <li>
                <a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">
                  Galerie de réalisations
                </a>
              </li>
              <li>
                <a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">
                  Carte de la zone d’intervention
                </a>
              </li>
              <li>
                <a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">
                  Mentions légales &amp; confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE_INFO.brandName} ({SITE_INFO.legalName}) — SIREN {SITE_INFO.siren} · Quimperlé (29300).
          </p>
          <p>{SITE_INFO.addressNote}</p>
        </div>
      </div>
    </footer>
  );
}
