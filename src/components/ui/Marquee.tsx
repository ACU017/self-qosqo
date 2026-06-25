'use client';
import styles from './Marquee.module.css';

interface MarqueeProps {
    items: string[];
    variant: 'primary' | 'secondary';
}

export default function Marquee({ items, variant }: MarqueeProps) {

    const getDisplayItems = () => {
        if (items.length === 1) {
            return Array(12).fill(items[0]);
        }
        if (items.length < 5) {
            return [...items, ...items, ...items, ...items];
        }
        return [...items, ...items];
    };

    const displayItems = getDisplayItems();

    const marqueeClass = variant === 'primary' ? styles.primary : styles.secondary;

    return (
        <div className={`${styles.marqueeContainer} ${marqueeClass}`}>
            <div className={styles.track}>
                {displayItems.map((item, index) => (
                    <span key={index} className={styles.item}>
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}