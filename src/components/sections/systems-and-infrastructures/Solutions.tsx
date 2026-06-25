import { useTranslations } from "next-intl";
import styles from "./Solutions.module.css";
import Timeline from "@/components/ui/Timeline";

export default function Solutions() {
  const t = useTranslations("Systems&In.Solutions");



  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerContainer}>
        <div className={styles.titleContainer}>
          <h2>{t("title")}</h2>
          <h2>{t("titleB")}</h2>
        </div>
        <h3>{t("subtitle")}</h3>
      </div>
      <div className={styles.bottomContainer}>
        <div className={styles.progressContainer}>
          <Timeline
            variant="numbers"
            steps={[{ number: "01" }, { number: "02" }, { number: "03" }]}
          />
        </div>
        <div className={styles.contentContainer}>
          <div className={styles.cardContainer}>
            <h4>{t("issuesTitle")}</h4>
            <p>{t("issueText")}</p>
          </div>
          <div className={styles.cardContainer}>
            <h4>{t("servicesTitle")}</h4>
            <p>{t("servicesText")}</p>
          </div>
          <div className={styles.cardContainer}>
            <h4>{t("solutionTitle")}</h4>
            <p>{t("solutionText")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
