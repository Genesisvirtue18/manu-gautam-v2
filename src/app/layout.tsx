import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { clinics, contactInfo } from "@/lib/contact-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://drmanugautam.com"),
  title: "Dr. Manu Gautam | Best Orthopedic Surgeon in Noida & Delhi",
  description:
    `Dr. Manu Gautam - 18+ years experience in Joint Replacement, Arthroscopy, Sports Injury & Spine Care. Consult at ${clinics[0].name}, ${clinics[0].area} and ${clinics[1].name}, ${clinics[1].area}. Call ${contactInfo.primaryPhone}.`,
  keywords: [
    "orthopedic surgeon ghaziabad",
    "knee replacement noida",
    "joint replacement surgeon",
    "arthroscopy surgery",
    "dr manu gautam",
    "best ortho doctor noida",
    "robotic knee replacement",
    "sports injury treatment",
  ],
  openGraph: {
    title: "Dr. Manu Gautam | Best Orthopedic Surgeon in Noida & Delhi",
    description:
      `18+ years of excellence in Joint Replacement, Arthroscopy, Sports Injury & Spine Care. Consult at ${clinics[0].name}, ${clinics[0].area} and ${clinics[1].name}, ${clinics[1].area}.`,
    type: "website",
    url: "https://drmanugautam.com",
    siteName: "Dr. Manu Gautam",
    images: [
      {
        url: "/doctor-hero.webp",
        width: 1200,
        height: 630,
        alt: "Dr. Manu Gautam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Manu Gautam | Best Orthopedic Surgeon in Noida & Delhi",
    description:
      `Consult at ${clinics[0].name}, ${clinics[0].area} and ${clinics[1].name}, ${clinics[1].area}.`,
    images: ["/doctor-hero.webp"],
  },
  icons: {
    icon: "/favicon.webp",
    shortcut: "/favicon.webp",
    apple: "/favicon.webp",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Physician",
      "@id": "https://drmanugautam.com/#physician",
      name: "Dr. Manu Gautam",
      url: "https://drmanugautam.com",
      image: "https://drmanugautam.com/doctor-hero.webp",
      telephone: "+91 9769761602",
      medicalSpecialty: "Orthopedic Surgery",
      sameAs: [
        contactInfo.socialLinks.facebook,
        contactInfo.socialLinks.youtube,
        contactInfo.socialLinks.instagram,
      ],
      availableAtOrFrom: [
        { "@id": "https://drmanugautam.com/#clinic-noida" },
        { "@id": "https://drmanugautam.com/#clinic-delhi" },
      ],
    },
    {
      "@type": "MedicalClinic",
      "@id": "https://drmanugautam.com/#clinic-noida",
      name: "Dr. Manu Gautam Clinic",
      image: "https://drmanugautam.com/doctor-hero.webp",
      telephone: "+91 9769761602",
      address: {
        "@type": "PostalAddress",
        streetAddress: "D-8, D Block, Sector 20",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201301",
        addressCountry: "IN",
      },
    },
    {
      "@type": "MedicalClinic",
      "@id": "https://drmanugautam.com/#clinic-delhi",
      name: "Dr. Manu Gautam Clinic",
      image: "https://drmanugautam.com/doctor-hero.webp",
      telephone: "+91 9769761602",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Metro Station, Dharamshila Rd, near Ashok Nagar",
        addressLocality: "Vasundhara Enclave, New Delhi",
        addressRegion: "Delhi",
        postalCode: "110096",
        addressCountry: "IN",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-slate-900 antialiased font-[family-name:var(--font-body)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        {children}
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
