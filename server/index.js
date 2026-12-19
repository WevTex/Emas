const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const nodemailer = require('nodemailer');
const { createHash, createHmac, randomUUID, timingSafeEqual } = require('crypto');

dotenv.config();

const {
  SITE_URL,
  INDEXNOW_KEY,
  buildDynamicSitemapXml,
  extractUrlsFromSitemapXml,
  normalizeBlogPost,
  optimizeAndSaveImage,
  renderBlogPostSsrHtml,
  saveUploadedVideo,
  submitIndexNowUrls
} = require('./blogCms');
const {
  isSupabaseConfigured,
  listSupabasePosts,
  getSupabasePostByIdOrSlug,
  createSupabasePost,
  updateSupabasePost,
  deleteSupabasePost,
  uploadMediaToSupabase
} = require('./supabaseStorage');

const app = express();
const PORT = process.env.PORT || 5000;

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'contact@emas.ma').trim().toLowerCase();
const LEGACY_ADMIN_EMAILS = new Set([ADMIN_EMAIL, 'contact@emas.ma', 'admin@cmpf.ma']);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'EMAS@2026';
const ADMIN_TOKEN_TTL_HOURS = Number(process.env.ADMIN_TOKEN_TTL_HOURS || 12);
const ADMIN_SECRET = process.env.ADMIN_SECRET
  || createHash('sha256').update(`${ADMIN_PASSWORD}:${ADMIN_EMAIL}:emas-cms-token-v1`).digest('hex');
const OPENAI_API_KEY = String(process.env.OPENAI_API_KEY || '').trim();
const OPENAI_MODEL = String(process.env.OPENAI_MODEL || 'gpt-4o-mini').trim();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const isVercel = Boolean(process.env.VERCEL);
const INITIAL_DATA_DIR = path.join(__dirname, 'data');
const DATA_DIR = isVercel ? path.join('/tmp', 'emas_data') : INITIAL_DATA_DIR;
const UPLOAD_DIR = isVercel ? path.join('/tmp', 'emas_uploads') : path.join(__dirname, 'uploads');
const CLIENT_DIST_DIR = path.resolve(__dirname, '../client/dist');
const CLIENT_PUBLIC_DIR = path.resolve(__dirname, '../client/public');
const PUBLIC_UPLOADS_DIR = isVercel ? '' : path.join(CLIENT_PUBLIC_DIR, 'uploads');
const DIST_UPLOADS_DIR = isVercel ? '' : path.join(CLIENT_DIST_DIR, 'uploads');
const SITE_CONTENT_FILE = path.join(DATA_DIR, 'site-content.json');
const CONTACT_MESSAGES_FILE = path.join(DATA_DIR, 'contact-messages.json');


const homeHousekeepingService = {
  slug: 'femme-de-menage',
  title: 'Femme de ménage à domicile',
  description: 'EMAS met à votre disposition une femme de ménage pour l’entretien de votre appartement ou de votre maison, pour un passage ponctuel ou régulier.',
  icon: 'bi-house-heart-fill',
  image: '/equipe-menage.jpg',
  images: ['/equipe-menage.jpg', '/services/domicile.jpg', '/services/grand-menage-2.jpg']
};

