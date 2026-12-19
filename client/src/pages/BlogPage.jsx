import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Breadcrumbs, QuoteActions } from '../components/LocalPageSections';
import Seo from '../components/Seo';
import { useSiteData } from '../context/SiteDataContext';
import { guideDate, guidePath } from '../data/guideCatalog';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';
import { resolveMediaPath, responsiveImage } from '../utils/resolveMediaPath';

const path = '/blog';
const title = 'Blog & Guides nettoyage Casablanca';
const description = 'Comparez les tarifs (à partir de 150 DH) et conseils d’experts EMAS à Casablanca : fin de chantier, marbre, canapés, copropriété et solaire.';
const breadcrumbs = [{ name: 'Accueil', path: '/' }, { name: 'Blog & Guides', path }];

const PAGE_SIZE = 9;

export default function BlogPage() {
  const { apiBaseUrl } = useSiteData();
  const [cmsPosts, setCmsPosts] = useState(null);
  const [postsError, setPostsError] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let active = true;
    axios.get(`${apiBaseUrl}/api/posts`)
      .then((response) => {
        if (!Array.isArray(response.data)) throw new TypeError('Invalid blog response');
        if (active) {
          setCmsPosts(response.data);
        }
      })
      .catch(() => {
        if (active) setPostsError(true);
      });

    return () => {
      active = false;
    };
  }, [apiBaseUrl]);

  const allArticles = useMemo(() => {
    return (cmsPosts ?? [])
      .filter((post) => post.published !== false && post.slug)
      .map((post) => ({
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt || post.metaDescription || '',
        image: post.image || '/3.webp',
        imageAlt: post.imageAlt || post.title,
        category: post.category || 'Conseils & Prix',
        readingTime: post.readingTime || 4,
        date: post.publishedAt || post.updatedAt || post.createdAt || guideDate,
        isStaticAsset: !String(post.image || '').startsWith('/uploads/')
      }));

  }, [cmsPosts]);

  const categories = useMemo(
    () => ['Tous', ...new Set(allArticles.map((item) => item.category).filter(Boolean))],
    [allArticles]
  );

  const filteredArticles = useMemo(
    () => (selectedCategory === 'Tous' ? allArticles : allArticles.filter((item) => item.category === selectedCategory)),
    [allArticles, selectedCategory]
  );

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = filteredArticles.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <main>
      <Seo
        title={title}
        description={description}
        path={path}
        image="/hero.webp"
        structuredData={[
          buildWebPageSchema({ name: title, path, description }),
          buildBreadcrumbSchema(breadcrumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: title,
            description,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: allArticles.map((article, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: article.title,
                url: `https://emas.ma${guidePath(article.slug)}`
              }))
            }
          }
        ]}
      />

      <section className="local-silo-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="mw-100">{title}</h1>
          <p className="lead">{description}</p>
          <QuoteActions />
        </div>
      </section>

      <section className="container py-5" aria-labelledby="guide-list">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <h2 className="h3 fw-bold text-primary mb-2" id="guide-list">Comparatifs tarifaires et guides pratiques</h2>
            <p className="text-secondary mb-0">
              Estimations transparentes à partir de 150 DH, checklists de réception et conseils de pros à Casablanca.
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filtrer les articles par catégorie">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm rounded-pill ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {postsError && <p role="alert">Les articles sont temporairement indisponibles.</p>}
        {!postsError && cmsPosts === null && <p role="status">Chargement des articles…</p>}
        {cmsPosts?.length === 0 && <p>Aucun article publié.</p>}
        <div className="row g-4">
          {paginatedArticles.map((article) => {
            const imgSrc = resolveMediaPath(article.image, apiBaseUrl);
            const dateLabel = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(article.date));
            return (
              <article className="col-md-6 col-xl-4" key={article.slug}>
                <div className="h-100 border rounded-4 overflow-hidden bg-white d-flex flex-column shadow-sm">
                  {article.isStaticAsset ? (
                    <img
                      {...responsiveImage(article.image, '', '(max-width: 767px) 92vw, 380px')}
                      alt={article.imageAlt}
                      width="400"
                      height="250"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '195px', objectFit: 'cover' }}
                    />
                  ) : (
                    <img
                      src={imgSrc}
                      alt={article.imageAlt}
                      width="400"
                      height="250"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '195px', objectFit: 'cover' }}
                    />
                  )}
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center gap-2 mb-2 small text-muted">
                      <span className="badge bg-light text-primary border">{article.category}</span>
                      <span>{article.readingTime} min · <time dateTime={String(article.date).slice(0, 10)}>{dateLabel}</time></span>
                    </div>
                    <h3 className="h5 fw-bold mb-2">
                      <Link to={guidePath(article.slug)} className="text-decoration-none">{article.title}</Link>
                    </h3>
                    <p className="mb-3 text-secondary flex-grow-1">{article.excerpt}</p>
                    <Link to={guidePath(article.slug)} className="fw-semibold small text-decoration-none">
                      Lire l’article <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 && (
          <nav className="d-flex justify-content-center gap-2 mt-5" aria-label="Pagination du blog">
            <button
              type="button"
              className="btn btn-outline-primary btn-sm rounded-pill px-3"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Précédent
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                className={`btn btn-sm rounded-pill px-3 ${safePage === pageNum ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-outline-primary btn-sm rounded-pill px-3"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Suivant
            </button>
          </nav>
        )}
      </section>

      <section className="container pb-5">
        <div className="p-4 rounded-4 bg-light border">
          <h2 className="h4 fw-bold text-primary">Passer du comparatif au devis personnalisé</h2>
          <p className="mb-3">Explorez nos fiches prestations détaillées ou contactez notre équipe (prestations à partir de 150 DH) pour votre quartier à Casablanca.</p>
          <div className="d-flex flex-wrap gap-2">
            <Link to="/services" className="btn btn-primary rounded-pill">Catalogue des services</Link>
            <Link to="/services-entreprises" className="btn btn-outline-primary rounded-pill">Nettoyage entreprises B2B</Link>
            <Link to="/zones" className="btn btn-outline-primary rounded-pill">Zones d’intervention</Link>
            <Link to="/contact" className="btn btn-outline-primary rounded-pill">Demander un devis gratuit</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
