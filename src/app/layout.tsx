import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Zirkon Superspeciality Dental Clinic | Best Dentist in Surat",
  description: "Dr. Ankur Prajapati - Certified Implantologist with 10+ years experience. Advanced dental implants, prosthodontics, and full mouth rehabilitation in Pal Adajan, Surat. Book appointment: +91 7016616455",
  keywords: ["Best Dentist in Surat", "Dental Implants Surat", "Dr. Ankur Prajapati", "Zirkon Dental Clinic", "Teeth Whitening", "Root Canal Surat"],
  authors: [{ name: "Dr. Ankur Prajapati" }],
  creator: "Zirkon Superspeciality Dental Clinic",
  publisher: "Zirkon Superspeciality Dental Clinic",
  metadataBase: new URL('https://zirkondental.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://zirkondental.com",
    title: "Zirkon Superspeciality Dental Clinic | Best Dentist in Surat",
    description: "Certified Implantologist Dr. Ankur Prajapati with 10+ years experience. Advanced dental care in Pal Adajan, Surat.",
    siteName: "Zirkon Superspeciality Dental Clinic",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zirkon Superspeciality Dental Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zirkon Superspeciality Dental Clinic",
    description: "Advanced Dental Care in Surat by Dr. Ankur Prajapati",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
