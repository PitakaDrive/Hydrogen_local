import en from './en.json';
import zh from './zh.json';

export const dictionaries: Record<string, Record<string, string>> = {
  en,
  zh,
};

export function getTranslation(locale: string, key: string): string {
  const dict = dictionaries[locale] || dictionaries.en;
  return dict[key] ?? key;
}
