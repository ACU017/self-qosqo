"use client";

import styles from "./HealthCheckManager.module.css";
import { useState, useEffect } from "react";
import { surveyConfig } from "@/constants/surveyConfig";
import ContactForm, { ContactFormData } from "../ui/ContactForm";
import QuestionStep from "./QuestionStep";
import { useTranslations } from "next-intl";
import Button from "../ui/Button";
import { Link } from "@/i18n/navigation";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function HealthCheckManager() {
  const t = useTranslations("HealthCheck");
  const f = useTranslations("Home.Contact");

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const resetStatus = () => setStatus("idle");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const [view, setView] = useState<
    "intro" | "questions" | "results" | "contact"
  >("intro");

  //----logic for mobile version-----
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    //check the screen width
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // run on initial mount
    checkMobile();

    // listen for window resize events
    window.addEventListener("resize", checkMobile);

    // lean up event listener on unmount
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  //------ end ------

  const totalScore = Object.values(answers).reduce(
    (acc, points) => acc + points,
    0,
  );

  let scoreKey = "score_20";
  if (totalScore >= 100) scoreKey = "score_100";
  else if (totalScore >= 80) scoreKey = "score_80";
  else if (totalScore >= 60) scoreKey = "score_60";
  else if (totalScore >= 40) scoreKey = "score_40";

  const finalText =
    totalScore === 100 ? t("results.textB") : t("results.textA");

  const handleSelect = (points: number) => {
    setAnswers({
      ...answers,
      [surveyConfig[currentStep].id]: points,
    });

    setTimeout(() => {
      if (currentStep < surveyConfig.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setView("results");
      }
    }, 400);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setView("questions");
    setStatus("idle");
  };

  const handleSubmit = async (data: ContactFormData) => {
    setStatus("sending");

    const summary = surveyConfig
      .map((q) => {
        const questionTitle = t(`${q.id}.title`);
        const pointsObtained = answers[q.id];
        const optionId = q.options.find(
          (opt) => opt.points === pointsObtained,
        )?.id;
        const answerText = t(`${q.id}.options.${optionId}`);

        return `FRAGE: ${questionTitle}\nANTWORT: ${answerText} (${pointsObtained} pts)`;
      })
      .join("\n\n");

    const finalMessage = `
            --- EMPLOYEES INFO ---
            Number of employees: ${data.selection || "Not specified"}
            Company: ${data.company || "Not specified"}

            --- TECHNICAL SURVEY ---
            ${summary}
            `.trim();

    const finalData = {
      ...data,
      message: finalMessage,
      totalScore: totalScore,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <>
      {!isMobile ? (
        <>
          {/* --- RENDER DESKTOP --- */}
          <Navbar />
          <section className={styles.viewContainer}>
            <div className={styles.headerContainer}>
              {view === "questions" || view === "intro" ? (
                <>
                  <h1>{t("title")}</h1>
                  <p>{t("text")}</p>
                  <p className={styles.disclaimer}>{t("disclaimer")}</p>
                </>
              ) : (
                /* Results*/
                <>
                  <h1>{t("title")}</h1>
                  <p>{t("textResults")}</p>
                  <p className={styles.disclaimer}>{t("disclaimer")}</p>
                  <Button
                    variant="secondary"
                    onClick={handleRestart}
                    className={styles.restartBtn}
                  >
                    {t("button.retake")}
                  </Button>
                </>
              )}
            </div>

            {(view === "questions" || view === "intro") && (
              <QuestionStep
                currentQ={surveyConfig[currentStep]}
                onSelect={handleSelect}
                onBack={handleBack}
                currentStep={currentStep + 1}
                totalSteps={surveyConfig.length}
                selectedOption={answers[surveyConfig[currentStep].id]}
              />
            )}

            {view === "results" && (
              <div className={styles.finalView}>
                <div className={styles.resultsMainContent}>
                  <div className={styles.textContent}>
                    <h2 className={styles.resultTitle}>
                      {t(`results.${scoreKey}.title`)}
                    </h2>
                    <p className={styles.resultMessage}>
                      {t(`results.${scoreKey}.message`)}
                    </p>

                    <div className={styles.listSection}>
                      <p className={styles.resultSubtitle}>
                        {t(`results.${scoreKey}.subtitle`)}
                      </p>
                      <ul className={styles.scoreList}>
                        {t
                          .raw(`results.${scoreKey}.list`)
                          .map((item: string, index: number) => (
                            <li key={index}>{item}</li>
                          ))}
                      </ul>
                    </div>
                  </div>

                  <div className={styles.scoreCircleContainer}>
                    <div className={styles.scoreCircle}>
                      <div className={styles.scoreValue}>
                        <span className={styles.scoreNum}>{totalScore}</span>
                        <div className={styles.scoreDivider}></div>
                        <span className={styles.scoreTotal}>100</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.resultsFooter}>
                  <p className={styles.finalPromptText}>{finalText}</p>

                  <div className={styles.actionButtons}>
                    <Button
                      onClick={() => setView("contact")}
                      variant="primary"
                      className={styles.button}
                    >
                      {t("button.consultation")}
                    </Button>
                    <Button
                      as={Link}
                      href="/managed-it"
                      variant="secondary"
                      className={styles.button}
                    >
                      {t("button.managed")}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {view === "contact" && (
              <div className={styles.contactSection}>
                <ContactForm
                  onSubmit={handleSubmit}
                  isHealthCheck={true}
                  isLoading={status === "sending"}
                  isError={status === "error"}
                  isSuccess={status === "success"}
                  onReset={resetStatus}
                />
                <div>
                  <p className={styles.lightText}>{f("textC")}</p>
                </div>
              </div>
            )}
          </section>
          <Footer />
        </>
      ) : (
        /* --- RENDER MOBILE  --- */
        <div className={styles.mobileAppContainer}>
          {/* 1. INTRO VIEW */}
          {view === "intro" && (
            <div className={styles.introWrapper}>
              <div className={styles.backContainer}>
                <ArrowLeft size={18} />
                <Link href={"/"} className={styles.link}>
                  {t("button.backHome")}
                </Link>
              </div>
              <div className={styles.barContainer}>
                <div className={styles.staticProgressBar}></div>
                <span className={styles.staticBarText}>
                  {surveyConfig.length} {t("questions")}
                </span>
              </div>
              <div className={styles.headerMobile}>
                <h1>{t("title")}</h1>
                <p>{t("text")}</p>
                <p className={styles.disclaimer}>{t("disclaimer")}</p>
              </div>
              <div className={styles.startContainer}>
                {" "}
                <Button
                  variant="primary"
                  onClick={() => setView("questions")}
                  iconEnd={<ArrowRight size={18} />}
                  className={styles.btnStart}
                >
                  {t("button.start")}
                </Button>
              </div>
            </div>
          )}

          {/* 2. QUESTIONS VIEW */}
          {view === "questions" && (
            <div className={styles.quizWrapper}>
              <div className={styles.closeContainer}>
                {" "}
                <Link href={"/"} className={styles.link}>
                  {t("button.close")}
                </Link>
              </div>
              <QuestionStep
                currentQ={surveyConfig[currentStep]}
                onSelect={handleSelect}
                onBack={handleBack}
                currentStep={currentStep + 1}
                totalSteps={surveyConfig.length}
                selectedOption={answers[surveyConfig[currentStep].id]}
              />
            </div>
          )}

          {/* 3. RESULTS VIEW */}
          {view === "results" && (
            <div className={styles.resultsWrapper}>
              <div className={styles.closeContainer}>
                {" "}
                <Link href={"/"} className={styles.link}>
                  {t("button.close")}
                </Link>
              </div>
              <div className={styles.scoreCircleContainerMobile}>
                <div className={styles.scoreCircleMobile}>
                  <div className={styles.scoreValueMobile}>
                    <span className={styles.scoreNumMobile}>{totalScore}</span>
                    <div className={styles.scoreDividerMobile}></div>
                    <span className={styles.scoreTotalMobile}>100</span>
                  </div>
                </div>
              </div>

              <div className={styles.textContentMobile}>
                <h2 className={styles.resultTitleMobile}>
                  {t(`results.${scoreKey}.title`)}
                </h2>
                <p className={styles.resultMessageMobile}>
                  {t(`results.${scoreKey}.message`)}
                </p>

                <div className={styles.listSectionMobile}>
                  <p className={styles.resultSubtitleMobile}>
                    {t(`results.${scoreKey}.subtitle`)}
                  </p>
                  <ul className={styles.scoreListMobile}>
                    {t
                      .raw(`results.${scoreKey}.list`)
                      .map((item: string, index: number) => (
                        <li key={index}>{item}</li>
                      ))}
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className={styles.resultsFooterMobile}>
                <p className={styles.finalPromptTextMobile}>{finalText}</p>
                <div className={styles.actionButtonsMobile}>
                  <Button
                    onClick={() => setView("contact")}
                    variant="primary"
                    className={styles.btnFull}
                  >
                    {t("button.consultation")}
                  </Button>
                  <Button
                    as={Link}
                    href="/managed-it"
                    variant="secondary"
                    className={styles.btnFull}
                  >
                    {t("button.managed")}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* 4. CONTACT VIEW */}
          {view === "contact" && (
            <div className={styles.contactWrapper}>
              <div className={styles.btnContainerMobile}>
                <div className={styles.backContainer}>
                  <ArrowLeft size={18} />
                  <span
                    className={styles.link}
                    onClick={() => setView("results")}
                  >
                    {t("button.backHome")}
                  </span>
                </div>
                <div className={styles.closeContainer}>
                  {" "}
                  <Link href={"/"} className={styles.link}>
                    {t("button.close")}
                  </Link>
                </div>
              </div>
              <ContactForm
                onSubmit={handleSubmit}
                isHealthCheck={true}
                isLoading={status === "sending"}
                isError={status === "error"}
                isSuccess={status === "success"}
                onReset={resetStatus}
              />
              <div>
                <p className={styles.lightText}>{f("textC")}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
