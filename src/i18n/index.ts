import { site } from '../config/site';
import { en, type Strings } from './en';

const dictionaries: Record<string, Strings> = { en };

/** Interface texts in the site's default language. */
export const t: Strings = dictionaries[site.lang] ?? en;
