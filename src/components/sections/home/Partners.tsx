
import { useTranslations } from 'next-intl';
import styles from './Partners.module.css';
import certus from '@/assets/certus.webp';
import eu from '@/assets/eu.webp';
import data from '@/assets/data.webp';
import device from '@/assets/device.webp';
import gdpr from '@/assets/gdpr.webp';
import SmallCard from '../../ui/SmallCard';
import Marquee from '../../ui/Marquee';




export default function Partners() {
    const t = useTranslations('Home.Partners');
    const m = useTranslations('Marquee');
    const words = m.raw('items');


    return (
        <section className={styles.sectionContainer}>
            <div className={styles.static}>
                <div className={styles.partnersContainer}>
                    <div className={styles.twoCards}>
                        <SmallCard className={styles.customCard} title={t('cardtextA')} image={gdpr} variant='primary' imageWidth={128} imageHeight={128} />
                        <SmallCard className={styles.customCard} title={t('cardtextB')} image={eu} variant='primary' imageWidth={128} imageHeight={128} />
                    </div>
                    <div className={styles.certus}>
                        <SmallCard className={styles.customCard} title={t('cardtextC')} image={certus} variant='primary' imageWidth={128} imageHeight={128} />
                    </div>
                    <div className={styles.twoCards}>
                        <SmallCard className={styles.customCard} title={t('cardtextD')} image={device} variant='primary' imageWidth={128} imageHeight={128} />
                        <SmallCard className={styles.customCard} title={t('cardtextE')} image={data} variant='primary' imageWidth={128} imageHeight={128} />
                    </div>
                </div>
                <div className={styles.headerContainer}>
                    <h2>{t('title')}</h2>
                    <h3>{t('text')}</h3>
                </div>
            </div>
            <div className={styles.marqueeContainer}>
                <Marquee variant='secondary' items={words} />
            </div>
        </section>
    )
}