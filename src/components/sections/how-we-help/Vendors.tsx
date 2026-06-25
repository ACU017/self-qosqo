import Image from "next/image";
import styles from "./Vendors.module.css";
import vendors from "@/assets/vendors.webp";
import vendorsT from "@/assets/vendorstablet.webp";
import vendorsM from '@/assets/vendorsmobile.webp';

export default function Vendors() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.vendorsDesktop}>
        <Image src={vendors} width={2400} height={296} alt="" />
      </div>
      <div className={styles.vendorsTablet}>
        <Image src={vendorsT} width={1492} height={592} alt="" />
      </div>
      <div className={styles.vendorsMobile}>
        <Image src={vendorsM} width={698} height={460} alt="" />
      </div>
    </section>
  );
}
