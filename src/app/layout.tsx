import Footer from "@/components/layout/footer/Footer";
import { Header } from "@/components/layout/header";
import AnnouncementBanner from "@/components/ui/AnnouncementBanner";
import { LocationProvider } from "@/context/LocationContext";
import { getSingleContentful } from "@/lib/contentful/getContentful";
import { GlobalBanner } from "@/lib/contentful/types/GlobalBanner";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { getMenu } from "@/lib/getMenu";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter, Raleway } from "next/font/google";
import "./globals.css";

// FONTS
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

// Generate metadata
export async function generateMetadata(): Promise<Metadata> {
  const meta = await getSingleContentful<SeoMetadata>("seoMetadata");

  return {
    title: meta?.title || "Avery Trailers",
    description: meta?.description || "",
    icons: {
      icon: "/favicon-32x32.png", // path to your favicon
      apple: "/apple-touch-icon.png", // optional
      shortcut: "/favicon-16x16.png", // optional
    },
    openGraph: {
      title: meta?.title || "Avery Trailers",
      description: meta?.description || "",
      images: [{ url: meta?.ogImage || "" }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta?.title || "Avery Trailers",
      description: meta?.description || "",
      images: [meta?.ogImage || ""],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const banner = await getSingleContentful<GlobalBanner>("globalBanner");

  const navLinks = await getMenu(false); // shortMenu = false -> get the long menu for desktop
  const mobileNavLinks = await getMenu(true); // shortMenu = true -> get the short menu for mobile

  return (
    <html lang="en">
      <body
        className={`${raleway.variable} ${inter.variable} antialiased min-h-[100dvh] flex flex-col`}
      >
        <Header navLinks={navLinks} mobileNavLinks={mobileNavLinks} />
        <main className="flex-grow flex flex-1 flex-col">
          <LocationProvider>
            {/* <LocationInitializer /> */}
            {children}
          </LocationProvider>
        </main>
        <Footer />
        {/* Announcement Banner is NOT fixed */}
        {banner && (
          <AnnouncementBanner
            message={banner.message}
            linkUrl={banner.linkUrl}
            linkText={banner.linkText}
          />
        )}
        <SpeedInsights />
      </body>
    </html>
  );
}
