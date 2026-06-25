import styles from './Addons.module.css';
import { useTranslations } from 'next-intl';
interface AddonsProps {
    type: string;
    description: string;
    price: string;
    list: string[];
    isSelected?: boolean;
    onSelect: (val:boolean) => void;
}

export default function Addons({
    type,
    description,
    price,
    list,
    isSelected = false,
    onSelect
}: AddonsProps) {

    const t = useTranslations('PackageConfig');

    return (
        <div
            className={`${styles.addonsContainer} ${isSelected ? styles.active : ''}`}
           onClick={() => onSelect(!isSelected)}
        >
            <div className={styles.headerContainer}>
                <p className={styles.title}>{type}</p>
                <p className={styles.subtitle}>{description}</p>
            </div>

            <span className={styles.priceContainer}>{price} <p className={styles.subtitle}>{t('oneTime')}</p></span>

            <div className={styles.packContainer}>
                <p>{t('includes')}:</p>
                <ul className={styles.list}>
                    {list.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}