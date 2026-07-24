import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
   return [
      {
         url: "https://aberdour-contracts-ltd.vercel.app",
         lastModified: new Date(),
         changeFrequency: "weekly",
         priority: 1,
      },
      {
         url: "https://aberdour-contracts-ltd.vercel.app/services",
         lastModified: new Date(),
         changeFrequency: "monthly",
         priority: 0.8,
      },
      {
         url: "https://aberdour-contracts-ltd.vercel.app/reviews",
         lastModified: new Date(),
         changeFrequency: "monthly",
         priority: 0.7,
      },
      {
         url: "https://aberdour-contracts-ltd.vercel.app/contact",
         lastModified: new Date(),
         changeFrequency: "monthly",
         priority: 0.6,
      }
   ];
}