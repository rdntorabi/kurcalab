import { site } from '../config/site';
import { tr, type Strings } from './tr';

const dictionaries: Record<string, Strings> = { tr };

/** Sitenin varsayılan dilindeki arayüz metinleri. */
export const t: Strings = dictionaries[site.lang] ?? tr;
