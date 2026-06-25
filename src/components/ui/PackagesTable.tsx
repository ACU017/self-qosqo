import React from 'react';
import { Check, X } from 'lucide-react';
import styles from './PackagesTable.module.css';

interface PackagesTableBase {
  title: string;
  isEssential: boolean;
  isProfessional: boolean;
}

interface PackagesTablePrimary extends PackagesTableBase {
  variant: "primary";
}

interface PackagesTableSecondary extends PackagesTableBase {
  variant: "secondary";
  essentialLabel: string;
  professionalLabel: string;
}

export type PackagesTableProps = PackagesTablePrimary | PackagesTableSecondary;

const PackagesTable: React.FC<PackagesTableProps> = (props) => {
  const { title, isEssential, isProfessional, variant } = props;
  const isSecondary = variant === "secondary";

  return (
    <div className={`${styles.row} ${isSecondary ? styles.rowSecondary : ""}`}>
      <div className={`${styles.title} ${isSecondary ? styles.titleSecondary : ""}`}>
        {title}
      </div>

      <div className={styles.columns}>
        {/* Essential */}
        <div className={styles.statusContainer}>
          <div className={`${styles.iconWrapper} ${isEssential ? styles.check : styles.cross}`}>
            {isEssential ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
          </div>
          {isSecondary && (
            <span className={`${styles.iconLabel} ${isEssential ? styles.iconLabelCheck : styles.iconLabelCross}`}>
              {props.essentialLabel}
            </span>
          )}
        </div>

        {/* Professional */}
        <div className={styles.statusContainer}>
          <div className={`${styles.iconWrapper} ${isProfessional ? styles.check : styles.cross}`}>
            {isProfessional ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
          </div>
          {isSecondary && (
            <span className={`${styles.iconLabel} ${isProfessional ? styles.iconLabelCheck : styles.iconLabelCross}`}>
              {props.professionalLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PackagesTable;