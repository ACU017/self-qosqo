import styles from "./Cards.module.css";
import Image from "next/image";
import Button from "./Button";
import ellipsis from "@/assets/ellipsis.svg";
import { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type CardProps = {
  text?: ReactNode;
  textBold?: string;
  textNormal?: string;
  btnText?: string;
  bntVariant?: "primary" | "secondary";
  href?: string;
  className?: string;
  ellipseClassName?: string;
  textBoldClassName?: string;
  textNormalClassName?: string;
};

export default function Cards({
  text,
  textBold,
  textNormal,
  btnText,
  bntVariant = "primary",
  href,
  className,
  ellipseClassName,
  textBoldClassName,
  textNormalClassName,
}: CardProps) {
  return (
    <div className={`${styles.cardContainer} ${className ?? ""}`}>
      <div className={`${styles.ellipseContainer} ${ellipseClassName ?? ""}`}>
        <Image
          src={ellipsis}
          width={58}
          height={58}
          alt="decorative ellipsis"
        />
      </div>
      <p className={styles.text}>{text}</p>
      <p className={`${styles.bold} ${textBoldClassName ?? ""}`}>{textBold}</p>
      <p className={`${styles.normal} ${textNormalClassName ?? ""}`}>
        {textNormal}
      </p>

      {href && (
        <Link href={href} className={styles.buttonLink}>
          <Button className={styles.button} variant={bntVariant}>
            {btnText}
          </Button>
        </Link>
      )}
    </div>
  );
}
