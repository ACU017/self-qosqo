
import Image, { StaticImageData } from 'next/image';
import styles from './TestimonialCard.module.css';
import cuotes from "@/assets/cuotes.png";


type CardProps = {
    name: string;
    company: string;
    text: string;
    imgSrc: string | StaticImageData;
    imgAlt: string;
    className?: string;
    align?: 'center' | 'right' | 'left';
    imgDimensions?: { width: number; height: number };
};

export default function TestimonialCard({ name, company, text, imgSrc, imgAlt, className, align = 'center', imgDimensions = { width: 300, height: 322 } }: CardProps) {

    return (
        <div className={`${styles.cardContainer} ${className || ''} ${styles[align]}`}>
            <Image
                src={imgSrc}
                alt={imgAlt}
                width={imgDimensions.width}
                height={imgDimensions.height}
                className={`testimonial-img-custom ${styles.imgClient}`}
            />
            <div className={`${styles.contentContainer} ${styles[align]}`}>
                <h3>{name}</h3>
                <h4>{company}</h4>
                <Image src={cuotes} alt="coutes icon" width={160} height={100} className={styles.imgCuotes} />
                <p>{text}</p>
            </div>
        </div>
    )
} 