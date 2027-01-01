import { Link, useNavigate, useHydrated } from "@tanstack/react-router";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { LanguageProvider, useLanguage, type Language } from "@/lib/LanguageContext";
import { articlePaths, articlePhotos, photoAlts, photoCredits, trainingArticle } from "@/lib/training-article";
import logo from "@/assets/nana-logo.svg";
import coachingLogo from "@/assets/coaching-up-logo.png";
import { CurrentProjects } from "./CurrentProjects";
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
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const movePhoto = (step: number) => setPhotoIndex((current) => current === null ? null : (current + step + articlePhotos.length) % articlePhotos.length);
  const photoButton = (index: number, cover = false) => <button
    type="button" disabled={!hydrated} onClick={() => setPhotoIndex(index)}
    aria-label={en ? `Enlarge photo ${index + 1}` : `ფოტოს გადიდება ${index + 1}`}
    className={`block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-mint ${cover ? "mt-8" : ""}`}>
    <img src={articlePhotos[index]!.url} alt={photoAlts[language][index]} width={index === 6 ? 1080 : 1920} height={index === 6 ? 1080 : 1280}
      {...(cover ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} className="h-auto w-full rounded-2xl" />
  </button>;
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
        {photoButton(0, true)}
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
          <div className="mt-5 grid items-start gap-4 sm:grid-cols-2">{articlePhotos.slice(1).map((photo, index) => <div key={photo.asset_id}>{photoButton(index + 1)}</div>)}</div>
        </section>
        <section className="surface-card mt-8 p-6 md:p-8" aria-labelledby="corporate-training">
          <p className="eyebrow">{copy.ctaTitle}</p>
          <h2 id="corporate-training" className="heading-sm mt-3 text-ink">{copy.ctaHeading}</h2>
          <div className="mt-4 space-y-3 text-ink-soft leading-relaxed">{copy.ctaParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <Link to="/" hash="tr-corporate" search={{ lang: language }} className="cta-btn mt-6 inline-flex rounded-full bg-mint px-5 py-3 text-sm font-bold text-navy-deep">{copy.ctaButton} →</Link>
        </section>
        <div className="mt-8">
          <p className="text-sm font-semibold text-ink">{copy.photosLabel}</p>
          <ul className="mt-2 space-y-2 text-sm text-navy-soft">{photoCredits.map((url) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="break-all underline underline-offset-4">{url}</a></li>)}</ul>
        </div>
      </article>
    </main>
    <Dialog open={photoIndex !== null} onOpenChange={(open) => { if (!open) setPhotoIndex(null); }}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-5xl rounded-2xl p-3 sm:p-5 [&>button]:hidden"
        onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); movePhoto(1); } if (event.key === "ArrowLeft") { event.preventDefault(); movePhoto(-1); } }}>
        <DialogTitle className="sr-only">{en ? "Training photo gallery" : "ტრენინგის ფოტოგალერეა"}</DialogTitle>
        <DialogDescription className="sr-only">{en ? "Browse with the arrow buttons or arrow keys. Press Escape to close." : "ფოტოები დაათვალიერეთ ისრებით. დასახურად დააჭირეთ Escape-ს."}</DialogDescription>
        {photoIndex !== null && <img src={articlePhotos[photoIndex]!.url} alt={photoAlts[language][photoIndex]} className="max-h-[72dvh] w-full object-contain" />}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-ink">
          <button type="button" className="min-h-11 rounded-lg px-3 hover:bg-surface" onClick={() => movePhoto(-1)} aria-label={en ? "Previous photo" : "წინა ფოტო"}>←</button>
          <span aria-live="polite">{photoIndex !== null ? photoIndex + 1 : 0} / {articlePhotos.length}</span>
          <button type="button" className="min-h-11 rounded-lg px-3 hover:bg-surface" onClick={() => movePhoto(1)} aria-label={en ? "Next photo" : "შემდეგი ფოტო"}>→</button>
          <DialogClose className="min-h-11 rounded-lg px-3 hover:bg-surface">{en ? "Close gallery" : "გალერეის დახურვა"} ×</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  </div>;
}

