"use client";

import { useTranslations } from "next-intl";
import TestimonialCard from "../../ui/TestimonialCard";
import styles from "./Testimonials.module.css";
import clientA from "@/assets/client-a.webp";
import clientB from "@/assets/client-b.webp";
import clientC from "@/assets/client-c.webp";

interface TestimonialItem {
  name: string;
  company: string;
  text: string;
}

export default function Testimonials() {
  const t = useTranslations("Home.Testimonials");
  const testimonials = t.raw("items") as TestimonialItem[];
  const images = [clientA, clientB, clientC];

  return (
  <section className={styles.sectionContainer}>
    {/* DESKTOP */}
    <div className={styles.testimonialsDesktop}>
      {testimonials.map((item: TestimonialItem, index: number) => (
        <TestimonialCard
          key={`desktop-${index}`}
          name={item.name}
          company={item.company}
          text={item.text}
          imgSrc={images[index]}
          imgAlt={item.name}
        />
      ))}
    </div>

    {/* MOBILE */}
    <div className={styles.carouselWrapper}>
      <div className={styles.testimonialsMobile}>
        {testimonials.map((item: TestimonialItem, index: number) => (
          <div key={`mobile-${index}`} className={styles.carouselItem}>
            <TestimonialCard
              name={item.name}
              company={item.company}
              text={item.text}
              imgSrc={images[index]}
              imgAlt={item.name}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
  );
}
