import styles from "./Map.module.css";
import { useTranslations } from "next-intl";
import map from "@/assets/map.webp";
import Marquee from "@/components/ui/Marquee";
import Image from "next/image";

export default function Map() {
  const t = useTranslations("AboutUs.Map");
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.mapContainer}>
        <Image src={map} width={1250} height={810} alt={t("mapAlt")}/>
      </div>
      <div className={styles.contentContainer}>
        <div className={styles.cardContainer}>
          <h4>
            {t.rich("subtitleA", {
              pa: (chunks) => (
                <span className={styles.highlight}>{chunks}</span>
              ),
            })}
          </h4>
          <p>{t("textA")}</p>
        </div>
        <div className={styles.cardContainer}>
          <h4>
            {t.rich("subtitleB", {
              pa: (chunks) => (
                <span className={styles.highlight}>{chunks}</span>
              ),
            })}
          </h4>
          <p>{t("textB")}</p>
        </div>
      </div>
      <div className={styles.marqueeContainer}>
        <Marquee variant="primary" items={["QOSQO IT."]} />
      </div>
    </section>
  );
}