const defaultSiteContent = {
  company: 'EMAS Nettoyage',
  phone: '+212 725 57 25 50',
  phones: ['+212 725 57 25 50'],
  email: 'contact@emas.ma',
  hero: {
    title: 'Société de nettoyage à Casablanca',
    subtitle:
      'EMAS assure le nettoyage professionnel des logements, bureaux, commerces et chantiers à Casablanca et dans les environs. Demandez un devis pour un passage ponctuel ou un entretien régulier.',
    ctaPrimary: 'Demander un Devis',
    ctaSecondary: 'Voir Tous Les Services',
    backgroundImage: '/hero.jpeg'
  },
  services: [
    homeHousekeepingService,
    {
      slug: 'nettoyage-de-vitres',
      title: 'Nettoyage de Vitres',
      description: 'Lavage professionnel de vitres, vitrines de magasins, baies vitrees et facades avec equipement adapte et finition sans traces.',
      icon: 'bi-window',
      image: '/services/vitres-1.jpg',
      images: [
        '/services/vitres-1.jpg',
        '/services/vitres-2.png',
        '/services/vitres-3.jpg'
      ]
    },
    {
      slug: 'canapes-tapis-moquettes',
      title: 'Canapes, Tapis et Moquettes',
      description: 'Nettoyage en profondeur par injection-extraction, elimination des taches tenaces, acariens et odeurs sur tous textiles d interieur.',
      icon: 'bi-brush',
      image: '/services/canapes-1.jpg',
      images: [
        '/services/canapes-1.jpg',
        '/services/canapes-2.jpg',
        '/services/canapes-3.jpg'
      ]
    },
    {
      slug: 'grand-menage',
      title: 'Grand Menage',
      description: 'Remise en propre integrale et approfondie pour appartements et villas, avant ou apres demenagement, fetes ou longue fermeture.',
      icon: 'bi-stars',
      image: '/services/grand-menage-1.png',
      images: [
        '/services/grand-menage-1.png',
        '/services/grand-menage-2.jpg',
        '/services/grand-menage-3.png'
      ]
    },
    {
      slug: 'nettoyage-fin-de-chantier',
      title: 'Nettoyage Fin de Chantier',
      description: 'Evacuation de poussiere fine, decapage des sols, elimination des traces de peinture, ciment et platre pour un espace pret a habiter.',
      icon: 'bi-cone-striped',
      image: '/services/chantier-1.jpg',
      images: [
        '/services/chantier-1.jpg',
        '/services/chantier-2.jpg',
        '/services/chantier-3.png'
      ]
    },
    {
      slug: 'traitement-cristallisation-des-sols',
      title: 'Traitement et Cristallisation des Sols',
      description: 'Decapage approfondi, poncage, lustrage et cristallisation pour redonner eclat et brillance au marbre, carrelage et parquets.',
      icon: 'bi-grid-3x3-gap-fill',
      image: '/services/sols-1.jpg',
      images: [
        '/services/sols-1.jpg',
        '/services/sols-2.jpg',
        '/services/sols-3.png'
      ]
    },
    {
      slug: 'nettoyage-de-bureaux',
      title: 'Nettoyage de Bureaux et Locaux',
      description: 'Entretien quotidien ou periodique des espaces de travail, open spaces, salles de reunion, commerces et sanitaires professionnels.',
      icon: 'bi-building-check',
      image: '/services/bureaux-1.png',
      images: [
        '/services/bureaux-1.png',
        '/services/bureaux-2.png',
        '/services/bureaux-3.png'
      ]
    },
    {
      slug: 'nettoyage-panneaux-solaires',
      title: 'Nettoyage de Panneaux Solaires',
      description: 'Lavage de panneaux photovoltaïques à l’eau déminéralisée à Casablanca, pour villas, entreprises et installations agricoles. Devis selon la surface et l’accès.',
      icon: 'bi-sun-fill',
      image: '/services/solaire-1.jpg',
      images: [
        '/services/solaire-1.jpg',
        '/services/solaire-2.jpg',
        '/services/solaire-3.jpg'
      ]
    }
  ],
  story: {
    heading: 'Une Equipe de Nettoyage Complete et Reactive',
    content:
      'EMAS Nettoyage organise des interventions adaptees aux particuliers, entreprises, syndics, commerces et sites industriels. Nous preparons le planning, les produits, le materiel et le controle qualite afin de garantir un service propre, ponctuel et discret.',
    image: '/1.jpeg'
  },
  fleet: [
    {
      name: 'Equipe Domicile',
      image: '/2.jpeg',
      details: ['Entretien regulier', 'Produits adaptes', 'Intervention ponctuelle', 'Equipe de confiance']
    },
    {
      name: 'Equipe Professionnelle',
      image: '/3.jpeg',
      details: ['Bureaux et commerces', 'Planning flexible', 'Materiel professionnel', 'Controle qualite']
    },
    {
      name: 'Equipe Chantier et Grand Nettoyage',
      image: '/4.jpeg',
      details: ['Fin de travaux', 'Vitres et sols', 'Tapis et canapes', 'Desinfection']
    }
  ],
  gallery: ['/5.jpeg', '/6.jpeg', '/7.jpeg', '/8.jpeg', '/9.jpeg', '/10.jpeg'],
  stats: [
    { label: 'Espaces Nettoyes', value: '1200+' },
    { label: 'Interventions Mensuelles', value: '350+' },
    { label: 'Agents Formes', value: '80+' },
    { label: 'Clients Satisfaits', value: '98%' }
  ],
  partners: [],
  testimonials: [
    {
      name: 'Client Particulier',
      role: 'Grand Nettoyage Domicile',
      text: 'Equipe ponctuelle, travail soigne et maison rendue impeccable apres l intervention.'
    },
    {
      name: 'Responsable Bureau',
      role: 'Entretien Professionnel',
      text: 'EMAS Nettoyage garde nos locaux propres avec regularite, discretion et un vrai sens du detail.'
    },
    {
      name: 'Partenaire Syndic',
      role: 'Espaces Communs',
      text: 'Service fiable pour les halls, escaliers, vitres et parkings. Les residents voient la difference.'
    }
  ]
};

const ensureDir = (dirPath) => {
  try {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  } catch (_e) {
    // Ignore error if directory creation fails on read-only system
  }
};

