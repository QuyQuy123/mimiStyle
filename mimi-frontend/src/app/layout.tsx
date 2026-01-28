import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "MiMi - Marketplace Đồ Cho Mẹ và Bé",
  description: "Marketplace chuyên đồ cho mẹ và bé - Mua bán & cho thuê đồ dùng chất lượng, uy tín cho cộng đồng các bà mẹ Việt Nam",
  keywords: ["đồ cho bé", "mẹ và bé", "marketplace", "second hand", "cho thuê", "mua bán"],
  authors: [{ name: "MiMi Team" }],
  creator: "MiMi",
  publisher: "MiMi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: "MiMi - Marketplace Đồ Cho Mẹ và Bé",
    description: "Marketplace chuyên đồ cho mẹ và bé - Mua bán & cho thuê đồ dùng chất lượng",
    url: "/",
    siteName: "MiMi",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MiMi - Marketplace Đồ Cho Mẹ và Bé",
    description: "Marketplace chuyên đồ cho mẹ và bé - Mua bán & cho thuê đồ dùng chất lượng",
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
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-white font-sans antialiased">
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}