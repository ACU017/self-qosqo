"use client";

import { useTranslations } from "next-intl";
import styles from "./Clients.module.css";
import SmallCard from "../../ui/SmallCard";
import {
  BriefcaseBusiness,
  BicepsFlexed,
  HeartHandshake,
  Cable,
  Building2,
  Globe,
} from "lucide-react";
import hands from "@/assets/hands.webp";
import handsmobile from "@/assets/handsmobile.png";
import Image from "next/image";

export default function Clients() {
  const t = useTranslations("Home.Clients");

  return (
    <section className={styles.sectionContainer}>
      <div className={styles.static}>
        <div className={styles.headerContainer}>
          <h2>{t("title")}</h2>
          <h3>{t("text")}</h3>
        </div>

        <div className={styles.clientsContainer}>
          <div className={styles.top}>
            <SmallCard
              className={styles.providers}
              title={t("cardA")}
              icon={<BriefcaseBusiness size={26} />}
            />
            <SmallCard
              className={styles.purple}
              title={t("cardB")}
              icon={<BicepsFlexed size={26} />}
              variant="featured"
              image={hands}
              imageWidth={600}
              imageHeight={500}
            />
          </div>
          <div className={styles.bottom}>
            <SmallCard
              className={styles.healthcare}
              title={t("cardC")}
              icon={<HeartHandshake size={26} />}
            />
            <SmallCard
              className={styles.customCard}
              title={t("cardD")}
              icon={<Cable size={26} />}
            />
            <SmallCard
              className={styles.customCard}
              title={t("cardE")}
              icon={<Building2 size={26} />}
            />
            <SmallCard
              className={styles.multi}
              title={t("cardF")}
              icon={<Globe size={26} />}
            />
          </div>
        </div>

        <div className={styles.clientsContainerMobile}>
          <div className={styles.purpleContainerMobile}>
            <div className={styles.iconContainer}>
           <BicepsFlexed size={26}  />
            </div>
           <p>{t('cardB')}</p>
           <Image src={handsmobile} alt='' className={styles.imgContainerMobile}/>
          </div>
          <div className={styles.twoCards}>
            <SmallCard
              className={styles.customCardMobile}
              title={t("cardC")}
              icon={<HeartHandshake size={26} />}
            />
            <SmallCard
              className={styles.customCardMobile}
              title={t("cardD")}
              icon={<Cable size={26} />}
            />
          </div>
          <div className={styles.multiC}>
            <SmallCard
              className={styles.multiMobile}
              title={t("cardF")}
              icon={<Globe size={26} />}
            />
          </div>
          <div className={styles.twoCards}>
            <SmallCard
              className={styles.customCardMobile}
              title={t("cardA")}
              icon={<BriefcaseBusiness size={26} />}
            />
            <SmallCard
              className={styles.customCardMobile}
              title={t("cardE")}
              icon={<Building2 size={26} />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
