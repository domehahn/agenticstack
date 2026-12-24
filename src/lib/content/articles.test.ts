import { describe, expect, it } from "vitest";

import {
  compareArticles,
  getAllArticles,
  getAllTags,
  getArticleBySlug,
} from "@/lib/content/articles";
import { slugify } from "@/lib/utils/slug";

describe("getAllArticles", () => {
  it("never includes draft articles, including the authoring template", () => {
    const articles = getAllArticles();
    expect(articles.every((a) => !a.draft)).toBe(true);
    expect(articles.some((a) => a.slug === "_template")).toBe(false);
  });

  it("is sorted by date, newest first", () => {
    const articles = getAllArticles();
    for (let i = 1; i < articles.length; i++) {
      expect(articles[i - 1].date >= articles[i].date).toBe(true);
    }
  });
});

describe("compareArticles", () => {
  const series = (order: number) => ({ slug: "s", title: "S", order });

  it("puts newer articles first", () => {
    const older = { date: "2026-12-01", title: "A" };
    const newer = { date: "2026-12-24", title: "B" };
    expect([older, newer].sort(compareArticles)[0]).toBe(newer);
  });

  it("orders same-day parts of a series by their series order", () => {
    const part4 = { date: "2026-12-24", title: "A", series: series(4) };
    const part1 = { date: "2026-12-24", title: "Z", series: series(1) };
    expect([part4, part1].sort(compareArticles)).toEqual([part1, part4]);
  });

  it("orders other same-day articles by title", () => {
    const b = { date: "2026-12-24", title: "Beta" };
    const a = { date: "2026-12-24", title: "Alpha" };
    expect([b, a].sort(compareArticles)).toEqual([a, b]);
  });
});

describe("getArticleBySlug", () => {
  it("returns undefined for a draft slug", () => {
    expect(getArticleBySlug("_template")).toBeUndefined();
  });

  it("returns undefined for a nonexistent slug", () => {
    expect(getArticleBySlug("does-not-exist")).toBeUndefined();
  });

  it("resolves a published article with derived fields", () => {
    const published = getAllArticles();
    if (published.length > 0) {
      const article = getArticleBySlug(published[0].slug);
      expect(article).toBeDefined();
      expect(article?.readingTime).toMatch(/read/);
      expect(article?.topics.length).toBeGreaterThan(0);
    }
  });
});

describe("getAllTags", () => {
  it("gives every tag a slug consistent with slugify()", () => {
    for (const { tag, slug } of getAllTags()) {
      expect(slug).toBe(slugify(tag));
    }
  });
});