const ensureJsonStorage = (filePath, fallbackData) => {
  ensureDir(path.dirname(filePath));
  if (!fs.existsSync(filePath)) {
    try {
      fs.writeFileSync(filePath, JSON.stringify(fallbackData, null, 2), 'utf8');
    } catch (_e) {
      // Ignore write errors if filesystem is read-only
    }
  }
};

const readJsonFile = (filePath, fallbackData) => {
  ensureJsonStorage(filePath, fallbackData);
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw);
    }
    const initialFilePath = path.join(INITIAL_DATA_DIR, path.basename(filePath));
    if (fs.existsSync(initialFilePath)) {
      const raw = fs.readFileSync(initialFilePath, 'utf8');
      return JSON.parse(raw);
    }
    return fallbackData;
  } catch {
    return fallbackData;
  }
};

const writeJsonFile = (filePath, payload) => {
  ensureDir(path.dirname(filePath));
  try {
    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
  } catch (e) {
    console.error('Failed to write JSON file:', e.message);
  }
};

const readSiteContent = () => {
  const payload = readJsonFile(SITE_CONTENT_FILE, defaultSiteContent);
  if (!payload || typeof payload !== 'object') {
    return defaultSiteContent;
  }
  const content = { ...defaultSiteContent, ...payload };
  const services = Array.isArray(content.services) ? content.services : defaultSiteContent.services;
  const hasHomeHousekeeping = services.some((service) =>
    service?.slug === homeHousekeepingService.slug || service?.title === homeHousekeepingService.title
  );
  return {
    ...content,
    services: hasHomeHousekeeping ? services : [homeHousekeepingService, ...services]
  };
};

const saveSiteContent = (content) => {
  writeJsonFile(SITE_CONTENT_FILE, content);
};

const readContactMessages = () => {
  const messages = readJsonFile(CONTACT_MESSAGES_FILE, []);
  if (!Array.isArray(messages)) return [];
  return messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const saveContactMessages = (messages) => {
  writeJsonFile(CONTACT_MESSAGES_FILE, Array.isArray(messages) ? messages : []);
};

const computeContactStats = (messages) => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(startOfDay);
  startOfWeek.setDate(startOfWeek.getDate() - ((startOfWeek.getDay() + 6) % 7));

  const total = messages.length;
  const unread = messages.filter((msg) => msg.status !== 'read' && msg.status !== 'archived').length;
  const read = messages.filter((msg) => msg.status === 'read').length;
  const archived = messages.filter((msg) => msg.status === 'archived').length;
  const today = messages.filter((msg) => new Date(msg.createdAt) >= startOfDay).length;
  const week = messages.filter((msg) => new Date(msg.createdAt) >= startOfWeek).length;

  return { total, unread, read, archived, today, week };
};

const revokedTokens = new Set();

const signAdminPayload = (payloadEncoded) => (
  createHmac('sha256', ADMIN_SECRET).update(payloadEncoded).digest('base64url')
);

const createAdminSession = (email = ADMIN_EMAIL) => {
  const issuedAt = Date.now();
  const expiresAt = issuedAt + ADMIN_TOKEN_TTL_HOURS * 60 * 60 * 1000;
  const payloadEncoded = Buffer.from(JSON.stringify({ email, issuedAt, expiresAt, jti: randomUUID() }), 'utf8').toString('base64url');
  const signature = signAdminPayload(payloadEncoded);
  return { token: `${payloadEncoded}.${signature}`, expiresAt };
};

const verifyAdminToken = (token) => {
  if (!token || revokedTokens.has(token)) return null;
  const [payloadEncoded, signature] = String(token).split('.');
  if (!payloadEncoded || !signature) return null;
  const expectedSig = signAdminPayload(payloadEncoded);
  const sigBuf = Buffer.from(signature, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(payloadEncoded, 'base64url').toString('utf8'));
    if (!payload?.expiresAt || payload.expiresAt <= Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
};

const extractBearerToken = (req) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return '';
  return authHeader.slice(7).trim();
};

const requireAdminAuth = (req, res, next) => {
  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ success: false, message: 'Admin authentication required.' });
  }

  const session = verifyAdminToken(token);
  if (!session) {
    return res.status(401).json({ success: false, message: 'Session expired. Please login again.' });
  }

  req.admin = { email: session.email, token, expiresAt: session.expiresAt };
  return next();
};

ensureDir(UPLOAD_DIR);
app.use('/uploads', express.static(UPLOAD_DIR));
if (PUBLIC_UPLOADS_DIR) {
  app.use('/uploads', express.static(PUBLIC_UPLOADS_DIR));
}

const memoryStorage = multer.memoryStorage();

const uploadImage = multer({
  storage: memoryStorage,
  limits: { fileSize: 12 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype || !file.mimetype.startsWith('image/')) {
      cb(new Error('Seuls les fichiers image sont autorisés.'));
      return;
    }
    cb(null, true);
  }
});

