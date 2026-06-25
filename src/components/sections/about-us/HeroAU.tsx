"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./HeroAU.module.css";
import hero from "@/assets/hero-about-us.webp";
import team from "@/assets/team.webp";
import hide from "@/assets/teamhide.png";
import Cards from "@/components/ui/Cards";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HeroAU() {
  const t = useTranslations("AboutUs.Hero");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <>
      <section className={styles.sectionContainer}>
        <Image src={hero} alt={t("bgAlt")} priority className={styles.bcgImg} />
        <div className={styles.headerContainer}>
          <h1>{t("title")}</h1>
          <h2>{t("subtitle")}</h2>
        </div>
        <div className={styles.floatingContent}>
          <motion.div
            className={styles.imgContainer}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, rotate: isMobile ? 2 : -2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
             <Image src={team} alt="" width={1600} height={900} /> 
             <span>
              <p>{t("heroImg")}</p>
            </span> 
          </motion.div>
          <div className={styles.cardsStack}>
            <motion.div
              className={styles.wrapperA}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0, rotate: isMobile ? -12 : 12 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Cards
                textBold="2020"
                textNormal={t("cardA")}
                className={styles.card}
                textBoldClassName={styles.textLeft}
                textNormalClassName={styles.textLeft}
                ellipseClassName={styles.eRight}
              />
            </motion.div>

            <motion.div
              className={styles.wrapperB}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0, rotate: isMobile ? 8 : -12 }}
              transition={{ delay: 0.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Cards
                textBold="22+"
                textNormal={t("cardB")}
                className={styles.card}
                ellipseClassName={styles.eLeft}
              />
            </motion.div>

            <motion.div
              className={styles.wrapperC}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0, rotate: isMobile ? -3 : 10 }}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Cards
                textBold="6+"
                textNormal={t("cardC")}
                className={styles.card}
                ellipseClassName={styles.eLeft}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <div className={styles.floatingWrapper} />
    </>
  );
}