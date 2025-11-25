import { getTranslation } from './index';
import { useLanguage } from './LanguageContext';
import { autoDict } from './dictionary'; // 👈 imported here

export function useTranslation() {
  const { locale } = useLanguage();

  function t(key: string) {
    return getTranslation(locale, key);
  }

  function auto(text: string) {
    if (!text) return '';
    if (locale !== 'zh') return text;
    return autoDict[text.trim()] || text;
  }

  return { t, auto, locale };
}
