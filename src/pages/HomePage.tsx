import { useState } from 'react';
import { Phone, ArrowRight, MapPin, ShieldCheck, ZoomIn, Star } from 'lucide-react';
import {
  SITE_INFO,
  IMAGES,
  ROOFING_SERVICES,
  FACADE_SERVICES,
  PROJECTS,
  GALLERY_PHOTOS,
  VERIFIED_COMMITMENTS,
  PROCESS_STEPS,
  HOME_FAQS,
} from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';
import { LightboxModal } from '../components/LightboxModal';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToDevis = () => {
    const el = document.getElementById('devis-rapide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO FULL-BLEED */}
      <section className="relative bg-neutral-950 text-white overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
        <SafeImage
          src={IMAGES.heroRoof}
          alt="Pose de gouttières sur maison bretonne en granit par Lobry Paul Couverture à Quimperlé"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/68 to-black/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/48"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400 tracking-wide mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Quimperlé (29300) · Pays de Quimperlé · Finistère &amp; Morbihan</span>
            </p>

            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 mb-4 tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>
                {SITE_INFO.googleRating}/5 sur {SITE_INFO.googleReviewCount} avis Google
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Lobry Paul Couverture, votre artisan couvreur à Quimperlé.
            </h1>

            <p className="text-base sm:text-lg text-neutral-100 leading-relaxed max-w-xl mb-9 font-normal">
              Couverture ardoise et chaume, zinguerie et gouttières, charpente bois, pose de fenêtres de toit Velux, recherche de fuites, nettoyage et démoussage de toiture.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToDevis}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <span>Demander un devis gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-5 h-5 text-red-600" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS DEUX PÔLES DE PRESTATIONS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight leading-tight">
              Couverture ardoise, zinguerie et charpente
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Travaux de couverture par éléments (APE {SITE_INFO.apeCode}) et prestations d’entretien adaptées au climat breton du Finistère sud (29) et du Morbihan voisin (56).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Couverture & Toiture */}
            <article className="flex flex-col border-b border-neutral-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.gbpNacelleFuites}
                  alt="Camion-nacelle Lobry Paul Couverture en intervention sur toiture ardoise à Quimperlé"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Couverture, zinguerie &amp; charpente
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                De la recherche de fuite au remplacement complet d’ardoises, en passant par les gouttières en zinc, la charpente bois, la pose de Velux et le démoussage.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {ROOFING_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/couverture-toiture')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Découvrir nos prestations toiture</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            {/* Bardage, Maintenance, Démoussage & Étanchéité */}
            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.gbpDemoussageNacelle}
                  alt="Artisan en nacelle réalisant le démoussage et l’entretien d’une toiture ardoise"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Bardage, maintenance &amp; étanchéité
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                En complément des travaux de couverture, nous assurons la pose de bardage bois ou aluminium, la maintenance préventive des gouttières, le démoussage et la reprise d’étanchéité.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {FACADE_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/travaux-facade')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Voir les travaux complémentaires</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 3. BANDEAU D'APPEL ROUGE */}
      <section className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Devis gratuit et échange direct avec Paul Lobry
            </h2>
            <p className="text-red-100 text-sm sm:text-base tabular-nums">
              {SITE_INFO.hoursDetail} · {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
            </p>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            <Phone className="w-5 h-5 text-red-600" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* 4. NOS RÉALISATIONS */}
      <section id="nos-realisations" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-red-700 mb-2">
                Nos réalisations · Pays de Quimperlé (29 &amp; 56)
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                Nos réalisations de couverture
              </h2>
              <p className="text-base text-neutral-600 mt-2">
                Photos réelles de chantiers issues de la fiche Google Business Profile de Lobry Paul Couverture : intervention nacelle, gouttières sur granit, faîtage terre cuite, démoussage et rénovation de longères.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-medium text-red-700 hover:text-red-800 whitespace-nowrap shrink-0"
            >
              <span>Voir toutes nos réalisations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 6 réalisations phares issues de Google Business */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group bg-white border border-neutral-200 rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-neutral-500 mb-1.5">
                    <span className="text-red-700 font-semibold">{project.categoryLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/couvreur-${project.citySlug}`)}
                      className="hover:text-red-700 hover:underline transition-colors"
                    >
                      {project.city}
                    </button>
                  </p>
                  <h3 className="font-display font-bold text-lg text-neutral-900 leading-snug mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Galerie photo */}
          <div className="border-t border-neutral-200 pt-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display font-bold text-2xl text-neutral-900">
                  Galerie photo complète
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Cliquez sur une photo pour l’agrandir. Photos réelles de la fiche Google Business + détails de pose.
                </p>
              </div>
              <span className="text-xs font-semibold text-neutral-500 tabular-nums whitespace-nowrap">
                {GALLERY_PHOTOS.length} photos
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <p className="text-[10px] font-medium text-red-300 leading-tight">
                      {photo.categoryLabel}
                    </p>
                    <p className="text-xs font-bold text-white leading-snug">
                      {photo.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DÉROULEMENT & REPÈRES */}
      <section className="py-16 sm:py-24 bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Déroulement */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
              Comment se déroule votre projet
            </h2>
            <ol className="divide-y divide-neutral-800 border-t border-b border-neutral-800">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-red-500 tabular-nums shrink-0 w-8">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Repères & engagements vérifiés */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                Repères &amp; engagements
              </h2>
              <p className="text-xs text-neutral-400 font-medium tabular-nums">
                SIRET {SITE_INFO.siret}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VERIFIED_COMMITMENTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-neutral-900 border border-neutral-800 p-6 flex flex-col justify-between"
                >
                  <div>
                    <ShieldCheck className="w-5 h-5 text-red-500 mb-3" />
                    <h3 className="font-display font-bold text-base text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. ZONE D'INTERVENTION & 20 PAGES LOCALES */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              Toutes les villes autour de Quimperlé ({CITIES.length} communes)
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Siège à Quimperlé (29300) et interventions dans les 16 communes de Quimperlé Communauté (Finistère 29) ainsi que dans les communes limitrophes du Morbihan (56).
            </p>
          </div>

          <InteractiveZoneMap onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 border-t border-l border-neutral-200">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(city.route);
                }}
                className="group p-4 border-r border-b border-neutral-200 hover:bg-red-50/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] text-neutral-500 tabular-nums mb-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-600 shrink-0" />
                    {city.postalCode} · {city.driveTime}
                  </p>
                  <h3 className="font-display font-bold text-sm text-neutral-900 group-hover:text-red-700 transition-colors">
                    Couvreur {city.name}
                  </h3>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-red-700">
                  Voir la page
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-8">
            Questions fréquentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 8. CONTACT & DEVIS */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-red-700 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un projet de couverture ou de zinguerie ?
            </h2>
            <p className="text-base text-red-100 leading-relaxed mb-8">
              Contactez directement Lobry Paul Couverture pour convenir d’un diagnostic gratuit à Quimperlé ou dans votre commune du Finistère (29) ou du Morbihan (56).
            </p>

            <div className="space-y-3 border-t border-red-500/60 pt-6">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-white font-display font-bold text-3xl sm:text-4xl hover:text-red-100 transition-colors tabular-nums"
              >
                <Phone className="w-7 h-7 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-red-100 tabular-nums">
                {SITE_INFO.hoursDetail}
              </p>
              <p className="text-sm text-red-100">{SITE_INFO.emergencyNote}</p>
              <p className="text-sm text-red-100">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 text-neutral-900">
            <QuoteForm
              title="Recevoir mon devis gratuit"
              subtitle="Réponse directe de l’artisan, sans engagement."
            />
          </div>
        </div>
      </section>

      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
