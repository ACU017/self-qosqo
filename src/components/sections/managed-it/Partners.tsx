import { useTranslations } from "next-intl";
import styles from "./Partners.module.css";
import Marquee from "../../ui/Marquee";
import SmallCard from "@/components/ui/SmallCard";
import { StaticImageData } from "next/image";
import eu from "@/assets/eu.webp";
import data from "@/assets/data.webp";
import device from "@/assets/device.webp";
import gdpr from "@/assets/gdpr.webp";
import client from "@/assets/client-a.webp";
import TestimonialCard from "@/components/ui/TestimonialCard";

export default function Partners() {
  const t = useTranslations("Managed.Partners");
  const services = t.raw("services");
  const cards = t.raw("cards");

  const imageMap: Record<number, StaticImageData> = {
    1: gdpr,
    2: eu,
    3: device,
    4: data,
  };

  return (
    <>
      <section className={styles.sectionContainerA}>
        <div className={styles.contentContainer}>
          <div className={styles.headerContainer}>
            <h2>{t("title")}</h2>
            <div className={styles.servicesContainer}>
              <ul>
                {services.map(
                  (service: { id: number; text: string }, index: number) => (
                    <li key={service.id}>
                      {index + 1}. {service.text}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
          <div className={styles.cardContainer}>
            {cards.map((card: { id: number; text: string }) => (
              <SmallCard
                key={card.id}
                title={card.text}
                image={imageMap[card.id]}
                imageWidth={128}
                imageHeight={128}
                variant="primary"
                className={styles.card}
              />
            ))}
          </div>
        </div>
      </section>
      <section className={styles.sectionContainerB}>
        <div className={styles.testimonialContainer}>
          <TestimonialCard
            name={t("name")}
            company={t("company")}
            text={t("text")}
            imgSrc={client}
            imgAlt={t("name")}
            className={styles.cardTestimonial}
            align="right"
          />
        </div>
        <div className={styles.testimonialContainerMobile}>
          <TestimonialCard
            name={t("name")}
            company={t("company")}
            text={t("text")}
            imgSrc={client}
            imgAlt={t("name")}
            className={styles.cardTestimonialMobile}
            align="center"
          />
        </div>
        <div className={styles.marqueeContainer}>
          <Marquee variant="primary" items={["QOSQO IT."]} />
        </div>
      </section>
    </>
  );
}
