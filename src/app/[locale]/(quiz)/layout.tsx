import "bootstrap/dist/css/bootstrap.min.css";
import "../globals.css";
import { Russo_One, Lato } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages } from "next-intl/server";
import type { Metadata } from "next";
import React from "react";
import { getTranslations } from "next-intl/server";
import WebcareBanner from "@/components/layout/WebcareBanner";

type Props = {
  children: React.ReactNode;
  params: { locale: string } | Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - IT Health Check Test",
    description: t("testDescription"),
    robots: { index: false, follow: false },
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
          <main>{children}</main>
        </NextIntlClientProvider>
        <WebcareBanner />
      </body>
    </html>
  );
}
