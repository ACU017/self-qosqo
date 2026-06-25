'use client';

import styles from '@/components/ui/Button.module.css';
import { Link } from '@/i18n/navigation';

// define a type that supports both <button> and <a> attributes
type ButtonProps = {
  children: React.ReactNode;
  as?: React.ElementType;
  href?: string; // if provided, we render an <a> instead of <button>
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'tertiary';
  className?: string;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  isIconOnly?: boolean;
} & (
  | React.ButtonHTMLAttributes<HTMLButtonElement>
  | React.AnchorHTMLAttributes<HTMLAnchorElement>
);

export default function Button({
  children,
  as: Component,
  href,
  onClick,
  variant = 'primary',
  className = '',
  iconStart,
  iconEnd,
  isIconOnly = false,
  ...rest
}: ButtonProps) {
  //combine styles dynamically
  const combinedClassName = `
    ${styles.button} 
    ${styles[variant]} 
    ${isIconOnly ? styles.iconOnly : ''} 
    ${className}
  `.trim();

  // if href exists, render Link for internal navigation
  if (href) {
    return (
      <Link
        href={href}
        className={combinedClassName}
        onClick={onClick}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {iconStart}
        {children}
        {iconEnd}
      </Link>
    );
  }

  // if a specific Component is provided (like 'div' or 'span')
  if (Component) {
    return (
      <Component
        className={combinedClassName}
        onClick={onClick}
        {...rest}
      >
        {iconStart}
        {children}
        {iconEnd}
      </Component>
    );
  }

  // otherwise, render <button>
  return (
    <button
      className={combinedClassName}
      onClick={onClick}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)} // cast rest to button props
    >
      {iconStart}
      {children}
      {iconEnd}
    </button>
  );
}