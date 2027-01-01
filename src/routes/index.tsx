import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Certifications } from "@/components/site/Certifications";
import { Services } from "@/components/site/Services";
import { Trainings } from "@/components/site/Trainings";
import { Experience } from "@/components/site/Experience";
import { Projects } from "@/components/site/Projects";
import { LeadershipRecognition } from "@/components/site/LeadershipRecognition";
import { GlobalEngagement } from "@/components/site/GlobalEngagement";

import { Testimonials } from "@/components/site/Testimonials";
import { ContactForm } from "@/components/site/ContactForm";
import { SiteFooter } from "@/components/site/SiteFooter";
import { LanguageProvider } from "@/lib/LanguageContext";
import { LocalizedMetadata, homepageMetadata } from "@/lib/LocalizedMetadata";
import { TrainingNewsPreview } from "@/components/site/TrainingArticle";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: string } => typeof search["lang"] === "string" ? { lang: search["lang"] } : {},
  loaderDeps: ({ search }) => ({ language: search.lang === "en" ? "en" as const : "ka" as const }),
  loader: ({ deps }) => ({ language: deps.language }),
  component: Index,
  head: ({ loaderData }) => ({
    meta: [
      { title: homepageMetadata[loaderData?.language ?? "ka"].title },
      { name: "description", content: homepageMetadata[loaderData?.language ?? "ka"].description },
      { property: "og:title", content: homepageMetadata[loaderData?.language ?? "ka"].title },
      { property: "og:description", content: homepageMetadata[loaderData?.language ?? "ka"].description },
      { name: "twitter:title", content: homepageMetadata[loaderData?.language ?? "ka"].title },
      { name: "twitter:description", content: homepageMetadata[loaderData?.language ?? "ka"].description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nanalobjanidze.ge/" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://nanalobjanidze.ge/" }],
  }),
});

function Index() {
  return (
    <LanguageProvider>
    <LocalizedMetadata />
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav lightBackground />
      <main>
        <Hero />
        <TrainingNewsPreview />
        <About />
        <Services />
        <Trainings />
        <Experience />
        <Projects />
        <LeadershipRecognition />
        <GlobalEngagement />

        <Certifications />
        <Testimonials />
        <ContactForm />
      </main>
      <SiteFooter />
    </div>
    </LanguageProvider>
  );
}
