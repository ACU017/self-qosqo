"use client";

import styles from "./ChoosePackage.module.css";
import Marquee from "../../ui/Marquee";
import { useTranslations } from "next-intl";
import Slider from "./ConfigurePackage/Slider";
import PackageCard from "./ConfigurePackage/PackageCard";
import ServiceRow from "./ConfigurePackage/ServiceRow";
import Addons from "./ConfigurePackage/Addons";
import PriceBox, { SummaryItem } from "./ConfigurePackage/PriceBox";
import { useState, useMemo, useEffect } from "react";
import ContactForm, { ContactFormData } from "@/components/ui/ContactForm";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";

const PRICES = {
  PACK_ESSENTIAL: 29,
  PACK_PROFESSIONAL: 39,
  M365_BASIC: 6,
  M365_STANDARD: 12,
  M365_PREMIUM: 22,
  M365_MANAGEMENT: 8,
  ADDONS: {
    branding: 1499,
    asset: 999,
    website: 1999,
  },
};

export default function ChoosePackage() {
  const t = useTranslations("Managed.ChoosePackage");
  const c = useTranslations("PackageConfig");
  const m = useTranslations("Marquee");
  const f = useTranslations("Home.Contact");
  const h = useTranslations("HealthCheck.button");

  const [step, setStep] = useState<"welcome" | "config" | "summary" | "form">(
    "welcome",
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 767);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const shouldLock = isMobile && step !== "welcome";
    document.body.style.overflow = shouldLock ? "hidden" : "";
    document.body.style.height = shouldLock ? "100%" : "";

    return () => {
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, [step, isMobile]);

  useEffect(() => {
    if (!isMobile) return;
    window.scrollTo(0, 0);

    const container = document.querySelector(`.${styles.mobileWizard}`);
    if (container) {
      container.scrollTop = 0;
    }
  }, [step, isMobile]);

  const words = m.raw("items");

  useEffect(() => {
    if (!isMobile && step === "form") {
      document
        .getElementById("choose-package-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [step, isMobile]);


  const [config, setConfig] = useState({
    employees: 1,
    selectedPackage: "essential",
    services: {
      m365License: {
        enabled: false,
        type: "basic",
        count: 1,
      },
      m365Management: false,
    },
    addons: {
      branding: false,
      asset: false,
      website: false,
    },
  });

  const totals = useMemo(() => {
    const items: SummaryItem[] = [];
    let monthlyAcc = 0;
    let oneTimeAcc = 0;

    // 1. base pack - CATEGORY: 'package'
    const packPrice =
      config.selectedPackage === "essential"
        ? PRICES.PACK_ESSENTIAL
        : PRICES.PACK_PROFESSIONAL;
    const packTotal = config.employees * packPrice;
    monthlyAcc += packTotal;

    items.push({
      label: `${config.selectedPackage === "essential" ? "Essential" : "Professional"} Pack`,
      details: `(${config.employees} emp. × €${packPrice})`,
      price: `€${packTotal}`,
      category: "package",
    });

    // 2. Microsoft 365 Licenses - CATEGORY: 'service'
    if (config.services.m365License.enabled) {
      const typeKey =
        `M365_${config.services.m365License.type.toUpperCase()}` as keyof typeof PRICES;
      const licensePrice = PRICES[typeKey] as number;
      const licenseTotal = config.services.m365License.count * licensePrice;
      monthlyAcc += licenseTotal;

      items.push({
        label: `M365 ${config.services.m365License.type} License`,
        details: `(${config.services.m365License.count} num. × €${licensePrice})`,
        price: `€${licenseTotal}`,
        category: "service",
      });
    }

    // 3. Microsoft Management - CATEGORY: 'service'
    if (
      config.selectedPackage === "essential" &&
      config.services.m365Management
    ) {
      const managementTotal = config.employees * PRICES.M365_MANAGEMENT;
      monthlyAcc += managementTotal;

      items.push({
        label: "M365 Management",
        details: `(${config.employees} emp. × €${PRICES.M365_MANAGEMENT})`,
        price: `€${managementTotal}`,
        category: "service",
      });
    }

    // 4. Addons - CATEGORY: 'addon'
    if (config.addons.branding) {
      oneTimeAcc += PRICES.ADDONS.branding;
      items.push({
        label: "Branding Pack",
        price: `€${PRICES.ADDONS.branding}`,
        category: "addon",
      });
    }
    if (config.addons.asset) {
      oneTimeAcc += PRICES.ADDONS.asset;
      items.push({
        label: "Asset Management",
        price: `€${PRICES.ADDONS.asset}`,
        category: "addon",
      });
    }
    if (config.addons.website) {
      oneTimeAcc += PRICES.ADDONS.website;
      items.push({
        label: "Website Pack",
        price: `€${PRICES.ADDONS.website}`,
        category: "addon",
      });
    }

    return {
      monthly: `€${monthlyAcc}`,
      oneTime: oneTimeAcc > 0 ? `€${oneTimeAcc}` : "",
      total: `€${monthlyAcc + oneTimeAcc}`,
      items,
    };
  }, [config]);

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const resetStatus = () => setStatus("idle");
  // form
  const handleSubmit = async (data: ContactFormData) => {
    setStatus("sending");

    // info
    const packageDetails = totals.items
      .map((item) => `- ${item.label} ${item.details || ""}: ${item.price}`)
      .join("\n");

    const fullMessage = `
      ${data.message}
      
      --- PACKAGE CONFIG---
      ${packageDetails}
      
      MONTHLY TOTAL: ${totals.monthly}
      ONE TIME PAYMENT ADD-ON: ${totals.oneTime || "€0"}
      STIMATED TOTAL: ${totals.total}
    `;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          message: fullMessage,
        }),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error sending form:", error);
      setStatus("error");
    }
  };

  return (
    <section className={styles.sectionContainer} id="choose-package-section">
      {isMobile ? (
        <div
          className={`${styles.mobileWizard} ${step !== "welcome" ? styles.fullScreen : ""}`}
        >
          {/* WELCOME */}
          {step === "welcome" && (
            <div className={styles.welcomeView}>
              <div className={styles.headerContainer}>
                <h2>{t("title")}</h2>
                <h3>{t("subTitle")}</h3>
              </div>
              <Button
                variant="primary"
                onClick={() => setStep("config")}
                className={styles.btnFull}
              >
                {c("start")}
              </Button>
            </div>
          )}

          {/* CONFIG*/}
          {step === "config" && (
            <div className={styles.configStep}>
              {/* top */}
              <div className={styles.topNavMobile}>
                <div
                  className={styles.backContainer}
                  onClick={() => setStep("welcome")}
                >
                  <ArrowLeft size={18} />
                  <span className={styles.link}>{h("backHome")}</span>
                </div>
                <div
                  className={styles.closeContainer}
                  onClick={() => setStep("welcome")}
                >
                  <span className={styles.link}>{h("close")}</span>
                </div>
              </div>

              {/*  Scroll content */}
              <div className={styles.scrollContentMobile}>
                {/* Slider */}
                <div className={styles.slider}>
                  <div className={styles.titleContainer}>
                    <p className={styles.bold}>{t("titleB")}</p>
                    <p className={styles.grey}>{t("subTitleB")}</p>
                  </div>
                  <Slider
                    value={config.employees}
                    onChange={(val) => {
                      const newPackage =
                        val >= 4 ? "professional" : "essential";
                      setConfig({
                        ...config,
                        employees: val,
                        selectedPackage: newPackage,
                      });
                    }}
                  />
                </div>

                {/* Packages */}
                <div className={styles.packages}>
                  <div className={styles.titleContainer}>
                    <p className={styles.bold}>{t("titleC")}</p>
                    <p className={styles.grey}>{t("subTitleC")}</p>
                  </div>
                  <div className={styles.packagesWrapperMobile}>
                    <PackageCard
                      type={c("essential.type")}
                      description={c("essential.description")}
                      price={c("essential.price")}
                      text={c("essential.text")}
                      mobileTxt={c("professional.mobileTxt")}
                      isSelected={config.selectedPackage === "essential"}
                      onSelect={() =>
                        setConfig({ ...config, selectedPackage: "essential" })
                      }
                    />

                    <PackageCard
                      type={c("professional.type")}
                      description={c("professional.description")}
                      price={c("professional.price")}
                      text={c("professional.text")}
                      mobileTxt={c("professional.mobileTxt")}
                      isRecommended
                      isSelected={config.selectedPackage === "professional"}
                      onSelect={() =>
                        setConfig({
                          ...config,
                          selectedPackage: "professional",
                        })
                      }
                    />
                  </div>
                </div>

                {/* Services */}
                <div className={styles.services}>
                  <div className={styles.titleContainer}>
                    <p className={styles.bold}>{t("titleD")}</p>
                    <p className={styles.grey}>{t("subTitleD")}</p>
                  </div>
                  <div className={styles.servicesWrapperMobile}>
                    <ServiceRow
                      label={c("labelA")}
                      variant="with-controls"
                      hasSelect={true}
                      hasNumber={false}
                      isSelected={config.services.m365License.enabled}
                      selectedValue={config.services.m365License.type}
                      onSelectedChange={(val) =>
                        setConfig({
                          ...config,
                          services: {
                            ...config.services,
                            m365License: {
                              ...config.services.m365License,
                              enabled: val,
                            },
                          },
                        })
                      }
                      onTypeChange={(type) =>
                        setConfig({
                          ...config,
                          services: {
                            ...config.services,
                            m365License: {
                              ...config.services.m365License,
                              type: type,
                            },
                          },
                        })
                      }
                    />
                    <ServiceRow
                      label={c("labelC")}
                      variant="input-only"
                      hasNumber={true}
                      numberValue={config.services.m365License.count}
                      onNumberChange={(num) =>
                        setConfig({
                          ...config,
                          services: {
                            ...config.services,
                            m365License: {
                              ...config.services.m365License,
                              count: num,
                            },
                          },
                        })
                      }
                    />
                    {config.selectedPackage !== "professional" && (
                      <ServiceRow
                        label={c("labelB")}
                        variant="default"
                        isSelected={config.services.m365Management}
                        onSelectedChange={(val) =>
                          setConfig({
                            ...config,
                            services: {
                              ...config.services,
                              m365Management: val,
                            },
                          })
                        }
                      />
                    )}
                    <p className={styles.noteText}>{t("text")}</p>
                  </div>
                </div>

                {/* Addons */}
                <div className={styles.addons}>
                  <div className={styles.titleContainer}>
                    <p className={styles.bold}>{t("titleE")}</p>
                    <p className={styles.grey}>{t("subTitleE")}</p>
                  </div>

                  <div className={styles.addonsWrapperMobile}>
                    <Addons
                      type={c("addons.typeA")}
                      description={c("addons.descriptionA")}
                      price="€1499"
                      list={c.raw("addons.listA")}
                      isSelected={config.addons.branding}
                      onSelect={(val) =>
                        setConfig({
                          ...config,
                          addons: { ...config.addons, branding: val },
                        })
                      }
                    />
                    <Addons
                      type={c("addons.typeB")}
                      description={c("addons.descriptionB")}
                      price="€999"
                      list={c.raw("addons.listB")}
                      isSelected={config.addons.asset}
                      onSelect={(val) =>
                        setConfig({
                          ...config,
                          addons: { ...config.addons, asset: val },
                        })
                      }
                    />
                    <Addons
                      type={c("addons.typeC")}
                      description={c("addons.descriptionC")}
                      price="€1999"
                      list={c.raw("addons.listC")}
                      isSelected={config.addons.website}
                      onSelect={(val) =>
                        setConfig({
                          ...config,
                          addons: { ...config.addons, website: val },
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* button fixed */}
              <div className={styles.footerNavMobile}>
                <Button
                  variant="primary"
                  onClick={() => setStep("summary")}
                  className={styles.btnFull}
                  iconEnd={<ArrowRight size={18} />}
                >
                  {c("estimated")}
                </Button>
              </div>
            </div>
          )}

          {/* SUMMARY */}
          {step === "summary" && (
            <div className={styles.summaryStep}>
              <div className={styles.topNavMobile}>
                <div
                  className={styles.backContainer}
                  onClick={() => setStep("config")}
                >
                  <ArrowLeft size={18} />
                  <span className={styles.link}>{t("change")}</span>
                </div>
                <div
                  className={styles.closeContainer}
                  onClick={() => setStep("welcome")}
                >
                  <span className={styles.link}>{h("close")}</span>
                </div>
              </div>

              <PriceBox
                monthly={totals.monthly}
                oneTime={totals.oneTime}
                total={totals.total}
                items={totals.items}
                onRequest={() => setStep("form")}
              />
            </div>
          )}

          {/* FORM */}
          {step === "form" && (
            <div className={styles.formStep}>
              <div className={styles.topNavMobile}>
                <div
                  className={styles.backContainer}
                  onClick={() => setStep("summary")}
                >
                  <ArrowLeft size={18} />
                  <span className={styles.link}>{h("backHome")}</span>
                </div>
                <div
                  className={styles.closeContainer}
                  onClick={() => setStep("welcome")}
                >
                  <span className={styles.link}>{h("close")}</span>
                </div>
              </div>
              <ContactForm
                onSubmit={handleSubmit}
                isConfigurator={true}
                isLoading={status === "sending"}
                isError={status === "error"}
                isSuccess={status === "success"}
                onReset={resetStatus}
              >
                <div className={styles.packageSummaryCard}>
                  <div className={styles.summaryFooter}>
                    <div className={styles.totalRow}>
                      <p>{c("total")}</p>
                      <p className={styles.totalAmount}> {totals.total}</p>
                    </div>
                    <div className={styles.separatorMobile}></div>
                  </div>
                </div>
              </ContactForm>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* DESKTOP VIEW*/}
          {step === "form" ? (
            <div className={styles.contactSection}>
              <div className={styles.headerContainerContact}>
                <h2>{t("titleForm")}</h2>
                <p>{t("textForm")}</p>
                <p>{t("textBForm")}</p>
                <p className={styles.disclaimer}>{t("disclaimerForm")}</p>
              </div>
              <div className={styles.formContainer}>
                <ContactForm
                  onSubmit={handleSubmit}
                  isConfigurator={true}
                  isLoading={status === "sending"}
                  isError={status === "error"}
                  isSuccess={status === "success"}
                  onReset={resetStatus}
                >
                  <div className={styles.packageSummaryCard}>
                    <p className={styles.summaryTitle}>{t("summaryTitle")}</p>

                    <div className={styles.summaryGrid}>
                      <div>
                        <p className={styles.colTitle}>{c("subtitleA")}</p>
                        {totals.items
                          .filter((i) => i.category === "package")
                          .map((item, idx) => (
                            <div key={idx}>
                              <p className={styles.colValue}>{item.label}</p>
                              <p className={styles.colDetail}>{item.details}</p>
                            </div>
                          ))}
                      </div>

                      <div>
                        {totals.items.filter((i) => i.category === "service")
                          .length > 0 && (
                          <div className={styles.monthly}>
                            <p className={styles.colTitle}>{c("subtitleB")}</p>
                            {totals.items
                              .filter((i) => i.category === "service")
                              .map((item, idx) => (
                                <div key={idx}>
                                  <p className={styles.colValue}>
                                    {item.label}
                                  </p>
                                  <p className={styles.colDetailOT}>
                                    {item.details}
                                  </p>
                                </div>
                              ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <p className={styles.colTitle}>{c("subtitleC")}</p>
                        {/* one time*/}
                        {totals.items
                          .filter((i) => i.category === "addon")
                          .map((item, idx) => (
                            <p key={idx} className={styles.colValue}>
                              {item.label}
                            </p>
                          ))}
                      </div>
                    </div>

                    <div className={styles.summaryFooter}>
                      <div className={styles.separator}></div>
                      <div className={styles.footerContent}>
                        <button
                          onClick={() => setStep('config')}
                          className={styles.changeBtn}
                        >
                          {t("change")}
                          <ArrowRight size={20} />
                        </button>
                        <div className={styles.totalRow}>
                          <p>{c("total")}</p>
                          <p className={styles.totalAmount}> {totals.total}</p>
                        </div>
                      </div>
                      <div className={styles.separator}></div>
                    </div>
                  </div>
                </ContactForm>
                <div>
                  <p className={styles.lightText}>{f("textC")}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.chooseView}>
              <div className={styles.headerContainer}>
                <h2>{t("title")}</h2>
                <h3>{t("subTitle")}</h3>
              </div>

              <div className={styles.contentH}>
                <div className={styles.packagesContainer}>
                  <div className={styles.slider}>
                    <div className={styles.titleContainer}>
                      <p className={styles.bold}>{t("titleB")}</p>
                      <p className={styles.grey}>{t("subTitleB")}</p>
                    </div>

                    <Slider
                      value={config.employees}
                      onChange={(val) => {
                        const newPackage =
                          val >= 4 ? "professional" : "essential";
                        setConfig({
                          ...config,
                          employees: val,
                          selectedPackage: newPackage,
                        });
                      }}
                    />
                  </div>

                  <div className={styles.packages}>
                    <div className={styles.titleContainer}>
                      <p className={styles.bold}>{t("titleC")}</p>
                      <p className={styles.grey}>{t("subTitleC")}</p>
                    </div>
                    <div className={styles.packagesWrapper}>
                      <PackageCard
                        type={c("essential.type")}
                        description={c("essential.description")}
                        price={c("essential.price")}
                        text={c("essential.text")}
                        mobileTxt={c("professional.mobileTxt")}
                        isSelected={config.selectedPackage === "essential"}
                        onSelect={() =>
                          setConfig({ ...config, selectedPackage: "essential" })
                        }
                      />

                      <PackageCard
                        type={c("professional.type")}
                        description={c("professional.description")}
                        price={c("professional.price")}
                        text={c("professional.text")}
                        mobileTxt={c("professional.mobileTxt")}
                        isRecommended
                        isSelected={config.selectedPackage === "professional"}
                        onSelect={() =>
                          setConfig({
                            ...config,
                            selectedPackage: "professional",
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className={styles.services}>
                    <div className={styles.titleContainer}>
                      <p className={styles.bold}>{t("titleD")}</p>
                      <p className={styles.grey}>{t("subTitleD")}</p>
                    </div>
                    <div className={styles.servicesWrapper}>
                      <div className={styles.topRow}>
                        <ServiceRow
                          label={c("labelA")}
                          variant="with-controls"
                          hasSelect={true}
                          hasNumber={false}
                          isSelected={config.services.m365License.enabled}
                          selectedValue={config.services.m365License.type}
                          onSelectedChange={(val) =>
                            setConfig({
                              ...config,
                              services: {
                                ...config.services,
                                m365License: {
                                  ...config.services.m365License,
                                  enabled: val,
                                },
                              },
                            })
                          }
                          onTypeChange={(type) =>
                            setConfig({
                              ...config,
                              services: {
                                ...config.services,
                                m365License: {
                                  ...config.services.m365License,
                                  type: type,
                                },
                              },
                            })
                          }
                        />
                        <ServiceRow
                          label={c("labelC")}
                          variant="input-only"
                          hasNumber={true}
                          numberValue={config.services.m365License.count}
                          onNumberChange={(num) =>
                            setConfig({
                              ...config,
                              services: {
                                ...config.services,
                                m365License: {
                                  ...config.services.m365License,
                                  count: num,
                                },
                              },
                            })
                          }
                        />
                      </div>
                      <div className={styles.bottomRow}>
                        {config.selectedPackage !== "professional" && (
                          <ServiceRow
                            label={c("labelB")}
                            variant="default"
                            isSelected={config.services.m365Management}
                            onSelectedChange={(val) =>
                              setConfig({
                                ...config,
                                services: {
                                  ...config.services,
                                  m365Management: val,
                                },
                              })
                            }
                          />
                        )}
                        <p className={styles.noteText}>{t("text")}</p>
                      </div>
                    </div>
                  </div>

                  <div className={styles.addons}>
                    <div className={styles.titleContainer}>
                      <p className={styles.bold}>{t("titleE")}</p>
                      <p className={styles.grey}>{t("subTitleE")}</p>
                    </div>

                    <div className={styles.addonsWrapper}>
                      <Addons
                        type={c("addons.typeA")}
                        description={c("addons.descriptionA")}
                        price="€1499"
                        list={c.raw("addons.listA")}
                        isSelected={config.addons.branding}
                        onSelect={(val) =>
                          setConfig({
                            ...config,
                            addons: { ...config.addons, branding: val },
                          })
                        }
                      />
                      <Addons
                        type={c("addons.typeB")}
                        description={c("addons.descriptionB")}
                        price="€999"
                        list={c.raw("addons.listB")}
                        isSelected={config.addons.asset}
                        onSelect={(val) =>
                          setConfig({
                            ...config,
                            addons: { ...config.addons, asset: val },
                          })
                        }
                      />
                      <Addons
                        type={c("addons.typeC")}
                        description={c("addons.descriptionC")}
                        price="€1999"
                        list={c.raw("addons.listC")}
                        isSelected={config.addons.website}
                        onSelect={(val) =>
                          setConfig({
                            ...config,
                            addons: { ...config.addons, website: val },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.price}>
                  <PriceBox
                    monthly={totals.monthly}
                    oneTime={totals.oneTime}
                    total={totals.total}
                    items={totals.items}
                    onRequest={() => setStep("form")}
                  />
                </div>
              </div>
            </div>
          )}
        </>
      )}
      <div className={styles.marqueeContainer}>
        <Marquee variant="secondary" items={words} />
      </div>
    </section>
  );
}
