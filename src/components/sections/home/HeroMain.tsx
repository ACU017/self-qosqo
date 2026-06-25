"use client";

import { useTranslations } from "next-intl";
import Cards from "../../ui/Cards";
import Image from "next/image";
import styles from "./HeroMain.module.css";
import hero from "@/assets/hero.webp";
import { motion } from "framer-motion";
import { UnderlineArrow } from "@/components/ui/UnderlineArrow";

export default function HeroMain() {
  const t = useTranslations("Home.Hero");

  return (
    <section className={styles.sectionContainer}>
      <Image src={hero} alt={t("bgAlt")} priority className={styles.bcgImg} />
      <div className={styles.headerContainer}>
        <h1>{t("title")}</h1>
        <div className={styles.headerRow}>
          <h2 className={styles.highlight}>{t("partner")}</h2>
          <div className={styles.animationContainer}>
            <h2 className={styles.normal}>{t("subtitle")}</h2>
            <UnderlineArrow className={styles.absoluteArrow} />
          </div>
        </div>
      </div>
      <div className={styles.cardContainer}>
        {/* CARD 1*/}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Cards
            text={t.rich("cardHT", {
              pa: (chunks) => <span className={styles.bold}>{chunks}</span>,
            })}
            btnText={t("cardbtnHT")}
            bntVariant={"primary"}
            href="/health-check"
          />
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 25, rotate: 3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <Cards
            text={t.rich("cardMIT", {
              pa: (chunks) => <span className={styles.bold}>{chunks}</span>,
            })}
            btnText={t("cardbtnMIT")}
            bntVariant={"secondary"}
            href="/managed-it"
          />
        </motion.div>
      </div>
    </section>
  );
}
