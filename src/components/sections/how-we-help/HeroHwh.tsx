"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./HeroHwh.module.css";
import hero from "@/assets/hero-hwh.webp";
import Button from "@/components/ui/Button";

export default function HeroHwh() {
  const t = useTranslations("HWH.Hero");

  return (
    <section className={styles.sectionContainer}>
      <Image
        src={hero}
        alt={t("bgAlt")}
        quality={100}
        priority
        className={styles.bcgImg}
      />
      <div className={styles.headerContainer}>
        <h1>{t("title")}</h1>
        <h2>{t("subtitle")}</h2>
      </div>
      <div className={styles.btnContainer}>
        <Button href={"#cases"} variant="primary" className={styles.btn}>
          {t("btnText")}
        </Button>
        <Button
          href={"#contact-section"}
          variant="tertiary"
          className={styles.btn}
        >
          {t("btnTextB")}
        </Button>
      </div>
    </section>
  );
}
