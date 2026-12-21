import { Link, useNavigate, useHydrated } from "@tanstack/react-router";
import { LanguageProvider, useLanguage, type Language } from "@/lib/LanguageContext";
import { articlePaths, articlePhotos, photoAlts, photoCredits, trainingArticle } from "@/lib/training-article";
import logo from "@/assets/nana-logo.svg";
import { Bullet } from "./Bullet";

export function TrainingArticle({ language }: { language: Language }) {
  const navigate = useNavigate();
  return <LanguageProvider initialLanguage={language} onLanguageChange={(next) => { void navigate({ to: articlePaths[next] }); }}>
    <ArticleContent />
  </LanguageProvider>;
}

function ArticleContent() {
  const { language, setLanguage } = useLanguage();
  const hydrated = useHydrated();
  const copy = trainingArticle[language];
  const en = language === "en";
  return <div className="min-h-screen bg-background text-foreground" lang={language}>
    <header className="border-b border-line bg-white">
      <div className="container-x flex items-center justify-between gap-4 py-3">
        <Link to="/" className="shrink-0" aria-label={en ? "Nana Lobjanidze - Home" : "ნანა ლობჯანიძე - მთავარი"}>
          <img src={logo} alt={en ? "Nana Lobjanidze" : "ნანა ლობჯანიძე"} width="160" height="90" className="h-20 w-auto" />
        </Link>
        <nav aria-label={en ? "Language" : "ენა"} className="flex items-center gap-2 text-xs font-bold">
          <button type="button" disabled={!hydrated} aria-pressed={language === "ka"} onClick={() => setLanguage("ka")} className="rounded-md px-3 py-2 text-ink hover:bg-surface">🇬🇪 KA</button>
          <span aria-hidden className="text-ink-soft/30">|</span>
          <button type="button" disabled={!hydrated} aria-pressed={language === "en"} onClick={() => setLanguage("en")} className="rounded-md px-3 py-2 text-ink hover:bg-surface">🇬🇧 EN</button>
        </nav>
      </div>
    </header>
    <main className="container-x section-y">
      <article className="mx-auto max-w-5xl">
        <Link to="/" className="text-sm font-semibold text-navy-soft">{en ? "← Back to home" : "← მთავარ გვერდზე დაბრუნება"}</Link>
        <div className="mt-8"><p className="eyebrow">{en ? "Corporate Training" : "კორპორატიული ტრენინგი"}</p></div>
        <h1 className="heading-lg mt-4 text-balance text-ink">{copy.title}</h1>
        <img src={articlePhotos[0]!.url} alt={photoAlts[language][0]} width="1920" height="1280" fetchPriority="high" className="mt-8 w-full h-auto rounded-2xl" />
        <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-soft">
          {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p><strong className="font-semibold text-ink">{copy.trainer}</strong></p>
        </div>
        <section className="surface-card mt-8 p-6 md:p-8" aria-labelledby="training-highlights">
          <h2 id="training-highlights" className="heading-sm text-ink">{copy.highlightsTitle}</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">{copy.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-ink-soft"><Bullet /><span>{highlight}</span></li>)}</ul>
        </section>
        <section className="mt-8" aria-labelledby="training-photos">
          <h2 id="training-photos" className="heading-sm text-ink">{copy.creditsTitle}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">{articlePhotos.slice(1).map((photo, index) => <img key={photo.asset_id} src={photo.url} alt={photoAlts[language][index + 1]} width={index === 5 ? 1080 : 1920} height={index === 5 ? 1080 : 1280} loading="lazy" className="h-auto w-full rounded-2xl" />)}</div>
          <p className="mt-5 text-sm font-semibold text-ink">{copy.photosLabel}</p>
          <ul className="mt-2 space-y-2 text-sm text-navy-soft">{photoCredits.map((url) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="break-all underline underline-offset-4">{url}</a></li>)}</ul>
        </section>
        <section className="surface-card mt-8 p-6 md:p-8" aria-labelledby="corporate-training">
          <p className="eyebrow">{copy.ctaTitle}</p>
          <h2 id="corporate-training" className="heading-sm mt-3 text-ink">{copy.ctaHeading}</h2>
          <div className="mt-4 space-y-3 text-ink-soft leading-relaxed">{copy.ctaParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <Link to="/" hash="tr-corporate" search={{ lang: language }} className="cta-btn mt-6 inline-flex rounded-full bg-mint px-5 py-3 text-sm font-bold text-navy-deep">{copy.ctaButton} →</Link>
        </section>
      </article>
    </main>
  </div>;
}

export function TrainingNewsPreview() {
  const { language } = useLanguage();
  const copy = trainingArticle[language];
  return <section className="section-y bg-surface" id="news">
    <div className="container-x">
      <p className="eyebrow">{language === "en" ? "News" : "სიახლეები"}</p>
      <div className="surface-card mt-5 grid overflow-hidden md:grid-cols-2">
        <img src={articlePhotos[0]!.url} alt={photoAlts[language][0]} width="1920" height="1280" loading="lazy" className="h-auto w-full self-center" />
        <div className="p-6 md:p-8">
          <h2 className="heading-sm text-ink">{copy.title}</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">{copy.paragraphs[0]}</p>
          <Link to={articlePaths[language]} className="cta-btn mt-6 inline-flex rounded-full bg-mint px-5 py-3 text-sm font-bold text-navy-deep">{language === "en" ? "Read article →" : "წაიკითხე სტატია →"}</Link>
        </div>
      </div>
    </div>
  </section>;
}