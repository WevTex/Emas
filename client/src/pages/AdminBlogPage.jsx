import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Seo from '../components/Seo';
import AdminBlogList from '../components/admin/AdminBlogList';
import AdminArticleStudio from '../components/admin/AdminArticleStudio';
import { useSiteData } from '../context/SiteDataContext';
import { resolveMediaPath } from '../utils/resolveMediaPath';

const emptyForm = {
  title: '',
  metaTitle: '',
  metaDescription: '',
  slug: '',
  excerpt: '',
  content: '',
  image: '',
  imageAlt: '',
  inlineImages: [],
  videoUrl: '',
  videoPoster: '',
  youtubeUrl: '',
  category: 'Fin de chantier',
  author: 'Équipe EMAS Nettoyage',
  focusKeyword: '',
  secondaryKeywords: [],
  relatedServices: [],
  relatedZones: [],
  faqs: [],
  published: true
};

const adminTokenKey = 'cmpf_admin_token';

function postToForm(post) {
  return {
    title: post.title || '',
    metaTitle: post.metaTitle || post.title || '',
    metaDescription: post.metaDescription || post.excerpt || '',
    slug: post.slug || '',
    excerpt: post.excerpt || '',
    content: post.content || '',
    image: post.image || '',
    imageAlt: post.imageAlt || post.title || '',
    inlineImages: Array.isArray(post.inlineImages) ? post.inlineImages : [],
    videoUrl: post.videoUrl || '',
    videoPoster: post.videoPoster || '',
    youtubeUrl: post.youtubeUrl || '',
    category: post.category || 'Conseils & Prix',
    author: post.author || 'Équipe EMAS Nettoyage',
    focusKeyword: post.focusKeyword || '',
    secondaryKeywords: Array.isArray(post.secondaryKeywords) ? post.secondaryKeywords : [],
    relatedServices: Array.isArray(post.relatedServices) ? post.relatedServices : [],
    relatedZones: Array.isArray(post.relatedZones) ? post.relatedZones : [],
    faqs: Array.isArray(post.faqs) ? post.faqs : [],
    published: post.published !== false
  };
}

