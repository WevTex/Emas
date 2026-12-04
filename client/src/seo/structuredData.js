import { createContext } from 'react';

export const StructuredDataContext = createContext(null);
export const serializeStructuredData = (item) => JSON.stringify(item).replace(/</g, '\\u003c');
