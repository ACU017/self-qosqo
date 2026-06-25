"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import logo from "@/assets/logo.svg";
import logomobile from "@/assets/logo-mobile.webp";
import LanguageSwitcher from "../ui/LanguageSwitcher";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const t = useTranslations("Navbar");
  const c = useTranslations("HealthCheck.button");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className={styles.nav}>
      <div className={styles.wrapper}>
        <div className={styles.container}>
          {/* LOGO */}
          <div className={styles.logoWrapper}>
            <Link href="/" className={styles.block}>
              <Image
                src={logo}
                alt="QOSQO IT Logo"
                width={130}
                height={50}
                className={`${styles.logoImg} ${styles.logoDesktop}`}
                priority
              />
              <Image
                src={logomobile}
                alt="QOSQO IT Logo"
                width={40}
                height={40}
                className={`${styles.logoImg} ${styles.logoMobile}`}
                priority
              />
            </Link>
          </div>

          {/* DESKTOP */}
          <div className={styles.desktopNav}>
            <Link
              href="/managed-it#choose-package-section"
              className={styles.navLink}
            >
              {t("prices")}
            </Link>
            <Link href="/managed-it" className={styles.navLink}>
              {t("managed")}
            </Link>
            {/* <Link href="/how-we-help" className={styles.navLink}>
              {t("HWH")}
            </Link> */}
            <Link href="/blog" className={styles.navLink}>
              {t("blog")}
            </Link>
            {/* <Link href="/about-us" className={styles.navLink}>
              {t("aboutUs")}
            </Link> */}
            <Link href="/#contact-section" className={styles.buttonContact}>
              {t("consultation")}
            </Link>

            <div className={styles.languageWrapper}>
              <LanguageSwitcher />
            </div>
          </div>

          {/* MOBILE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={styles.mobileBtn}
            aria-label="Toggle Menu"
          >
            {isOpen ? c("close") : t("open")}
          </button>
        </div>
      </div>

      {/* DROPDOWN MENU */}
      {isOpen && (
        <div className={styles.mobileMenu}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <Link
              href="/managed-it#choose-package-section"
              onClick={() => setIsOpen(false)}
              className={styles.navLink}
            >
              {t("prices")}
            </Link>
            <Link
              href="/managed-it"
              onClick={() => setIsOpen(false)}
              className={styles.navLink}
            >
              {t("managed")}
            </Link>
            {/* <Link href="/how-we-help"   onClick={() => setIsOpen(false)}  className={styles.navLink}>
              {t("HWH")}
            </Link> */}
            <Link
              href="/blog"
              onClick={() => setIsOpen(false)}
              className={styles.navLink}
            >
              {t("blog")}
            </Link>
            {/* <Link
              href="/about-us"
              onClick={() => setIsOpen(false)}
              className={styles.navLink}
            >
              {t("aboutUs")}
            </Link> */}
            <Link
              href="/#contact-section"
              onClick={() => setIsOpen(false)}
              className={styles.buttonContact}
            >
              {t("consultation")}
            </Link>

            <div className={styles.languageWrapper}>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
