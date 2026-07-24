import "@/styles/globals.css"
import "@/styles/site.css"
import type { Metadata } from "next";
import { QuicksandFont } from "./fonts";
import { Toaster } from "sonner";
import { ModalProvider } from "@/components/Modal/ModalContext";
import { websiteConfig } from "@/config/websiteConfig";

const siteUrl = "https://aberdour-contracts-ltd.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aberdour Contracts Ltd | Roofing Contractors Glasgow & Lanarkshire",
    template: "%s | Aberdour Contracts Ltd",
  },
  description: "Professional roofing contractors based in Blantyre, serving Glasgow and Lanarkshire. Specialists in new roofs, roof repairs, flat roofing, fascias, soffits, guttering, leadwork, storm damage repairs and roofline services. Free quotes available.",
  applicationName: "Aberdour Contracts Ltd",
  keywords: [
    "Aberdour Contracts Ltd",
    "Roofing Contractors Glasgow",
    "Roofers Glasgow",
    "Roofing Blantyre",
    "Roof Repairs Glasgow",
    "New Roof Glasgow",
    "Slate Roofing",
    "Tile Roofing",
    "Flat Roofing",
    "Emergency Roof Repairs",
    "Storm Damage Roof Repairs",
    "Roofline Services",
    "Fascias and Soffits",
    "Guttering",
    "Leadwork",
    "Roof Windows",
    "Industrial Roofing",
    "Residential Roofing",
    "Commercial Roofing",
    "Lanarkshire Roofers",
    "Blantyre Roofing",
    "Local Roofing Company",
    "Roof Replacement",
    "Roof Maintenance",
  ],
  authors: [
    {
      name: "Aberdour Contracts Ltd",
      url: siteUrl,
    },
  ],
  creator: "Aberdour Contracts Ltd",
  publisher: "Aberdour Contracts Ltd",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Aberdour Contracts Ltd",
    title: "Aberdour Contracts Ltd | Professional Roofing Contractors in Glasgow",
    description: "Trusted roofing specialists providing roof repairs, new roofs, guttering, fascias, soffits, flat roofing and emergency roofing services throughout Glasgow and Lanarkshire.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aberdour Contracts Ltd",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aberdour Contracts Ltd | Roofing Contractors Glasgow & Lanarkshire",
    description: "Professional roofing services including roof repairs, new roofs, guttering, fascias, soffits and emergency roofing throughout Glasgow and Lanarkshire.",
    images: ["/assets/gallery-image-1.jpg"],
  },
  category: "Roofing Contractor",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={QuicksandFont.className}>
      <body>
        <ModalProvider>
          <Toaster richColors position="top-center" />
          {children}
        </ModalProvider>
      </body>
    </html>
  );
}