const uploadVideo = multer({
  storage: memoryStorage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!['video/mp4', 'video/webm'].includes(file.mimetype)) {
      cb(new Error('Formats vidéo autorisés : MP4 et WebM uniquement.'));
      return;
    }
    cb(null, true);
  }
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'EMAS Assistance API',
    blogStorage: isSupabaseConfigured() ? 'supabase' : 'unavailable'
  });
});

app.post('/api/admin/login', (req, res) => {
  const email = String(req.body?.email || ADMIN_EMAIL).trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!password) {
    return res.status(400).json({ success: false, message: 'Mot de passe requis.' });
  }

  if (!LEGACY_ADMIN_EMAILS.has(email) || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: 'Email ou mot de passe incorrect.' });
  }

  const session = createAdminSession(email);
  return res.json({
    success: true,
    token: session.token,
    expiresAt: session.expiresAt,
    email
  });
});

app.post('/api/admin/logout', requireAdminAuth, (req, res) => {
  revokedTokens.add(req.admin.token);
  return res.json({ success: true });
});

app.get('/api/admin/session', requireAdminAuth, (req, res) => {
  return res.json({ success: true, email: req.admin.email, expiresAt: req.admin.expiresAt });
});

app.get('/api/site-content', (_req, res) => {
  res.json(readSiteContent());
});

app.put('/api/site-content', requireAdminAuth, (req, res) => {
  const body = req.body || {};
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ success: false, message: 'Invalid payload.' });
  }

  const current = readSiteContent();
  const next = {
    ...current,
    company: body.company ?? current.company,
    phone: body.phone ?? current.phone,
    phones: Array.isArray(body.phones) && body.phones.length ? body.phones : current.phones,
    email: body.email ?? current.email,
    hero: {
      ...current.hero,
      ...(body.hero || {})
    }
  };

  saveSiteContent(next);
  return res.json({ success: true, data: next });
});

async function sendEmailNotification(contactEntry) {
  const targetEmail = process.env.NOTIFICATION_EMAIL || 'contact@emas.ma';
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_PASS;

  if (!smtpUser || !smtpPass) {
    console.log(`[Contact Notification] New message from ${contactEntry.name} (${contactEntry.phone}). Target: ${targetEmail}`);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    });

    await transporter.sendMail({
      from: `"EMAS Nettoyage" <${smtpUser}>`,
      to: targetEmail,
      subject: `[DEVIS EMAS] ${contactEntry.title || 'Demande de Devis'} - ${contactEntry.name} (${contactEntry.phone})`,
      text: `Nouveau message de devis:\nTitre: ${contactEntry.title || 'Demande de Devis'}\nNom: ${contactEntry.name}\nTéléphone: ${contactEntry.phone}\nEmail: ${contactEntry.email || 'Non renseigné'}\nService: ${contactEntry.service || 'Non spécifié'}\nMessage: ${contactEntry.message || 'Aucun message'}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 25px; color: #333; max-width: 650px; border: 1px solid #e0e0e0; border-radius: 10px; background: #ffffff;">
          <div style="border-bottom: 2px solid #04508d; padding-bottom: 15px; margin-bottom: 20px;">
            <h2 style="color: #04508d; margin: 0;">Nouveau Devis Reçu - EMAS Nettoyage</h2>
            <p style="color: #666; margin: 5px 0 0;">${contactEntry.title || 'Demande de Devis Nettoyage'}</p>
          </div>
          <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 140px; color: #555;">Nom Complet :</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #111;">${contactEntry.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #555;">Téléphone :</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="tel:${contactEntry.phone}" style="color: #04508d; font-weight: bold; text-decoration: none;">${contactEntry.phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #555;">Email :</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="mailto:${contactEntry.email || ''}" style="color: #04508d;">${contactEntry.email || 'Non renseigné'}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #555;">Service Choisi :</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee; color: #04508d; font-weight: bold;">${contactEntry.service || 'Non spécifié'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #555;">Détails / Message :</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee; line-height: 1.6;">${contactEntry.message || 'Aucun détail précisé'}</td>
            </tr>
          </table>
          <p style="margin-top: 20px; font-size: 12px; color: #888;">Ce message a été généré automatiquement depuis le site web emas-nettoyage.vercel.app.</p>
        </div>
      `
    });
  } catch (err) {
    console.error(`[Contact Notification Error] ${err.message}`);
  }
}

