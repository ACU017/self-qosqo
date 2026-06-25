import { useTranslations } from "next-intl";
import styles from "./PackageCard.module.css";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

interface cardProps {
  type: string;
  description: string;
  price: string;
  text: string;
  mobileTxt: string;
  isRecommended?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
}
export default function PackageCard({
  type,
  description,
  price,
  text,
  mobileTxt,
  isRecommended,
  isSelected,
  onSelect,
}: cardProps) {
  const t = useTranslations("PackageConfig");

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    const targetId = "packages";
    const elem = document.getElementById(targetId);

    if (elem) {
      elem.scrollIntoView({
        behavior: "smooth",
        block: "start", 
      });
      window.history.pushState(null, "", `#${targetId}`);
    }
  };
  return (
    <div
      className={`${styles.cardContainer} ${isRecommended ? styles.recommended : ""} ${isSelected ? styles.active : ""}`}
      onClick={onSelect}
    >
      {isRecommended && (
        <span className={styles.badge}>{t("recommended")}</span>
      )}

      <div className={styles.topContent}>
        <p className={styles.title}>{type}</p>
        <p className={styles.greyTxt}>{description}</p>
      </div>

      <div className={styles.priceContainer}>
        <span className={styles.amount}>{price}</span>
        <span className={styles.greyTxt}>{text}</span>
      </div>

      <div className={styles.featuresLink}>
        <Link href={"#packages"} onClick={handleScroll}>{t("viewFeatures")}</Link>
        <ArrowRight size={18} />
      </div>
      <div className={styles.mobileTxt}>
        <span className={styles.greymobile}>{mobileTxt}</span>
      </div>
    </div>
  );
}
