import Clients from "@/components/sections/home/Clients";
import Contact from "@/components/sections/home/Contact";
import HeroMain from "@/components/sections/home/HeroMain";
import Partners from "@/components/sections/home/Partners";
import Services from "@/components/sections/home/Services";
import Testimonials from "@/components/sections/home/Testimonials";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string; country: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetaData" });

  return {
    title: "QOSQO IT - IT Solutions & Projects",
    description: t("homeDescription"),
  };
}
export default async function Home({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <HeroMain />
      <Services />
      <Partners />
      <Testimonials />
      <Clients />
      <Contact />
    </>
  );
}