app.post('/api/contact', (req, res) => {
  const { name, phone, email, service, title, message } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Nom et telephone sont obligatoires.'
    });
  }

  const contactEntry = {
    id: randomUUID(),
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: String(email || '').trim(),
    service: String(service || '').trim(),
    title: String(title || 'Demande de Devis').trim(),
    message: String(message || '').trim(),
    status: 'new',
    source: 'quote-modal',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const messages = readContactMessages();
  messages.unshift(contactEntry);
  saveContactMessages(messages);

  sendEmailNotification(contactEntry).catch((e) => console.error(e.message));

  return res.json({
    success: true,
    message: 'Votre demande de devis a été envoyée avec succès ! Notre équipe vous contactera rapidement.',
    data: contactEntry
  });
});

const fallbackAssistantReply = (message, siteContent, lang = 'fr') => {
  const normalized = String(message || '').toLowerCase();
  const phones = Array.isArray(siteContent?.phones) && siteContent.phones.length ? siteContent.phones : [siteContent?.phone].filter(Boolean);
  const primaryPhone = phones[0] || '+212 522 49 16 16';
  const services = Array.isArray(siteContent?.services) ? siteContent.services.map((item) => item.title).filter(Boolean).slice(0, 5) : [];

  if (/urgence|urgent|emergency|accident|douleur|saignement|respire|respiration/.test(normalized)) {
    if (lang === 'ar') {
      return `إذا كانت الحالة خطيرة، اتصلوا فوراً على ${primaryPhone}. اذكروا العنوان بدقة وعدد المرضى والحالة العامة.`;
    }
    if (lang === 'en') {
      return `If this is life-threatening, call ${primaryPhone} immediately. Share exact address, number of patients, and current condition.`;
    }
    return `Si c est une urgence vitale, appelez immediatement le ${primaryPhone}. Donnez l adresse exacte, le nombre de patients et l etat general.`;
  }

  if (/prix|tarif|cout|cost|combien/.test(normalized)) {
    if (lang === 'ar') {
      return `الأسعار تعتمد على المدينة والمسافة ومستوى التجهيز الطبي. اتصلوا على ${primaryPhone} للحصول على تسعيرة سريعة.`;
    }
    if (lang === 'en') {
      return `Pricing depends on city, distance, and medical equipment level. Please call ${primaryPhone} for a quick quote.`;
    }
    return `Les tarifs dependent de la ville, de la distance et du niveau de medicalisation. Appelez le ${primaryPhone} pour un devis rapide.`;
  }

  if (/dialyse|transport/.test(normalized)) {
    if (lang === 'ar') {
      return 'نعم، نوفر النقل الطبي المبرمج بما فيه نقل حصص التصفية. يمكننا تنظيم جدول منتظم حسب مواعيدكم.';
    }
    if (lang === 'en') {
      return 'Yes, we provide scheduled medical transport, including dialysis trips. We can arrange a recurring schedule based on your timings.';
    }
    return `Oui, nous assurons le transport medical programme, y compris les trajets de dialyse. Nous pouvons organiser un planning regulier selon vos horaires.`;
  }

  if (/disponible|horaire|24|nuit|weekend/.test(normalized)) {
    if (lang === 'ar') {
      return 'خدمة المساعدة متوفرة 24/7، بما في ذلك الليل وعطلة نهاية الأسبوع والعطل الرسمية.';
    }
    if (lang === 'en') {
      return 'Our assistance is available 24/7, including nights, weekends, and public holidays.';
    }
    return 'Notre assistance est disponible 24/7, y compris nuits, weekends et jours feries.';
  }

  if (/service|prestation|offre/.test(normalized) && services.length) {
    if (lang === 'ar') {
      return `الخدمات الرئيسية: ${services.join('، ')}. يمكنني أيضاً توجيهكم حسب حاجتكم بدقة.`;
    }
    if (lang === 'en') {
      return `Main services: ${services.join(', ')}. I can also guide you based on your exact need.`;
    }
    return `Services principaux: ${services.join(', ')}. Je peux aussi vous orienter selon votre besoin exact.`;
  }

  if (lang === 'ar') {
    return `يمكنني المساعدة في: الطوارئ، النقل الطبي، الديال، والتوفر 24/7. للحالات المستعجلة اتصلوا على ${primaryPhone}.`;
  }
  if (lang === 'en') {
    return `I can help with emergency support, medical transport, dialysis trips, and 24/7 availability. For immediate help, call ${primaryPhone}.`;
  }
  return `Je peux vous aider pour: urgence, transport medical, dialyse, disponibilite 24/7 et contact rapide. Pour une prise en charge immediate, appelez ${primaryPhone}.`;
};

const detectAssistantLanguage = (text) => {
  const input = String(text || '').trim();
  if (!input) return 'fr';

  if (/[\u0600-\u06FF]/.test(input)) {
    return 'ar';
  }

  const lower = input.toLowerCase();
  const englishHints = [
    'the', 'and', 'is', 'are', 'can', 'how', 'book', 'ambulance', 'price', 'cost', 'urgent', 'help', 'contact'
  ];
  const frenchHints = [
    'bonjour', 'salut', 'urgence', 'ambulance', 'prix', 'tarif', 'comment', 'transport', 'dialyse', 'contact'
  ];

  const englishScore = englishHints.filter((word) => lower.includes(word)).length;
  const frenchScore = frenchHints.filter((word) => lower.includes(word)).length;

  if (englishScore > frenchScore) return 'en';
  return 'fr';
};

