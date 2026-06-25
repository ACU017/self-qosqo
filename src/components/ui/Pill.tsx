import { Link } from '@/i18n/navigation';
import styles from "./Pill.module.css";

interface PillProps {
  label: string;
  href?: string | { 
    pathname: string; 
    query?: Record<string, string | number | undefined>; 
  };
  isActive?: boolean;
  variant?: "primary" | "secondary";
}

export default function Pill({ 
  label, 
  href, 
  isActive = false, 
  variant = "primary" 
}: PillProps) {
  
  const pillClassName = `${styles.pill} ${styles[variant]} ${isActive ? styles.active : ""}`;

  if (variant === "secondary") {
    return <span className={pillClassName}>{label}</span>;
  }

  if (!href) {
    return <span className={pillClassName}>{label}</span>;
  }

  return (
    <Link href={href} className={pillClassName}>
      {label}
    </Link>
  );
}