import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import styles from "./Footer.module.css";

const Footer = () => {
  const t = useTranslations("Footer");
  const f = useTranslations("ContactForm.labels");
  const locale = useLocale();

  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>
        {/* Contacts */}
        <div className={styles.column}>
          <h3 className={styles.title}>{t("contact")}</h3>
          <div className={styles.list}>
            <p className={styles.contactItem}>
              <strong>{f("email")}:</strong>
              <a
                href="mailto:solutions@qosqoit.com"
                className={styles.linkInline}
              >
                {" "}
                solutions@qosqoit.com
              </a>
            </p>
            <p className={styles.contactItem}>
              <strong>{t("phoneG")}:</strong>
              <a href="tel:+492216776122" className={styles.linkInline}>
                {" "}
                +49 221 67 76 12 20
              </a>
            </p>
            <p className={styles.contactItem}>
              <strong>{t("phoneS")}:</strong>
              <a href="tel:+34614293181" className={styles.linkInline}>
                {" "}
                +34 614 29 31 81
              </a>
            </p>
          </div>

          <div className={styles.copyrightRow}>
            <p>
              © 2026 QOSQO IT – Solutions & Projects. <br /> {t("rights")}
            </p>
          </div>
        </div>

        {/* Legal Links */}
        <div className={styles.column}>
          <div aria-hidden="true" className={styles.titlePlaceholder} />
          <div className={styles.listLegal}>
            <a href={`/${locale}/privacy-policy`} className={styles.link}>
              {t("privacy")}
            </a>
            <a href={`/${locale}/legal-notice`} className={styles.link}>
              {t("disclaimer")}
            </a>
          </div>
        </div>

        {/* Socials */}
        <div className={styles.column}>
          <div aria-hidden="true" className={styles.titlePlaceholder} />
          <div className={styles.list}>
            <a
              href="https://linkedin.com/company/qosqoit"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              LinkedIn
            </a>
            <a href="#" className={styles.link}>
              Instagram
            </a>
            <a href="#" className={styles.link}>
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
