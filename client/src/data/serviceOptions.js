import { enterpriseServiceDetails } from './enterpriseServiceDetails';

export const serviceOptions = [
  'Femme de ménage à domicile',
  'Nettoyage de Vitres',
  'Nettoyage de Panneaux Solaires',
  'Canapés, Tapis et Moquettes',
  'Grand Ménage',
  'Nettoyage Fin de Chantier',
  'Traitement et Cristallisation des Sols',
  'Nettoyage de Bureaux et Locaux',
  ...enterpriseServiceDetails.map(({ title }) => title),
  'Services aux Entreprises (B2B)',
  'Nettoyage à Domicile (Maison / Villa)',
  'Autre prestation sur-mesure'
];
