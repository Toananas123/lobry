import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CertificationsStrip } from './components/CertificationsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { CitySeoPageView } from './pages/CitySeoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { getCityByRoute } from './data/citiesData';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const cityPage = getCityByRoute(route);

    if (cityPage) {
      applyPageSeo({
        title: cityPage.seoTitle,
        description: cityPage.metaDescription,
        route: cityPage.route,
        city: cityPage,
        breadcrumbs: [
          { name: 'Accueil', route: '/' },
          { name: 'Zone d’intervention', route: '/zone-intervention' },
          { name: `Couvreur ${cityPage.name}`, route: cityPage.route },
        ],
        faqs: cityPage.faqs,
      });
      return;
    }

    switch (route) {
      case '/couverture-toiture':
        applyPageSeo({
          title: 'Couverture ardoise, Zinguerie & Charpente (29) | Lobry Paul Couverture',
          description:
            'Couverture ardoise et chaume, zinguerie, gouttières zinc, charpente, pose de Velux, recherche de fuites et démoussage à Quimperlé (29300) et alentours. 07 80 30 94 59.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Couverture et toiture', route: '/couverture-toiture' },
          ],
        });
        break;
      case '/travaux-facade':
        applyPageSeo({
          title: 'Bardage bois/alu, Maintenance & Démoussage (29) | Lobry Paul Couverture',
          description:
            'Pose de bardage bois et aluminium, maintenance de couverture et gouttières, nettoyage/démoussage d’ardoises et reprise d’étanchéité autour de Quimperlé. 07 80 30 94 59.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Bardage & entretien', route: '/travaux-facade' },
          ],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Nos Réalisations Ardoise & Zinguerie (29) | Lobry Paul Couverture',
          description:
            'Découvrez les réalisations de couverture ardoise, gouttières zinc, charpente avec Velux et nettoyage avant/après de Lobry Paul Couverture à Quimperlé.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Nos réalisations', route: '/realisations' },
          ],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: 'Zone d’Intervention Pays de Quimperlé (29 & 56) | Lobry Paul Couverture',
          description:
            '20 communes autour de Quimperlé : Tréméven, Mellac, Baye, Rédené, Clohars-Carnoët, Moëlan-sur-Mer, Riec-sur-Bélon, Bannalec, Scaër, Pont-Scorff, Guidel, Caudan. 07 80 30 94 59.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Zone d’intervention', route: '/zone-intervention' },
          ],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis Gratuit | Lobry Paul Couverture Quimperlé (29)',
          description:
            'Demandez un devis gratuit auprès de Lobry Paul Couverture au 19 place Saint-Michel, 29300 Quimperlé. Téléphone : 07 80 30 94 59 (4,8/5 sur 108 avis Google).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Contact & Devis', route: '/contact-devis' },
          ],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales | Lobry Paul Couverture (29300 Quimperlé)',
          description:
            'Mentions légales de LOBRY PAUL (Entrepreneur individuel, SIREN 888 093 085, SIRET 888 093 085 00015), 19 place Saint-Michel, 29300 Quimperlé.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Mentions légales', route: '/mentions-legales' },
          ],
        });
        break;
      default:
        applyPageSeo({
          title: 'Lobry Paul Couverture | Couvreur à Quimperlé (29300) · 4,8/5 (108 avis)',
          description:
            'Artisan couvreur à Quimperlé (29300) : couverture ardoise et chaume, zinguerie, charpente, Velux, recherche de fuites et démoussage dans le Pays de Quimperlé (29 & 56). 07 80 30 94 59.',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    const cityPage = getCityByRoute(route);
    if (cityPage) {
      return <CitySeoPageView city={cityPage} onNavigate={navigate} />;
    }

    switch (route) {
      case '/couverture-toiture':
        return <ServicesPage mode="couverture" onNavigate={navigate} />;
      case '/travaux-facade':
        return <ServicesPage mode="facade" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CertificationsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
