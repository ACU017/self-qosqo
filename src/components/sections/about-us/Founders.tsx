import styles from "./Founders.module.css";
import TestimonialCard from "@/components/ui/TestimonialCard";
import alex from "@/assets/alex.webp";
import juan from "@/assets/juan.webp";
import { useTranslations } from "next-intl";

export default function Founders() {
  const t = useTranslations("AboutUs.Founders");
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.testimonialRight}>
        <TestimonialCard
          name={"Alexander Pimentel"}
          company={t('titleA')}
          text={t('textA')}
          imgSrc={alex}
          imgAlt={"Alexander Pimentel"}
          className={styles.cardRight}
          align="right"
        /> 
      </div>
      <div className={styles.testimonialLeft}>
        <TestimonialCard
          name={"Juan Pimentel"}
          company={t('titleB')}
          text={t('textB')}
          imgSrc={juan}
          imgAlt={"Juan Pimentel"}
          className={styles.cardLeft}
          align="left"
        />
      </div>
      <div className={styles.testimonialContainerMobile}>
         <TestimonialCard
          name={"Alexander Pimentel"}
          company={t('titleA')}
          text={t('textA')}
          imgSrc={alex}
          imgAlt={"Alexander Pimentel"}
          className={styles.cardTestimonialMobile}
          align="center"
        /> 
        <TestimonialCard
          name={"Juan Pimentel"}
          company={t('titleB')}
          text={t('textB')}
          imgSrc={juan}
          imgAlt={"Juan Pimentel"}
          className={styles.cardTestimonialMobile}
          align="center"
        />
      </div>
    </section>
  );
}
