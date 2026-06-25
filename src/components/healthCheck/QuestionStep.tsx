import styles from './QuestionStep.module.css';
import { useTranslations } from 'next-intl';
import Button from '../ui/Button';
import { ArrowLeft } from 'lucide-react';

type questions = {
    id: string,
    i18nKey: string,
    options: { id: string, points: number }[]
}

interface Props {
    currentQ: questions;
    onSelect: (points: number) => void;
    onBack: () => void;
    selectedOption?: number;
    currentStep: number;
    totalSteps: number;
}

export default function QuestionStep({ currentQ, onSelect, onBack, selectedOption, currentStep, totalSteps }: Props) {
    const t = useTranslations("HealthCheck");

    const progressPercentage = (currentStep / totalSteps) * 100;

    return (
        <div className={styles.container}>
            <div className={styles.testContainer}>
                <div className={styles.progressHeader}>
                    <div className={styles.progressTrack}>
                        <div
                            className={styles.progressBar}
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                    <span className={styles.progressText}>
                        {currentStep} / {totalSteps}
                    </span>
                </div>

                <div className={styles.question}>
                    <h2>{t(`${currentQ.id}.title`)}</h2>
                </div>

                <div className={styles.options}>
                    {currentQ.options.map((option) => (
                        <button
                            key={option.id}
                            className={`${styles.optionCard} ${selectedOption === option.points ? styles.active : ''}`}
                            onClick={() => onSelect(option.points)}
                        >
                            <span className={styles.radioCircle}></span>
                            <span className={styles.optionText}>
                                {t(`${currentQ.id}.options.${option.id}`)}
                            </span>
                        </button>
                    ))}
                </div>

                <div className={styles.btnContainer}>
                    {currentStep > 1 && (
                        <Button
                            variant='secondary'
                            onClick={onBack}
                            iconStart={<ArrowLeft size={18} />}
                            className={styles.btnQ}
                        >
                            {t('button.back')}
                        </Button>
                    )}
                </div>
            </div>
        </div >
    )
}