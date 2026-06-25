import "bootstrap/dist/css/bootstrap.min.css";
import "../globals.css";
import { Russo_One, Lato } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages } from "next-intl/server";
import type { Metadata } from "next";
import React from "react";
import AppNavbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getTranslations } from "next-intl/server";
import WebcareBanner from "@/components/layout/WebcareBanner";

type Props = {
  children: React.ReactNode;
  params: { locale: string } | Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "MetaData" });

  const baseUrl = "https://qosqoit.com";

  return {
    title: "QOSQO IT - Solutions & Projects",
    description: t("description"),
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        en: `${baseUrl}/en`,
        es: `${baseUrl}/es`,
        de: `${baseUrl}/de`,

        "x-default": `${baseUrl}/en`,
      },
    },
    openGraph: {
      title: "QOSQO IT - Solutions & Projects",
      description: t("description"),
      url: `${baseUrl}/${locale}`,
      siteName: "QOSQO IT",
      locale: locale,
      type: "website",
      images: [
        {
          url: `${baseUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: "QOSQO IT",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "QOSQO IT - Solutions & Projects",
      description: t("description"),
      images: [`${baseUrl}/og-image.jpg`],
    },
  };
}
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

const russo = Russo_One({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-russo",
});

const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

export default async function LocaleLayout({ children, params }: Props) {
  const resolvedParams = await params;
  const { locale } = resolvedParams;

  const messages = await getMessages({ locale });

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${russo.variable} ${lato.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AppNavbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <WebcareBanner />
      </body>
    </html>
  );
}
