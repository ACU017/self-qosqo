'use client'

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import styles from './HeroManaged.module.css';
import hero from '@/assets/hero-mi.webp';
import Button from '@/components/ui/Button';


export default function HeroManaged() {
    const t = useTranslations('Managed.Hero')


    return (
        <section className={styles.sectionContainer}>
            <Image src={hero} alt={t("bgAlt")} priority className={styles.bcgImg} />
            <div className={styles.headerContainer}>
                <h1>{t('title')}</h1>
                <h2 >{t('subtitle')}</h2>
            </div>
            <div className={styles.btnContainer}>
                <Button href={'#contact-section'} variant='primary' className={styles.btn}>{t('btnText')}</Button>
                 <Button href={'#packages'} variant='tertiary' className={styles.btn}>{t('btnTextB')}</Button>
            </div>
        </section>
    )
}