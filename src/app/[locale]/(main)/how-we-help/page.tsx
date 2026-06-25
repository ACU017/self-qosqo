import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import HeroHwh from "@/components/sections/how-we-help/HeroHwh";
import Vendors from "@/components/sections/how-we-help/Vendors";
import Contact from "@/components/sections/home/Contact";
import Solutions from "@/components/sections/how-we-help/Solutions";
import Cases from "@/components/sections/how-we-help/Cases";

type Props = {
  params: Promise<{ locale: string; country: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - How We Help Businesses",
    description: t("howWeHelpDescription"),
  };
}

export default async function HowWeHelp({ params }: Props) {
  const { locale } = await params;
  return (
    <>
      <HeroHwh />
      <Vendors />
      <Cases />
      <Solutions />
      <Contact />
    </>
  );
}
