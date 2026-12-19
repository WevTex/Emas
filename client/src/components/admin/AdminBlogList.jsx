import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateBlogSeoScore } from '../../utils/blogSeo';

function getScoreBadgeClass(score) {
  if (score >= 80) return 'bg-success-subtle text-success border border-success-subtle';
  if (score >= 55) return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
  return 'bg-danger-subtle text-danger border border-danger-subtle';
}

export default function AdminBlogList({
  posts,
  resolveImage,
  onEdit,
  onDelete,
  onNewArticle,
  onIndexNow,
  indexing
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = useMemo(
    () => [...new Set(posts.map((post) => post.category).filter(Boolean))],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return posts.filter((post) => {
      const isPublished = post.published !== false;
      if (statusFilter === 'published' && !isPublished) return false;
      if (statusFilter === 'draft' && isPublished) return false;
      if (categoryFilter !== 'all' && post.category !== categoryFilter) return false;
      if (!query) return true;
      return [post.title, post.slug, post.focusKeyword, post.category]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(query));
    });
  }, [posts, search, statusFilter, categoryFilter]);

  return (
    <div className="admin-panel">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="h4 fw-bold text-primary mb-1">Gestionnaire d’Articles SEO</h2>
          <p className="text-secondary small mb-0">
            {posts.length} article(s) CMS · Publiez des articles optimisés avec sommaire, schémas JSON-LD et mise à jour auto du sitemap.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={onIndexNow}
            disabled={indexing}
          >
            <i className="bi bi-send-fill me-1" aria-hidden="true" />
            {indexing ? 'Indexation IndexNow...' : 'Indexer tout le site (IndexNow)'}
          </button>
          <button type="button" className="btn btn-emergency" onClick={onNewArticle}>
            <i className="bi bi-plus-lg me-1" aria-hidden="true" />
            Nouvel Article
          </button>
        </div>
      </div>

      <div className="row g-2 mb-4">
        <div className="col-md-6">
          <input
            type="search"
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par titre, slug ou mot-clé..."
            aria-label="Rechercher un article"
          />
        </div>
        <div className="col-6 col-md-3">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filtrer par statut"
          >
            <option value="all">Tous les statuts</option>
            <option value="published">Publiés</option>
            <option value="draft">Brouillons</option>
          </select>
        </div>
        <div className="col-6 col-md-3">
          <select
            className="form-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filtrer par catégorie"
          >
            <option value="all">Toutes les catégories</option>
            {categories.map((cat) => (
              <option value={cat} key={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table align-middle cmpf-table">
          <thead>
            <tr>
              <th>Article</th>
              <th>Catégorie</th>
              <th>Statut</th>
              <th>Score SEO</th>
              <th>Publication</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPosts.map((post) => {
              const seo = post.seoScore ?? calculateBlogSeoScore(post).score;
              const isPublished = post.published !== false;
              const dateValue = post.publishedAt || post.updatedAt || post.createdAt;
              return (
                <tr key={post.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={resolveImage(post.image || '/3.webp')}
                        alt={post.imageAlt || post.title}
                        width="64"
                        height="44"
                        className="rounded-2 object-fit-cover flex-shrink-0"
                        style={{ width: '64px', height: '44px' }}
                      />
                      <div>
                        <strong className="d-block">{post.title}</strong>
                        <small className="text-muted">
                          /blog/{post.slug || post.id}
                          {post.wordCount ? ` · ${post.wordCount} mots` : ''}
                        </small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border">{post.category || 'Générale'}</span>
                  </td>
                  <td>
                    <span className={`badge ${isPublished ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-secondary-subtle text-secondary border'}`}>
                      {isPublished ? 'Publié' : 'Brouillon'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge rounded-pill px-2 py-1 ${getScoreBadgeClass(seo)}`}>
                      {seo}/100
                    </span>
                  </td>
                  <td className="small text-nowrap text-muted">
                    {dateValue ? new Date(dateValue).toLocaleDateString('fr-FR') : '-'}
                  </td>
                  <td>
                    <div className="d-flex flex-wrap gap-2">
                      <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onEdit(post)}>
                        Modifier
                      </button>
                      {post.slug && isPublished && (
                        <Link to={`/blog/${post.slug}`} target="_blank" className="btn btn-sm btn-outline-secondary">
                          Voir l’article
                        </Link>
                      )}
                      <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onDelete(post.id)}>
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filteredPosts.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-muted py-4">
                  Aucun article ne correspond à vos critères.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
