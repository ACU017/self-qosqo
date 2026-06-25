"use client";

import styles from "./ServiceRow.module.css";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

interface ServiceRowProps {
  label: string;
  variant?: "default" | "with-controls" | "input-only";
  hasSelect?: boolean;
  hasNumber?: boolean;
  isSelected?: boolean;
  isDisabled?: boolean;
  onSelectedChange?: (val: boolean) => void;
  onTypeChange?: (type: string) => void;
  onNumberChange?: (num: number) => void;
  selectedValue?: string;
  numberValue?: number;
}

export default function ServiceRow({
  label,
  variant = "default",
  hasSelect,
  hasNumber,
  isSelected,
  isDisabled,
  onSelectedChange,
  onTypeChange,
  onNumberChange,
  selectedValue,
  numberValue,
}: ServiceRowProps) {


  const t = useTranslations("PackageConfig");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 480);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div
      className={`${styles.rowContainer} ${styles[variant]} ${isDisabled ? styles.disabled : ""}`}
    >
      <div className={styles.leftSection}>
        {variant !== "input-only" && (
          <input
            type="checkbox"
            checked={isSelected}
            disabled={isDisabled}
            onChange={(e) => onSelectedChange?.(e.target.checked)}
            className={styles.checkbox}
          />
        )}
        <span className={styles.label}>{label}</span>
      </div>

      <div className={styles.rightSection}>
        {(variant === "with-controls" || variant === "input-only") && (
          <div className={styles.controlsGroup}>
            {hasSelect && (!isMobile || isSelected) && (
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={selectedValue}
                  onChange={(e) => onTypeChange?.(e.target.value)}
                >
                  <option value="basic" label="Basic" >{t("opBasic")}</option>
                  <option value="standard" label={t("opStandardShort")}>{t("opStandard")}</option>
                  <option value="premium" label={t("opPremiumShort")}>{t("opPremium")}</option>
                </select>
              </div>
            )}

            {hasNumber && (
              <div className={styles.numberBox}>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={numberValue}
                  onChange={(e) => {
                    const inputValue = e.target.value;
                    if (inputValue === "") {
                      onNumberChange?.(1);
                      return;
                    }
                    const val = Number(inputValue);
                    if (val > 50) {
                      onNumberChange?.(50);
                    } else if (val < 1) {
                      onNumberChange?.(1);
                    } else {
                      onNumberChange?.(val);
                    }
                  }}
                  className={styles.inputNumber}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