function AdminBlogPage() {
  const { apiBaseUrl } = useSiteData();
  const location = useLocation();
  const navigate = useNavigate();

  const cleanPath = location.pathname.replace(/\/+$/, '') || '/admin';
  const isNewRoute = cleanPath === '/admin/blog/new';
  const editMatch = cleanPath.match(/^\/admin\/blog\/edit\/([^/]+)$/);
  const routeEditId = editMatch ? editMatch[1] : '';
  const isBlogManagerRoute = cleanPath === '/admin/blog' || isNewRoute || Boolean(routeEditId);

  const [authToken, setAuthToken] = useState(() => localStorage.getItem(adminTokenKey) || '');
  const [authForm, setAuthForm] = useState({ email: 'contact@emas.ma', password: '' });
  const [authLoading, setAuthLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [activeTab, setActiveTab] = useState(() => (cleanPath === '/admin/blog' || isNewRoute || routeEditId ? 'posts' : 'overview'));
  const [posts, setPosts] = useState([]);
  const [overview, setOverview] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageStats, setMessageStats] = useState(null);
  const [messageFilter, setMessageFilter] = useState('all');

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [indexing, setIndexing] = useState(false);
  const [message, setMessage] = useState('');
  const [siteForm, setSiteForm] = useState({
    company: '',
    phone: '',
    phonesText: '',
    email: '',
    heroTitle: '',
    heroSubtitle: '',
    heroCtaPrimary: '',
    heroCtaSecondary: '',
    heroBackgroundImage: 'hero.jpeg'
  });

  const authHeaders = useMemo(
    () => (authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    [authToken]
  );

  const resolveImage = (value) => resolveMediaPath(value, apiBaseUrl);

  const ensureAuthError = useCallback((error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem(adminTokenKey);
      setAuthToken('');
      setIsAuthenticated(false);
      setMessage('Session admin expirée. Reconnectez-vous.');
      return true;
    }
    return false;
  }, []);

  const loadPosts = useCallback(async () => {
    const response = await axios.get(`${apiBaseUrl}/api/posts?includeDrafts=true`, { headers: authHeaders });
    setPosts(response.data || []);
  }, [apiBaseUrl, authHeaders]);

  const loadOverview = useCallback(async () => {
    const response = await axios.get(`${apiBaseUrl}/api/admin/overview`, { headers: authHeaders });
    setOverview(response.data || null);
  }, [apiBaseUrl, authHeaders]);

  const loadMessages = useCallback(async (status = messageFilter) => {
    const response = await axios.get(`${apiBaseUrl}/api/admin/messages?status=${status}`, { headers: authHeaders });
    setMessages(response.data || []);
  }, [apiBaseUrl, authHeaders, messageFilter]);

  const loadMessageStats = useCallback(async () => {
    const response = await axios.get(`${apiBaseUrl}/api/admin/messages/stats`, { headers: authHeaders });
    setMessageStats(response.data || null);
  }, [apiBaseUrl, authHeaders]);

  const loadSiteContent = useCallback(async () => {
    const response = await axios.get(`${apiBaseUrl}/api/site-content`, { headers: authHeaders });
    const payload = response.data || {};
    setSiteForm({
      company: payload.company || '',
      phone: payload.phone || '',
      phonesText: Array.isArray(payload.phones) ? payload.phones.join('\n') : '',
      email: payload.email || '',
      heroTitle: payload.hero?.title || '',
      heroSubtitle: payload.hero?.subtitle || '',
      heroCtaPrimary: payload.hero?.ctaPrimary || '',
      heroCtaSecondary: payload.hero?.ctaSecondary || '',
      heroBackgroundImage: payload.hero?.backgroundImage || 'hero.jpeg'
    });
  }, [apiBaseUrl, authHeaders]);

  const loadAll = useCallback(async () => {
    await Promise.all([loadPosts(), loadOverview(), loadSiteContent(), loadMessages(messageFilter), loadMessageStats()]);
  }, [loadPosts, loadOverview, loadSiteContent, loadMessages, messageFilter, loadMessageStats]);

  useEffect(() => {
    if (!authToken) {
      setIsAuthenticated(false);
      return;
    }

    const validateSession = async () => {
      try {
        await axios.get(`${apiBaseUrl}/api/admin/session`, { headers: authHeaders });
        setIsAuthenticated(true);
      } catch (error) {
        ensureAuthError(error);
      }
    };

    validateSession();
  }, [apiBaseUrl, authHeaders, authToken, ensureAuthError]);

  useEffect(() => {
    if (!isAuthenticated) return;
    loadAll().catch((error) => {
      if (!ensureAuthError(error)) {
        setMessage('Impossible de charger les données admin.');
      }
    });
  }, [isAuthenticated, loadAll, ensureAuthError]);

  const onAuthInput = (event) => {
    const { name, value } = event.target;
    setAuthForm((prev) => ({ ...prev, [name]: value }));
  };

  const onAdminLogin = async (event) => {
    event.preventDefault();
    setAuthLoading(true);
    setMessage('');
    try {
      const response = await axios.post(`${apiBaseUrl}/api/admin/login`, authForm);
      const token = response.data?.token || '';
      if (!token) throw new Error('Missing token');
      localStorage.setItem(adminTokenKey, token);
      setAuthToken(token);
      setIsAuthenticated(true);
      setAuthForm((prev) => ({ ...prev, password: '' }));
      setMessage('Connexion admin réussie.');
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Erreur de connexion admin.');
      setIsAuthenticated(false);
    } finally {
      setAuthLoading(false);
    }
  };

  const onAdminLogout = async () => {
    try {
      if (authToken) {
        await axios.post(`${apiBaseUrl}/api/admin/logout`, {}, { headers: authHeaders });
      }
    } catch {
      // noop
    } finally {
      localStorage.removeItem(adminTokenKey);
      setAuthToken('');
      setIsAuthenticated(false);
      setPosts([]);
      setOverview(null);
      setMessages([]);
      setMessageStats(null);
      setMessage('Session fermée.');
    }
  };

  const onSiteInput = (event) => {
    const { name, value } = event.target;
    setSiteForm((prev) => ({ ...prev, [name]: value }));
  };

  const uploadImage = async (file, slugHint = '') => {
    if (!file) return null;
    setUploading(true);
    setMessage('Optimisation WebP et upload en cours...');
    try {
      const payload = new FormData();
      if (slugHint) payload.append('slug', slugHint);
      payload.append('image', file);
      const response = await axios.post(`${apiBaseUrl}/api/uploads/image`, payload, {
        headers: { ...authHeaders, 'Content-Type': 'multipart/form-data' }
      });
      setMessage(`Image convertie (${response.data?.format || 'webp'}) et enregistrée.`);
      return response.data;
    } catch (error) {
      if (!ensureAuthError(error)) setMessage(error?.response?.data?.message || 'Erreur upload image.');
      return null;
    } finally {
      setUploading(false);
    }
  };

  const uploadVideo = async (file, slugHint = '') => {
    if (!file) return null;
    setUploading(true);
    setMessage('Upload vidéo en cours...');
    try {
      const payload = new FormData();
      if (slugHint) payload.append('slug', slugHint);
      payload.append('video', file);
      const response = await axios.post(`${apiBaseUrl}/api/uploads/video`, payload, {
        headers: { ...authHeaders, 'Content-Type': 'multipart/form-data' }
      });
      setMessage('Vidéo uploadée avec succès.');
      return response.data;
    } catch (error) {
      if (!ensureAuthError(error)) setMessage(error?.response?.data?.message || 'Erreur upload vidéo (MP4/WebM max 50 Mo).');
      return null;
    } finally {
      setUploading(false);
    }
  };

  const onUploadHeroImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const result = await uploadImage(file, 'emas-hero');
    if (result?.url) {
      setSiteForm((prev) => ({ ...prev, heroBackgroundImage: result.url }));
    }
    event.target.value = '';
  };

  const onSaveArticle = async (articlePayload) => {
    setLoading(true);
    setMessage('');
    try {
      if (routeEditId) {
        await axios.put(`${apiBaseUrl}/api/posts/${routeEditId}`, articlePayload, { headers: authHeaders });
        setMessage('Article mis à jour et sitemap actualisé.');
      } else {
        await axios.post(`${apiBaseUrl}/api/posts`, articlePayload, { headers: authHeaders });
        setMessage('Nouvel article publié et ajouté au sitemap.');
      }
      await Promise.all([loadPosts(), loadOverview()]);
      navigate('/admin/blog');
    } catch (error) {
      if (!ensureAuthError(error)) {
        setMessage(error?.response?.data?.message || 'Erreur lors de la sauvegarde de l’article.');
      }
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm('Supprimer cet article définitivement ?')) return;
    try {
      await axios.delete(`${apiBaseUrl}/api/posts/${id}`, { headers: authHeaders });
      setMessage('Article supprimé et sitemap mis à jour.');
      await Promise.all([loadPosts(), loadOverview()]);
    } catch (error) {
      if (!ensureAuthError(error)) setMessage('Erreur lors de la suppression.');
    }
  };

  const onIndexNowSubmit = async () => {
    setIndexing(true);
    setMessage('Soumission en masse vers IndexNow en cours...');
    try {
      const response = await axios.post(`${apiBaseUrl}/api/indexnow`, {}, { headers: authHeaders });
      const count = response.data?.submittedCount ?? 0;
      const status = response.data?.status ?? 200;
      setMessage(`${count} URL(s) canoniques soumises à IndexNow avec succès (HTTP ${status}).`);
    } catch (error) {
      if (!ensureAuthError(error)) {
        setMessage(error?.response?.data?.message || 'Erreur lors de la soumission IndexNow.');
      }
    } finally {
      setIndexing(false);
    }
  };

  const onSaveSiteSettings = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const phones = siteForm.phonesText.split('\n').map((line) => line.trim()).filter(Boolean);
      const payload = {
        company: siteForm.company,
        phone: siteForm.phone,
        phones,
        email: siteForm.email,
        hero: {
          title: siteForm.heroTitle,
          subtitle: siteForm.heroSubtitle,
          ctaPrimary: siteForm.heroCtaPrimary,
          ctaSecondary: siteForm.heroCtaSecondary,
          backgroundImage: siteForm.heroBackgroundImage
        }
      };

      await axios.put(`${apiBaseUrl}/api/site-content`, payload, { headers: authHeaders });
      setMessage('Paramètres site mis à jour avec succès.');
      await Promise.all([loadSiteContent(), loadOverview()]);
    } catch (error) {
      if (!ensureAuthError(error)) setMessage('Erreur mise à jour paramètres site.');
    } finally {
      setLoading(false);
    }
  };

  const onUpdateMessageStatus = async (id, status) => {
    try {
      await axios.put(`${apiBaseUrl}/api/admin/messages/${id}/status`, { status }, { headers: authHeaders });
      await Promise.all([loadMessages(messageFilter), loadMessageStats(), loadOverview()]);
    } catch (error) {
      if (!ensureAuthError(error)) setMessage('Impossible de changer le statut du message.');
    }
  };

  const onDeleteMessage = async (id) => {
    if (!window.confirm('Supprimer ce message ?')) return;
    try {
      await axios.delete(`${apiBaseUrl}/api/admin/messages/${id}`, { headers: authHeaders });
      await Promise.all([loadMessages(messageFilter), loadMessageStats(), loadOverview()]);
    } catch (error) {
      if (!ensureAuthError(error)) setMessage('Impossible de supprimer le message.');
    }
  };

  if (!isAuthenticated) {
    return (
      <main>
        <Seo title="Connexion Admin Blog" description="Espace administration SEO EMAS Nettoyage." path="/admin/blog" noindex />
        <section className="inner-hero inner-hero-contact">
          <div className="container">
            <h1>Administration Blog &amp; CMS</h1>
            <p>Connectez-vous pour gérer vos articles SEO, médias WebP/vidéos, paramètres du site et demandes clients.</p>
          </div>
        </section>

        <section className="section admin-dashboard-section">
          <div className="container">
            {message && <div className="admin-alert mb-4">{message}</div>}
            <div className="admin-login-wrap">
              <form className="contact-form" onSubmit={onAdminLogin}>
                <h2 className="h5 mb-2">Connexion Administrateur</h2>
                <input
                  type="email"
                  name="email"
                  value={authForm.email}
                  onChange={onAuthInput}
                  placeholder="Email admin (contact@emas.ma)"
                  required
                />
                <input
                  type="password"
                  name="password"
                  value={authForm.password}
                  onChange={onAuthInput}
                  placeholder="Mot de passe (ADMIN_PASSWORD)"
                  required
                />
                <button type="submit" className="btn btn-emergency w-100" disabled={authLoading}>
                  {authLoading ? 'Connexion...' : 'Se Connecter'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const editingPost = routeEditId ? posts.find((item) => item.id === routeEditId || item.slug === routeEditId) : null;
  const currentTab = isBlogManagerRoute ? 'posts' : activeTab;

  return (
    <main>
      <Seo title="Admin Blog SEO & CMS" description="Studio CMS EMAS Nettoyage." path={cleanPath} noindex />

      <section className="inner-hero inner-hero-contact">
        <div className="container d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h1>EMAS CMS &amp; Studio Blog SEO</h1>
            <p>Gestion centralisée : éditeur d’articles SEO, médias WebP/vidéo, maillage interne et CRM.</p>
          </div>
          <button type="button" className="btn btn-outline-light" onClick={onAdminLogout}>Déconnexion</button>
        </div>
      </section>

      <section className="section admin-dashboard-section">
        <div className="container">
          <div className="admin-toolbar mb-4">
            <button
              type="button"
              className={`admin-tab-btn ${currentTab === 'overview' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('overview');
                navigate('/admin');
              }}
            >
              Vue d’ensemble
            </button>
            <button
              type="button"
              className={`admin-tab-btn ${currentTab === 'posts' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('posts');
                navigate('/admin/blog');
              }}
            >
              Gestion Blog ({posts.length})
            </button>
            <button
              type="button"
              className={`admin-tab-btn ${currentTab === 'site' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('site');
                navigate('/admin');
              }}
            >
              Paramètres Site
            </button>
            <button
              type="button"
              className={`admin-tab-btn ${currentTab === 'messages' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('messages');
                navigate('/admin');
              }}
            >
              Messages CRM ({overview?.contacts?.stats?.unread ?? 0})
            </button>
          </div>

          {message && <div className="admin-alert mb-4">{message}</div>}

          {currentTab === 'overview' && (
            <div className="row g-4">
              <div className="col-md-6 col-xl-3"><div className="admin-kpi-card"><h6>Total Articles</h6><strong>{overview?.posts?.total ?? 0}</strong></div></div>
              <div className="col-md-6 col-xl-3"><div className="admin-kpi-card"><h6>Articles Publiés</h6><strong>{overview?.posts?.published ?? 0}</strong></div></div>
              <div className="col-md-6 col-xl-3"><div className="admin-kpi-card"><h6>Messages Total</h6><strong>{overview?.contacts?.stats?.total ?? 0}</strong></div></div>
              <div className="col-md-6 col-xl-3"><div className="admin-kpi-card"><h6>Messages Non Lus</h6><strong>{overview?.contacts?.stats?.unread ?? 0}</strong></div></div>

              <div className="col-lg-6">
                <div className="admin-panel h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="h5 mb-0">Derniers Articles</h2>
                    <button type="button" className="btn btn-sm btn-primary" onClick={() => navigate('/admin/blog/new')}>
                      + Nouvel Article
                    </button>
                  </div>
                  <div className="admin-post-list">
                    {posts.slice(0, 6).map((post) => (
                      <div className="admin-post-item" key={post.id}>
                        <img src={resolveImage(post.image || '/3.webp')} alt={post.imageAlt || post.title} />
                        <div>
                          <strong>{post.title}</strong>
                          <small>{post.published ? 'Publié' : 'Brouillon'} · Score {post.seoScore ?? '-'}/100</small>
                        </div>
                        <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/admin/blog/edit/${post.id}`)}>
                          Modifier
                        </button>
                      </div>
                    ))}
                    {posts.length === 0 && <p className="mb-0">Aucun article disponible.</p>}
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="admin-panel h-100">
                  <h2 className="h5 mb-3">Statistiques Messages</h2>
                  <ul className="check-list mb-0">
                    <li>Aujourd’hui : <strong>{messageStats?.today ?? 0}</strong></li>
                    <li>Cette semaine : <strong>{messageStats?.week ?? 0}</strong></li>
                    <li>Non lus : <strong>{messageStats?.unread ?? 0}</strong></li>
                    <li>Lus : <strong>{messageStats?.read ?? 0}</strong></li>
                    <li>Archivés : <strong>{messageStats?.archived ?? 0}</strong></li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {currentTab === 'posts' && (
            <>
              {isNewRoute && (
                <AdminArticleStudio
                  key="new"
                  initialForm={emptyForm}
                  isEditing={false}
                  loading={loading}
                  uploading={uploading}
                  resolveImage={resolveImage}
                  onUploadImage={uploadImage}
                  onUploadVideo={uploadVideo}
                  onSave={onSaveArticle}
                  onCancel={() => navigate('/admin/blog')}
                />
              )}

              {routeEditId && (
                editingPost ? (
                  <AdminArticleStudio
                    key={editingPost.id}
                    initialForm={postToForm(editingPost)}
                    isEditing
                    loading={loading}
                    uploading={uploading}
                    resolveImage={resolveImage}
                    onUploadImage={uploadImage}
                    onUploadVideo={uploadVideo}
                    onSave={onSaveArticle}
                    onCancel={() => navigate('/admin/blog')}
                  />
                ) : (
                  <div className="admin-panel text-center py-4">
                    <p className="mb-2">Chargement de l’article...</p>
                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => navigate('/admin/blog')}>
                      Retour au gestionnaire
                    </button>
                  </div>
                )
              )}

              {!isNewRoute && !routeEditId && (
                <AdminBlogList
                  posts={posts}
                  resolveImage={resolveImage}
                  onEdit={(post) => navigate(`/admin/blog/edit/${post.id}`)}
                  onDelete={onDelete}
                  onNewArticle={() => navigate('/admin/blog/new')}
                  onIndexNow={onIndexNowSubmit}
                  indexing={indexing}
                />
              )}
            </>
          )}

          {currentTab === 'site' && (
            <div className="row g-4">
              <div className="col-lg-7">
                <form className="contact-form" onSubmit={onSaveSiteSettings}>
                  <h2 className="h5">Paramètres Globaux du Site</h2>
                  <input name="company" value={siteForm.company} onChange={onSiteInput} placeholder="Nom de société" required />
                  <input name="phone" value={siteForm.phone} onChange={onSiteInput} placeholder="Téléphone principal" required />
                  <textarea name="phonesText" rows="3" value={siteForm.phonesText} onChange={onSiteInput} placeholder="Un numéro par ligne" />
                  <input name="email" value={siteForm.email} onChange={onSiteInput} placeholder="Email (contact@emas.ma)" required />

                  <h3 className="h6 mt-2">Hero</h3>
                  <input name="heroTitle" value={siteForm.heroTitle} onChange={onSiteInput} placeholder="Titre hero" />
                  <textarea name="heroSubtitle" rows="3" value={siteForm.heroSubtitle} onChange={onSiteInput} placeholder="Sous-titre hero" />
                  <input name="heroCtaPrimary" value={siteForm.heroCtaPrimary} onChange={onSiteInput} placeholder="CTA 1" />
                  <input name="heroCtaSecondary" value={siteForm.heroCtaSecondary} onChange={onSiteInput} placeholder="CTA 2" />
                  <input name="heroBackgroundImage" value={siteForm.heroBackgroundImage} onChange={onSiteInput} placeholder="Image hero URL" />

                  <div className="admin-file-upload">
                    <label className="form-label mb-1">Uploader image hero (convertie WebP)</label>
                    <input type="file" accept="image/*" onChange={onUploadHeroImage} disabled={uploading} />
                  </div>

                  <button type="submit" className="btn btn-emergency w-100" disabled={loading || uploading}>
                    {loading ? 'Sauvegarde...' : 'Enregistrer Paramètres'}
                  </button>
                </form>
              </div>

              <div className="col-lg-5">
                <div className="admin-panel h-100">
                  <h2 className="h5">Aperçu Image Hero</h2>
                  <div className="admin-image-preview admin-image-preview-lg">
                    <img src={resolveImage(siteForm.heroBackgroundImage)} alt="Aperçu hero" />
                  </div>
                  <p className="section-copy mb-0">Les paramètres sauvegardés ici sont réutilisés dans tout le site (téléphone, email, hero).</p>
                </div>
              </div>
            </div>
          )}

          {currentTab === 'messages' && (
            <div className="row g-4">
              <div className="col-12">
                <div className="admin-panel mb-3">
                  <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between">
                    <h2 className="h5 mb-0">Messages Contact</h2>
                    <div className="d-flex flex-wrap gap-2">
                      <button type="button" className={`btn btn-sm ${messageFilter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMessageFilter('all')}>Tous</button>
                      <button type="button" className={`btn btn-sm ${messageFilter === 'new' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMessageFilter('new')}>Nouveaux</button>
                      <button type="button" className={`btn btn-sm ${messageFilter === 'read' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMessageFilter('read')}>Lus</button>
                      <button type="button" className={`btn btn-sm ${messageFilter === 'archived' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMessageFilter('archived')}>Archivés</button>
                    </div>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="table cmpf-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Nom</th>
                        <th>Téléphone</th>
                        <th>Message</th>
                        <th>Statut</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messages.map((item) => (
                        <tr key={item.id}>
                          <td>{new Date(item.createdAt).toLocaleString('fr-FR')}</td>
                          <td>{item.name}</td>
                          <td>{item.phone}</td>
                          <td className="admin-message-cell">{item.message || '-'}</td>
                          <td><span className={`message-status status-${item.status || 'new'}`}>{item.status || 'new'}</span></td>
                          <td className="d-flex flex-wrap gap-2">
                            <button type="button" className="btn btn-sm btn-outline-success" onClick={() => onUpdateMessageStatus(item.id, 'read')}>Marquer Lu</button>
                            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => onUpdateMessageStatus(item.id, 'archived')}>Archiver</button>
                            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onDeleteMessage(item.id)}>Supprimer</button>
                          </td>
                        </tr>
                      ))}
                      {messages.length === 0 && (
                        <tr>
                          <td colSpan="6">Aucun message pour ce filtre.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default AdminBlogPage;
