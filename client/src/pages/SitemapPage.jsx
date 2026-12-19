import { CAR_WASH_AR_TITLE, CAR_WASH_PATH, CAR_WASH_SLUG, CAR_WASH_TITLE } from '../data/carWashService';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Breadcrumbs, QuoteActions } from '../components/LocalPageSections';
import Seo from '../components/Seo';
import { useSiteData } from '../context/SiteDataContext';
import { guidePath } from '../data/guideCatalog';
import { localAreas, localServicePath, serviceAreaGroups } from '../data/localServiceAreas';
import { isIndexableLocalCombo, localServiceProfiles } from '../data/localServiceProfiles';
import { serviceLocales } from '../data/serviceLocales';
import { detailedServices } from '../data/servicesData';
import { specializedServiceCatalog, specializedServicePath } from '../data/specializedServiceCatalog';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';

const path = '/plan-du-site';
const title = 'Plan du site – Pages, Services et Zones';
const description = 'Plan du site complet EMAS Nettoyage Casablanca : pages principales, catalogue des services, quartiers desservis et guides pratiques.';
const breadcrumbs = [{ name: 'Accueil', path: '/' }, { name: 'Plan du site', path }];

const corePages = [
  { to: '/', label: 'Accueil — Société de nettoyage à Casablanca' },
  { to: '/services', label: 'Catalogue complet des services de nettoyage' },
  { to: '/services-entreprises', label: 'Nettoyage pour entreprises, bureaux et copropriétés (B2B)' },
  { to: '/zones', label: 'Toutes les zones d’intervention à Casablanca et au Maroc' },
  { to: '/blog', label: 'Blog & Guides pratiques du nettoyage' },
  { to: '/devis-gratuit', label: 'Demander un devis gratuit (à partir de 150 DH)' },
  { to: '/fleet', label: 'Équipes et matériel professionnel' },
  { to: '/gallery', label: 'Galerie photos de nos interventions' },
  { to: '/contact', label: 'Contact & Demande de devis' },
  { to: '/plan-du-site', label: 'Plan du site' },
  { to: '/ar', label: 'النسخة العربية (شركة تنظيف بالدار البيضاء)' }
];

const arabicServiceLabels = {
  'femme-de-menage': 'عاملة نظافة منزلية (AR)',
  'grand-menage': 'تنظيف عميق للمنازل (AR)',
  'nettoyage-de-bureaux': 'تنظيف المكاتب والشركات (AR)',
  'nettoyage-de-vitres': 'تنظيف الزجاج والواجهات (AR)',
  'nettoyage-fin-de-chantier': 'التنظيف بعد البناء والأشغال (AR)',
  'canapes-tapis-moquettes': 'تنظيف الكنب والزرابي والموكيت (AR)',
  'traitement-cristallisation-des-sols': 'جلي الرخام ومعالجة الأرضيات (AR)',
  'nettoyage-panneaux-solaires': 'تنظيف الألواح الشمسية (AR)'
};

