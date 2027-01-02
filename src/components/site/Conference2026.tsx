import { useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/lib/LanguageContext";
import { conference2026, conferencePhotos } from "@/lib/conference-2026";
import { Bullet } from "./Bullet";

const OFFICIAL_EVENT_URL = "https://pmige.org/ka/events/project-management-annual-conference-2026";
const VIDEO_URL = "https://www.youtube-nocookie.com/embed/ZPMWJhr_qdw";

export function Conference2026() {
  const { language } = useLanguage();
  const copy = conference2026[language];
  const en = language === "en";
  const hydrated = useHydrated();
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const activePhoto = photoIndex === null ? undefined : conferencePhotos[photoIndex];
  const movePhoto = (step: number) => setPhotoIndex((current) => current === null ? null : (current + step + conferencePhotos.length) % conferencePhotos.length);

  return (
    <article id="conference-2026" aria-labelledby="conference-2026-title" className="mt-12 overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-soft)]">
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" style={{ background: "var(--navy-deep)" }}>
        <div className="p-6 text-white md:p-10 lg:p-12">
          <span className="eyebrow" style={{ color: "var(--mint-bright)" }}>{copy.eyebrow}</span>
          <h3 id="conference-2026-title" className="heading-md mt-4 text-balance" style={{ color: "white" }}>{copy.title}</h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/85">{copy.overview}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {copy.details.map((item) => (
              <div key={item.label} className="border-t border-white/20 pt-3">
                <dt className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/60">{item.label}</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex items-center p-4 md:p-6 lg:p-8">
          <button
            type="button"
            disabled={!hydrated}
            onClick={() => setPhotoIndex(0)}
            aria-label={`${copy.enlarge} 1`}
            className="group block w-full overflow-hidden rounded-2xl bg-white/5 text-left focus-visible:outline-2 focus-visible:outline-mint"
          >
            <img
              src={conferencePhotos[0]!.url}
              alt={conferencePhotos[0]!.alt[language]}
              width="1920"
              height="1280"
              loading="lazy"
              className="aspect-[3/2] h-auto w-full rounded-2xl object-contain transition-opacity duration-300 group-hover:opacity-95"
            />
          </button>
        </div>
      </div>

      <div className="space-y-10 p-6 md:p-10 lg:p-12">
        <section aria-labelledby="conference-role-title">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="rounded-2xl p-6" style={{ background: "var(--mint-soft)" }}>
              <h4 id="conference-role-title" className="text-lg font-extrabold text-navy-deep">{copy.roleTitle}</h4>
              <p className="mt-3 font-semibold leading-relaxed text-navy-deep">{copy.role}</p>
            </div>
            <div>
              <ul className="grid gap-4">
                {copy.contributions.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-ink-soft"><Bullet /><span>{item}</span></li>
                ))}
              </ul>
              <p className="mt-5 border-l-2 pl-4 text-sm font-semibold leading-relaxed text-navy" style={{ borderColor: "var(--mint)" }}>{copy.collaborationNote}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="conference-video-title">
          <h4 id="conference-video-title" className="heading-sm text-ink">{copy.videoTitle}</h4>
          <div className="mt-5 aspect-video overflow-hidden rounded-2xl bg-navy-deep shadow-[var(--shadow-soft)]">
            <iframe
              src={VIDEO_URL}
              title={copy.videoTitle}
              loading="lazy"
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <section aria-labelledby="conference-gallery-title">
          <h4 id="conference-gallery-title" className="heading-sm text-ink">{copy.galleryTitle}</h4>
          <div className="mt-5 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {conferencePhotos.slice(1).map((photo, index) => (
              <button
                key={photo.url}
                type="button"
                disabled={!hydrated}
                onClick={() => setPhotoIndex(index + 1)}
                aria-label={`${copy.enlarge} ${index + 2}`}
                className="group overflow-hidden rounded-2xl border border-line bg-surface text-left focus-visible:outline-2 focus-visible:outline-mint"
              >
                <img
                  src={photo.url}
                  alt={photo.alt[language]}
                  width="1920"
                  height="1280"
                  loading="lazy"
                  className="aspect-[3/2] h-auto w-full object-contain transition-opacity duration-300 group-hover:opacity-90"
                />
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2" aria-label={copy.journeyTitle}>
          <div className="surface-card p-6">
            <h4 className="text-lg font-extrabold text-navy-deep">{copy.journeyTitle}</h4>
            <p className="mt-3 leading-relaxed text-ink-soft">{copy.journey}</p>
            <h5 className="mt-6 text-sm font-extrabold uppercase tracking-[0.14em] text-navy">{copy.prioritiesTitle}</h5>
            <ul className="mt-4 grid gap-3">
              {copy.priorities.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft"><Bullet /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="surface-card flex flex-col justify-between p-6">
            <div>
              <h4 className="text-lg font-extrabold text-navy-deep">{copy.perspectiveTitle}</h4>
              <blockquote className="mt-4 border-l-2 pl-4 text-lg font-semibold leading-relaxed text-navy-deep" style={{ borderColor: "var(--mint)" }}>{copy.perspective}</blockquote>
            </div>
            <p className="mt-6 leading-relaxed text-ink-soft">{copy.belief}</p>
          </div>
        </section>

        <div>
          <a href={OFFICIAL_EVENT_URL} target="_blank" rel="noopener noreferrer" className="cta-btn inline-flex rounded-full bg-mint px-6 py-3.5 text-sm font-bold text-navy-deep">
            {copy.officialLink}
          </a>
        </div>
      </div>

      <Dialog open={photoIndex !== null} onOpenChange={(open) => { if (!open) setPhotoIndex(null); }}>
        <DialogContent
          className="w-[calc(100%-2rem)] max-w-6xl rounded-2xl p-3 sm:p-5 [&>button]:hidden"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") { event.preventDefault(); movePhoto(1); }
            if (event.key === "ArrowLeft") { event.preventDefault(); movePhoto(-1); }
          }}
        >
          <DialogTitle className="sr-only">{copy.galleryDialogTitle}</DialogTitle>
          <DialogDescription className="sr-only">{copy.galleryDialogDescription}</DialogDescription>
          {activePhoto && <img src={activePhoto.url} alt={activePhoto.alt[language]} width="1920" height="1280" className="max-h-[72dvh] w-full object-contain" />}
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-ink">
            <button type="button" className="min-h-11 rounded-lg px-3 hover:bg-surface" onClick={() => movePhoto(-1)} aria-label={copy.previous}>←</button>
            <span aria-live="polite">{photoIndex !== null ? photoIndex + 1 : 0} / {conferencePhotos.length}</span>
            <button type="button" className="min-h-11 rounded-lg px-3 hover:bg-surface" onClick={() => movePhoto(1)} aria-label={copy.next}>→</button>
            <DialogClose className="min-h-11 rounded-lg px-3 hover:bg-surface">{copy.close} ×</DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </article>
  );
}
