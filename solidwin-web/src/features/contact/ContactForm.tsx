"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { SelectField, TextareaField, TextField, CheckboxField } from "@/components/ui/Field";
import { mockInquiryService, type InquiryService } from "@/services/inquiry";
import { contactSchema, type ContactInput } from "./schema";
import styles from "./ContactForm.module.css";

interface ContactFormProps {
  service?: Pick<InquiryService, "submitContact">;
}

type Status = "idle" | "success" | "error";

export function ContactForm({ service = mockInquiryService }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  // One id per form session: retries and double clicks reuse it (idempotency).
  const requestId = useRef<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      location: "",
      division: "",
      message: "",
      consent: true,
    },
  });

  const submit = async (values: ContactInput) => {
    setStatus("idle");
    requestId.current ??= crypto.randomUUID();
    const enrichedMessage = [
      values.company ? `Company: ${values.company}` : null,
      values.location ? `Location: ${values.location}` : null,
      values.message,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const result = await service.submitContact({
        name: values.name,
        email: values.email,
        phone: values.phone,
        division: values.division,
        message: enrichedMessage,
        consent: values.consent,
        requestId: requestId.current,
      });
      if (!result.ok) throw new Error("Submission rejected");
      setStatus("success");
      toast.success("Enquiry received! Our team will respond shortly.");
      reset();
      requestId.current = null;
    } catch {
      setStatus("error");
      toast.error("Something went wrong sending your enquiry. Please try again.");
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => handleSubmit(submit)(event);

  return (
    <form onSubmit={onSubmit} noValidate className={styles.form} aria-label="Contact form">
      <div className={styles.grid}>
        <TextField
          label="Full name"
          placeholder="Enter your name"
          autoComplete="name"
          required
          error={errors.name?.message}
          {...register("name")}
        />

        <TextField
          label="Email address"
          placeholder="name@example.com"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register("email")}
        />

        <TextField
          label="Phone number"
          placeholder="Enter phone number"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />

        <TextField
          label="Company (optional)"
          placeholder="Company name"
          autoComplete="organization"
          error={errors.company?.message}
          {...register("company")}
        />

        <TextField
          label="Project / site location"
          placeholder="Enter location"
          error={errors.location?.message}
          {...register("location")}
        />

        <SelectField
          label="Subject"
          error={errors.division?.message}
          {...register("division")}
        >
          <option value="">Select inquiry type</option>
          <option value="Construction Services">Project enquiries — Construction</option>
          <option value="Ready-Mix Concrete">Materials — Ready-Mix Concrete</option>
          <option value="Precast Concrete">Materials — Precast &amp; Blocks</option>
          <option value="Hardware & Equipment">Hardware &amp; Equipment</option>
          <option value="Technical Guidance">Technical guidance</option>
        </SelectField>
      </div>

      <TextareaField
        label="Message / requirements"
        placeholder="Describe your project or product requirements"
        required
        rows={4}
        error={errors.message?.message}
        {...register("message")}
      />

      <CheckboxField
        label="I agree to be contacted about this enquiry."
        description="We will use your details to respond to your enquiry."
        {...register("consent")}
      />

      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting} withArrow>
          {isSubmitting ? "Submitting..." : "Submit inquiry"}
        </Button>
      </div>

      {status === "success" && (
        <p className={styles.notice} role="status">
          Thank you—your enquiry has been received. Our team will respond shortly.
        </p>
      )}
      {status === "error" && (
        <p className={styles.errorNotice} role="alert">
          Something went wrong sending your enquiry. Please try again.
        </p>
      )}
    </form>
  );
}