export default function SitemapPage() {
  const { apiBaseUrl } = useSiteData();
  const [cmsPosts, setCmsPosts] = useState(null);
  const [postsError, setPostsError] = useState(false);

  useEffect(() => {
    let active = true;
    axios.get(`${apiBaseUrl}/api/posts`)
      .then((response) => {
        if (!Array.isArray(response.data)) throw new TypeError('Invalid blog response');
        if (active) {
          setCmsPosts(response.data.filter((item) => item.published !== false && item.slug));
        }
      })
      .catch(() => { if (active) setPostsError(true); });

    return () => {
      active = false;
    };
  }, [apiBaseUrl]);

  const mergedArticles = (cmsPosts ?? []).map(({ slug, title }) => ({ slug, title }));

  const localCombosByService = detailedServices
    .filter(({ slug }) => Object.hasOwn(localServiceProfiles, slug))
    .map((service) => ({
      slug: service.slug,
      title: service.title,
      areas: localAreas.filter((area) => isIndexableLocalCombo(service.slug, area))
    }))
    .filter(({ areas }) => areas.length > 0);

  localCombosByService.push({ slug: CAR_WASH_SLUG, title: CAR_WASH_TITLE, areas: localAreas });

  const arabicLinks = Object.entries(serviceLocales).map(([slug, paths]) => ({
    to: paths['ar-MA'],
    label: slug === CAR_WASH_SLUG ? CAR_WASH_AR_TITLE : arabicServiceLabels[slug] || slug
  }));

  const totalUrls = corePages.length
    + arabicLinks.length
    + (detailedServices.length + 1)
    + specializedServiceCatalog.length
    + localAreas.length
    + mergedArticles.length
    + localCombosByService.reduce((sum, item) => sum + item.areas.length, 0);

  return (
    <main>
      <Seo
        title={title}
        description={description}
        path={path}
        image="/hero.webp"
        structuredData={[
          buildWebPageSchema({ name: title, path, description }),
          buildBreadcrumbSchema(breadcrumbs)
        ]}
      />

      <section className="local-silo-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="mw-100">Plan du site EMAS Nettoyage</h1>
          <p className="lead mb-3">{description}</p>
          <p className="small mb-3 opacity-90">
            <strong>{totalUrls}</strong> pages canoniques indexables · Synchronisé avec <a href="/sitemap.xml" className="link-light text-decoration-underline">/sitemap.xml</a>
          </p>
          <QuoteActions dark />
        </div>
      </section>

      <div className="container py-5">
        <div className="row g-4">
          {/* Pages Principales */}
          <section className="col-lg-6" aria-labelledby="sitemap-core">
            <div className="p-4 border rounded-4 bg-white h-100">
              <h2 className="h4 fw-bold text-primary mb-3" id="sitemap-core">Pages Principales</h2>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                {corePages.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-decoration-none">{item.label}</Link>
                  </li>
                ))}
              </ul>
              <h3 className="h6 fw-bold text-secondary mb-2">Pages Services en Arabe (AR)</h3>
              <ul className="list-unstyled d-flex flex-column gap-1 mb-0 small">
                {arabicLinks.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} hrefLang="ar-MA" className="text-decoration-none">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Articles de Blog */}
          <section className="col-lg-6" aria-labelledby="sitemap-blog">
            <div className="p-4 border rounded-4 bg-white h-100">
              <h2 className="h4 fw-bold text-primary mb-3" id="sitemap-blog">
                Articles de Blog &amp; Guides ({mergedArticles.length})
              </h2>
              {postsError && <p role="alert">Les articles sont temporairement indisponibles.</p>}
              {!postsError && cmsPosts === null && <p role="status">Chargement des articles…</p>}
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                <li>
                  <Link to="/blog" className="fw-semibold text-decoration-none">Tous les articles et guides comparatifs</Link>
                </li>
                {mergedArticles.map((article) => (
                  <li key={article.slug}>
                    <Link to={guidePath(article.slug)} className="text-decoration-none">{article.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Nos Services */}
          <section className="col-12" aria-labelledby="sitemap-services">
            <div className="p-4 border rounded-4 bg-white">
              <h2 className="h4 fw-bold text-primary mb-3" id="sitemap-services">
                Nos Services ({(detailedServices.length + 1) + specializedServiceCatalog.length} fiches piliers)
              </h2>
              <div className="row g-4">
                <div className="col-lg-6">
                  <h3 className="h6 fw-bold text-secondary mb-2">Prestations principales</h3>
                  <ul className="silo-link-grid mb-0">
                    <li><Link to={CAR_WASH_PATH}>{CAR_WASH_TITLE}</Link></li>
                    {detailedServices.map((service) => (
                      <li key={service.slug}>
                        <Link to={`/services/${service.slug}`}>{service.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-6">
                  <h3 className="h6 fw-bold text-secondary mb-2">Prestations spécialisées &amp; micro-niches</h3>
                  <ul className="silo-link-grid mb-0">
                    {specializedServiceCatalog.map((item) => (
                      <li key={item.slug}>
                        <Link to={specializedServicePath(item.slug)}>{item.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Zones d'Intervention */}
          <section className="col-12" aria-labelledby="sitemap-zones">
            <div className="p-4 border rounded-4 bg-white">
              <h2 className="h4 fw-bold text-primary mb-3" id="sitemap-zones">
                Zones d’Intervention (Casablanca &amp; Environs — {localAreas.length} zones)
              </h2>
              <div className="row g-3">
                {serviceAreaGroups.map(({ label, areas }) => (
                  <div className="col-md-6 col-lg-4" key={label}>
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h3 className="h6 fw-bold mb-2">{label}</h3>
                      <ul className="silo-link-grid mb-0">
                        {areas.map((area) => (
                          <li key={area.slug}>
                            <Link to={`/zones/${area.slug}`}>{area.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Services × Quartiers indexables */}
          <section className="col-12" aria-labelledby="sitemap-local-combos">
            <div className="p-4 border rounded-4 bg-white">
              <h2 className="h4 fw-bold text-primary mb-2" id="sitemap-local-combos">
                Prestations Locales par Quartier ({localCombosByService.reduce((acc, s) => acc + s.areas.length, 0)} pages locales)
              </h2>
              <p className="small text-secondary mb-4">
                Pages locales indexables reliant chaque service EMAS aux quartiers correspondants de Casablanca et du Grand Casablanca.
              </p>
              <div className="row g-4">
                {localCombosByService.map((service) => (
                  <div className="col-md-6" key={service.slug}>
                    <div className="p-3 border rounded-3 h-100 bg-light">
                      <h3 className="h6 fw-bold mb-2">
                        <Link to={`/services/${service.slug}`} className="text-decoration-none">{service.title}</Link>
                      </h3>
                      <div className="d-flex flex-wrap gap-2">
                        {service.areas.map((area) => (
                          <Link
                            key={`${service.slug}-${area.slug}`}
                            to={localServicePath(service.slug, area.slug)}
                            className="badge bg-white text-primary border text-decoration-none fw-normal px-2 py-1"
                          >
                            {area.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
