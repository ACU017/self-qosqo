import PackagesTable from "@/components/ui/PackagesTable";
import styles from "./Packages.module.css";
import { useTranslations } from "next-intl";
import { X, Check } from "lucide-react";

interface Feature {
  text: string;
  essential: boolean;
  professional: boolean;
}

export default function Packages() {
  const t = useTranslations("Managed.Packages");
  const packages = useTranslations("PackagesTable");

  const headers = packages.raw("headers") as string[];
  const features = packages.raw("features") as Feature[];

  const positiveList = t.raw("positive") as { id: number; text: string }[];
  const negativeList = t.raw("negative") as { id: number; text: string }[];

  return (
    <section className={styles.sectionContainer} id="packages">
      <div className={styles.headerContainer}>
        <h2>{t("title")}</h2>
        <h3>{t("subtitle")}</h3>
      </div>

      <div className={styles.tableContainer}>
        {/* Headers */}
        <div className={styles.headerRow}>
          <div className={styles.headerTitles}>
            {headers.map((header, index) => (
              <span key={index} className={styles.headerSpan}>
                <span className={styles.fullText}>{header}</span>

                <span className={styles.shortText}>
                  {header === "Professional" ? "Pro" : header}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* features */}
        {features.map((feature, index) => (
          <PackagesTable
            key={index}
            variant="primary"
            title={feature.text}
            isEssential={feature.essential}
            isProfessional={feature.professional}
          />
        ))}
      </div>

      <div className={styles.smallTableContainer}>
        <div className={styles.positive}>
          <h4>{t("subtitleB")}</h4>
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
        <div className={styles.negative}>
          <h4>{t("subtitleC")}</h4>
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
          <p className={styles.textGrey}>{t("text")}</p>
        </div>
      </div>
    </section>
  );
}
