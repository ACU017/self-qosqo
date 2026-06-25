'use client';
import Image, { StaticImageData } from 'next/image';
import styles from './SmallCard.module.css';

interface SmallCardProps {
    title: string;
    text?: string;
    icon?: React.ReactNode;
    image?: string | StaticImageData;
    imageWidth?: number;
    imageHeight?: number;
    variant?: 'primary' | 'featured';
    className?: string;
}

export default function SmallCard({
    title,
    text,
    icon,
    image,
    imageWidth,
    imageHeight,
    variant = 'primary',
    className = ''
}: SmallCardProps) {

    const cardClasses = `${styles.card} ${styles[variant]} ${className}`.trim();

    return (
        <div className={cardClasses}>
            {image && (
                <div className="card-image-container">
                    <Image
                        src={image}
                        alt={title}
                        width={imageWidth}
                        height={imageHeight}
                        className="card-img"
                    />
                </div>
            )}
            {icon && (
                <div className="card-icon-container">
                    {icon}
                </div>
            )}
            <h3 className="card-title">{title}</h3>
            <p className="card-text">{text}</p>
        </div>
    );
}