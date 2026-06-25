import { useTranslations } from 'next-intl';
import styles from './HowWeWork.module.css';
import { ShieldCheck, BrickWallShield, Server, ToolCase } from 'lucide-react';
import SmallCard from '@/components/ui/SmallCard';


const ICON_MAP: Record<number, React.ReactNode> = {
    1: <ShieldCheck />,
    2: <BrickWallShield />,
    3: <Server />,
    4: <ToolCase />
};

export default function HowWeWork() {
    const t = useTranslations('AboutUs.HowWeWork');

    const cards = t.raw('cards');


    return (
        <section className={styles.sectionContainer}>
                <div className={styles.headerContainer}>
                    <h2>{t('title')}</h2>
                    <h3>{t('subtitle')}</h3>
                </div>
            <div className={styles.contentContainer}>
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