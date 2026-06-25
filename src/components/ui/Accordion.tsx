'use client'
import styles from './Accordion.module.css';



interface Props {
    id: string;
    title: string;
    bullets: string[];
    isOpen: boolean;
    onToggle: () => void;
    children?: React.ReactNode;
}

export default function Accordion({ id, title, bullets, isOpen, onToggle, children }: Props) {

    return (
        <div className={styles.wrapper}>
            <button
                type="button"
                className={styles.header}
                onClick={onToggle}
                aria-expanded={isOpen}
            >
                <span className={styles.number}>{id}</span>
                <span className={styles.title}>{title}</span>
            </button>

            <div className={`${styles.contentWrapper} ${isOpen ? styles.open : ''}`}>
                <div className={styles.contentInner}>
                    <ul className={styles.list}>
                        {bullets.map((bullet, index) => (
                            <li key={index}>{bullet}</li>
                        ))}
                    </ul>
                    {children && <div className={styles.extraContent}>{children}</div>}
                </div>
            </div>
        </div>

    )
}