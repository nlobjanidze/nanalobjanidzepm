import { describe, expect, test } from "bun:test";
import { articleHead, articlePaths, articlePhotos, photoAlts, trainingArticle } from "./training-article";

describe("one bilingual training article", () => {
  test("both versions retain matching complete structure and image descriptions", () => {
    for (const lang of ["ka", "en"]) {
      expect(trainingArticle[lang].paragraphs).toHaveLength(5);
      expect(trainingArticle[lang].highlights).toHaveLength(5);
      expect(trainingArticle[lang].ctaParagraphs).toHaveLength(2);
      expect(photoAlts[lang]).toHaveLength(articlePhotos.length);
    }
    expect(trainingArticle.en.paragraphs.join(" ")).not.toMatch(/[ა-ჰ]/);
  });
  test("each locale identifies itself and links the corresponding article", () => {
    for (const lang of ["ka", "en"]) {
      const head = articleHead(lang);
      const canonical = head.links.find((link) => link.rel === "canonical");
      expect(canonical.href).toBe("https://nanalobjanidzepm.lovable.app" + articlePaths[lang]);
      expect(head.meta.find((tag) => tag.property === "og:url").content).toBe(canonical.href);
      expect(head.meta.find((tag) => "title" in tag).title).toBe(trainingArticle[lang].title);
      expect(head.links.filter((link) => link.rel === "alternate" && ["ka", "en"].includes(link.hrefLang))).toHaveLength(2);
    }
  });
  test("both languages share the animated MP4 and retain the still fallback", () => {
    for (const lang of ["ka", "en"]) {
      const meta = articleHead(lang).meta;
      const video = meta.find((tag) => tag.property === "og:video").content;
      expect(video).toMatch(/^https:\/\/nanalobjanidzepm\.lovable\.app\/.+\.mp4$/);
      expect(meta.find((tag) => tag.property === "og:video:secure_url").content).toBe(video);
      expect(meta.find((tag) => tag.property === "og:video:type").content).toBe("video/mp4");
      expect(meta.find((tag) => tag.property === "og:image").content).toBe(meta.find((tag) => tag.name === "twitter:image").content);
    }
  });
});
