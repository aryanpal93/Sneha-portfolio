import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/lib/data";

export const metadata = {
  title: "Sneha Singh — AI Data Annotator & LLM Evaluator",
  description:
    "Portfolio of Sneha Singh: Data Annotator, LLM Evaluator and AI/ML & Generative AI enthusiast with 4+ years across AI data annotation, EdTech, and digital marketing.",
  keywords: [
    "Sneha Singh",
    "AI Data Annotator",
    "LLM Evaluator",
    "Generative AI",
    "Data Labeling",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
};

export const viewport = {
  themeColor: "#080b14",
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
