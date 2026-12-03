import type { Lang } from '../utils';
import ar from './ar.json';
import de from './de.json';
import es from './es.json';
import fr from './fr.json';
import it from './it.json';
import ja from './ja.json';
import ko from './ko.json';
import nl from './nl.json';
import pl from './pl.json';
import pt_br from './pt-br.json';
import ru from './ru.json';
import sv from './sv.json';
import zh_tw from './zh-tw.json';

const catalogs: Partial<Record<Lang, Readonly<Record<string, string>>>> = {
  'ar': ar,
  'de': de,
  'es': es,
  'fr': fr,
  'it': it,
  'ja': ja,
  'ko': ko,
  'nl': nl,
  'pl': pl,
  'pt-br': pt_br,
  'ru': ru,
  'sv': sv,
  'zh-tw': zh_tw,
};

// These catalogs are used in Astro frontmatter during the static build.
export function siteTranslator(lang: Lang) {
  const catalog = catalogs[lang];
  return (en: string, zh = en): string => lang === 'zh-cn' ? zh : (catalog?.[en] ?? en);
}
