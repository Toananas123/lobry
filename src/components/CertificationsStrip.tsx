import { Star, ShieldCheck, PhoneCall } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function CertificationsStrip() {
  return (
    <section
      aria-label="Repères et avis vérifiés"
      className="bg-white border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          {/* 1. Artisan couvreur */}
          <div className="flex items-center justify-center md:justify-start gap-4 py-5 md:py-2 md:pr-8">
            <div className="w-14 h-14 rounded-full bg-neutral-950 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7 text-red-500" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Artisan couvreur
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                SIREN {SITE_INFO.siren} · APE {SITE_INFO.apeCode}
              </p>
            </div>
          </div>

          {/* 2. Note Google vérifiée */}
          <div className="flex items-center justify-center gap-4 py-5 md:py-2 md:px-8">
            <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center shrink-0">
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug tabular-nums">
                {SITE_INFO.googleRating} / 5 sur Google
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                {SITE_INFO.googleReviewCount} avis · Quimperlé
              </p>
            </div>
          </div>

          {/* 3. Devis & contact direct */}
          <div className="flex items-center justify-center md:justify-end gap-4 py-5 md:py-2 md:pl-8">
            <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Devis gratuit
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                {SITE_INFO.hoursShort}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
