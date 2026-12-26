import { useMemo, useRef, useState } from 'react';
import { detailedServices } from '../../data/servicesData';
import { specializedServiceCatalog } from '../../data/specializedServiceCatalog';
import { localAreas } from '../../data/localServiceAreas';
import { formatStartingPrice, quoteRates } from '../../data/quoteEstimates';
import { calculateBlogSeoScore, normalizeYoutubeUrl, sanitizeRichHtml, slugifyTitle } from '../../utils/blogSeo';

const DEFAULT_CATEGORIES = [
  'Fin de chantier',
  'Domicile',
  'Bureaux',
  'Cristallisation & Sols',
  'Vitres & Façades',
  'Canapés & Textiles',
  'Copropriété & Syndic',
  'Panneaux Solaires',
  'Conseils & Prix'
];

const PRICING_TABLE_TEMPLATE = `\n<h2>Grille tarifaire indicative à Casablanca (À partir de)</h2>
<div class="table-responsive">
  <table class="table table-bordered align-middle">
    <thead>
      <tr>
        <th>Prestation</th>
        <th>Surface / Volume</th>
        <th>Tarif indicatif</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Grand ménage</td>
        <td>Studio / Appartement &lt; 60 m²</td>
        <td><strong>À partir de 350 DH</strong></td>
      </tr>
      <tr>
        <td>Nettoyage fin de chantier</td>
        <td>Selon état &amp; surface (au m²)</td>
        <td><strong>${formatStartingPrice(quoteRates['nettoyage-fin-de-chantier'].rate, true)}</strong></td>
      </tr>
    </tbody>
  </table>
</div>\n`;

const allServiceOptions = [
  ...detailedServices.map(({ slug, title }) => ({ slug, title })),
  ...specializedServiceCatalog.map(({ slug, title }) => ({ slug, title }))
];

