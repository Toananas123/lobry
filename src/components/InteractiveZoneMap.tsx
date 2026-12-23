import { useState } from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { CITIES, CitySeoPage } from '../data/citiesData';

interface InteractiveZoneMapProps {
  onNavigate: (route: string) => void;
  activeCitySlug?: string;
}

export function InteractiveZoneMap({
  onNavigate,
  activeCitySlug = 'quimperle',
}: InteractiveZoneMapProps) {
  const [selectedSlug, setSelectedSlug] = useState(activeCitySlug);
  const selectedCity: CitySeoPage = CITIES.find((c) => c.slug === selectedSlug) || CITIES[0];
  const baseCity = CITIES.find((c) => c.slug === 'quimperle') || CITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 bg-neutral-950 rounded-lg border border-neutral-800 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="font-display font-bold text-white text-base">
              Pays de Quimperlé &amp; limitrophes (29 / 56)
            </p>
            <p className="text-xs text-neutral-400">
              Cliquez sur une commune pour consulter la page locale dédiée
            </p>
          </div>
          <span className="text-xs text-red-400 font-semibold whitespace-nowrap shrink-0 tabular-nums">
            {CITIES.length} communes
          </span>
        </div>

        <div className="relative w-full aspect-[540/400] bg-neutral-900 rounded-md border border-neutral-800 overflow-hidden">
          <svg
            viewBox="0 0 540 400"
            className="w-full h-full"
            role="img"
            aria-label="Carte interactive des 20 communes autour de Quimperlé (Finistère 29 et Morbihan 56)"
          >
            <defs>
              <pattern id="grid29" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
              </pattern>
              <radialGradient
                id="quimperleRadius"
                cx={baseCity.mapPos.x}
                cy={baseCity.mapPos.y}
                r="245"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.28" />
                <stop offset="60%" stopColor="#DC2626" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="540" height="400" fill="url(#grid29)" />

            {/* Stylized Atlantic Ocean coastline (South-West to South-East) */}
            <path
              d="M 0 282 Q 70 290 120 318 Q 190 330 260 338 Q 335 335 410 356 Q 480 368 540 360 L 540 400 L 0 400 Z"
              fill="#0C2438"
              stroke="#1E4E6E"
              strokeWidth="1.5"
            />
            <text x="275" y="378" fill="#7DD3FC" fontSize="11" fontWeight="600" textAnchor="middle" opacity="0.72">
              Océan Atlantique
            </text>

            {/* Department border 29 / 56 */}
            <path
              d="M 392 0 Q 398 78 395 142 Q 368 188 335 232 Q 312 272 296 338"
              fill="none"
              stroke="#94A3B8"
              strokeOpacity="0.32"
              strokeWidth="1.5"
              strokeDasharray="6 5"
            />
            <text x="210" y="28" fill="#64748B" fontSize="10" fontWeight="700" opacity="0.8">
              FINISTÈRE (29)
            </text>
            <text x="458" y="28" fill="#64748B" fontSize="10" fontWeight="700" opacity="0.8">
              MORBIHAN (56)
            </text>

            {/* Rivers: Isole, Ellé, Laïta */}
            <path
              d="M 186 24 Q 205 100 225 145 Q 248 182 268 205"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.25"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 318 24 Q 305 110 294 155 Q 282 184 268 205 L 288 268 L 296 338"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.32"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text x="308" y="284" fill="#7DD3FC" fontSize="9" fontWeight="600" opacity="0.65">
              Laïta
            </text>

            {/* River: Scorff */}
            <path
              d="M 416 42 Q 402 120 404 176 Q 418 218 438 268 L 456 364"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.22"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Coverage glow centered on Quimperlé */}
            <circle cx={baseCity.mapPos.x} cy={baseCity.mapPos.y} r="235" fill="url(#quimperleRadius)" />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="95"
              fill="none"
              stroke="#EF4444"
              strokeOpacity="0.28"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="185"
              fill="none"
              stroke="#EF4444"
              strokeOpacity="0.16"
              strokeDasharray="4 6"
              strokeWidth="1"
            />

            {/* Connection line to selected city */}
            {selectedCity.slug !== 'quimperle' && (
              <line
                x1={baseCity.mapPos.x}
                y1={baseCity.mapPos.y}
                x2={selectedCity.mapPos.x}
                y2={selectedCity.mapPos.y}
                stroke="#EF4444"
                strokeOpacity="0.9"
                strokeWidth="2"
              />
            )}

            {/* City markers */}
            {CITIES.map((city) => {
              const isSelected = selectedSlug === city.slug;
              const isBase = city.slug === 'quimperle';
              const shouldShowLabel = isSelected || isBase || Boolean(city.showLabel);
              const offX = city.labelOffset?.x ?? 0;
              const offY = city.labelOffset?.y ?? -14;
              const boxWidth = Math.max(52, city.name.length * 5.7 + 12);

              return (
                <g
                  key={city.slug}
                  transform={`translate(${city.mapPos.x}, ${city.mapPos.y})`}
                  onClick={() => setSelectedSlug(city.slug)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Sélectionner ${city.name} (${city.postalCode})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSlug(city.slug);
                    }
                  }}
                >
                  {isSelected && (
                    <circle r={isBase ? 16 : 12} fill="#DC2626" fillOpacity="0.32" />
                  )}
                  <circle
                    r={isBase ? 8 : isSelected ? 7 : 4.8}
                    fill={isSelected ? '#DC2626' : isBase ? '#EF4444' : '#F8FAFC'}
                    stroke={isSelected ? '#FFFFFF' : '#0F172A'}
                    strokeWidth={isSelected ? 2.2 : 1.5}
                  />
                  {shouldShowLabel && (
                    <g pointerEvents="none">
                      <rect
                        x={offX - boxWidth / 2}
                        y={offY - 10}
                        width={boxWidth}
                        height={15}
                        rx="3"
                        fill={isSelected ? '#C81E1E' : '#0F172A'}
                        fillOpacity={isSelected ? 1 : 0.86}
                        stroke={isSelected ? '#FCA5A5' : '#334155'}
                        strokeWidth="0.7"
                      />
                      <text
                        x={offX}
                        y={offY + 0.5}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize={isSelected ? '8.8' : '7.8'}
                        fontWeight={isSelected || isBase ? '700' : '600'}
                      >
                        {city.name}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
          <span>Siège : 19 place Saint-Michel, 29300 Quimperlé</span>
          <span>Quimperlé Communauté (29) + limitrophes (56)</span>
        </div>
      </div>

      {/* Selected City Panel */}
      <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-red-700 mb-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>
              {selectedCity.department} · {selectedCity.postalCode}
            </span>
          </div>

          <h3 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
            Couvreur à {selectedCity.name}
          </h3>

          <p className="text-xs font-medium text-neutral-500 flex items-center gap-2 mb-4 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
            <span>{selectedCity.distanceFromBase}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedCity.driveTime}</span>
          </p>

          <p className="text-sm text-neutral-600 leading-relaxed mb-5">
            {selectedCity.heroIntro}
          </p>

          <div className="border-t border-neutral-200 pt-4 mb-5">
            <p className="text-xs font-semibold text-neutral-900 mb-2">
              Secteurs fréquemment desservis :
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {selectedCity.neighborhoods.join(' · ')}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate(selectedCity.route)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors"
          >
            <span>Voir la page {selectedCity.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap gap-x-2.5 gap-y-1.5 pt-2 border-t border-neutral-100">
            {CITIES.map((city) => (
              <button
                key={city.slug}
                type="button"
                onClick={() => setSelectedSlug(city.slug)}
                className={`text-[11px] font-semibold transition-colors ${
                  selectedSlug === city.slug
                    ? 'text-red-700 underline underline-offset-4'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