export function TrainingNewsPreview() {
  const { language } = useLanguage();
  const [collaborationOpen, setCollaborationOpen] = useState(false);
  const hydrated = useHydrated();
  const en = language === "en";
  return <section className="section-y bg-surface" id="news" aria-labelledby="news-heading">
    {!collaborationOpen && <span id="current-projects" aria-hidden="true" />}
    <div className="container-x">
      <h2 id="news-heading" className="heading-sm text-ink">{en ? "News" : "სიახლეები"}</h2>
      <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-2">
        <div className="surface-card grid overflow-hidden sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="flex min-w-0 flex-col items-start p-5">
            <p className="text-xs font-semibold text-navy-soft">{en ? "Training news" : "ტრენინგების სიახლეები"}</p>
            <h3 className="mt-3 text-base font-bold leading-snug text-ink">{en ? "Project Management Fundamentals" : "პროექტის მართვის საფუძვლები"}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{en ? "The 24-hour training program for employees of the National Agency of Mineral Resources of Georgia has been successfully completed." : "მინერალური რესურსების ეროვნული სააგენტოს თანამშრომლებისთვის 24-საათიანი სასწავლო პროგრამა წარმატებით დასრულდა."}</p>
            <Link to={articlePaths[language]} className="cta-btn mt-5 inline-flex rounded-full bg-mint px-4 py-3 text-xs font-bold text-navy-deep">{en ? "Read article →" : "წაიკითხე სტატია →"}</Link>
          </div>
          <img src={articlePhotos[0]!.url} alt={photoAlts[language][0]} width="1920" height="1280" loading="lazy" className="h-auto w-full self-center object-contain" />
        </div>
        <div className="surface-card grid overflow-hidden sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="flex min-h-36 items-center justify-center bg-surface p-5">
            <div className="flex w-full flex-col items-center gap-4">
              <img src={logo} alt={en ? "Nana Lobjanidze" : "ნანა ლობჯანიძე"} width="160" height="90" loading="lazy" className="h-auto w-full max-w-40 object-contain" />
              <span aria-hidden="true" className="text-xl text-mint">×</span>
              <img src={coachingLogo} alt="Coaching-UP University Georgia" width="372" height="128" loading="lazy" className="h-auto w-full max-w-40 object-contain" />
            </div>
          </div>
          <div className="flex min-w-0 flex-col items-start justify-center p-5">
            <h3 className="text-base font-bold text-ink">Coaching-UP University Georgia</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{en ? "Independent project and process management: structuring educational program operations and establishing a sales department." : "პროექტებისა და პროცესების დამოუკიდებელი მართვა: სასწავლო პროგრამების ოპერაციული პროცესების სტრუქტურირება და გაყიდვების დეპარტამენტის შექმნა."}</p>
            <button type="button" disabled={!hydrated} onClick={() => setCollaborationOpen(true)} className="cta-btn mt-5 rounded-full bg-mint px-4 py-3 text-xs font-bold text-navy-deep">{en ? "View collaboration →" : "იხილეთ თანამშრომლობა →"}</button>
          </div>
        </div>
      </div>
    </div>
    <Dialog open={collaborationOpen} onOpenChange={setCollaborationOpen}>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-2xl p-3 sm:p-5 [&>button]:hidden">
        <DialogTitle>Coaching-UP University Georgia</DialogTitle>
        <DialogDescription>Independent Project &amp; Process Manager</DialogDescription>
        <div className="justify-self-end"><DialogClose className="min-h-11 rounded-lg px-3 text-sm font-semibold text-ink">{en ? "Close details ×" : "დახურე დეტალები ×"}</DialogClose></div>
        <div onClick={(event) => { if ((event.target as HTMLElement).closest('a[href="#contact"]')) setCollaborationOpen(false); }}>
          <CurrentProjects />
        </div>
      </DialogContent>
    </Dialog>
  </section>;
}