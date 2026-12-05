export const SITE_NAME = 'EMAS Nettoyage';
export const SITE_URL = 'https://emas.ma';

export const toAbsoluteUrl = (path = '/') => new URL(path || '/', SITE_URL).href;
