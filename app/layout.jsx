import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/lib/data";

export const metadata = {
  title: "Sneha Singh — Educator & EdTech Professional",
  description:
    "Portfolio of Sneha Singh: educator and EdTech professional with experience in online teaching, learning materials, student mentoring and AI content evaluation.",
  keywords: [
    "Sneha Singh",
    "Educator",
    "EdTech",
    "Online Teaching",
    "Academic Counselling",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
};

export const viewport = {
  themeColor: "#f7f8ff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
