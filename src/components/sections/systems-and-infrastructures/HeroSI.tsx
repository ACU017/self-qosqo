'use client'

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import styles from './HeroSI.module.css';
import hero from '@/assets/hero-sis.webp';
import Button from '@/components/ui/Button';


export default function HeroSI() {
    const t = useTranslations('Systems&In.Hero')


    return (
        <section className={styles.sectionContainer}>
            <Image src={hero} alt={t("bgAlt")} priority className={styles.bcgImg} />
            <div className={styles.headerContainer}>
                <h1>{t('title')}</h1>
                <h2 >{t('subtitle')}</h2>
            </div>
            <div className={styles.btnContainer}>
                <Button href={'#contact-us'} variant='primary' className={styles.transparent}>{t('btnText')}</Button>
                 <Button href={'#services-section'} variant='tertiary' className={styles.normal}>{t('btnTextB')}</Button>
            </div>
        </section>
    )
}