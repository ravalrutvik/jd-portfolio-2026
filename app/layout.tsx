import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jaydeep Dangodara - JD SIR (Rajput) | Mathematics, Statistics, Economics Teacher",
  description: "Experienced teacher with 5 years of expertise in Mathematics, Statistics, Economics, and B.A. subjects. Offering school teaching and private tuition classes.",
  keywords: [
    "teacher near me",
    "best teacher",
    "home tutor",
    "private tutor",
    "tuition teacher",
    "school teacher",
    "online tutor",
    "subject teacher",
    "coaching teacher",
    "mathematics teacher",
    "statistics teacher",
    "economics teacher",
  ],
  authors: [{ name: "Jaydeep Dangodara" }],
  creator: "Jaydeep Dangodara",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://jdsirrajput.com",
    title: "Jaydeep Dangodara - JD SIR (Rajput) | Teacher",
    description: "JD SIR (Rajput) — A trusted teacher with 5 years of experience in school teaching and private tuition, specializing in Maths, Stat, Eco, and B.A.",
    siteName: "JD SIR (Rajput)",
    images: [
      {
        url: "https://jdsirrajput.com/mypic.jpeg",
        width: 1200,
        height: 630,
        alt: "Jaydeep Dangodara - JD SIR (Rajput) | Mathematics, Statistics, Economics Teacher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaydeep Dangodara - JD SIR (Rajput) | Teacher",
    description: "JD SIR (Rajput) — A trusted teacher with 5 years of experience in school teaching and private tuition, specializing in Maths, Stat, Eco, and B.A.",
    images: ["https://jdsirrajput.com/mypic.jpeg"],
  },
  icons: {
    icon: [
      { url: "/mypic.jpeg", type: "image/jpeg", sizes: "any" },
    ],
    apple: [
      { url: "/mypic.jpeg", type: "image/jpeg", sizes: "180x180" },
    ],
    shortcut: "/mypic.jpeg",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://jdsirrajput.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/mypic.jpeg" type="image/jpeg" sizes="any" />
        <link rel="shortcut icon" href="/mypic.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/mypic.jpeg" sizes="180x180" />
        <meta property="og:image" content="https://jdsirrajput.com/mypic.jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Jaydeep Dangodara - JD SIR (Rajput) | Mathematics, Statistics, Economics Teacher" />
        <meta name="twitter:image" content="https://jdsirrajput.com/mypic.jpeg" />
        <script
        suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Jaydeep Dangodara",
              alternateName: "JD SIR (Rajput)",
              jobTitle: "Teacher",
              description: "Experienced teacher with 5 years of expertise in Mathematics, Statistics, Economics, and B.A. subjects.",
              telephone: "+918155099574",
              url: "https://jdsirrajput.com",
              image: "https://jdsirrajput.com/mypic.jpeg",
              knowsAbout: ["Mathematics", "Statistics", "Economics", "B.A."],
              hasOccupation: {
                "@type": "Occupation",
                name: "Teacher",
                occupationLocation: {
                  "@type": "City",
                  name: "India",
                },
              },
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
