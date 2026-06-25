"use client";

import { useTranslations } from "next-intl";
import styles from "./Services.module.css";
import SmallCard from "../../ui/SmallCard";
import {
  Smartphone,
  MonitorSpeaker,
  Laptop,
  HardDrive,
  Server,
} from "lucide-react";
import devices from "@/assets/devices.webp";
import devicesMobile from "@/assets/mobile-devices.webp"
import Marquee from "../../ui/Marquee";
import Image from "next/image";


export default function Services() {
  const t = useTranslations("Certified.Services");
  const m = useTranslations("Marquee");
  const words = m.raw("items");

  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerContainer}>
        <h2>{t("title")}</h2>
        <h3>{t("text")}</h3>
      </div>
      <div className={styles.clientsContainer}>
        <div className={styles.top}>
          <SmallCard
            className={styles.providers}
            title={t("cardA")}
            icon={<Smartphone size={26} />}
          />
          <SmallCard
            className={styles.purple}
            title={t("cardB")}
            icon={<MonitorSpeaker size={26} />}
            variant="featured"
            image={devices}
            imageWidth={380}
            imageHeight={370}
          />
        </div>
        <div className={styles.bottom}>
          <SmallCard
            className={styles.customCard}
            title={t("cardC")}
            icon={<Laptop size={26} />}
          />
          <SmallCard
            className={styles.customCard}
            title={t("cardD")}
            icon={<HardDrive size={26} />}
          />
          <SmallCard
            className={styles.multi}
            title={t("cardE")}
            icon={<Server size={26} />}
          />
        </div>
      </div>

      <div className={styles.clientsContainerMobile}>
        <div className={styles.topMobile}>
          <div className={styles.purpleContainerMobile}>
            <div className={styles.iconContainer}>
              <MonitorSpeaker size={26} />
            </div>
            <p>{t("cardB")}</p>
            <Image
              src={devicesMobile}
              alt=""
              className={styles.imgContainerMobile}
            />
          </div>
        </div>
        <div className={styles.bottomMobile}>
          <SmallCard
            className={styles.customCardMobile}
            title={t("cardA")}
            icon={<Smartphone size={26} />}
          />
          <SmallCard
            className={styles.customCardMobile}
            title={t("cardC")}
            icon={<Laptop size={26} />}
          />
          <SmallCard
            className={styles.customCardMobile}
            title={t("cardD")}
            icon={<HardDrive size={26} />}
          />
          <SmallCard
            className={styles.customCardMobile}
            title={t("cardE")}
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
