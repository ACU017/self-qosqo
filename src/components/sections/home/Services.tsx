"use client";

import { useTranslations } from "next-intl";
import styles from "./Services.module.css";
import Accordion from "../../ui/Accordion";
import { useState } from "react";
import Marquee from "../../ui/Marquee";
import Button from "@/components/ui/Button";

interface AccordionItem {
  id: string;
  title: string;
  bullets: string[];
}

export default function Services() {
  const t = useTranslations("Home.Services");
  const a = useTranslations("Accordion");

  const accordionData = a.raw("sections");
  const accordionItems = Object.values(accordionData) as AccordionItem[];

  const [openId, setOpenId] = useState<string | null>("02");

  return (
    <section className={styles.sectionContainer}>
      <div className={styles.contentContainerA}>
        <div className={styles.headerContainer}>
          <h2>{t("title")}</h2>
          <h3>{t("text")}</h3>
        </div>
        <div className={styles.accordionContainer}>
          {accordionItems.map((item) => (
            <Accordion
              key={item.id}
              id={item.id}
              title={item.title}
              bullets={item.bullets}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            >
              {item.id === "01" && (
                <Button
                  variant="secondary"
                  href="/managed-it"
                  className={styles.btnAccordion}
                >
                  {t("btnAccordionItem1")}
                </Button>
              )}
              {item.id === "02" && (
                <Button
                  variant="secondary"
                  href="/systems-and-infrastructures"
                  className={styles.btnAccordion}
                >
                  {t("btnAccordionItem2")}
                </Button>
              )}
              {item.id === "04" && (
                <Button
                  variant="secondary"
                  href="/certified-erasure"
                  className={styles.btnAccordion}
                >
                  {t("btnAccordionItem3")}
                </Button>
              )}
            </Accordion>
          ))}
        </div>
      </div>

      <div className={styles.contentContainerB}>
        <div className={styles.cardContainer}>
          <h4>{t("subtitleA")}</h4>
          <h4>
            {t.rich("subtitleB", {
              pa: (chunks) => (
                <span className={styles.highlight}>{chunks}</span>
              ),
            })}
          </h4>
          <p>{t("textB")}</p>
        </div>
        <div className={styles.cardContainer}>
          <h4>
            {t.rich("subtitleC", {
              pa: (chunks) => (
                <span className={styles.highlight}>{chunks}</span>
              ),
            })}
          </h4>
          <h4>{t("subtitleD")}</h4>
          <p>{t("textC")}</p>
        </div>
      </div>
      <div className={styles.marqueeContainer}>
        <Marquee variant="primary" items={["QOSQO IT."]} />
      </div>
    </section>
  );
}
