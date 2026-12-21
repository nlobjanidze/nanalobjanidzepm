import { createFileRoute } from "@tanstack/react-router";
import { TrainingArticle } from "@/components/site/TrainingArticle";
import { articleHead } from "@/lib/training-article";

export const Route = createFileRoute("/news/project-management-fundamentals")({
  head: () => articleHead("ka"),
  component: ArticlePage,
});

function ArticlePage() {
  return <TrainingArticle language="ka" />;
}