import { Home as HomeIcon, ChevronRight, ArrowRight, Phone, MapPin } from 'lucide-react';
import { CITIES } from '../data/citiesData';
import { SITE_INFO } from '../data/siteData';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';

interface ServiceAreaPageProps {
  onNavigate: (route: string) => void;
}

export function ServiceAreaPage({ onNavigate }: ServiceAreaPageProps) {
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
            <span className="text-red-400 font-semibold">Zone d’intervention</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Zone d’intervention autour de Quimperlé (29 &amp; 56)
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Basée à Quimperlé (29300), {SITE_INFO.brandName} couvre l’ensemble des 16 communes de Quimperlé Communauté (Finistère 29) ainsi que les communes limitrophes du Morbihan (Pont-Scorff, Guidel, Gestel, Caudan).
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveZoneMap onNavigate={onNavigate} />
        </div>
      </section>

      <section className="py-14 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-bold text-red-700 mb-1.5">{CITIES.length} pages locales dédiées</p>
            <h2 className="font-display font-extrabold text-3xl text-neutral-900">
              Toutes les communes autour de Quimperlé
            </h2>
            <p className="text-sm text-neutral-600 mt-2">
              Consultez la page de votre commune pour retrouver le détail des travaux de couverture, zinguerie, charpente et démoussage proposés dans votre secteur.
            </p>
          </div>

          <div className="overflow-x-auto border border-neutral-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-neutral-900 text-white">
                <tr>
                  <th className="py-3.5 px-4 font-display font-bold">Commune</th>
                  <th className="py-3.5 px-4 font-display font-bold">Code postal</th>
                  <th className="py-3.5 px-4 font-display font-bold">Département</th>
                  <th className="py-3.5 px-4 font-display font-bold">Distance / Temps</th>
                  <th className="py-3.5 px-4 font-display font-bold">Recherches locales</th>
                  <th className="py-3.5 px-4 font-display font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {CITIES.map((city) => (
                  <tr key={city.slug} className="hover:bg-red-50/40 transition-colors">
                    <td className="py-3 px-4 font-bold text-neutral-900 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-red-600 shrink-0" />
                        {city.name}
                      </span>
                    </td>
                    <td className="py-3 px-4 tabular-nums text-neutral-700">{city.postalCode}</td>
                    <td className="py-3 px-4 text-neutral-700 whitespace-nowrap">{city.department}</td>
                    <td className="py-3 px-4 tabular-nums text-neutral-600 whitespace-nowrap">
                      {city.distanceFromBase} · {city.driveTime}
                    </td>
                    <td className="py-3 px-4 text-neutral-600 text-xs max-w-xs">
                      {city.targetKeywords.slice(0, 2).join(', ')}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <a
                        href={city.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(city.route);
                        }}
                        className="inline-flex items-center gap-1 text-red-700 hover:text-red-800 font-bold text-xs"
                      >
                        Voir la page
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-neutral-950 text-white rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl mb-1.5">
                Votre commune est située ailleurs dans le 29 ou le 56 ?
              </h3>
              <p className="text-sm text-neutral-300">
                Appelez-nous au{' '}
                <span className="tabular-nums font-semibold text-white">{SITE_INFO.phoneDisplay}</span>{' '}
                pour confirmer la disponibilité et le déplacement sur votre secteur.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {SITE_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact-devis')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
