'use client'

import styles from './Slider.module.css';


interface SliderProps {
    value: number;
    onChange: (val: number) => void;
}

export default function Slider({ value, onChange }: SliderProps) {

    const min = 1;
    const max = 50;

    const getPosition = () => {
        return ((value - min) / (max - min)) * 100;
    };

    return (
        <div className={styles.sliderContainer}>
            <div className={styles.sliderWrapper}>

                <div
                    className={styles.tooltip}
                    style={{
                        left: `calc(${((value - min) / (max - min)) * 100}% + (${10 - getPosition() * 0.2}px))`
                    }}
                >
                    {value === 50 ? '50+' : value}
                </div>

                <input
                    type="range"
                    id="employees-slider"
                    min={min}
                    max={max}
                    step="1"
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className={styles.slider}
                />

                <div className={styles.sliderFooter}>
                    <span>1</span>
                    <span>50+</span>
                </div>
            </div>
        </div>
    );
}