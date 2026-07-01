import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { config } from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: config.siteTitle,
    template: `%s | André Roza`,
  },
  description: config.siteDescription,
  keywords: [
    "André Roza",
    "Engenharia de Software",
    "Desenvolvimento Full Stack",
    "TypeScript",
    "Next.js",
    "React",
    "QA",
    "Banco de Dados",
    "Estágio",
    "UNISA",
    "São Paulo",
  ],
  authors: [{ name: "André Roza", url: config.github }],
  creator: "André Roza",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: config.siteUrl,
    title: config.siteTitle,
    description: config.siteDescription,
    siteName: "André Roza — Portfólio",
    images: [
      {
        url: `${config.siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "André Roza — Estudante de Engenharia de Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: config.siteTitle,
    description: config.siteDescription,
    images: [`${config.siteUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  metadataBase: new URL(config.siteUrl),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "André Roza",
  url: config.siteUrl,
  sameAs: [config.github, config.linkedin],
  jobTitle: "Estudante de Engenharia de Software",
  worksFor: {
    "@type": "EducationalOrganization",
    name: "UNISA — Universidade Santo Amaro",
  },
  address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="canonical" href={config.siteUrl} />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-[#050816] text-[#F8FAFC]`}>
        {children}
      </body>
    </html>
  );
}
