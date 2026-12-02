export const optimizedPhoto = (path) => {
  if (typeof path !== 'string') return path;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:') ||
    path.startsWith('/uploads/')
  ) {
    return path;
  }
  return path.replace(/\.(jpg|jpeg|png)$/i, '.webp');
};

export const responsiveImage = (path, apiBaseUrl = '', sizes = '(max-width: 767px) 92vw, 380px') => {
  const fullSrc = resolveMediaPath(optimizedPhoto(path), apiBaseUrl);
  if (
    !fullSrc ||
    fullSrc.startsWith('http://') ||
    fullSrc.startsWith('https://') ||
    fullSrc.startsWith('data:') ||
    fullSrc.startsWith('blob:') ||
    fullSrc.startsWith('/uploads/') ||
    !fullSrc.endsWith('.webp') ||
    fullSrc.endsWith('-400w.webp') ||
    fullSrc.endsWith('logo.webp') ||
    fullSrc.endsWith('hero-mobile.webp')
  ) {
    return { src: fullSrc };
  }
  const smallSrc = fullSrc.replace(/\.webp$/i, '-400w.webp');
  return {
    src: smallSrc,
    srcSet: `${smallSrc} 420w, ${fullSrc} 1200w`,
    sizes
  };
};

export const resolveMediaPath = (value, apiBaseUrl = '') => {
  if (!value) return '';

  if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('data:') || value.startsWith('blob:')) {
    return value;
  }

  if (value.startsWith('/uploads/')) {
    return apiBaseUrl ? `${apiBaseUrl}${value}` : value;
  }

  const base = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL)
    ? import.meta.env.BASE_URL
    : '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${value.replace(/^\/+/, '')}`;
};
