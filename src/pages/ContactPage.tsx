import { Home as HomeIcon, ChevronRight, Phone, MapPin, Clock, ShieldCheck, Check, Star } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  onNavigate: (route: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-red-400 font-semibold">Contact &amp; Devis gratuit</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Contactez {SITE_INFO.brandName}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Échangez directement avec Paul Lobry à Quimperlé (29300) pour vos travaux de couverture ardoise et chaume, zinguerie, charpente, Velux, démoussage et recherche de fuites.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-red-700 text-white rounded-lg p-6 sm:p-8">
              <p className="text-xs font-bold text-red-200 mb-2">Contact téléphonique direct</p>
              <h2 className="font-display font-extrabold text-2xl mb-3">
                Besoin d’un devis ou d’un diagnostic ?
              </h2>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 font-display font-black text-3xl sm:text-4xl text-white hover:text-red-100 transition-colors tabular-nums mb-4"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-neutral-950 rounded-md shrink-0">
                  <Phone className="w-5 h-5 text-red-500" />
                </span>
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-red-100 tabular-nums">{SITE_INFO.hoursDetail}</p>
              <p className="text-sm text-white font-semibold mt-1">{SITE_INFO.emergencyNote}</p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-neutral-900">
                Coordonnées officielles
              </h3>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">
                    {SITE_INFO.brandName} ({SITE_INFO.legalName})
                  </p>
                  <p className="text-neutral-600">
                    Siège : {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    {SITE_INFO.siteAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900 tabular-nums">
                    {SITE_INFO.googleRating} / 5 sur Google ({SITE_INFO.googleReviewCount} avis)
                  </p>
                  <p className="text-xs text-neutral-500">
                    Fiche Google Business Profile « Lobry Paul Couverture », Quimperlé
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">Horaires d’ouverture</p>
                  <p className="text-neutral-600 tabular-nums">{SITE_INFO.hoursDetail}</p>
                  <p className="text-xs text-red-700 font-medium mt-0.5">{SITE_INFO.emergencyNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <ShieldCheck className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900 tabular-nums">
                    SIREN {SITE_INFO.siren} · SIRET {SITE_INFO.siret}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {SITE_INFO.legalForm} · APE {SITE_INFO.apeCode} ({SITE_INFO.apeLabel})
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 space-y-2 text-sm text-neutral-700">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-red-600 shrink-0" />
                  Devis gratuit et sans engagement
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-red-600 shrink-0" />
                  Échange direct avec Paul Lobry
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-red-600 shrink-0" />
                  Interventions sur tout le Pays de Quimperlé (29 &amp; 56)
                </p>
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-6">
              <h3 className="font-display font-bold text-base text-neutral-900 mb-3">
                Communes autour de Quimperlé ({CITIES.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((city) => (
                  <a
                    key={city.slug}
                    href={city.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(city.route);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold bg-neutral-100 hover:bg-red-50 hover:text-red-700 text-neutral-700 rounded transition-colors"
                  >
                    {city.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Complete Quote Form */}
          <div className="lg:col-span-7">
            <QuoteForm
              title="Formulaire de demande de devis"
              subtitle="Décrivez votre projet de couverture ardoise, zinguerie, charpente, Velux, démoussage ou recherche de fuites."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
