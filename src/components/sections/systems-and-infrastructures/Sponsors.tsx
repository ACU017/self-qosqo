import Image from "next/image";
import styles from "./Sponsors.module.css";
import mslogo from "@/assets/mslogo.webp";
import bitdefender from "@/assets/bitdefender.webp";
import odoo from "@/assets/odoo.webp";
import sipgate from "@/assets/sipgate.webp";
import certus from "@/assets/certuslogo.webp";
import ubiquiti from "@/assets/ubiquitilogo.webp";
import terra from "@/assets/terralogo.webp";

export default function Sponsors() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.sponsorsContainer}>
        <Image src={mslogo} width={300} height={296} alt="Microsoft Logo" />
        <Image src={ubiquiti} width={206} height={296} alt="Ubiquiti Logo" className={styles.ubiquiti}/>
        <Image
          src={bitdefender}
          width={262}
          height={116}
          alt="Bitdefender Logo"
          className={styles.bitdefender}
        />

        <Image
          src={sipgate}
          width={314}
          height={210}
          alt="Sipgate Logo"
          className={styles.sipgate}
        />
        <Image
          src={certus}
          width={111}
          height={148}
          alt="Certus Logo"
          className={styles.certus}
        />
        <Image
          src={odoo}
          width={109}
          height={148}
          alt="Odoo Logo"
          className={styles.odoo}
        />
        <Image
          src={terra}
          width={220}
          height={296}
          alt="Terra Logo"
          className={styles.terra}
        />
      </div>
    </section>
  );
}
