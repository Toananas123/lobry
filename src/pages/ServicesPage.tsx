import { Phone, Check, ArrowRight, Home as HomeIcon, ChevronRight } from 'lucide-react';
import { ROOFING_SERVICES, FACADE_SERVICES, SITE_INFO, IMAGES } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion, FaqEntry } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface ServicesPageProps {
  mode: 'couverture' | 'facade';
  onNavigate: (route: string) => void;
}

const ROOFING_FAQS: FaqEntry[] = [
  {
    question: 'Intervenez-vous pour remplacer des ardoises cassées ou rechercher une fuite ?',
    answer:
      'Oui, la recherche de fuites, le remplacement d’ardoises cassées ou envolées et la remise en état des solins et faîtages font partie de nos interventions principales autour de Quimperlé.',
  },
  {
    question: 'Travaillez-vous sur la couverture en ardoise et le chaume ?',
    answer:
      'Oui, nous intervenons principalement sur la couverture ardoise (neuf, rénovation complète, réparation) et sur l’entretien ou la rénovation de couvertures en chaume selon le projet.',
  },
  {
    question: 'Faites-vous la pose de gouttières et de fenêtres de toit Velux ?',
    answer:
      'Oui, nous posons et réparons les gouttières (zinc, alu, PVC), descentes et habillages de rives, et réalisons l’intégration de fenêtres de toit Velux avec raccord d’étanchéité ardoise.',
  },
  {
    question: 'Proposez-vous le nettoyage et le démoussage de toiture ?',
    answer:
      'Oui, nous nettoyons les toitures envahies par les mousses et lichens avec une méthode respectueuse de l’ardoise avant d’appliquer un traitement anti-mousse protecteur.',
  },
];

const FACADE_FAQS: FaqEntry[] = [
  {
    question: 'Posez-vous du bardage bois et aluminium ?',
    answer:
      'Oui, nous assurons l’habillage et la protection de pignons, lucarnes et façades en bardage bois ou aluminium ventilé.',
  },
  {
    question: 'Proposez-vous une visite de maintenance préventive pour ma toiture ?',
    answer:
      'Oui, nous contrôlons l’état des ardoises, des crochets, des faîtages et assurons le nettoyage complet des gouttières et descentes.',
  },
  {
    question: 'Comment demander un devis pour un démoussage ou une reprise d’étanchéité ?',
    answer:
      'Appelez directement le 07 80 46 60 17 du lundi au vendredi de 8h à 20h et le samedi de 9h à 19h, ou remplissez le formulaire ci-dessous.',
  },
];

export function ServicesPage({ mode, onNavigate }: ServicesPageProps) {
  const isRoofing = mode === 'couverture';
  const services = isRoofing ? ROOFING_SERVICES : FACADE_SERVICES;
  const faqs = isRoofing ? ROOFING_FAQS : FACADE_FAQS;
  const heroImage = isRoofing ? IMAGES.ardoiseDetail : IMAGES.nettoyageArdoise;
  const heroTitle = isRoofing
    ? 'Couverture ardoise, zinguerie et charpente à Quimperlé'
    : 'Bardage bois/alu, maintenance, démoussage et étanchéité';
  const heroSubtitle = isRoofing
    ? 'Pose neuve, rénovation complète en ardoises ou chaume, recherche de fuites, gouttières zinc, charpente bois, fenêtres de toit Velux et démoussage.'
    : 'Protection durable des pignons et façades en bardage bois ou aluminium, entretien de toiture et gouttières, démoussage d’ardoises et reprise d’étanchéité.';

  return (
    <div>
      {/* Breadcrumb + Hero Banner */}
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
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
              <span className="text-red-400 font-semibold">
                {isRoofing ? 'Couverture et toiture' : 'Bardage & entretien'}
              </span>
            </nav>

            <h1 className="font-display font-black text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">
              {heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#devis-page"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-red-600" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-neutral-800">
              <SafeImage src={heroImage} alt={heroTitle} loading="eager" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <div className="bg-neutral-100 border-b border-neutral-200 sticky top-20 sm:top-24 z-20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-6 overflow-x-auto py-3">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-bold text-neutral-700 hover:text-red-700 whitespace-nowrap shrink-0 transition-colors"
            >
              {s.index}. {s.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Service Chapters */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-neutral-200 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-sm font-bold text-red-700 mb-2 tabular-nums">
                    Prestation {service.index} · {isRoofing ? 'Couverture & toiture' : 'Travaux complémentaires'}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-neutral-900 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-base text-neutral-700 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                        <Check className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-neutral-50 border border-neutral-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-neutral-600">
                      <p><strong className="text-neutral-900">Idéal pour :</strong> {service.idealFor}</p>
                      <p className="mt-1"><strong className="text-neutral-900">Délai indicatif :</strong> {service.estimatedDelay}</p>
                    </div>
                    <a
                      href="#devis-page"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold rounded whitespace-nowrap shrink-0 transition-colors"
                    >
                      Devis gratuit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Cross-link + Cities */}
      <section className="py-12 bg-neutral-100 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
              {isRoofing
                ? 'Découvrez aussi nos travaux d’entretien & bardage'
                : 'Découvrez nos prestations principales de couverture'}
            </h2>
            <p className="text-sm text-neutral-600 mb-4">
              {SITE_INFO.brandName} vous accompagne avec un interlocuteur unique autour de Quimperlé (Finistère 29 et Morbihan 56).
            </p>
            <button
              type="button"
              onClick={() => onNavigate(isRoofing ? '/travaux-facade' : '/couverture-toiture')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-red-700 text-white text-sm font-bold rounded transition-colors"
            >
              <span>{isRoofing ? 'Bardage & entretien' : 'Couverture & toiture'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-neutral-700 mb-3">
              Communes desservies autour de Quimperlé ({CITIES.length} pages locales) :
            </p>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(city.route);
                  }}
                  className="px-2.5 py-1 bg-white border border-neutral-300 hover:border-red-600 hover:text-red-700 text-xs font-semibold text-neutral-800 rounded transition-colors"
                >
                  {city.name} ({city.postalCode})
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-3xl text-neutral-900 mb-8">
            Questions fréquentes sur {isRoofing ? 'nos travaux de toiture' : 'nos prestations complémentaires'}
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Embedded Quote CTA */}
      <section id="devis-page" className="py-16 bg-red-700 text-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-black text-3xl sm:text-4xl mb-3">
              Obtenez un devis gratuit {isRoofing ? 'toiture' : 'bardage & entretien'}
            </h2>
            <p className="text-red-100 text-base">
              Appelez le{' '}
              <a href={SITE_INFO.phoneHref} className="font-bold underline tabular-nums">
                {SITE_INFO.phoneDisplay}
              </a>{' '}
              ou envoyez votre demande ci-dessous.
            </p>
          </div>
          <div className="text-neutral-900">
            <QuoteForm
              defaultService={services[0].title}
              title={`Devis ${isRoofing ? 'couverture & toiture' : 'bardage & entretien'}`}
              subtitle="Déplacement sur rendez-vous à Quimperlé et alentours (29 & 56)."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
