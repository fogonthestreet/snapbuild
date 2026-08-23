"use client";
import { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import cx from "classnames";
import { copy } from "@/content/strings";
import revealStyles from "../ScrollReveal/ScrollReveal.module.css";
import styles from "./ContactForm.module.css";
import ContactFormFields from "./ContactFormFields/ContactFormFields";
import ContactFormIntro from "./ContactFormIntro/ContactFormIntro";
import ContactFormSuccess from "./ContactFormSuccess/ContactFormSuccess";
export type FormValues = {
  name: string;
  email: string;
  company: string;
  project: string;
  tariff: string;
  message: string;
  consent: boolean;
};
const schema = yup.object({
  name: yup.string().trim().required(copy.ContactForm.required),
  email: yup
    .string()
    .trim()
    .email(copy.ContactForm.invalidEmail)
    .required(copy.ContactForm.required),
  company: yup.string().trim().required(copy.ContactForm.required),
  project: yup.string().required(copy.ContactForm.required),
  tariff: yup.string().required(copy.ContactForm.required),
  message: yup
    .string()
    .trim()
    .min(20, copy.ContactForm.messageTooShort)
    .required(copy.ContactForm.required),
  consent: yup
    .boolean()
    .oneOf([true], copy.ContactForm.consentRequired)
    .required(),
});
export default function ContactForm() {
  const [isSent, setIsSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      project: "",
      tariff: "",
      message: "",
      consent: false,
    },
  });
  useEffect(() => {
    const selectTariff = (event: Event) => {
      const tariff = (event as CustomEvent<string>).detail;
      if (tariff === "start" || tariff === "team" || tariff === "enterprise")
        setValue("tariff", tariff);
    };
    window.addEventListener("snapbuild:tariff-selected", selectTariff);
    return () =>
      window.removeEventListener("snapbuild:tariff-selected", selectTariff);
  }, [setValue]);
  const onSubmit = async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    setIsSent(true);
  };
  const sendAnother = () => {
    setIsSent(false);
    reset();
  };
  return (
    <section
      className={cx(styles.section, revealStyles.reveal)}
      data-cms-section="contact-form"
      data-scroll-reveal=""
      id="contact-form"
    >
      <ContactFormIntro />
      <div className={styles.formPanel}>
        {isSent ? (
          <ContactFormSuccess onSendAnother={sendAnother} />
        ) : (
          <ContactFormFields
            errors={errors}
            isSubmitting={isSubmitting}
            register={register}
            onSubmit={handleSubmit(onSubmit)}
          />
        )}
      </div>
    </section>
  );
}
