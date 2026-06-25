"use client";

import { StaticImageData } from "next/image";
import Image from "next/image";
import styles from "./AnimatedCard.module.css";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface AnimatedCardProps {
  textTop?: string;
  textBottom?: string;
  textBold?: string;
  textBoldB?: string;
  textBoldC?: string;
  textSmall?: string;
  imageBcg?: string | StaticImageData;
  variant: "purple" | "grey";
  className?: string;
}

export default function AnimatedCard({
  textTop,
  textBottom,
  textBold,
  textBoldB,
  textBoldC,
  textSmall,
  imageBcg,
  variant,
  className = ''
}: AnimatedCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
   <div className={`${styles.cardContainer} ${className ?? ""}`} data-variant={variant}>
      {imageBcg && (
        <Image
          src={imageBcg}
          alt="QOSQO IT Logo"
          width={450}
          height={450}
          className={styles.imageBcg}
        />
      )}
      <p className={styles.text}>{textTop}</p>
      <motion.div
        ref={ref}
        className={styles.textMid}
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className={styles.bold}>{textBold}</p>
        <p className={styles.textSmall}>{textSmall}</p>
      </motion.div>
      <p className={styles.text}>{textBottom}</p>
      <p className={styles.boldB}>{textBoldB}</p>
      <p className={styles.boldB}>{textBoldC}</p>
    </div>
  );
}
