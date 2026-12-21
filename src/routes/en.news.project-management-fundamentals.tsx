import { createFileRoute } from "@tanstack/react-router";
import { TrainingArticle } from "@/components/site/TrainingArticle";
import { articleHead } from "@/lib/training-article";

export const Route = createFileRoute("/en/news/project-management-fundamentals")({
  head: () => articleHead("en"),
  component: ArticlePage,
});

function ArticlePage() {
  return <TrainingArticle language="en" />;
}