const extractAssistantText = (payload) => {
  const direct = String(payload?.output_text || '').trim();
  if (direct) return direct;

  const outputs = Array.isArray(payload?.output) ? payload.output : [];
  const chunks = [];
  for (const item of outputs) {
    const content = Array.isArray(item?.content) ? item.content : [];
    for (const part of content) {
      if (part?.type === 'output_text' && typeof part?.text === 'string') {
        const text = part.text.trim();
        if (text) chunks.push(text);
      }
    }
  }
  return chunks.join('\n').trim();
};

app.post('/api/assistant/chat', async (req, res) => {
  const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const singleMessage = String(req.body?.message || '').trim();
  const messages = rawMessages
    .filter((item) => item && (item.role === 'user' || item.role === 'assistant'))
    .map((item) => ({
      role: item.role,
      content: String(item.content || '').trim().slice(0, 2000)
    }))
    .filter((item) => item.content);

  if (!messages.length && singleMessage) {
    messages.push({ role: 'user', content: singleMessage.slice(0, 2000) });
  }

  const userMessage = [...messages].reverse().find((item) => item.role === 'user')?.content || '';
  if (!userMessage) {
    return res.status(400).json({ success: false, message: 'Message is required.' });
  }

  const siteContent = readSiteContent();
  const replyLanguage = detectAssistantLanguage(userMessage);
  const fallbackReply = fallbackAssistantReply(userMessage, siteContent, replyLanguage);

  if (!OPENAI_API_KEY) {
    return res.json({ success: true, reply: fallbackReply, source: 'fallback', sourceReason: 'no_api_key' });
  }

  try {
    const phones = Array.isArray(siteContent?.phones) && siteContent.phones.length ? siteContent.phones.join(' | ') : siteContent?.phone || '';
    const serviceTitles = Array.isArray(siteContent?.services) ? siteContent.services.map((item) => item.title).filter(Boolean).join(', ') : '';
    const systemPrompt =
      `You are EMAS Assistance chat helper for a Moroccan ambulance and medical transport company.\n` +
      `Write concise, practical answers only in Arabic, French, or English.\n` +
      `Use this output language now: ${replyLanguage}.\n` +
      `If the user writes in another variant (including Darija/Arabizi), normalize to French.\n` +
      `Do not diagnose. For life-threatening emergencies, instruct user to call immediately.\n` +
      `Company phone(s): ${phones || 'N/A'}.\n` +
      `Email: ${siteContent?.email || 'N/A'}.\n` +
      `Core services: ${serviceTitles || 'Ambulance and medical transport'}.\n` +
      `If unknown, say you do not know and ask for a phone call.\n` +
      `Keep response under 120 words.`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        input: [
          { role: 'system', content: [{ type: 'input_text', text: systemPrompt }] },
          ...messages.slice(-8).map((item) => ({
            role: item.role,
            content: [{ type: 'input_text', text: item.content }]
          }))
        ]
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const raw = await response.text();
      console.error('Assistant API error:', raw);
      return res.json({
        success: true,
        reply: fallbackReply,
        source: 'fallback',
        sourceReason: `openai_http_${response.status}`
      });
    }

    const payload = await response.json();
    const aiReply = extractAssistantText(payload);
    if (!aiReply) {
      return res.json({ success: true, reply: fallbackReply, source: 'fallback', sourceReason: 'empty_output' });
    }

    return res.json({ success: true, reply: aiReply, source: 'openai' });
  } catch (error) {
    console.error('Assistant endpoint error:', error.message);
    const errorCode = error?.name === 'AbortError' ? 'request_timeout' : 'request_exception';
    return res.json({ success: true, reply: fallbackReply, source: 'fallback', sourceReason: errorCode });
  }
});

const requireDraftAccess = (req, res, next) => {
  if (req.query.includeDrafts === 'true') return requireAdminAuth(req, res, next);
  return next();
};

app.get('/api/posts', requireDraftAccess, async (req, res) => {
  try {
    const posts = await listSupabasePosts({ includeDrafts: req.query.includeDrafts === 'true' });
    return res.json(posts);
  } catch (error) {
    console.error('Blog list unavailable:', error.message);
    return res.status(503).json({ success: false, message: 'Blog temporairement indisponible.' });
  }
});

