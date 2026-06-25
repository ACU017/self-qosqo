import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import HeroSI from "@/components/sections/systems-and-infrastructures/HeroSI";
import Needs from "@/components/sections/systems-and-infrastructures/Needs";
import Services from "@/components/sections/systems-and-infrastructures/Services";
import Partners from "@/components/sections/systems-and-infrastructures/Partners";
import Contact from "@/components/sections/systems-and-infrastructures/Contact";
import Faq from "@/components/sections/systems-and-infrastructures/Faq";
import Solutions from "@/components/sections/systems-and-infrastructures/Solutions";
import Sponsors from "@/components/sections/systems-and-infrastructures/Sponsors";

type Props = {
  params: Promise<{ locale: string; country: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - Systems and Infrastructures",
    description: t("sys&InDescription"),
  };
}

export default async function Systems({ params }: Props) {
  const { locale } = await params;
  return (
    <>
    <HeroSI/>
    <Sponsors />
    <Needs />
    <Services />
    <Partners />
    <Solutions />
    <Contact />
    <Faq />
    </>
  );
}
