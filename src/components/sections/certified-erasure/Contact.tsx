"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import ContactForm, { ContactFormData } from "../../ui/ContactForm";
import styles from "./Contact.module.css";
import bcg from "@/assets/form.webp";

export default function Contact() {
  const t = useTranslations("Certified.Contact");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const resetStatus = () => setStatus("idle");

  const handleSubmit = async (data: ContactFormData) => {
    setStatus("sending");

    const finalData = {
      ...data,
      message: data.selection
        ? `Service Requested: ${data.selection}${data.message ? `\n\nAdditional Message: ${data.message}` : ""}`
        : data.message,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };
  return (
    <section className={styles.sectionContainer} id="contact-us">
      <Image
        src={bcg}
        alt={t("bgAlt")}
        width={1500}
        height={1200}
        className={styles.bcgImage}
      />
      <div className={styles.contentContainer}>
        <div className={styles.top}>
          <div className={styles.headerContainer}>
            <h2>{t("title")}</h2>
            <h3>{t("text")}</h3>
            <h4>{t("textB")}</h4>
          </div>
          <div className={styles.formContainer}>
            <ContactForm
              onSubmit={handleSubmit}
              isConfigurator={true}
              isLoading={status === "sending"}
              isError={status === "error"}
               isSuccess={status === 'success'}
              onReset={resetStatus}
            />
            <div>
              <p className={styles.lightText}>{t("textC")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
