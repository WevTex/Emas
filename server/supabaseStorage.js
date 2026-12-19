const { createClient } = require('@supabase/supabase-js');
const { normalizeBlogPost } = require('./blogCms');

const SUPABASE_URL = String(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
const SUPABASE_SERVICE_ROLE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const BLOG_MEDIA_BUCKET = String(process.env.SUPABASE_STORAGE_BUCKET || 'blog-media').trim() || 'blog-media';

let cachedClient = null;
let bucketEnsured = false;

function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
}

function getSupabaseAdmin() {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
  }
  return cachedClient;
}

function rowToPost(row) {
  if (!row) return null;
  const published = row.status !== 'draft';
  const post = normalizeBlogPost({
    id: row.id,
    slug: row.slug,
    title: row.h1,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    excerpt: row.excerpt,
    content: row.content,
    category: row.category,
    author: row.author,
    image: row.cover_image,
    imageAlt: row.cover_alt,
    inlineImages: Array.isArray(row.inline_images) ? row.inline_images : [],
    videoUrl: row.video_url || '',
    videoPoster: row.video_poster || '',
    youtubeUrl: row.youtube_url || '',
    focusKeyword: row.focus_keyword || '',
    secondaryKeywords: Array.isArray(row.secondary_keywords) ? row.secondary_keywords : [],
    relatedServices: Array.isArray(row.related_services) ? row.related_services : [],
    relatedZones: Array.isArray(row.related_zones) ? row.related_zones : [],
    faqs: Array.isArray(row.faqs) ? row.faqs : [],
    published,
    seoScore: row.seo_score,
    wordCount: row.word_count,
    readingTime: row.reading_time,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  }, [], {
    id: row.id,
    createdAt: row.created_at,
    publishedAt: row.published_at,
    published
  });
  return {
    ...post,
    slug: row.slug,
    metaTitle: row.meta_title || '',
    metaDescription: row.meta_description || '',
    updatedAt: row.updated_at
  };
}

function postToRow(post) {
  return {
    id: post.id,
    slug: post.slug,
    h1: post.title,
    meta_title: post.metaTitle || '',
    meta_description: post.metaDescription || '',
    excerpt: post.excerpt || '',
    content: post.content || '',
    category: post.category || 'Conseils & Prix',
    author: post.author || 'Équipe EMAS Nettoyage',
    cover_image: post.image || '/3.webp',
    cover_alt: post.imageAlt || post.title || '',
    inline_images: Array.isArray(post.inlineImages) ? post.inlineImages : [],
    video_url: post.videoUrl || '',
    video_poster: post.videoPoster || '',
    youtube_url: post.youtubeUrl || '',
    focus_keyword: post.focusKeyword || '',
    secondary_keywords: Array.isArray(post.secondaryKeywords) ? post.secondaryKeywords : [],
    related_services: Array.isArray(post.relatedServices) ? post.relatedServices : [],
    related_zones: Array.isArray(post.relatedZones) ? post.relatedZones : [],
    faqs: Array.isArray(post.faqs) ? post.faqs : [],
    status: post.published !== false ? 'published' : 'draft',
    seo_score: Number(post.seoScore || 0),
    word_count: Number(post.wordCount || 0),
    reading_time: Number(post.readingTime || 1),
    published_at: post.publishedAt || null,
    created_at: post.createdAt || new Date().toISOString(),
    updated_at: post.updatedAt || new Date().toISOString()
  };
}

async function listSupabasePosts({ includeDrafts = true } = {}) {
  const client = getSupabaseAdmin();
  if (!client) throw new Error('Supabase is not configured.');

  let query = client
    .from('blog_posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (!includeDrafts) {
    query = query.eq('status', 'published');
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Supabase blog_posts select error: ${error.message}`);
  }
  return (data || []).map(rowToPost).filter(Boolean);
}

async function getSupabasePostByIdOrSlug(idOrSlug, { includeDrafts = false } = {}) {
  const client = getSupabaseAdmin();
  if (!client) throw new Error('Supabase is not configured.');

  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
  let query = client.from('blog_posts').select('*');
  query = isUuid ? query.eq('id', idOrSlug) : query.eq('slug', idOrSlug);

  if (!includeDrafts) {
    query = query.eq('status', 'published');
  }

  const { data, error } = await query.maybeSingle();
  if (error) {
    throw new Error(`Supabase blog_posts lookup error: ${error.message}`);
  }
  return rowToPost(data);
}

async function createSupabasePost(post) {
  const client = getSupabaseAdmin();
  if (!client) throw new Error('Supabase is not configured.');

  const { data, error } = await client
    .from('blog_posts')
    .insert(postToRow(post))
    .select('*')
    .single();

  if (error) {
    throw new Error(`Supabase blog_posts insert error: ${error.message}`);
  }
  return rowToPost(data);
}

async function updateSupabasePost(id, post) {
  const client = getSupabaseAdmin();
  if (!client) throw new Error('Supabase is not configured.');

  const row = postToRow(post);
  delete row.id;
  delete row.created_at;

  const { data, error } = await client
    .from('blog_posts')
    .update(row)
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Supabase blog_posts update error: ${error.message}`);
  }
  return rowToPost(data);
}

async function deleteSupabasePost(id) {
  const client = getSupabaseAdmin();
  if (!client) throw new Error('Supabase is not configured.');

  const { data, error } = await client
    .from('blog_posts')
    .delete()
    .eq('id', id)
    .select('id');

  if (error) {
    throw new Error(`Supabase blog_posts delete error: ${error.message}`);
  }
  return Array.isArray(data) && data.length > 0;
}

async function ensureBlogMediaBucket(client) {
  if (bucketEnsured) return;
  try {
    const { data } = await client.storage.getBucket(BLOG_MEDIA_BUCKET);
    if (!data) {
      await client.storage.createBucket(BLOG_MEDIA_BUCKET, { public: true });
    }
    bucketEnsured = true;
  } catch {
    // Proceed cleanly; bucket may already exist via SQL setup
  }
}

async function uploadMediaToSupabase({ buffer, filename, contentType, folder = 'images' }) {
  const client = getSupabaseAdmin();
  if (!client) throw new Error('Supabase Storage is not configured.');

  await ensureBlogMediaBucket(client);
  const storagePath = folder ? `${folder}/${filename}` : filename;

  const { error: uploadError } = await client.storage
    .from(BLOG_MEDIA_BUCKET)
    .upload(storagePath, buffer, {
      contentType,
      cacheControl: '31536000',
      upsert: false
    });

  if (uploadError) {
    throw new Error(`Supabase Storage upload error: ${uploadError.message}`);
  }

  const { data: publicUrlData } = client.storage
    .from(BLOG_MEDIA_BUCKET)
    .getPublicUrl(storagePath);

  return {
    filename,
    storagePath,
    url: publicUrlData?.publicUrl || '',
    storage: 'supabase'
  };
}

module.exports = {
  BLOG_MEDIA_BUCKET,
  isSupabaseConfigured,
  getSupabaseAdmin,
  rowToPost,
  postToRow,
  listSupabasePosts,
  getSupabasePostByIdOrSlug,
  createSupabasePost,
  updateSupabasePost,
  deleteSupabasePost,
  uploadMediaToSupabase
};
