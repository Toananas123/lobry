import { Home as HomeIcon, ChevronRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <span className="text-red-400 font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; confidentialité
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              1. Identification de l’entreprise
            </h2>
            <p className="space-y-1">
              <strong>Nom commercial :</strong> {SITE_INFO.brandName}<br />
              <strong>Dénomination / entrepreneur individuel :</strong> {SITE_INFO.legalName} ({SITE_INFO.legalForm})<br />
              <strong>Dirigeant :</strong> {SITE_INFO.ownerName}<br />
              <strong>SIREN :</strong> <span className="tabular-nums">{SITE_INFO.siren}</span><br />
              <strong>SIRET du siège :</strong> <span className="tabular-nums">{SITE_INFO.siret}</span><br />
              <strong>Code APE :</strong> {SITE_INFO.apeCode} — {SITE_INFO.apeLabel}<br />
              <strong>Début d’activité enregistré :</strong> <span className="tabular-nums">{SITE_INFO.rneStartDate}</span> ({SITE_INFO.rcsNote})<br />
              <strong>Adresse au registre &amp; fiche Google :</strong> {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}, France.<br />
              <strong>Adresse secondaire mentionnée sur le site historique :</strong> {SITE_INFO.siteAddress}.<br />
              <strong>Téléphone principal (site officiel) :</strong>{' '}
              <a href={SITE_INFO.phoneHref} className="text-red-700 font-semibold tabular-nums">
                {SITE_INFO.phoneDisplay}
              </a>
              <br />
              <strong>Numéro secondaire (annuaires) :</strong>{' '}
              <a href={SITE_INFO.phoneSecondaryHref} className="text-red-700 font-semibold tabular-nums">
                {SITE_INFO.phoneSecondaryDisplay}
              </a>{' '}
              <span className="text-xs text-neutral-500">({SITE_INFO.phoneSecondaryNote})</span>
              <br />
              <strong>Horaires :</strong> {SITE_INFO.hoursDetail}.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              2. Gestion des demandes de devis et données personnelles
            </h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, numéro de téléphone, e-mail facultatif, commune et description du projet) sont utilisées uniquement pour recontacter le demandeur et établir une proposition commerciale. Elles ne sont ni revendues ni cédées à des tiers.
            </p>
            <p className="mt-2">
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d’un droit d’accès, de rectification et de suppression de vos données personnelles en nous contactant par téléphone au{' '}
              <span className="tabular-nums font-semibold">{SITE_INFO.phoneDisplay}</span>.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              3. Propriété intellectuelle &amp; visuels
            </h2>
            <p>
              L’ensemble des contenus rédactionnels, structures et éléments visuels présents sur ce site sont réservés à l’usage exclusif de {SITE_INFO.brandName} ({SITE_INFO.legalName}). Les photos de chantiers proviennent de la fiche Google Business Profile « {SITE_INFO.brandName} » (Quimperlé) et les visuels complémentaires ainsi que le logo proviennent du site officiel{' '}
              <a
                href={SITE_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-700 underline"
              >
                {SITE_INFO.websiteDisplay}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              4. Avis clients, assurance et périmètre d’intervention
            </h2>
            <p>
              La note affichée ({SITE_INFO.googleRating}/5 pour {SITE_INFO.googleReviewCount} avis) correspond exclusivement à la fiche Google Business Profile « {SITE_INFO.brandName} » située au {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}. Aucune agrégation avec d’autres plateformes n’est effectuée. Les attestations d’assurance en vigueur et la confirmation des coordonnées finales sont communiquées directement avec le devis.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
