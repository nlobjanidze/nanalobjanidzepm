import { useEffect } from "react";
import { useLanguage } from "./LanguageContext";

export const homepageMetadata = {
  ka: {
    title: "ნანა ლობჯანიძე | PMP® პროექტების მენეჯერი · ტრენერი · ქოუჩი",
    description: "PMP® სერტიფიცირებული პროექტების მენეჯერი, ტრენერი, მენტორი და ქოუჩი საქართველოში. პროექტების მართვა, კორპორაციული ტრენინგები, მენტორინგი და ქოუჩინგი.",
  },
  en: {
    title: "Nana Lobjanidze | PMP® Certified Project Manager · Trainer · Coach",
    description: "PMP®-certified project manager, trainer, mentor and coach in Georgia. Project management services, corporate training, professional mentoring and coaching.",
  },
} as const;

/** Updates browser-visible metadata when the visitor switches language.
 * Social crawlers generally do not run JavaScript; server-rendered metadata
 * remains Georgian until a locale-aware URL/server head is implemented.
 */
export function LocalizedMetadata() {
  const { language } = useLanguage();
  useEffect(() => {
    const copy = homepageMetadata[language];
    document.title = copy.title;
    const update = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };
    update('meta[name="description"]', copy.description);
    update('meta[property="og:title"]', copy.title);
    update('meta[property="og:description"]', copy.description);
    update('meta[name="twitter:title"]', copy.title);
    update('meta[name="twitter:description"]', copy.description);
  }, [language]);
  return null;
}
