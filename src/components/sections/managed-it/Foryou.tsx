import { useTranslations } from 'next-intl';
import styles from './Foryou.module.css';
import { Milestone, HeartHandshake, ShieldHalf, GlobeLock, ToolCase } from 'lucide-react';
import SmallCard from '@/components/ui/SmallCard';


const ICON_MAP: Record<number, React.ReactNode> = {
    1: <HeartHandshake />,
    2: <ShieldHalf />,
    3: <GlobeLock />,
    4: <ToolCase />
};

export default function Foryou() {
    const t = useTranslations('Managed.Foryou');

    const services = t.raw('services');
    const cards = t.raw('cards');


    return (
        <section className={styles.sectionContainer}>
            <div className={styles.topContainer}>
                <div className={styles.headerContainer}>
                    <h2>{t('title')}</h2>
                    <h3>{t('subtitle')}</h3>
                </div>
                <div className={styles.bcgPurple}>
                    <div><Milestone /></div>
                    <h4>{t('subtitleB')}</h4>
                    <ul>
                        {services.map((service: { id: number; text: string }, index: number) => (
                            <li key={service.id}>
                               {index + 1}.  {service.text}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className={styles.bottomContainer}>
                {cards.map((card: { id: number; title: string; text: string }) => (
                    <SmallCard
                        key={card.id}
                        title={card.title}
                        text={card.text}
                        icon={ICON_MAP[card.id]}
                        className={styles.card}
                    />
                ))}
            </div>
        </section>
    );
}