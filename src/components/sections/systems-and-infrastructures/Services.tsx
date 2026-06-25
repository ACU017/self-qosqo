"use client";

import { useTranslations } from "next-intl";
import styles from "./Services.module.css";
import SmallCard from "../../ui/SmallCard";
import { Network, Cctv, Wifi, Server } from "lucide-react";
import devices from "@/assets/servers-dd.webp";
import devicesMobile from "@/assets/servers-d.webp";
import Marquee from "../../ui/Marquee";
import Image from "next/image";
export default function Services() {
  const t = useTranslations("Systems&In.Services");
  const m = useTranslations("Marquee");
  const words = m.raw("items");

  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerContainer}>
        <h2>{t("title")}</h2>
        <h3>{t("text")}</h3>
      </div>
      <div className={styles.clientsContainer}>
        <SmallCard
          className={styles.purple}
          title={t("cardA")}
          text={t("textA")}
          icon={<Network size={26} />}
          variant="featured"
          image={devices}
          imageWidth={675}
          imageHeight={300}
        />
        <div className={styles.purpleMobile}>
          <div className={styles.iconContainer}>
            <Network />
          </div>
          <h3>{t("cardA")}</h3>
          <p>{t("textA")}</p>
          <div className={styles.imgContainer}>
            <Image
              src={devicesMobile}
              width={600}
              height={270}
              alt="card-img"
            />
          </div>
        </div>
        <div className={styles.row}>
          <SmallCard
            className={styles.customCard}
            title={t("cardB")}
            text={t("textB")}
            icon={<Cctv size={26} />}
          />
          <SmallCard
            className={styles.customCard}
            title={t("cardC")}
            text={t("textC")}
            icon={<Wifi size={26} />}
          />
          <SmallCard
            className={styles.customCard}
            title={t("cardD")}
            text={t("textD")}
            icon={<Server size={26} />}
          />
        </div>
      </div>
      <div className={styles.marqueeContainer}>
        <Marquee variant="secondary" items={words} />
      </div>
    </section>
  );
}
