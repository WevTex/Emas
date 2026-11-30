const optimizedPhotos = new Set([
  'hero.jpeg', 'hero-2.jpg', 'hero-3.jpg', 'hero-4.jpg', 'equipe-menage.jpg',
  'services/vitres-1.jpg', 'services/canapes-1.jpg', 'services/grand-menage-1.png',
  'services/chantier-1.jpg', 'services/chantier-2.jpg', 'services/sols-1.jpg',
  'services/sols-2.jpg', 'services/bureaux-1.png', 'services/bureaux-3.png',
  'services/bureaux.jpg', 'services/solaire-1.jpg'
]);

export const optimizedPhoto = (path) =>
  typeof path === 'string' && optimizedPhotos.has(path.replace(/^\//, ''))
    ? path.replace(/\.[^.]+$/, '.webp')
    : path;

export const resolveMediaPath = (value, apiBaseUrl = '') => {
  if (!value) return '';

  if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('data:') || value.startsWith('blob:')) {
    return value;
  }

  if (value.startsWith('/uploads/')) {
    return apiBaseUrl ? `${apiBaseUrl}${value}` : value;
  }

  if (value.startsWith('/')) {
    return value.slice(1);
  }

  return value;
};
