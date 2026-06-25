import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Contact from "@/components/sections/home/Contact";
import HeroAU from "@/components/sections/about-us/HeroAU";
import Founders from "@/components/sections/about-us/Founders";
import Map from "@/components/sections/about-us/Map";
import HowWeWork from "@/components/sections/about-us/HowWeWork";
import Sponsors from "@/components/sections/about-us/Sponsors";

type Props = {
  params: Promise<{ locale: string; country: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - About Us",
    description: t("aboutUsDescription"),
  };
}

export default async function AboutUs({ params }: Props) {
  notFound();
}
