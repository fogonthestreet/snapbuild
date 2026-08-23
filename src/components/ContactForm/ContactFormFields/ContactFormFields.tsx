import type { BaseSyntheticEvent } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import cx from "classnames";

import { copy } from "@/content/strings";
import type { FormValues } from "../ContactForm";
import styles from "./ContactFormFields.module.css";

type Props = {
  errors: FieldErrors<FormValues>;
  isSubmitting: boolean;
  register: UseFormRegister<FormValues>;
  onSubmit: (event?: BaseSyntheticEvent) => Promise<void>;
};

export default function ContactFormFields({
  errors,
  isSubmitting,
  register,
  onSubmit,
}: Props) {
  const field = (
    name: "name" | "company",
    label: string,
    placeholder: string,
  ) => (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        {...register(name)}
        placeholder={placeholder}
        aria-invalid={Boolean(errors[name])}
      />
      {errors[name] && (
        <small className={styles.error}>
          {errors[name]?.message as string}
        </small>
      )}
    </label>
  );

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className={styles.fields}>
        {field(
          "name",
          copy.ContactForm.nameLabel,
          copy.ContactForm.namePlaceholder,
        )}
        <label className={styles.field}>
          <span>{copy.ContactForm.emailLabel}</span>
          <input
            {...register("email")}
            type="email"
            placeholder={copy.ContactForm.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <small className={styles.error}>
              {errors.email.message as string}
            </small>
          )}
        </label>
        {field(
          "company",
          copy.ContactForm.companyLabel,
          copy.ContactForm.companyPlaceholder,
        )}
        <label className={styles.field}>
          <span>{copy.ContactForm.projectLabel}</span>
          <select
            {...register("project")}
            aria-invalid={Boolean(errors.project)}
          >
            <option disabled value="">
              {copy.ContactForm.projectPlaceholder}
            </option>
            <option value="website">{copy.ContactForm.projectWebsite}</option>
            <option value="campaign">{copy.ContactForm.projectCampaign}</option>
            <option value="presentation">
              {copy.ContactForm.projectPresentation}
            </option>
            <option value="system">{copy.ContactForm.projectSystem}</option>
          </select>
          {errors.project && (
            <small className={styles.error}>
              {errors.project.message as string}
            </small>
          )}
        </label>
        <label className={styles.field}>
          <span>{copy.ContactForm.tariffLabel}</span>
          <select {...register("tariff")} aria-invalid={Boolean(errors.tariff)}>
            <option disabled value="">
              {copy.ContactForm.tariffPlaceholder}
            </option>
            <option value="start">{copy.ContactForm.tariffStart}</option>
            <option value="team">{copy.ContactForm.tariffTeam}</option>
            <option value="enterprise">
              {copy.ContactForm.tariffEnterprise}
            </option>
          </select>
          {errors.tariff && (
            <small className={styles.error}>
              {errors.tariff.message as string}
            </small>
          )}
        </label>
        <label className={cx(styles.field, styles.fullField)}>
          <span>{copy.ContactForm.messageLabel}</span>
          <textarea
            {...register("message")}
            placeholder={copy.ContactForm.messagePlaceholder}
            rows={4}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && (
            <small className={styles.error}>
              {errors.message.message as string}
            </small>
          )}
        </label>
      </div>
      <label className={styles.consent}>
        <input {...register("consent")} type="checkbox" />
        <span>{copy.ContactForm.consent}</span>
      </label>
      {errors.consent && (
        <small className={cx(styles.consentError, styles.error)}>
          {errors.consent.message as string}
        </small>
      )}
      <button
        className={styles.submitButton}
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? copy.ContactForm.submitting : copy.ContactForm.submit}
        <span>→</span>
      </button>
    </form>
  );
}
