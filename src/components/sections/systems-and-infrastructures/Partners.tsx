import { useTranslations } from "next-intl";
import styles from "./Partners.module.css";
import Marquee from "../../ui/Marquee";
import SmallCard from "@/components/ui/SmallCard";
import eu from "@/assets/logo-map.webp";
import data from "@/assets/data.webp";
import device from "@/assets/device.webp";
import gdpr from "@/assets/gdpr.webp";
import client from "@/assets/client-b.webp";
import TestimonialCard from "@/components/ui/TestimonialCard";
import PackagesTable from "@/components/ui/PackagesTable";
import { X, Check } from "lucide-react";

interface Feature {
  text: string;
  essential: boolean;
  professional: boolean;
  essentialLabel: string;
  professionalLabel: string;
}
export default function Partners() {
  const t = useTranslations("Systems&In.Partners");

  const headers = t.raw("headers") as string[];
  const features = t.raw("features") as Feature[];

  const positiveList = t.raw("positive") as { id: number; text: string }[];
  const negativeList = t.raw("negative") as { id: number; text: string }[];

  return (
    <>
      <section className={styles.sectionContainerA} id="services-section">
        <div className={styles.contentContainer}>
          <div className={styles.cardContainer}>
            <SmallCard
              className={styles.customCard}
              title={t("cardtextA")}
              image={gdpr}
              variant="primary"
              imageWidth={128}
              imageHeight={128}
            />
            <SmallCard
              className={styles.customCard}
              title={t("cardtextB")}
              image={eu}
              variant="primary"
              imageWidth={128}
              imageHeight={128}
            />

            <SmallCard
              className={styles.customCard}
              title={t("cardtextC")}
              image={device}
              variant="primary"
              imageWidth={128}
              imageHeight={128}
            />
            <SmallCard
              className={styles.customCard}
              title={t("cardtextD")}
              image={data}
              variant="primary"
              imageWidth={128}
              imageHeight={128}
            />
          </div>
          <div className={styles.headerContainer}>
            <h2>{t("title")}</h2>
            <h3>{t("subtitle")}</h3>
          </div>
        </div>
        <div className={styles.tableContainer}>
          {/* Headers */}
          <div className={styles.headerRow}>
            <div className={styles.headerTitles}>
              <div style={{ flex: 1 }}></div>
              {headers.map((header, index) => (
                <span key={index} className={styles.headerSpan}>
                  <span className={styles.fullText}>{header}</span>
                </span>
              ))}
            </div>
          </div>

          {/* features */}
          {features.map((feature, index) => (
            <PackagesTable
              key={index}
              title={feature.text}
              isEssential={feature.essential}
              isProfessional={feature.professional}
              variant="secondary"
              essentialLabel={feature.essentialLabel}
              professionalLabel={feature.professionalLabel}
            />
          ))}
        </div>
        {/* MOBILE VERSION*/}
        <div className={styles.tableContainerMobile}>
          <div className={styles.negative}>
            <h4>{t("subtitleB")}</h4>
            <div className={styles.list}>
              {negativeList.map((item) => (
                <div key={item.id} className={styles.listItem}>
                  <div className={styles.iconContainerRed}>
                    <X size={14} strokeWidth={3} className={styles.crossIcon} />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.positive}>
            <h4>{t("subtitleC")}</h4>
            <div className={styles.list}>
              {positiveList.map((item) => (
                <div key={item.id} className={styles.listItem}>
                  <div className={styles.iconContainerGreen}>
                    <Check
                      size={14}
                      strokeWidth={3}
                      className={styles.checkIcon}
                    />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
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
        {/* MOBILE VERSION*/}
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