app.get('/api/posts/:idOrSlug', requireDraftAccess, async (req, res) => {
  try {
    const post = await getSupabasePostByIdOrSlug(req.params.idOrSlug, { includeDrafts: req.query.includeDrafts === 'true' });
    if (!post) return res.status(404).json({ success: false, message: 'Post introuvable.' });
    return res.json(post);
  } catch (error) {
    console.error('Blog article unavailable:', error.message);
    return res.status(503).json({ success: false, message: 'Article temporairement indisponible.' });
  }
});

app.post('/api/posts', requireAdminAuth, async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.title || !body.content) {
      return res.status(400).json({ success: false, message: 'Le Grand Titre (H1) et le contenu sont obligatoires.' });
    }
    if (body.image && !String(body.imageAlt || '').trim()) {
      return res.status(400).json({ success: false, message: 'Le texte alternatif (alt) est obligatoire pour l’image de couverture.' });
    }

    const existingPosts = await listSupabasePosts({ includeDrafts: true });
    const prepared = normalizeBlogPost(body, existingPosts, null);

    const savedPost = await createSupabasePost(prepared);

    let indexNow = null;
    if (savedPost.published !== false && body.skipIndexNow !== true) {
      try {
        indexNow = await submitIndexNowUrls([`${SITE_URL}/blog/${savedPost.slug}`], { timeoutMs: 3500 });
      } catch {
        indexNow = { ok: false, skipped: true };
      }
    }
    return res.status(201).json({ ...savedPost, indexNow });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Erreur création article.' });
  }
});

app.put('/api/posts/:id', requireAdminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body || {};
    if (body.image && body.imageAlt !== undefined && !String(body.imageAlt || '').trim()) {
      return res.status(400).json({ success: false, message: 'Le texte alternatif (alt) est obligatoire pour l’image de couverture.' });
    }

    const existing = await getSupabasePostByIdOrSlug(id, { includeDrafts: true });
    if (!existing) return res.status(404).json({ success: false, message: 'Post introuvable.' });
    const existingList = await listSupabasePosts({ includeDrafts: true });
    const normalized = normalizeBlogPost(body, existingList, existing);
    const updated = await updateSupabasePost(id, normalized);

    let indexNow = null;
    if (updated.published !== false && body.skipIndexNow !== true) {
      try {
        indexNow = await submitIndexNowUrls([`${SITE_URL}/blog/${updated.slug}`], { timeoutMs: 3500 });
      } catch {
        indexNow = { ok: false, skipped: true };
      }
    }
    return res.json({ ...updated, indexNow });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Erreur mise à jour article.' });
  }
});

app.delete('/api/posts/:id', requireAdminAuth, async (req, res) => {
  try {
    const { id } = req.params;

    if (!(await deleteSupabasePost(id))) {
      return res.status(404).json({ success: false, message: 'Post introuvable.' });
    }

    return res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Erreur suppression article.' });
  }
});

app.post('/api/uploads/image', requireAdminAuth, uploadImage.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Image file is required.' });
    }
    const slugHint = String(req.body?.slug || req.query?.slug || req.body?.title || '').trim();
    const remoteUploader = isSupabaseConfigured() ? uploadMediaToSupabase : null;
    const result = await optimizeAndSaveImage(
      req.file,
      slugHint,
      [UPLOAD_DIR, PUBLIC_UPLOADS_DIR, DIST_UPLOADS_DIR],
      remoteUploader
    );
    return res.status(201).json({ success: true, ...result });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/uploads/video', requireAdminAuth, uploadVideo.single('video'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Video file (MP4 ou WebM) is required.' });
    }
    const slugHint = String(req.body?.slug || req.query?.slug || '').trim();
    const remoteUploader = isSupabaseConfigured() ? uploadMediaToSupabase : null;
    const result = await saveUploadedVideo(
      req.file,
      slugHint,
      [UPLOAD_DIR, PUBLIC_UPLOADS_DIR, DIST_UPLOADS_DIR],
      remoteUploader
    );
    return res.status(201).json({ success: true, ...result });
  } catch (error) {
    return next(error);
  }
});

const buildCurrentSitemapPayload = async () => {
  const candidates = [
    path.join(CLIENT_DIST_DIR, 'sitemap.xml'),
    path.join(CLIENT_PUBLIC_DIR, 'sitemap.xml')
  ];
  const baseSitemapPath = candidates.find((p) => fs.existsSync(p));
  const baseXml = baseSitemapPath ? fs.readFileSync(baseSitemapPath, 'utf8') : '';
  const posts = await listSupabasePosts({ includeDrafts: false });
  const xml = buildDynamicSitemapXml(baseXml, posts);
  return { xml, urls: extractUrlsFromSitemapXml(xml) };
};

const sendDynamicSitemap = async (_req, res) => {
  try {
    const { xml } = await buildCurrentSitemapPayload();
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(xml);
  } catch {
    res.setHeader('Retry-After', '300');
    return res.status(503).send('Sitemap temporairement indisponible.');
  }
};

