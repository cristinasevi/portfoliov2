import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata = {
    metadataBase: new URL("https://cristinasevi.com"),

    title: "cris' portfolio",
    description:
      "Full Stack Developer based in Zaragoza, Spain. Building web applications across design, frontend and backend development.",

    alternates: {
      canonical: "/",
    },

    openGraph: {
      title: "cris' portfolio",
      description:
        "Personal portfolio showcasing my projects, experience and work in full-stack development, web applications and energy monitoring systems.",
      url: "https://cristinasevi.com",
      siteName: "cristinasevi",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Cris — Full Stack Developer",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: "cris' portfolio",
      description:
        "Full Stack Developer exploring the intersection of design and development, building web applications and SCADA systems.",
      images: ["/og-image.png"],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
