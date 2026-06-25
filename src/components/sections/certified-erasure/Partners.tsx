import { useTranslations } from "next-intl";
import styles from "./Partners.module.css";
import Marquee from "../../ui/Marquee";
import SmallCard from "@/components/ui/SmallCard";
import eu from "@/assets/eu.webp";
import data from "@/assets/data.webp";
import device from "@/assets/device.webp";
import gdpr from "@/assets/gdpr.webp";
import certus from "@/assets/certus.webp";
import client from "@/assets/client-b.webp";
import TestimonialCard from "@/components/ui/TestimonialCard";

export default function Partners() {
  const t = useTranslations("Certified.Partners");
  const c = useTranslations("Home.Partners");

  const services = t.raw("services");

  return (
    <>
      <section className={styles.sectionContainerA} id="our-process">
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
            <div className={styles.twoCards}>
              <SmallCard
                className={styles.customCard}
                title={c("cardtextA")}
                image={gdpr}
                variant="primary"
                imageWidth={128}
                imageHeight={128}
              />
              <SmallCard
                className={styles.customCard}
                title={c("cardtextB")}
                image={eu}
                variant="primary"
                imageWidth={128}
                imageHeight={128}
              />
            </div>
            <div className={styles.certus}>
              <SmallCard
                className={styles.customCard}
                title={c("cardtextC")}
                image={certus}
                variant="primary"
                imageWidth={128}
                imageHeight={128}
              />
            </div>
            <div className={styles.twoCards}>
              <SmallCard
                className={styles.customCard}
                title={c("cardtextD")}
                image={device}
                variant="primary"
                imageWidth={128}
                imageHeight={128}
              />
              <SmallCard
                className={styles.customCard}
                title={c("cardtextE")}
                image={data}
                variant="primary"
                imageWidth={128}
                imageHeight={128}
              />
            </div>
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
