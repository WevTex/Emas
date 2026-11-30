export const SITE_NAME = 'EMAS Nettoyage';
export const SITE_URL = 'https://www.emas.ma';

export const toAbsoluteUrl = (path = '/') => new URL(path || '/', SITE_URL).href;
