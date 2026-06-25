import React, { useState, ChangeEvent, FormEvent } from "react";
import Button from "./Button";
import styles from "./ContactForm.module.css";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Turnstile } from "@marsidev/react-turnstile";

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  selection?: string | string[];
  terms: boolean;
  turnstileToken?: string;
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => void;
  onReset?: () => void;
  isHealthCheck?: boolean;
  isConfigurator?: boolean;
  isLoading?: boolean;
  isError?: boolean;
  isSuccess?: boolean;
  children?: React.ReactNode;
}
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\s-()]*$/;

const ContactForm: React.FC<ContactFormProps> = ({
  onSubmit,
  onReset,
  isHealthCheck = false,
  isConfigurator = false,
  isLoading = false,
  isError = false,
  isSuccess = false,
  children,
}) => {
  const t = useTranslations("ContactForm");
  const footer = useTranslations("Footer");
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  const shouldRenderTurnstile = !isConfigurator && turnstileSiteKey.length > 0;

  const [turnstileToken, setTurnstileToken] = useState<string>("");

  // Form state management
  const [data, setData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    selection: isHealthCheck ? "" : [],
    terms: false,
  });

  // New state for field-specific errors
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: boolean }>({
    name: false,
    email: false,
    phone: false,
    terms: false,
    turnstile: false,
  });

  // Handle input changes for text, tel, email and checkboxes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;

    // multiple choice handling
    if (name === "selection" && type === "checkbox") {
      const currentSelection = Array.isArray(data.selection)
        ? data.selection
        : [];
      const newSelection = checked
        ? [...currentSelection, value]
        : currentSelection.filter((item) => item !== value);

      setData((prev) => ({ ...prev, selection: newSelection }));
      if (isError && onReset) onReset();
      return;
    }

    // single choice handling for radio buttons
    if (name === "selection" && type === "radio") {
      setData((prev) => ({ ...prev, selection: value }));
      if (isError && onReset) onReset();
      return;
    }

    let val = name === "terms" ? checked : value;

    if (name === "phone" && typeof val === "string") {
      val = val.replace(/[^0-9+\s-()]/g, "");
    }

    if (isError && onReset) onReset();

    // Clear field error when user types
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: false }));
    }

    setData((prevData) => ({
      ...prevData,
      [name]: val,
    }));
  };

  // Form submission logic
  const manageSending = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanData = {
      ...data,
      selection: Array.isArray(data.selection)
        ? data.selection.join(", ")
        : data.selection,
      name: data.name.trim(),
      email: data.email.trim(),
      company: data.company?.trim(),
      phone: data.phone?.trim(),
      turnstileToken: turnstileToken,
    };

    // New validation logic for field errors
    const errors = {
      name: cleanData.name === "",
      email: !EMAIL_REGEX.test(cleanData.email),
      phone: cleanData.phone !== "" && !PHONE_REGEX.test(cleanData.phone),
      terms: !cleanData.terms,
    };

    setFieldErrors(errors);

    if (Object.values(errors).some((hasError) => hasError)) {
      return;
    }

    if (shouldRenderTurnstile && !turnstileToken) {
      setFieldErrors((prev) => ({ ...prev, turnstile: true }));
      return;
    }
    onSubmit(cleanData);
  };

  return (
    <form onSubmit={manageSending} className={styles.formContainer} noValidate>
      {/* package summary  */}
      {isConfigurator && children && (
        <div className={styles.configuratorDetail}>{children}</div>
      )}

      {/* first row */}
      <div className="row mb-3">
        <div className="col-6">
          <label
            htmlFor="name"
            className={`${styles.label} ${fieldErrors.name ? styles.labelError : ""}`}
          >
            {fieldErrors.name ? t("errors.name_required") : t("labels.name")}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            maxLength={70}
            className={`form-control ${styles.inputField} ${fieldErrors.name ? styles.inputError : ""}`}
            value={data.name}
            onChange={handleChange}
            placeholder="John Doe"
          />
        </div>
        <div className="col-6">
          <label
            htmlFor="email"
            className={`${styles.label} ${fieldErrors.email ? styles.labelError : ""}`}
          >
            {fieldErrors.email ? t("errors.email_required") : t("labels.email")}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            maxLength={70}
            className={`form-control ${styles.inputField} ${fieldErrors.email ? styles.inputError : ""}`}
            value={data.email}
            onChange={handleChange}
            placeholder="johndoe@example.com"
          />
        </div>
      </div>

      {/* second row*/}
      <div className="row mb-3">
        <div className="col-6">
          <label htmlFor="company" className={styles.label}>
            {t("labels.company")} {t("labels.optional")}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            maxLength={70}
            className={"form-control " + styles.inputField}
            value={data.company}
            onChange={handleChange}
            placeholder="QOSQO IT"
          />
        </div>
        <div className="col-6">
          <label
            htmlFor="phone"
            className={`${styles.label} ${fieldErrors.phone ? styles.labelError : ""}`}
          >
            {fieldErrors.phone
              ? t("errors.invalid_phone")
              : `${t("labels.phone")} ${t("labels.optional")}`}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={20}
            className={`form-control ${styles.inputField} ${fieldErrors.phone ? styles.inputError : ""}`}
            value={data.phone}
            onChange={handleChange}
            placeholder="+372 12345678"
          />
        </div>
      </div>

      {/* dynamic questions */}
      {!isConfigurator && (
        <div className="mb-4">
          <p className={styles.questionTitle}>
            {isHealthCheck ? t("questions.employees") : t("questions.help")}
          </p>
          {t(
            isHealthCheck
              ? "questions.employee_options"
              : "questions.service_options",
          )
            .split(",")
            .map((opt) => opt.trim())
            .map((option) => (
              <div key={option} className="form-check mb-2">
                <input
                  className="form-check-input"
                  type={isHealthCheck ? "radio" : "checkbox"}
                  name="selection"
                  id={option}
                  value={option}
                  checked={
                    isHealthCheck
                      ? data.selection === option
                      : Array.isArray(data.selection) &&
                        data.selection.includes(option)
                  }
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor={option}>
                  {option}
                </label>
              </div>
            ))}
        </div>
      )}

      {/* terms checkbox */}
      <div className="form-check mb-2">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          className={`form-check-input ${fieldErrors.terms ? styles.inputError : ""}`}
          checked={data.terms}
          onChange={handleChange}
        />
        <label
          htmlFor="terms"
          className={`${styles.checkboxLabel} ${fieldErrors.terms ? styles.labelError : ""}`}
        >
          {fieldErrors.terms ? (
            t("errors.terms_required")
          ) : (
            <span className={styles.checkboxTxt}>
              {t("checkboxA")}
              <Link
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.privacyLink}
              >
                {footer("privacy")}
              </Link>
              {t("checkboxB")}
            </span>
          )}
        </label>
      </div>
      {shouldRenderTurnstile && (
        <div className="mb-3 d-flex justify-content-center">
          <Turnstile
            siteKey={turnstileSiteKey}
            options={{
              theme: "light",
            }}
            onSuccess={(token) => {
              setTurnstileToken(token);
              setFieldErrors((prev) => ({ ...prev, turnstile: false }));
            }}
            onExpire={() => setTurnstileToken("")} // Prevent stale token submission
            onError={() => setTurnstileToken("")} // Prevent invalid token submission
          />
        </div>
      )}

      <Button
        variant="primary"
        type="submit"
        className={`${styles.btnForm} ${isError ? styles.btnError : ""} ${isSuccess ? styles.btnSuccess : ""}`}
        disabled={isLoading || isSuccess}
        iconEnd={isLoading ? <span className={styles.spinner}></span> : null}
      >
        {isLoading
          ? t("sending_message")
          : isError
            ? t("error_message")
            : isSuccess
              ? t("success_message")
              : t("button")}
      </Button>
    </form>
  );
};

export default ContactForm;
