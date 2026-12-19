import { CAR_WASH_PATH, CAR_WASH_SLUG, CAR_WASH_TITLE } from '../data/carWashService';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { Breadcrumbs, QuoteActions } from '../components/LocalPageSections';
import Seo from '../components/Seo';
import { useSiteData } from '../context/SiteDataContext';
import { guideDate, guidePath } from '../data/guideCatalog';
import { formatStartingPrice, quoteRates } from '../data/quoteEstimates';
import { localAreas } from '../data/localServiceAreas';
import { detailedServices } from '../data/servicesData';
import { specializedServiceCatalog, specializedServicePath } from '../data/specializedServiceCatalog';
import {
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHowToSchema,
  buildVideoObjectSchema
} from '../seo/schemas';
import {
  estimateReadingTime,
  extractHeadingsAndAddIds,
  normalizeYoutubeUrl,
  extractHowToSteps,
  splitHtmlForMidArticleCta
} from '../utils/blogSeo';
import { contactLinks, QUOTE_PHONE, trackConversion } from '../utils/contactLinks';
import { resolveMediaPath } from '../utils/resolveMediaPath';
import NotFoundPage from './NotFoundPage';

function findServiceMeta(slug) {
  if (slug === CAR_WASH_SLUG) return { slug, title: CAR_WASH_TITLE, to: CAR_WASH_PATH };
  const main = detailedServices.find((item) => item.slug === slug);
  if (main) return { slug: main.slug, title: main.title, to: `/services/${main.slug}` };
  const spec = specializedServiceCatalog.find((item) => item.slug === slug);
  if (spec) return { slug: spec.slug, title: spec.title, to: specializedServicePath(spec.slug) };
  return null;
}

