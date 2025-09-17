/** @type {import('next-sitemap').IConfig} */

const isProd = process.env.VERCEL_ENV === "production";

const config = {
  siteUrl: isProd ? process.env.PRODUCTION_HOSTNAME : process.env.DEV_HOSTNAME,
  generateRobotsTxt: true,
  changefreq: "weekly",
  exclude: ["/api/*"],
  robotsTxtOptions: {
    policies: isProd
      ? [{ userAgent: "*", allow: "/" }]
      : [{ userAgent: "*", disallow: "/" }], // block preview
  },
};

export default config;
