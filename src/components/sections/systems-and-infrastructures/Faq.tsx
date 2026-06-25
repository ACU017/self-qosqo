

import { useTranslations } from 'next-intl';
import styles from './Faq.module.css';
import faq from '@/assets/faq.webp';
import Image from 'next/image';


export default function Faq() {
    const t = useTranslations('Systems&In.Faq');
    const items = t.raw('items');


    return (
        <section className={styles.sectionContainer}>
            <div className={styles.imgContainer}>
                <Image src={faq} alt='bcg image' width={900} height={1200} />
            </div>
            <div className={styles.contentContainer}>
                <h2>{t('title')}</h2>
                <div className={styles.faqWrapper}>
                    {items.map((item: { id: number, question: string, answer: string }) =>
                        <div key={item.id} className={styles.faq}>
                            <h3>{item.question}</h3>
                            <p>{item.answer}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}