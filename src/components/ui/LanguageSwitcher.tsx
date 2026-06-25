'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation'; 
import { useTransition } from 'react';
import styles from '@/components/ui/LanguageSwitcher.module.css';
import { Dropdown } from 'react-bootstrap';
import Image from 'next/image';
import en from "@/assets/en.svg";
import es from "@/assets/es.svg";
import de from "@/assets/de.svg";

export default function LanguageSwitcher() {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const pathname = usePathname(); 
    const currentLocale = useLocale();

    const changeLanguage = (nextLocale: 'en' | 'es' | 'fr' | 'de' | 'et') => {
        if (nextLocale === currentLocale || isPending) return;

        startTransition(() => {
            const isLegalRoute =
                pathname.includes("/privacy-policy") ||
                pathname.includes("/legal-notice");

            if (isLegalRoute && typeof window !== "undefined") {
                const pathParts = window.location.pathname.split("/");
                if (pathParts.length > 1) {
                    pathParts[1] = nextLocale;
                }
                const targetPath = pathParts.join("/");
                window.location.assign(
                    `${targetPath}${window.location.search}${window.location.hash}`,
                );
                return;
            }

            router.replace(pathname, { locale: nextLocale });
        });
    };

    return (
        <Dropdown className={styles.dropDownContainer} drop="down">
            <Dropdown.Toggle id="dropdown-language" className={styles.dropdownToggle}>
                {currentLocale.toUpperCase()}
            </Dropdown.Toggle>

            <Dropdown.Menu className={styles.dropDownMenu}>
                <div className={styles.menuLayout}>
                    <Dropdown.Item
                        onClick={() => changeLanguage('en')}
                        className={currentLocale === 'en' ? styles.activeLang : ''}
                    >
                        <Image src={en} alt="English" width={30} height={30} className={styles.iconLang} />
                        {' '}English
                    </Dropdown.Item>

                    <Dropdown.Item
                        onClick={() => changeLanguage('es')}
                        className={currentLocale === 'es' ? styles.activeLang : ''}
                    >
                        <Image src={es} alt="Español" width={30} height={30} className={styles.iconLang} />
                        {' '}Español
                    </Dropdown.Item>
                        <Dropdown.Item
                        onClick={() => changeLanguage('de')}
                        className={currentLocale === 'de' ? styles.activeLang : ''}
                    >
                        <Image src={de} alt="Deutsch" width={30} height={30} className={styles.iconLang} />
                        {' '}Deutsch
                    </Dropdown.Item>
                </div>
            </Dropdown.Menu>
        </Dropdown>
    );
}
