import Button from "@/components/ui/Button";
import styles from "./PriceBox.module.css";
import { useTranslations } from "next-intl";

export interface SummaryItem {
  label: string;
  details?: string;
  price: string;
  category: "package" | "service" | "addon";
}

interface Totals {
  monthly: string;
  oneTime: string;
  total: string;
  items: SummaryItem[];
  onRequest: () => void;
}

export default function PriceBox({
  monthly,
  oneTime,
  total,
  items,
  onRequest,
}: Totals) {
  const t = useTranslations("PackageConfig");

  const hasOneTimePrice =
    oneTime && oneTime !== "€0" && oneTime !== "0" && oneTime !== "";

  // Filters
  const packageItems = items.filter((i) => i.category === "package");
  const serviceItems = items.filter((i) => i.category === "service");
  const addonItems = items.filter((i) => i.category === "addon");

  // Helper
  const renderItem = (item: SummaryItem, index: number) => (
    <div key={index} className={styles.summaryLine}>
      <div className={styles.textGroup}>
        <p className={styles.itemLabel}>{item.label}</p>
        {item.details && <p className={styles.itemDetails}>{item.details}</p>}
      </div>
      <p className={styles.itemPrice}>{item.price}</p>
    </div>
  );

  return (
    <div className={styles.priceContainer}>
      <p className={styles.title}>{t("estimate")}</p>

      <div className={styles.summarie}>
        {/* 1. Support Package  */}
        <p className={styles.sectionSubtitle}>{t("subtitleA")}</p>
        {packageItems.map(renderItem)}

        {/* 2. Monthly Add-ons  */}
        {serviceItems.length > 0 && (
          <>
            <p className={styles.sectionSubtitle}>{t("subtitleB")}</p>
            {serviceItems.map(renderItem)}
          </>
        )}

        {/* 3. One-time projects  */}
        {addonItems.length > 0 && (
          <>
            <p className={styles.sectionSubtitle}>{t("subtitleC")}</p>
            {addonItems.map(renderItem)}
          </>
        )}
      </div>

      {/* fixed separator */}
      <div className={styles.separator}></div>

      <div className={styles.prices}>
        <div className={styles.priceRow}>
          <p>{t("monthly")}</p>
          <p className={hasOneTimePrice ? "" : styles.totalAmount}>{monthly}</p>
        </div>

        {/*one time payment */}
        {hasOneTimePrice && (
          <>
            <div className={styles.priceRow}>
              <p>{t("oneT")}</p>
              <p>{oneTime}</p>
            </div>

            <div className={styles.separator}></div>

            <div className={styles.totalRow}>
              <p>{t("total")}</p>
              <p className={styles.totalAmount}>{total}</p>
            </div>
          </>
        )}

        <Button className={styles.requestButton} onClick={onRequest}>
          {t("request")}
        </Button>
      </div>

      <div className={styles.footerInfo}>
        <p>{t("vat")}</p>
        <p>{t("disclaimer")}</p>
      </div>
    </div>
  );
}
