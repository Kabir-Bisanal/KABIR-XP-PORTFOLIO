import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kabirbisanal.com"),

  alternates: {
    canonical: "/",
  },

  applicationName: "Kabir XP Portfolio",

  title: {
    default: "Kabir Bisanal | Software Developer",
    template: "%s | Kabir Bisanal",
  },

  description:
    "The professional portfolio of Kabir Bisanal, a Computer Science undergraduate specializing in Data/ML and Full-Stack Development (Python, SQL, C#, TypeScript, Next.js, PostgreSQL, ASP.NET MVC).",

  keywords: [
    "Kabir Bisanal",
    "Software Developer",
    "Full-Stack Developer",
    "Data Science",
    "Machine Learning",
    "Python Developer",
    "TypeScript",
    "Next.js Portfolio",
    "Windows XP Portfolio",
    "C#",
    "SQL",
  ],

  authors: [
    {
      name: "Kabir Bisanal",
    },
  ],

  creator: "Kabir Bisanal",
  publisher: "Kabir Bisanal",

  category: "Technology",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Kabir Bisanal | Software Developer",
    description:
      "Explore my software-development projects, technical skills, education, résumé and internship experience through an interactive Windows XP-inspired portfolio.",
    type: "website",
    siteName: "Kabir XP Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kabir Bisanal | Software Developer",
    description:
      "An interactive Windows XP-inspired software-development portfolio.",
  },
};
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://kabirbisanal.com",
  mainEntity: {
    "@type": "Person",
    name: "Kabir Bisanal",
    url: "https://kabirbisanal.com",
    email: "mailto:kabirbisanal01@gmail.com",
    description:
      "Software developer and Computer Science undergraduate specializing in Data/ML and Full-Stack Development.",
    sameAs: [
      "https://github.com/Kabir-Bisanal",
      "https://www.linkedin.com/in/kabir-bisanal-638ba7276/",
    ],
    knowsAbout: [
      "Software Development",
      "Python",
      "SQL",
      "C#",
      "TypeScript",
      "Next.js",
      "React",
      "PostgreSQL",
      "Supabase",
      "ASP.NET MVC",
      "Data Science",
      "Machine Learning",
      "XGBoost",
      "Docker",
      "Playwright",
    ],
  },
};

// Free stand-in for Franklin Gothic, which XP used for large headings.
// Only used when Franklin Gothic itself isn't installed (non-Windows devices).
const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["500", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-libre-franklin",
});

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={libreFranklin.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
