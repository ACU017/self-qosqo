import Timeline from "@/components/ui/Timeline";
import styles from "./Cases.module.css";
import { useTranslations } from "next-intl";
import AnimatedCard from "@/components/ui/AnimatedCard";

export default function Cases() {
  const t = useTranslations("HWH");

  const phases = t.raw("Phases");
  const steps = t.raw("Dots");
  const statsA = t.raw("Cases.statsA");
  const statsB = t.raw("Cases.statsB");
  const statsC = t.raw("Cases.statsC");
  const projectScope = t.raw("Cases.projectScope");

  return (
    <section className={styles.sectionContainer} id="cases">
      {/* ------ CONTENT A ------ */}
      <div className={styles.contentContainerA}>
        <div className={styles.headerContainer}>
          <h2>{t("Cases.titleA")}</h2>
          <p>{t("Cases.subtitleA")}</p>
        </div>
        <div className={styles.contentWrapperA}>
          <div className={styles.videoPlaceholder}>
            <p>Video — coming soon</p>
          </div>
          <div className={styles.cardContainer}>
            <AnimatedCard
              className={styles.stata}
              variant="purple"
              {...statsA[0]}
            />
            <AnimatedCard
              className={styles.stata}
              variant="purple"
              {...statsA[1]}
            />
          </div>
        </div>
      </div>

      {/* ------ CONTENT B ------ */}
      <div className={styles.contentContainerB}>
        <div className={styles.headerContainer}>
          <h2>{t("Cases.titleB")}</h2>
          <p>{t("Cases.subtitleB")}</p>
        </div>
        <div className={styles.contentWrapperB}>
          <div className={styles.leftContainer}>
            <AnimatedCard
              className={styles.statb}
              variant="purple"
              {...statsB[0]}
            />
            <AnimatedCard
              className={styles.statb}
              variant="purple"
              {...statsB[2]}
            />
          </div>
          <div className={styles.rightContainer}>
            <div className={styles.cardContainerB}>
              <AnimatedCard
                className={styles.stat2b}
                variant="grey"
                {...statsB[1]}
              />
              <AnimatedCard
                className={styles.stat2b}
                variant="grey"
                {...projectScope}
              />
            </div>
            <div className={styles.timelineContainerB}>
              <p>{t("Cases.textTimelineA")}</p>
              <Timeline variant="cards" steps={phases} />
            </div>
          </div>
        </div>
      </div>

      {/* ------ CONTENT C------ */}
      <div className={styles.contentContainerC}>
        <div className={styles.headerContainer}>
          <h2>{t("Cases.titleC")}</h2>
          <p>{t("Cases.subtitleC")}</p>
        </div>
        <div className={styles.cardContainerC}>
          <AnimatedCard
            className={styles.statc}
            variant="purple"
            {...statsC[2]}
          />
          <AnimatedCard
            className={styles.statc}
            variant="purple"
            {...statsC[1]}
          />

          <AnimatedCard
            className={styles.statc}
            variant="grey"
            {...statsC[0]}
          />
        </div>

        <div className={styles.timelineContainerC}>
          <p>{t("Cases.textTimelineB")}</p>
          <Timeline variant="dots" steps={steps} />
        </div>
      </div>
    </section>
  );
}
