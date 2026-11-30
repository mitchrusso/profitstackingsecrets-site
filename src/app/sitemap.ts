import type { MetadataRoute } from "next";
import { resourceArticles } from "@/lib/articles";
import { offerCategories, partnerOffers } from "@/lib/offers";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdatedAt = new Date("2026-11-29T00:00:00-05:00");
  const staticRoutes = [
    "",
    "/about",
    "/accessibility-statement",
    "/amazon-disclosure",
    "/book",
    "/calculator",
    "/categories",
    "/contact",
    "/cookie-policy",
    "/editorial-policy",
    "/faq",
    "/offers",
    "/privacy-policy",
    "/profit-stack-builder",
    "/review-methodology",
    "/resources",
    "/safety-disclaimer",
    "/submit",
    "/terms-and-conditions",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route || "/"),
      lastModified: siteUpdatedAt,
      changeFrequency: route === "/resources" ? ("daily" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...offerCategories.map((category) => ({
      url: absoluteUrl(`/categories/${category.slug}`),
      lastModified: siteUpdatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...resourceArticles.map((article) => ({
      url: absoluteUrl(`/resources/${article.slug}`),
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.82,
    })),
    ...partnerOffers.map((offer) => ({
      url: absoluteUrl(`/offers/${offer.slug}`),
      lastModified: siteUpdatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
