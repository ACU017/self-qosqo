import Image, { StaticImageData } from "next/image";
import styles from "./CaseCard.module.css";

interface CaseCardProps {
  badge: string;
  title: string;
  subtitle: string;
  image: string | StaticImageData;
  imageAlt: string;
  bullets: string[];
  className?: string;
}

export default function CaseCard({
  badge,
  title,
  subtitle,
  image,
  imageAlt,
  bullets,
  className,
}: CaseCardProps) {
  return (
    <div className={`${styles.cardContainer} ${className ?? ""}`}>
      <div className={styles.topContent}>
        <span className={styles.badgeTxt}>{badge}</span>
        <p className={styles.bold}>{title}</p>
        <p className={styles.normal}>{subtitle}</p>
      </div>
      <Image src={image} alt={imageAlt} width={780} height={470} />
      <div className={styles.bottomContent}>
        <ul className={styles.normal}>
          {bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
