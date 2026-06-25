'use client'
import { useLayoutEffect, useRef } from 'react';
import styles from './UnderlineArrow.module.css';

interface UnderlineArrowProps {
  className?: string; 
}

export const UnderlineArrow = ({ className }: UnderlineArrowProps) => {
  const pathRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      pathRef.current.style.setProperty('--path-length', String(length));
    }
  }, []);

  return (
    <svg 
      viewBox="0 0 600 120" 
      className={`${styles.heroUnderline} ${className}`}
    >
      <path 
        ref={pathRef}
        className={styles.underlinePath} 
        d="M40 80 C 180 40, 380 40, 560 80" 
      />
    </svg>
  );
};