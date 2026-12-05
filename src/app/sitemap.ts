import type { MetadataRoute } from "next";
const base = "https://wapgudgys-enterprise.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/businesses", "/digital-services", "/learning-hub", "/wholesale", "/shop", "/partners", "/contact", "/legal"];
  return routes.map((route) => ({ url: base + route, lastModified: new Date(), changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.7 }));
}
