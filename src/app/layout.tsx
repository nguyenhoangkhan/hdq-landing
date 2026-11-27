import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/content/site";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default:
      "HDQ Solution — Giải pháp công nghệ thông tin & Chuyển đổi số doanh nghiệp",
    template: "%s | HDQ Solution",
  },
  description:
    "Công Ty Cổ Phần HDQ Solution xây dựng phần mềm quản trị ERP, hệ thống phân phối DMS, nền tảng E.Commerce, quản lý kho WMS và ứng dụng tự động hóa AI Marketing.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title:
      "HDQ Solution — Giải pháp công nghệ thông tin & Chuyển đổi số doanh nghiệp",
    description:
      "Phần mềm quản trị ERP, hệ thống phân phối DMS, nền tảng E.Commerce, quản lý kho WMS và ứng dụng tự động hóa AI Marketing.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "HDQ Solution — Giải pháp công nghệ thông tin & Chuyển đổi số doanh nghiệp",
    description:
      "Phần mềm quản trị ERP, hệ thống phân phối DMS, nền tảng E.Commerce, quản lý kho WMS và ứng dụng tự động hóa AI Marketing.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.legalName,
  alternateName: SITE_CONFIG.name,
  url: SITE_CONFIG.domain,
  logo: `${SITE_CONFIG.domain}/logo.png`,
  telephone: "+84798089717",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Quận 7, TP. Hồ Chí Minh",
    addressCountry: "VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-brand-600 focus:text-white focus:font-semibold focus:shadow-lg"
        >
          Chuyển đến nội dung chính
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
