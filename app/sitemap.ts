import { MetadataRoute } from "next";
import { getBlogPosts } from "./lib/posts";
import { metaData } from "./lib/config";

const BaseUrl = metaData.baseUrl.endsWith("/")
  ? metaData.baseUrl
  : `${metaData.baseUrl}/`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let notes = getBlogPosts().map((post) => ({
    url: `${BaseUrl}notes/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  let routes = ["", "custos", "homies", "projects", "notes"].map((route) => ({
    url: route ? `${BaseUrl}${route}` : BaseUrl.replace(/\/$/, ""),
    lastModified: new Date().toISOString().split("T")[0],
  }));

  return [...routes, ...notes];
}
