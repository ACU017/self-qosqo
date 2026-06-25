import ChoosePackage from "@/components/sections/managed-it/ChoosePackage";
import Contact from "@/components/sections/managed-it/Contact";
import Faq from "@/components/sections/managed-it/Faq";
import Foryou from "@/components/sections/managed-it/Foryou";
import HeroManaged from "@/components/sections/managed-it/HeroManaged";
import Packages from "@/components/sections/managed-it/Packages";
import Partners from "@/components/sections/managed-it/Partners";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";


type Props = {
    params: Promise<{ locale: string; country: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - Managed IT Services",
    description: t("managedDescription"),
  };
}

export default async function ManagedIT({ params }: Props) {
    const { locale } = await params;
    return (
        <>
            <HeroManaged />
            <Foryou />
            <Packages />
            <ChoosePackage />
            <Partners />
            <Contact />
            <Faq />
        </>
    )
}