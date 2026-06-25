"use client";

import styles from "./Timeline.module.css";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Step {
  top?: string;
  bottom?: string;
  card?: {
    title: string;
    subtitle: string;
  };
  number?: string;
}

interface TimelineProps {
  variant?: "dots" | "cards" | "numbers";
  steps: Step[];
}

export default function Timeline({ variant = "dots", steps }: TimelineProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className={styles.timelineContainer} data-variant={variant} ref={ref}>

      <motion.div
        className={styles.line}
        initial={{ scaleX: 0, originX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 3, ease: "linear" }}
      />

      <div className={styles.stepsRow}>
        {steps.map((step, i) => (
          <motion.div
            key={i}
            className={styles.step}
            initial={{ opacity: 0}}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: (i / (steps.length - 1)) * 2.8, duration: 0.4 }}
          >

            {variant === "numbers" && (
              <div className={styles.numberBox}>{step.number}</div>
            )}

            {variant === "dots" && (
              <>
                <span className={styles.topLabel}>{step.top}</span>
                <div className={styles.dot} />
                <span className={styles.bottomLabel}>{step.bottom}</span>
              </>
            )}

            {variant === "cards" && (
              <>
                <div className={styles.dot} />
                {step.card && (
                  <div className={styles.card}>
                    <p className={styles.cardText}>{step.card.title}</p>
                    <p className={styles.cardText}>{step.card.subtitle}</p>
                  </div>
                )}
              </>
            )}

          </motion.div>
        ))}
      </div>

    </div>
  );
}