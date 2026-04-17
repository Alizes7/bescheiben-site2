import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://bescheibenagency.com.br"),
  title: {
    default: "Bescheiben Digital Agency | Marketing B2B de Alta Performance",
    template: "%s | Bescheiben Digital Agency",
  },
  description:
    "Agência de marketing digital especializada em B2B. Transformamos empresas complexas em marcas de autoridade com estratégias que geram resultados reais — leads qualificados, autoridade de marca e crescimento sustentável.",
  keywords: [
    "agência de marketing B2B",
    "marketing digital B2B",
    "geração de leads B2B",
    "branding corporativo",
    "SEO para empresas",
    "inbound marketing",
    "marketing de conteúdo B2B",
  ],
  authors: [{ name: "Bescheiben Digital Agency" }],
  creator: "Bescheiben Digital Agency",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://bescheibenagency.com.br",
    title: "Bescheiben Digital Agency | Marketing B2B de Alta Performance",
    description:
      "Transformamos empresas B2B em marcas de autoridade. Estratégias digitais que geram leads qualificados e crescimento real.",
    siteName: "Bescheiben Digital Agency",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bescheiben Digital Agency — Marketing B2B Premium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bescheiben Digital Agency | Marketing B2B",
    description: "Marketing digital B2B de alta performance. Resultados reais.",
    images: ["/og-image.jpg"],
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
  alternates: {
    canonical: "https://bescheibenagency.com.br",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Bescheiben Digital Agency",
              url: "https://bescheibenagency.com.br",
              logo: "https://bescheibenagency.com.br/logo.svg",
              description:
                "Agência de marketing digital B2B especializada em geração de leads, branding e crescimento sustentável.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "BR",
                addressRegion: "São Paulo",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                email: "contato@bescheibenagency.com.br",
              },
              sameAs: [
                "https://www.linkedin.com/company/bescheiben",
                "https://www.instagram.com/bescheiben",
              ],
            }),
          }}
        />
      </head>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "#0F172A",
              border: "1px solid rgba(30,136,229,0.2)",
              color: "#E2E8F0",
            },
          }}
        />
      </body>
    </html>
  );
}
