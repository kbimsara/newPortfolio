import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import JsonLd from "./components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://www.kavindubimsara.dev");
const siteUrl = rawSiteUrl.replace(/\/+$/, '');

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#090d12" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Kavindu Bimsara Portfolio",
  title: {
    default: "Kavindu Bimsara | DevOps Engineer & Software Engineer",
    template: "%s | Kavindu Bimsara",
  },
  description:
    "Portfolio of Kavindu Bimsara, Associate DevOps Engineer & Software Engineer. Specializing in Kubernetes, GCP & AWS cloud infrastructure, Terraform IaC, CI/CD pipelines, and Next.js full-stack development.",
  keywords: [
    "Kavindu Bimsara",
    "DevOps Engineer",
    "Software Engineer",
    "Cloud Engineer Sri Lanka",
    "Associate DevOps Engineer Behaviol",
    "Kubernetes",
    "Terraform IaC",
    "Google Cloud Platform GCP",
    "Amazon Web Services AWS",
    "Docker Containerization",
    "CI/CD Automation",
    "GitHub Actions",
    "Jenkins",
    "Next.js Developer",
    "TypeScript Full Stack",
    "FastAPI Python",
    "Prometheus Grafana",
    "SLTC Research University",
  ],
  authors: [{ name: "Kavindu Bimsara", url: siteUrl }],
  creator: "Kavindu Bimsara",
  publisher: "Kavindu Bimsara",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Kavindu Bimsara Portfolio",
    title: "Kavindu Bimsara | DevOps Engineer & Software Engineer",
    description:
      "Associate DevOps Engineer & Software Engineer specializing in GCP, AWS, Kubernetes, Terraform IaC, CI/CD automation, and modern full-stack web applications.",
    images: [
      {
        url: "/b&w.png",
        width: 1024,
        height: 1024,
        alt: "Kavindu Bimsara - DevOps Engineer & Software Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kavindu Bimsara | DevOps Engineer & Software Engineer",
    description:
      "Associate DevOps Engineer & Software Engineer specializing in GCP, AWS, Kubernetes, Terraform IaC, and full-stack Next.js applications.",
    images: ["/b&w.png"],
    creator: "@kbimsara",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  // Uncomment and add your Google Search Console verification code:
  // verification: {
  //   google: "your-google-verification-code",
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* DNS prefetch & preconnect for external origins */}
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
        <link rel="preconnect" href="https://github.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://linkedin.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
        <JsonLd />
      </head>
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} bg-background bg-grid-blueprint text-on-surface font-sans antialiased relative min-h-screen`}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