export default function AdminArticleStudio({
  initialForm,
  isEditing,
  loading,
  uploading,
  resolveImage,
  onUploadImage,
  onUploadVideo,
  onSave,
  onCancel
}) {
  const [form, setForm] = useState(initialForm);
  const [slugLocked, setSlugLocked] = useState(Boolean(isEditing && initialForm.slug));
  const [editorMode, setEditorMode] = useState('edit');
  const [dragActive, setDragActive] = useState(false);
  const [inlineAlt, setInlineAlt] = useState('');
  const [inlineCaption, setInlineCaption] = useState('');
  const [inlinePanelOpen, setInlinePanelOpen] = useState(false);
  const [serviceFilter, setServiceFilter] = useState('');
  const [zoneFilter, setZoneFilter] = useState('');
  const [internalLinkTarget, setInternalLinkTarget] = useState('/services/nettoyage-fin-de-chantier');
  const [localAlert, setLocalAlert] = useState('');
  const textareaRef = useRef(null);

  const seoReport = useMemo(() => calculateBlogSeoScore({
    title: form.title,
    metaTitle: form.metaTitle,
    metaDescription: form.metaDescription,
    focusKeyword: form.focusKeyword,
    secondaryKeywords: form.secondaryKeywords,
    content: form.content,
    imageAlt: form.imageAlt
  }), [form]);

  const ytPreview = useMemo(() => normalizeYoutubeUrl(form.youtubeUrl), [form.youtubeUrl]);

  const updateField = (name, value) => {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'title' && !slugLocked) {
        next.slug = slugifyTitle(value);
      }
      if (name === 'title' && !prev.metaTitle) {
        next.metaTitle = value.slice(0, 60);
      }
      return next;
    });
  };

  const insertAtCursor = (snippet) => {
    const el = textareaRef.current;
    if (!el) {
      updateField('content', `${form.content || ''}\n${snippet}`);
      return;
    }
    const start = el.selectionStart ?? form.content.length;
    const end = el.selectionEnd ?? form.content.length;
    const selected = form.content.slice(start, end);
    const wrapped = selected && snippet.includes('{{SELECTION}}')
      ? snippet.replace('{{SELECTION}}', selected)
      : snippet.replace('{{SELECTION}}', 'Votre texte ici');
    const updated = `${form.content.slice(0, start)}${wrapped}${form.content.slice(end)}`;
    updateField('content', updated);
    window.requestAnimationFrame(() => {
      el.focus();
      const pos = start + wrapped.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const handleCoverUpload = async (file) => {
    if (!file) return;
    setLocalAlert('');
    const result = await onUploadImage(file, form.slug || form.title);
    if (result?.url) {
      setForm((prev) => ({
        ...prev,
        image: result.url,
        imageAlt: prev.imageAlt || prev.title || ''
      }));
    }
  };

  const handleInlineImageUpload = async (file) => {
    if (!file) return;
    if (!inlineAlt.trim()) {
      setLocalAlert('Veuillez saisir un texte alt descriptif avant d’uploader la photo inline.');
      return;
    }
    setLocalAlert('');
    const result = await onUploadImage(file, `${form.slug || form.title || 'article'}-photo`);
    if (result?.url) {
      const safeAlt = inlineAlt.trim().replace(/"/g, '&quot;');
      const safeCap = inlineCaption.trim();
      const figureHtml = `\n<figure class="my-4">\n  <img src="${result.url}" alt="${safeAlt}" loading="lazy" decoding="async" class="img-fluid rounded-4" width="960" height="540" />\n${safeCap ? `  <figcaption class="small text-secondary mt-2">${safeCap}</figcaption>\n` : ''}</figure>\n`;
      insertAtCursor(figureHtml);
      setForm((prev) => ({
        ...prev,
        inlineImages: [...(prev.inlineImages || []), { url: result.url, alt: inlineAlt.trim(), caption: safeCap }]
      }));
      setInlineAlt('');
      setInlineCaption('');
      setInlinePanelOpen(false);
    }
  };

  const handleVideoFileUpload = async (file) => {
    if (!file) return;
    setLocalAlert('');
    const result = await onUploadVideo(file, form.slug || form.title);
    if (result?.url) {
      updateField('videoUrl', result.url);
    }
  };

  const handlePosterUpload = async (file) => {
    if (!file) return;
    setLocalAlert('');
    const result = await onUploadImage(file, `${form.slug || form.title || 'video'}-poster`);
    if (result?.url) {
      updateField('videoPoster', result.url);
    }
  };

  const toggleSelection = (field, slug) => {
    setForm((prev) => {
      const list = prev[field] || [];
      const next = list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug];
      return { ...prev, [field]: next };
    });
  };

  const updateFaqItem = (index, key, value) => {
    setForm((prev) => {
      const faqs = [...(prev.faqs || [])];
      faqs[index] = { ...faqs[index], [key]: value };
      return { ...prev, faqs };
    });
  };

  const addFaqItem = () => {
    setForm((prev) => ({ ...prev, faqs: [...(prev.faqs || []), { q: '', a: '' }] }));
  };

  const removeFaqItem = (index) => {
    setForm((prev) => ({ ...prev, faqs: (prev.faqs || []).filter((_, i) => i !== index) }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    if (form.image && !String(form.imageAlt || '').trim()) {
      setLocalAlert('Le champ Texte alt SEO est obligatoire pour l’image de couverture.');
      return;
    }
    setLocalAlert('');
    onSave({
      ...form,
      seoScore: seoReport.score
    });
  };

  const metaTitleLen = (form.metaTitle || '').trim().length;
  const metaDescLen = (form.metaDescription || '').trim().length;
  const metaTitleClass = metaTitleLen >= 50 && metaTitleLen <= 60 ? 'text-success fw-bold' : metaTitleLen > 60 ? 'text-danger fw-bold' : 'text-warning-emphasis';
  const metaDescClass = metaDescLen >= 120 && metaDescLen <= 155 ? 'text-success fw-bold' : metaDescLen > 155 ? 'text-danger fw-bold' : 'text-warning-emphasis';

  const visibleServices = allServiceOptions.filter((item) =>
    !serviceFilter.trim() || item.title.toLowerCase().includes(serviceFilter.toLowerCase())
  );
  const visibleZones = localAreas.filter((item) =>
    !zoneFilter.trim() || item.name.toLowerCase().includes(zoneFilter.toLowerCase())
  );

  return (
    <form onSubmit={submitForm}>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="h4 fw-bold text-primary mb-1">
            {isEditing ? 'Modifier l’Article SEO' : 'Créer un Nouvel Article SEO'}
          </h2>
          <p className="text-secondary small mb-0">
            Rédigez en HTML structuré, optimisez le score SEO en direct, uploadez photos WebP &amp; vidéos et publiez avec mise à jour automatique du sitemap.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
            Retour à la liste
          </button>
          <button type="submit" className="btn btn-emergency" disabled={loading || uploading}>
            {loading ? 'Sauvegarde...' : isEditing ? 'Mettre à jour l’article' : 'Publier l’article'}
          </button>
        </div>
      </div>

      {localAlert && <div className="alert alert-warning mb-4">{localAlert}</div>}

      <div className="row g-4">
        {/* LEFT COLUMN: Content Studio & Media */}
        <div className="col-xl-7">
          <div className="admin-panel mb-4">
            <label className="form-label fw-bold">Grand Titre Visible (H1) *</label>
            <input
              type="text"
              className="form-control form-control-lg mb-3"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="Ex : Prix nettoyage fin de chantier à Casablanca : guide complet"
              required
            />

            <label className="form-label fw-bold">Extrait / Chapô d’introduction *</label>
            <textarea
              className="form-control mb-3"
              rows="2"
              value={form.excerpt}
              onChange={(e) => updateField('excerpt', e.target.value)}
              placeholder="Résumé accrocheur affiché dans le catalogue /blog et en haut de l’article..."
              required
            />

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <label className="form-label fw-bold mb-0">Contenu Structuré de l’Article (HTML / Texte) *</label>
              <div className="btn-group btn-group-sm" role="group" aria-label="Mode éditeur">
                <button
                  type="button"
                  className={`btn ${editorMode === 'edit' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setEditorMode('edit')}
                >
                  Éditeur
                </button>
                <button
                  type="button"
                  className={`btn ${editorMode === 'preview' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setEditorMode('preview')}
                >
                  Aperçu en direct
                </button>
              </div>
            </div>

            {editorMode === 'edit' ? (
              <>
                <div className="d-flex flex-wrap gap-1 p-2 bg-light border rounded-top">
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => insertAtCursor('\n<h2>{{SELECTION}}</h2>\n')}>H2</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => insertAtCursor('\n<h3>{{SELECTION}}</h3>\n')}>H3</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary fw-bold" onClick={() => insertAtCursor('<strong>{{SELECTION}}</strong>')}>Gras</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => insertAtCursor('\n<ul>\n  <li>{{SELECTION}}</li>\n  <li>Deuxième point clé</li>\n</ul>\n')}>Liste •</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => insertAtCursor('\n<ol>\n  <li>{{SELECTION}}</li>\n  <li>Deuxième étape</li>\n</ol>\n')}>Liste 1.</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => insertAtCursor(PRICING_TABLE_TEMPLATE)}>Tableau Tarifs (À partir de)</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => insertAtCursor('\n<blockquote class="blockquote p-3 bg-light border-start border-4 border-primary rounded-end">{{SELECTION}}</blockquote>\n')}>Citation</button>
                  <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setInlinePanelOpen((prev) => !prev)}>+ Photo Inline WebP</button>
                </div>

                <div className="d-flex flex-wrap gap-2 align-items-center p-2 bg-white border border-top-0">
                  <span className="small text-muted">Lien interne rapide :</span>
                  <select
                    className="form-select form-select-sm w-auto"
                    value={internalLinkTarget}
                    onChange={(e) => setInternalLinkTarget(e.target.value)}
                    aria-label="Choisir une page interne EMAS"
                  >
                    {allServiceOptions.map((item) => (
                      <option key={item.slug} value={`/services/${item.slug}`}>Service : {item.title}</option>
                    ))}
                    {localAreas.map((area) => (
                      <option key={area.slug} value={`/zones/${area.slug}`}>Zone : {area.name}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => insertAtCursor(`<a href="${internalLinkTarget}">{{SELECTION}}</a>`)}
                  >
                    Insérer le lien
                  </button>
                </div>

                {inlinePanelOpen && (
                  <div className="p-3 bg-light border border-top-0">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <strong className="small">Insérer une photo optimisée WebP dans l’article</strong>
                      <button type="button" className="btn btn-sm btn-link p-0" onClick={() => setInlinePanelOpen(false)}>Fermer</button>
                    </div>
                    <div className="row g-2">
                      <div className="col-md-6">
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={inlineAlt}
                          onChange={(e) => setInlineAlt(e.target.value)}
                          placeholder="Texte alt SEO OBLIGATOIRE *"
                        />
                      </div>
                      <div className="col-md-6">
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={inlineCaption}
                          onChange={(e) => setInlineCaption(e.target.value)}
                          placeholder="Légende sous la photo (optionnel)"
                        />
                      </div>
                      <div className="col-12">
                        <input
                          type="file"
                          accept="image/*"
                          className="form-control form-control-sm"
                          disabled={uploading}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleInlineImageUpload(file);
                            e.target.value = '';
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <textarea
                  ref={textareaRef}
                  className="form-control rounded-0 rounded-bottom font-monospace"
                  rows="16"
                  value={form.content}
                  onChange={(e) => updateField('content', e.target.value)}
                  placeholder="Rédigez votre article avec des balises <h2>, <h3>, <p>, <ul>... (Astuce SEO : ajoutez au moins 2 sections H2 pour déclencher le bandeau CTA milieu d'article automatique)"
                  required
                />
                <div className="d-flex justify-content-between small text-muted mt-1">
                  <span>{seoReport.wordCount} mots · ~{seoReport.readingTime} min de lecture</span>
                  <span>{seoReport.h2Count} section(s) H2 détectée(s)</span>
                </div>
              </>
            ) : (
              <div
                className="border rounded p-4 bg-white blog-article-preview"
                style={{ minHeight: '380px', maxHeight: '560px', overflowY: 'auto' }}
                dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(form.content || '<p class="text-muted">Aucun contenu à prévisualiser.</p>') }}
              />
            )}
          </div>

          {/* Cover Image & Video Upload */}
          <div className="admin-panel mb-4">
            <h3 className="h5 fw-bold text-primary mb-3">Médias : Image de Couverture (WebP) &amp; Vidéo</h3>

            <div
              className={`border border-2 rounded-4 p-3 text-center mb-3 ${dragActive ? 'border-primary bg-primary-subtle' : 'border-dashed bg-light'}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleCoverUpload(file);
              }}
            >
              <p className="mb-2 fw-semibold">Glissez-déposez l’image de couverture ici (conversion auto WebP + nom SEO)</p>
              <input
                type="file"
                accept="image/*"
                className="form-control form-control-sm"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleCoverUpload(file);
                  e.target.value = '';
                }}
              />
            </div>

            <div className="row g-3 align-items-center mb-4">
              <div className="col-md-5">
                <div className="border rounded-3 overflow-hidden bg-light text-center">
                  <img
                    src={resolveImage(form.image || '/3.webp')}
                    alt={form.imageAlt || 'Aperçu couverture'}
                    style={{ width: '100%', height: '140px', objectFit: 'cover' }}
                  />
                </div>
              </div>
              <div className="col-md-7">
                <label className="form-label small fw-bold mb-1">URL Image de Couverture</label>
                <input
                  type="text"
                  className="form-control form-control-sm mb-2"
                  value={form.image}
                  onChange={(e) => updateField('image', e.target.value)}
                  placeholder="/uploads/article.webp"
                />
                <label className="form-label small fw-bold mb-1">
                  Texte Alt SEO de la Couverture * <span className="text-danger">(Obligatoire)</span>
                </label>
                <input
                  type="text"
                  className={`form-control form-control-sm ${form.image && !String(form.imageAlt || '').trim() ? 'is-invalid' : ''}`}
                  value={form.imageAlt}
                  onChange={(e) => updateField('imageAlt', e.target.value)}
                  placeholder="Décrivez précisément la photo avec le mot-clé"
                  required={Boolean(form.image)}
                />
              </div>
            </div>

            <hr />

            <h4 className="h6 fw-bold mb-2">Vidéo de l’Article (Upload MP4/WebM ou Lien YouTube)</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label small mb-1">Uploader un fichier vidéo (.mp4 / .webm)</label>
                <input
                  type="file"
                  accept="video/mp4,video/webm"
                  className="form-control form-control-sm"
                  disabled={uploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleVideoFileUpload(file);
                    e.target.value = '';
                  }}
                />
                {form.videoUrl && <small className="text-success d-block mt-1">Vidéo chargée : {form.videoUrl}</small>}
              </div>
              <div className="col-md-6">
                <label className="form-label small mb-1">Miniature / Poster de la vidéo (WebP)</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control form-control-sm"
                  disabled={uploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handlePosterUpload(file);
                    e.target.value = '';
                  }}
                />
                {form.videoPoster && <small className="text-success d-block mt-1">Poster : {form.videoPoster}</small>}
              </div>
              <div className="col-12">
                <label className="form-label small mb-1">Ou URL Vidéo YouTube (alternative)</label>
                <input
                  type="url"
                  className="form-control form-control-sm"
                  value={form.youtubeUrl}
                  onChange={(e) => updateField('youtubeUrl', e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
                {ytPreview.embedUrl && (
                  <small className="text-success d-block mt-1">Intégration YouTube prête ({ytPreview.videoId})</small>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Real-Time SEO Control Panel */}
        <div className="col-xl-5">
          {/* Live SEO Score Box */}
          <div className="admin-panel mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h3 className="h5 fw-bold text-primary mb-0">Score SEO en Temps Réel</h3>
              <span className={`badge fs-6 rounded-pill px-3 py-2 ${seoReport.score >= 80 ? 'bg-success' : seoReport.score >= 55 ? 'bg-warning text-dark' : 'bg-danger'}`}>
                {seoReport.score} / 100
              </span>
            </div>
            <div className="progress mb-3" style={{ height: '10px' }}>
              <div
                className={`progress-bar ${seoReport.score >= 80 ? 'bg-success' : seoReport.score >= 55 ? 'bg-warning' : 'bg-danger'}`}
                style={{ width: `${seoReport.score}%` }}
              />
            </div>

            <ul className="list-unstyled small mb-2 d-flex flex-column gap-2">
              {seoReport.checks.map((item) => (
                <li key={item.key} className="d-flex align-items-start gap-2">
                  <i
                    className={`bi ${item.passed ? 'bi-check-circle-fill text-success' : 'bi-exclamation-triangle-fill text-warning'} mt-1`}
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="d-block">{item.label} ({item.points}/{item.maxPoints})</strong>
                    <span className="text-muted">{item.hint}</span>
                  </div>
                </li>
              ))}
            </ul>

            {seoReport.secondaryMatches.length > 0 && (
              <div className="mt-3 pt-2 border-top">
                <small className="fw-bold d-block mb-1">Mots-clés secondaires :</small>
                <div className="d-flex flex-wrap gap-1">
                  {seoReport.secondaryMatches.map(({ term, found }) => (
                    <span key={term} className={`badge ${found ? 'bg-success-subtle text-success' : 'bg-light text-secondary border'}`}>
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Meta Title, Description, Slug, Keywords & SERP Preview */}
          <div className="admin-panel mb-4">
            <h3 className="h5 fw-bold text-primary mb-3">Contrôle SEO On-Page</h3>

            <label className="form-label small fw-bold mb-1">Mot-Clé Principal *</label>
            <input
              type="text"
              className="form-control mb-3"
              value={form.focusKeyword}
              onChange={(e) => updateField('focusKeyword', e.target.value)}
              placeholder="Ex : nettoyage fin de chantier casablanca"
            />

            <label className="form-label small fw-bold mb-1">Mots-Clés Secondaires (séparés par virgule)</label>
            <input
              type="text"
              className="form-control mb-3"
              value={Array.isArray(form.secondaryKeywords) ? form.secondaryKeywords.join(', ') : form.secondaryKeywords}
              onChange={(e) => updateField('secondaryKeywords', e.target.value)}
              placeholder="prix nettoyage après travaux, société nettoyage casablanca"
            />

            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label small fw-bold mb-0">Titre SEO de la Page (&lt;title&gt;)</label>
              <small className={metaTitleClass}>{metaTitleLen} / 60 car. (cible 50–60)</small>
            </div>
            <input
              type="text"
              className="form-control mb-3"
              value={form.metaTitle}
              onChange={(e) => updateField('metaTitle', e.target.value)}
              placeholder="Titre optimisé pour Google (50–60 caractères)"
            />

            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label small fw-bold mb-0">Meta Description</label>
              <small className={metaDescClass}>{metaDescLen} / 155 car. (cible 120–155)</small>
            </div>
            <textarea
              className="form-control mb-2"
              rows="3"
              value={form.metaDescription}
              onChange={(e) => updateField('metaDescription', e.target.value)}
              placeholder="Décrivez le bénéfice de l’article avec le mot-clé + un CTA (ex : Devis gratuit dès 150 DH)."
            />
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary mb-3"
              onClick={() => {
                if (!String(form.metaDescription || '').includes('Devis')) {
                  updateField('metaDescription', `${(form.metaDescription || '').trim()} Demandez votre devis gratuit dès 150 DH.`.trim().slice(0, 155));
                }
              }}
            >
              + Ajouter CTA tarifaire à la Meta Description
            </button>

            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label small fw-bold mb-0">Slug URL Personnalisé</label>
              <button
                type="button"
                className="btn btn-link btn-sm p-0"
                onClick={() => {
                  setSlugLocked(false);
                  updateField('slug', slugifyTitle(form.title));
                }}
              >
                Générer depuis H1
              </button>
            </div>
            <div className="input-group input-group-sm mb-3">
              <span className="input-group-text">/blog/</span>
              <input
                type="text"
                className="form-control"
                value={form.slug}
                onChange={(e) => {
                  setSlugLocked(true);
                  updateField('slug', slugifyTitle(e.target.value));
                }}
                placeholder="prix-nettoyage-fin-de-chantier-casablanca"
              />
            </div>

            {/* Google SERP Preview */}
            <div className="p-3 rounded-3 border bg-white mb-3">
              <small className="text-uppercase text-muted d-block mb-1" style={{ fontSize: '0.7rem', letterSpacing: '0.04em' }}>
                Aperçu Google SERP
              </small>
              <div className="text-truncate small text-success">
                https://emas.ma/blog/{form.slug || 'mon-article-seo'}
              </div>
              <div className="fw-semibold" style={{ color: '#1a0dab', fontSize: '1rem', lineHeight: 1.3 }}>
                {form.metaTitle || form.title || 'Titre SEO de votre article | EMAS Nettoyage'}
              </div>
              <div className="small text-secondary mt-1" style={{ lineHeight: 1.4 }}>
                {form.metaDescription || form.excerpt || 'Votre méta description avec mot-clé principal et appel à l’action apparaîtra ici dans Google.'}
              </div>
            </div>

            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label small fw-bold mb-1">Catégorie</label>
                <input
                  list="emas-blog-categories"
                  className="form-control form-control-sm"
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                />
                <datalist id="emas-blog-categories">
                  {DEFAULT_CATEGORIES.map((cat) => <option key={cat} value={cat} />)}
                </datalist>
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-bold mb-1">Auteur</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={form.author}
                  onChange={(e) => updateField('author', e.target.value)}
                />
              </div>
            </div>

            <div className="form-check form-switch mt-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="article-published-toggle"
                checked={form.published !== false}
                onChange={(e) => updateField('published', e.target.checked)}
              />
              <label className="form-check-label fw-semibold" htmlFor="article-published-toggle">
                Publier l’article (l’indexe sur /blog et /sitemap.xml)
              </label>
            </div>
          </div>

          {/* Internal Linking Selector */}
          <div className="admin-panel mb-4">
            <h3 className="h5 fw-bold text-primary mb-2">Maillage Interne (Services &amp; Zones)</h3>
            <p className="small text-muted mb-3">
              Les pages sélectionnées s’afficheront automatiquement en bas d’article pour transmettre du jus SEO.
            </p>

            <div className="mb-3">
              <label className="form-label small fw-bold">Services EMAS associés ({(form.relatedServices || []).length})</label>
              <input
                type="search"
                className="form-control form-control-sm mb-2"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                placeholder="Filtrer les services..."
              />
              <div className="border rounded p-2 bg-white" style={{ maxHeight: '140px', overflowY: 'auto' }}>
                {visibleServices.map(({ slug, title }) => (
                  <label className="d-flex align-items-center gap-2 small py-1" key={slug}>
                    <input
                      type="checkbox"
                      checked={(form.relatedServices || []).includes(slug)}
                      onChange={() => toggleSelection('relatedServices', slug)}
                    />
                    <span>{title}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label small fw-bold">Zones EMAS associées ({(form.relatedZones || []).length})</label>
              <input
                type="search"
                className="form-control form-control-sm mb-2"
                value={zoneFilter}
                onChange={(e) => setZoneFilter(e.target.value)}
                placeholder="Filtrer les quartiers & villes..."
              />
              <div className="border rounded p-2 bg-white" style={{ maxHeight: '140px', overflowY: 'auto' }}>
                {visibleZones.map(({ slug, name }) => (
                  <label className="d-flex align-items-center gap-2 small py-1" key={slug}>
                    <input
                      type="checkbox"
                      checked={(form.relatedZones || []).includes(slug)}
                      onChange={() => toggleSelection('relatedZones', slug)}
                    />
                    <span>{name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic FAQ Builder */}
          <div className="admin-panel">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h3 className="h5 fw-bold text-primary mb-0">Constructeur FAQ (Schema FAQPage)</h3>
                <small className="text-muted">Génère automatiquement le JSON-LD FAQPage en &lt;head&gt;.</small>
              </div>
              <button type="button" className="btn btn-sm btn-outline-primary" onClick={addFaqItem}>
                + Question
              </button>
            </div>

            {(form.faqs || []).map((faq, index) => (
              <div className="border rounded-3 p-2 mb-2 bg-white" key={`faq-${index}`}>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <small className="fw-bold text-secondary">Question #{index + 1}</small>
                  <button type="button" className="btn btn-sm btn-link text-danger p-0" onClick={() => removeFaqItem(index)}>
                    Supprimer
                  </button>
                </div>
                <input
                  type="text"
                  className="form-control form-control-sm mb-2"
                  value={faq.q}
                  onChange={(e) => updateFaqItem(index, 'q', e.target.value)}
                  placeholder="Question fréquente..."
                />
                <textarea
                  className="form-control form-control-sm"
                  rows="2"
                  value={faq.a}
                  onChange={(e) => updateFaqItem(index, 'a', e.target.value)}
                  placeholder="Réponse claire (tarifs toujours 'À partir de [X] DH')..."
                />
              </div>
            ))}
            {(!form.faqs || form.faqs.length === 0) && (
              <p className="small text-muted mb-0">Aucune FAQ ajoutée pour le moment.</p>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