app.get(`/${INDEXNOW_KEY}.txt`, (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  return res.status(200).send(INDEXNOW_KEY);
});

app.post('/api/indexnow', requireAdminAuth, async (req, res) => {
  try {
    const requestedUrls = Array.isArray(req.body?.urls) && req.body.urls.length ? req.body.urls : null;
    const urls = requestedUrls || (await buildCurrentSitemapPayload()).urls;
    const result = await submitIndexNowUrls(urls);
    return res.status(result.ok ? 200 : 502).json({
      success: result.ok,
      ...result
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error?.message || 'Erreur lors de la soumission IndexNow.'
    });
  }
});

app.get('/sitemap.xml', sendDynamicSitemap);
app.get('/api/sitemap.xml', sendDynamicSitemap);

const sendBlogSsr = async (req, res) => {
  const slug = String(req.params.slug || req.query.__ssrBlog || '').trim().toLowerCase();
  let post;
  try {
    post = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? await getSupabasePostByIdOrSlug(slug) : null;
  } catch (error) {
    console.error('Blog SSR unavailable:', error.message);
    return res.status(503).set('Retry-After', '300').send('Article temporairement indisponible.');
  }
  if (!post || post.slug !== slug) {
    const notFoundFile = path.join(CLIENT_DIST_DIR, '404.html');
    if (fs.existsSync(notFoundFile)) return res.status(404).sendFile(notFoundFile);
    return res.status(404).send('Article introuvable.');
  }

  const templatePath = path.join(CLIENT_DIST_DIR, '.vite', 'blog-shell.html');
  if (!fs.existsSync(templatePath)) {
    return res.status(503).set('Retry-After', '300').send('Article temporairement indisponible.');
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf8');

  const ssrHtml = renderBlogPostSsrHtml({
    templateHtml,
    post,
    siteContent: readSiteContent()
  });
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(ssrHtml);
};

app.get('/api/index', (req, res, next) => {
  if (req.query.__route === 'sitemap') return sendDynamicSitemap(req, res);
  if (req.query.__ssrBlog) return sendBlogSsr(req, res);
  return next();
});

app.get('/api/ssr/blog/:slug', sendBlogSsr);
app.get('/blog/:slug', sendBlogSsr);

app.get('/api/admin/messages', requireAdminAuth, (req, res) => {
  const status = String(req.query.status || 'all').toLowerCase();
  const messages = readContactMessages();
  const filtered = status === 'all' ? messages : messages.filter((msg) => (msg.status || 'new') === status);
  return res.json(filtered);
});

app.get('/api/admin/messages/stats', requireAdminAuth, (_req, res) => {
  const messages = readContactMessages();
  return res.json(computeContactStats(messages));
});

app.put('/api/admin/messages/:id/status', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const nextStatus = String(req.body?.status || '').toLowerCase();
  const allowed = ['new', 'read', 'archived'];

  if (!allowed.includes(nextStatus)) {
    return res.status(400).json({ success: false, message: 'Invalid status.' });
  }

  const messages = readContactMessages();
  const index = messages.findIndex((msg) => msg.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Message introuvable.' });
  }

  const updated = {
    ...messages[index],
    status: nextStatus,
    updatedAt: new Date().toISOString()
  };

  messages[index] = updated;
  saveContactMessages(messages);
  return res.json({ success: true, data: updated });
});

app.delete('/api/admin/messages/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const messages = readContactMessages();
  const next = messages.filter((msg) => msg.id !== id);
  if (next.length === messages.length) {
    return res.status(404).json({ success: false, message: 'Message introuvable.' });
  }
  saveContactMessages(next);
  return res.json({ success: true });
});

app.get('/api/admin/overview', requireAdminAuth, async (_req, res) => {
  const posts = await listSupabasePosts({ includeDrafts: true });
  const siteContent = readSiteContent();
  const messages = readContactMessages();
  const messageStats = computeContactStats(messages);
  const publishedCount = posts.filter((post) => post.published !== false).length;
  const draftCount = posts.length - publishedCount;

  res.json({
    posts: {
      total: posts.length,
      published: publishedCount,
      drafts: draftCount
    },
    contacts: {
      mainPhone: siteContent.phone,
      phones: siteContent.phones,
      email: siteContent.email,
      stats: messageStats
    },
    updatedAt: new Date().toISOString()
  });
});

app.use((error, _req, res, _next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({ success: false, message: error.message });
  }
  if (error) {
    return res.status(400).json({ success: false, message: error.message || 'Unexpected error.' });
  }
  return res.status(500).json({ success: false, message: 'Unexpected server error.' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`EMAS Assistance backend running on port ${PORT}`);
  });
}

module.exports = app;


