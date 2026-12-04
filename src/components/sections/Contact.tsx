"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Loader2, Mail, MapPin } from "lucide-react";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { submitContact } from "@/lib/api";
import { site } from "@/lib/site-data";
import type { ContactFormData } from "@/types";

type FormErrors = Partial<Record<keyof ContactFormData, string>>;
type SubmitStatus = {
  kind: "success" | "error" | "info";
  message: string;
} | null;

const emptyForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setStatus(null);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2) nextErrors.name = "Please enter your name.";
    else if (name.length > 100) nextErrors.name = "Name must be at most 100 characters.";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    } else if (email.length > 254) {
      nextErrors.email = "Email must be at most 254 characters.";
    }

    if (subject.length < 2) nextErrors.subject = "Please enter a subject.";
    else if (subject.length > 200) {
      nextErrors.subject = "Subject must be at most 200 characters.";
    }

    if (message.length < 10) {
      nextErrors.message = "Please write at least 10 characters.";
    } else if (message.length > 5000) {
      nextErrors.message = "Message must be at most 5000 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus(null);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus({ kind: "info", message: "Sending your message..." });

    try {
      const result = await submitContact(form);
      setForm(emptyForm);
      setStatus(
        result.notificationDelivered
          ? {
              kind: "success",
              message: "Thank you — your message has been received and saved.",
            }
          : {
              kind: "info",
              message:
                "Your message was received and saved, but the email notification could not be delivered. I'll still read it here.",
            },
      );
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message. Please try again later.",
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    "w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-5 py-4 focus:border-brand outline-none transition-all placeholder:text-gray-700 text-sm";

  return (
    <section
      id="contact"
      className="min-h-screen w-full text-white py-20 px-6 md:px-12 lg:px-24 flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="bg-gradient-to-r from-brand to-brand-deep bg-clip-text text-transparent font-mono tracking-[0.3em] uppercase text-xs mb-2 font-bold">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Let&apos;s Work <span className="text-brand border-b-4 border-brand/30">Together</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-xl leading-relaxed">
            Have a project idea, collaboration opportunity or just want to connect?
            Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your Name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={fieldClass}
                />
                {errors.name && (
                  <p id="name-error" className="text-brand text-xs">{errors.name}</p>
                )}
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="your@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="email-error" className="text-brand text-xs">{errors.email}</p>
                )}
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="subject" className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(event) => updateField("subject", event.target.value)}
                  placeholder="What would you like to talk about?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className={fieldClass}
                />
                {errors.subject && (
                  <p id="subject-error" className="text-brand text-xs">{errors.subject}</p>
                )}
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  placeholder="Your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${fieldClass} resize-none`}
                />
                {errors.message && (
                  <p id="message-error" className="text-brand text-xs">{errors.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={reduceMotion || isSubmitting ? undefined : { scale: 1.02 }}
                whileTap={reduceMotion || isSubmitting ? undefined : { scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-brand to-[#8a0e0e] text-white font-bold rounded-xl shadow-lg shadow-brand/20 flex items-center justify-center gap-2 hover:opacity-90 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <ArrowRight size={17} aria-hidden="true" />
                  </>
                )}
              </motion.button>

              {status && (
                <p
                  role={status.kind === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`text-sm leading-relaxed ${
                    status.kind === "error"
                      ? "text-brand"
                      : status.kind === "success"
                        ? "text-emerald-400"
                        : "text-gray-400"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 30 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:pl-12 space-y-10"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Let&apos;s Connect</h3>
              <p className="text-gray-400 leading-relaxed max-w-md">
                I&apos;m always interested in hearing about new projects and opportunities.
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>

            <div className="space-y-5">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 text-gray-300 hover:text-brand transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-red-600/10 flex items-center justify-center text-brand shrink-0">
                  <Mail aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500">Email</p>
                  <p className="text-sm md:text-base">{site.email}</p>
                </div>
              </a>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 rounded-2xl bg-red-600/10 flex items-center justify-center text-brand shrink-0">
                  <MapPin aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500">Focus</p>
                  <p className="text-sm md:text-base">Full Stack Web Development</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
                Find me online
              </p>
              <SocialLinks hoverClass="hover:border-brand hover:bg-brand hover:text-white" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
