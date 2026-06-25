import Devices from "@/components/sections/certified-erasure/Devices";
import HeroCE from "@/components/sections/certified-erasure/HeroCE";
import Partners from "@/components/sections/certified-erasure/Partners";
import Services from "@/components/sections/certified-erasure/Services";
import Contact from "@/components/sections/certified-erasure/Contact";
import Faq from "@/components/sections/certified-erasure/Faq";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string; country: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - Certified Data Erasure & IT Disposal",
    description: t("certifiedDescription"),
  };
}

export default async function CertifiedErasure({ params }: Props) {
  const { locale } = await params;
  return (
    <>
      <HeroCE />
      <Devices />
      <Services />
      <Partners />
      <Contact />
      <Faq />
    </>
  );
}