function MidArticleCtaBanner({ articleTitle, serviceLabel, carWash }) {
  const links = contactLinks(QUOTE_PHONE);
  const waMsg = `Bonjour EMAS Nettoyage, suite à votre article "${articleTitle}" (${serviceLabel}), je souhaite un devis gratuit${carWash ? '' : ' (à partir de 150 DH)'}.`;
  return (
    <aside
      className="my-5 p-4 rounded-4 border shadow-sm text-white"
      style={{ background: 'linear-gradient(135deg, #044a82 0%, #0a6ebd 100%)' }}
      aria-label="Demande de devis rapide"
    >
      <div className="row align-items-center g-3">
        <div className="col-lg-7">
          <span className="badge bg-white text-primary mb-2">DEVIS GRATUIT &amp; SANS ENGAGEMENT</span>
          <h2 className="h4 fw-bold text-white mb-1">Besoin d’un devis précis pour votre espace à Casablanca ?</h2>
          <p className="mb-0 opacity-90 small">
            {carWash ? 'Sur devis gratuit, selon le gabarit du véhicule et l’état de l’habitacle.' : 'Nos équipes interviennent 7j/7 avec matériel professionnel — prestations à partir de 150 DH selon la surface.'}
          </p>
        </div>
        <div className="col-lg-5 d-flex flex-wrap justify-content-lg-end gap-2">
          <a
            href={links.telephone}
            className="btn btn-light fw-bold rounded-pill"
            onClick={() => trackConversion('call_blog_mid_cta')}
          >
            <i className="bi bi-telephone-fill me-1" aria-hidden="true" />
            Appeler Maintenant
          </a>
          <a
            href={links.whatsapp(waMsg)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-success fw-bold rounded-pill"
            onClick={() => trackConversion('whatsapp_blog_mid_cta')}
          >
            <i className="bi bi-whatsapp me-1" aria-hidden="true" />
            Devis Gratuit WhatsApp
          </a>
        </div>
      </div>
    </aside>
  );
}

function ArticleTableOfContents({ headings }) {
  if (!headings || headings.length === 0) return null;
  return (
    <nav className="p-3 p-md-4 mb-4 rounded-4 bg-light border" aria-label="Sommaire de l’article">
      <h2 className="h5 fw-bold text-primary mb-2">Sommaire de l’article</h2>
      <ol className="mb-0 d-flex flex-column gap-1">
        {headings.map((item) => (
          <li key={item.id} className={item.level === 3 ? 'ms-3' : ''}>
            <a href={`#${item.id}`} className="text-decoration-none fw-medium">{item.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ArticleVideoBlock({ videoUrl, videoPoster, youtubeUrl, title, apiBaseUrl }) {
  const yt = normalizeYoutubeUrl(youtubeUrl);
  if (!videoUrl && !yt.embedUrl) return null;

  return (
    <section className="my-5" aria-labelledby="article-video-heading">
      <h2 className="h4 fw-bold text-primary mb-3" id="article-video-heading">Vidéo explicative de l’intervention</h2>
      {videoUrl ? (
        <div className="ratio ratio-16x9 rounded-4 overflow-hidden bg-dark shadow-sm">
          <video
            controls
            preload="none"
            playsInline
            poster={videoPoster ? resolveMediaPath(videoPoster, apiBaseUrl) : undefined}
          >
            <source
              src={resolveMediaPath(videoUrl, apiBaseUrl)}
              type={videoUrl.endsWith('.webm') ? 'video/webm' : 'video/mp4'}
            />
            Votre navigateur ne supporte pas la lecture vidéo HTML5.
          </video>
        </div>
      ) : (
        <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
          <iframe
            src={yt.embedUrl}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </section>
  );
}

function RelatedInternalLinksBlock({ relatedServices = [], relatedZones = [] }) {
  const serviceCards = relatedServices.map(findServiceMeta).filter(Boolean);
  const zoneCards = relatedZones
    .map((zSlug) => localAreas.find((area) => area.slug === zSlug))
    .filter(Boolean);

  if (serviceCards.length === 0 && zoneCards.length === 0) return null;

  return (
    <section className="my-5 p-4 rounded-4 bg-light border" aria-labelledby="related-internal-links">
      <h2 className="h4 fw-bold text-primary mb-2" id="related-internal-links">Nos Services &amp; Zones Associés</h2>
      <p className="small text-secondary mb-3">
        Consultez les prestations et les disponibilités dans votre quartier.
      </p>
      <div className="row g-3">
        {serviceCards.map((service) => (
          <div className="col-md-6" key={service.slug}>
            <Link to={service.to} className="d-block p-3 rounded-3 bg-white border text-decoration-none h-100">
              <strong className="d-block text-primary">{service.title}</strong>
              <small className="text-secondary">
                {quoteRates[service.slug] ? formatStartingPrice(quoteRates[service.slug].minimum) : 'Devis personnalisé'} · Voir la prestation
              </small>
            </Link>
          </div>
        ))}
        {zoneCards.map((zone) => (
          <div className="col-6 col-md-4" key={zone.slug}>
            <Link to={`/zones/${zone.slug}`} className="d-block p-3 rounded-3 bg-white border text-decoration-none h-100">
              <strong className="d-block text-dark">{zone.name}</strong>
              <small className="text-primary">Interventions {zone.name} →</small>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function BlogDetailPage({ slug: propSlug }) {
  const params = useParams();
  const { apiBaseUrl } = useSiteData();
  const activeSlug = propSlug || params.slug || '';

  const ssrInitialPost = typeof window !== 'undefined' && window.__EMAS_INITIAL_POST__?.slug === activeSlug
    ? window.__EMAS_INITIAL_POST__
    : null;

  const [fetched, setFetched] = useState({ slug: '', post: null, status: 'idle' });

  useEffect(() => {
    if (ssrInitialPost || !activeSlug) return undefined;

    let active = true;
    axios.get(`${apiBaseUrl}/api/posts/${encodeURIComponent(activeSlug)}`)
      .then((response) => {
        if (active && response.data) {
          setFetched({ slug: activeSlug, post: response.data, status: 'ready' });
        } else if (active) {
          setFetched({ slug: activeSlug, post: null, status: 'not_found' });
        }
      })
      .catch((error) => {
        if (active) {
          setFetched({ slug: activeSlug, post: null, status: error.response?.status === 404 ? 'not_found' : 'unavailable' });
        }
      });

    return () => {
      active = false;
    };
  }, [activeSlug, apiBaseUrl, ssrInitialPost]);

  const activeCmsPost = ssrInitialPost || (fetched.slug === activeSlug ? fetched.post : null);
  const activeCmsStatus = ssrInitialPost
    ? 'ready'
    : (fetched.slug === activeSlug ? fetched.status : 'loading');

  if (activeCmsStatus === 'loading' || activeCmsStatus === 'unavailable') {
    return (
      <main className="container py-5">
        <p role="status">{activeCmsStatus === 'loading' ? 'Chargement de l’article…' : 'Le blog est temporairement indisponible.'}</p>
      </main>
    );
  }
  if (!activeCmsPost) return <NotFoundPage />;

  const post = activeCmsPost;
  const path = guidePath(post.slug);
  const seoTitle = post.metaTitle || post.title;
  const seoDesc = post.metaDescription || post.excerpt || post.title;
  const coverImg = post.image || '/3.webp';
  const publishIso = post.publishedAt || post.updatedAt || post.createdAt || guideDate;
  const formattedPubDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(publishIso));
  const breadcrumbs = [
    { name: 'Accueil', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path }
  ];

  const { htmlWithIds, headings } = extractHeadingsAndAddIds(post.content);
  const { beforeCtaHtml, afterCtaHtml } = splitHtmlForMidArticleCta(htmlWithIds);
  const yt = normalizeYoutubeUrl(post.youtubeUrl);

  const schemas = [
    buildBlogPostingSchema({ title: post.title, description: seoDesc, path, image: coverImg, datePublished: publishIso, dateModified: post.updatedAt, author: post.author }),
    buildBreadcrumbSchema(breadcrumbs)
  ];
  const howToSteps = extractHowToSteps(post.content);
  if (howToSteps.length) {
    schemas.push(buildHowToSchema({ name: post.title, description: seoDesc, steps: howToSteps }));
  }
  if (Array.isArray(post.faqs) && post.faqs.length > 0) {
    schemas.push(buildFaqSchema(post.faqs));
  }
  if (post.videoUrl || yt.embedUrl) {
    schemas.push(buildVideoObjectSchema({
      name: post.title,
      description: seoDesc,
      thumbnailUrl: post.videoPoster || yt.thumbnailUrl || coverImg,
      uploadDate: publishIso,
      contentUrl: post.videoUrl || undefined,
      embedUrl: yt.embedUrl || undefined
    }));
  }

  const relatedService = post.relatedServices?.map(findServiceMeta).find(Boolean);
  const firstServiceSlug = relatedService?.slug || 'nettoyage-fin-de-chantier';
  const firstServiceMeta = relatedService || findServiceMeta(firstServiceSlug);
  const carWash = firstServiceSlug === CAR_WASH_SLUG;

  return (
    <main>
      <Seo
        title={seoTitle}
        description={seoDesc}
        path={path}
        image={coverImg}
        type="article"
        publishedAt={publishIso}
        modifiedAt={post.updatedAt || publishIso}
        structuredData={schemas}
      />
      <article>
        <header className="local-silo-hero">
          <div className="container">
            <Breadcrumbs items={breadcrumbs} light />
            <div className="d-flex flex-wrap gap-2 mb-2 small">
              <span className="badge bg-light text-primary">{post.category || 'Guide SEO'}</span>
              <span className="opacity-75">{post.readingTime || estimateReadingTime(post.content)} min de lecture</span>
            </div>
            <h1 className="mw-100">{post.title}</h1>
            <p className="small mb-3 opacity-75">
              {post.author || 'Équipe EMAS Nettoyage'} · <time dateTime={String(publishIso).slice(0, 10)}>{formattedPubDate}</time>
            </p>
            {post.excerpt && <p className="lead mb-0">{post.excerpt}</p>}
            <QuoteActions areaPhrase="à Casablanca" service={relatedService?.title || post.title} />
          </div>
        </header>

        <div className="container py-5">
          <div className="col-xl-9">
            {post.image && (
              <figure className="mb-4">
                <img
                  src={resolveMediaPath(coverImg, apiBaseUrl)}
                  alt={post.imageAlt || post.title}
                  width="960"
                  height="540"
                  className="img-fluid rounded-4 shadow-sm"
                  style={{ width: '100%', maxHeight: '440px', objectFit: 'cover' }}
                />
              </figure>
            )}

            <ArticleTableOfContents headings={headings} />

            <div className="blog-article-content" dangerouslySetInnerHTML={{ __html: beforeCtaHtml }} />

            <MidArticleCtaBanner
              articleTitle={post.title}
              carWash={carWash}
              serviceLabel={firstServiceMeta?.title || post.category || 'Nettoyage Casablanca'}
            />

            {afterCtaHtml && (
              <div className="blog-article-content" dangerouslySetInnerHTML={{ __html: afterCtaHtml }} />
            )}

            <ArticleVideoBlock
              videoUrl={post.videoUrl}
              videoPoster={post.videoPoster}
              youtubeUrl={post.youtubeUrl}
              title={post.title}
              apiBaseUrl={apiBaseUrl}
            />

            {Array.isArray(post.faqs) && post.faqs.length > 0 && (
              <section className="my-5" aria-labelledby="article-faqs-heading">
                <h2 className="h4 fw-bold text-primary mb-3" id="article-faqs-heading">Questions fréquentes</h2>
                {post.faqs.map((faq) => (
                  <details className="p-3 mb-2 border rounded-3 bg-white" key={faq.q}>
                    <summary className="fw-semibold" style={{ cursor: 'pointer' }}>{faq.q}</summary>
                    <p className="mb-0 mt-2 text-secondary">{faq.a}</p>
                  </details>
                ))}
              </section>
            )}

            <RelatedInternalLinksBlock relatedServices={post.relatedServices} relatedZones={post.relatedZones} />

            <section className="rounded-4 border bg-light p-3 p-md-4 my-5">
              <h2 className="h4 fw-bold text-primary">{carWash ? 'Demander un devis de lavage auto' : 'Demander un devis de nettoyage (À partir de 150 DH)'}</h2>
              <p>{carWash ? 'Indiquez le véhicule, votre quartier et les conditions de stationnement.' : 'Indiquez votre quartier à Casablanca, la surface et vos tâches prioritaires pour recevoir un chiffrage gratuit sous 1h.'}</p>
              <Link className="btn btn-primary rounded-pill mb-3" to={carWash ? '/contact' : `/devis-gratuit?service=${firstServiceSlug}`}>
                {carWash ? 'Contacter EMAS' : 'Simuler mon devis gratuit'}
              </Link>
              <QuoteActions service={firstServiceMeta?.title || 'Nettoyage Casablanca'} />
            </section>
          </div>
        </div>
      </article>

      <section className="bg-light py-4">
        <div className="container">
          <h2 className="h4 fw-bold text-primary">Guides &amp; Comparatifs EMAS</h2>
          <Link to="/blog">Voir tous les articles du blog</Link>
        </div>
      </section>
    </main>
  );
}
