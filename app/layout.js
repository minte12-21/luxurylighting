import { Montserrat, Inter, Kaushan_Script, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";
import FloatingTelegram from "../components/FloatingTelegram";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-head", weight: ["700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const script = Kaushan_Script({ subsets: ["latin"], variable: "--font-script", weight: "400" });
// Amharic letters (only downloaded when Amharic text is shown)
const amharic = Noto_Sans_Ethiopic({ subsets: ["ethiopic"], variable: "--font-am", preload: false });

export const metadata = {
  metadataBase: new URL("https://luxuryelectrical.com"),
  title: {
    default: "Luxury Electrical | Premium Cables & Lighting in Addis Ababa",
    template: "%s | Luxury Electrical",
  },
  description:
    "Luxury Electrical is your trusted supplier of premium cables, switches, sockets, indoor & outdoor lighting, and heavy-duty equipment in Merkato, Addis Ababa, Ethiopia. Retail and bulk.",
  keywords: [
    "Electrical supplies Addis Ababa",
    "Cables Merkato",
    "Lighting Ethiopia",
    "Switches and sockets Addis Ababa",
    "Luxury Electrical",
    "Wholesale electrical Ethiopia",
    "LED lights Addis Ababa",
  ],
  authors: [{ name: "Luxury Electrical" }],
  creator: "Luxury Electrical",
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Luxury Electrical | Premium Electrical Supplies",
    description:
      "Premium cables, switches, sockets, and lighting in Merkato, Addis Ababa. Quality you can trust.",
    url: "https://luxuryelectrical.com",
    siteName: "Luxury Electrical",
    images: [{ url: "/images/hero.png", width: 1200, height: 630, alt: "Luxury Electrical Shop" }],
    locale: "en_ET",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} ${script.variable} ${amharic.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <FloatingTelegram />
      </body>
    </html>
  );
}