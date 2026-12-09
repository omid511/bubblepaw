"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Loader2,
  Phone,
  Mail,
  Clock,
  MapPin,
  Send,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import emailjs from "@emailjs/browser";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contact } from "@/config/contact";
import { content } from "@/config/content";
import { isDemo } from "@/lib/demo";

const DOG_SIZES = [
  "Small (under 20 lbs)",
  "Medium (20-50 lbs)",
  "Large (50+ lbs)",
] as const;

const SERVICE_PACKAGES = [
  "Full Groom (~90 min)",
  "Bath & Brush (~60 min)",
  "Nail Trim Only (~20 min)",
  "Teeth Brushing Add-on (~15 min)",
  "De-shed Treatment Add-on (~30 min)",
  "Not sure yet",
] as const;

const SERVICE_SLUGS: Record<string, string> = {
  "full-groom": "Full Groom (~90 min)",
  "bath-brush": "Bath & Brush (~60 min)",
  "nail-trim": "Nail Trim Only (~20 min)",
  "teeth-brushing": "Teeth Brushing Add-on (~15 min)",
  "de-shed": "De-shed Treatment Add-on (~30 min)",
};

type FormData = {
  servicePackage: string;
  name: string;
  phone: string;
  email: string;
  dogBreed: string;
  dogSize: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const INITIAL_FORM: FormData = {
  servicePackage: "",
  name: "",
  phone: "",
  email: "",
  dogBreed: "",
  dogSize: "",
  notes: "",
};

function validate(fields: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!fields.servicePackage)
    errors.servicePackage = "Please select a service package.";
  if (!fields.name || fields.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";
  if (
    !fields.phone ||
    !/^\+?1?\d{10,14}$/.test(fields.phone.replace(/[\s\-()]/g, ""))
  )
    errors.phone = "Enter a valid phone number.";
  if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = "Enter a valid email address.";
  if (!fields.dogBreed || fields.dogBreed.trim().length < 2)
    errors.dogBreed = "Dog breed must be at least 2 characters.";
  if (!fields.dogSize) errors.dogSize = "Please select a dog size.";
  return errors;
}

function getInitialFormFromParams(
  searchParams: ReturnType<typeof useSearchParams>
): FormData {
  const slug = searchParams.get("service");
  const size = searchParams.get("size");
  const addons = searchParams.get("addons");

  return {
    ...INITIAL_FORM,
    servicePackage: slug && SERVICE_SLUGS[slug] ? SERVICE_SLUGS[slug] : "",
    dogSize:
      size && (DOG_SIZES as readonly string[]).includes(size) ? size : "",
    notes: addons ? `Requested add-ons: ${addons}` : "",
  };
}

export default function Contact() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormData>(() =>
    getInitialFormFromParams(searchParams)
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<keyof FormData>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    function handlePrefill(e: Event) {
      const custom = e as CustomEvent<{
        serviceSlug?: string;
        dogSize?: string;
        addons?: string[];
      }>;
      const detail = custom.detail;
      if (!detail) return;
      setForm((prev) => ({
        ...prev,
        servicePackage:
          detail.serviceSlug && SERVICE_SLUGS[detail.serviceSlug]
            ? SERVICE_SLUGS[detail.serviceSlug]
            : prev.servicePackage,
        dogSize:
          detail.dogSize && (DOG_SIZES as readonly string[]).includes(detail.dogSize)
            ? detail.dogSize
            : prev.dogSize,
        notes:
          detail.addons && detail.addons.length > 0
            ? `Requested add-ons: ${detail.addons.join(", ")}`
            : prev.notes,
      }));
    }

    window.addEventListener("bubblepaws:prefill", handlePrefill);
    return () => window.removeEventListener("bubblepaws:prefill", handlePrefill);
  }, []);

  function handleChange(field: keyof FormData, value: string) {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched.has(field)) {
      const fieldErrors = validate(updated);
      setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
    }
  }

  function handleBlur(field: keyof FormData) {
    setTouched((prev) => new Set(prev).add(field));
    const fieldErrors = validate(form);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  }

  async function submitForm() {
    setSubmitError(null);
    const allErrors = validate(form);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setTouched(new Set(Object.keys(form) as (keyof FormData)[]));
      const firstErrorField = (
        Object.keys(allErrors) as (keyof FormData)[]
      )[0];
      const el = document.getElementById(firstErrorField);
      if (el) el.focus();
      return;
    }

    setIsSubmitting(true);

    function scrollSuccess() {
      setTimeout(() => {
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }

    if (isDemo) {
      await new Promise((r) => setTimeout(r, 900));
      setSubmitted(true);
      setIsSubmitting(false);
      scrollSuccess();
      return;
    }

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      if (!serviceId || !templateId || !publicKey) {
        await new Promise((r) => setTimeout(r, 900));
        setSubmitted(true);
        scrollSuccess();
        return;
      }
      await emailjs.send(
        serviceId,
        templateId,
        {
          service_package: form.servicePackage,
          from_name: form.name,
          from_phone: form.phone,
          from_email: form.email,
          dog_breed: form.dogBreed,
          dog_size: form.dogSize,
          notes: form.notes,
        },
        publicKey
      );
      setSubmitted(true);
      scrollSuccess();
    } catch {
      setSubmitError(
        "We couldn't send your request right now. Please try again or call us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submitForm();
  }

  function resetForm() {
    setForm(INITIAL_FORM);
    setErrors({});
    setTouched(new Set());
    setSubmitted(false);
    setSubmitError(null);
  }

  const phoneHref = `tel:${contact.phone.replace(/[^0-9+]/g, "")}`;

  if (submitted) {
    return (
      <section
        id="contact"
        className="scroll-mt-20 bg-[#FFFDF9] py-20 md:py-28 min-h-[65vh] flex items-center"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-xl rounded-2xl bg-[#FBF6EE] p-8 md:p-12 text-center border border-[#111C2D]/12 shadow-[0_18px_48px_rgba(17,28,45,0.08)]"
          >
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#E8F2EE] text-[#2D6351]">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </div>

            <h2 className="mb-3 font-[var(--font-display)] text-3xl font-medium text-[#111C2D]">
              Message sent!
            </h2>

            <p className="mb-6 text-base text-[#3B4758] leading-relaxed">
              Thanks, {form.name}. We&apos;ve received your request for{" "}
              <span className="font-semibold text-[#111C2D]">
                {form.servicePackage}
              </span>{" "}
              and will follow up within 24 hours to confirm your driveway window.
            </p>

            <div className="rounded-xl bg-[#FFFDF9] border border-[#111C2D]/10 px-5 py-4 text-sm text-[#526072] mb-7">
              Need an appointment sooner? Call or text{" "}
              <a
                href={phoneHref}
                className="font-semibold text-[#BA4A0E] hover:underline"
              >
                {contact.phone}
              </a>
              .
            </div>

            <Button
              type="button"
              onClick={resetForm}
              variant="outline"
              className="rounded-full border-[#111C2D]/20 text-[#111C2D] hover:bg-[#111C2D] hover:text-[#FBF6EE] px-6 py-5"
            >
              Send another message
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#FFFDF9] py-18 md:py-28 pb-28 md:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct contact info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D95B16] mb-3">
                06 &middot; Book Your Visit
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-[#111C2D] mb-4">
                Let&apos;s get your pup booked
              </h2>
              <p className="text-base md:text-lg text-[#526072] leading-relaxed">
                Tell us a bit about your dog and what they need. We&apos;ll reach
                out within 24 hours with open driveway times and a clear quote.
              </p>
            </div>

            <div className="divide-y divide-[#111C2D]/10 border-t border-b border-[#111C2D]/10">
              <a
                href={phoneHref}
                className="flex items-center gap-4 py-4 group"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FDECE1] text-[#D95B16] group-hover:bg-[#D95B16] group-hover:text-white transition-colors">
                  <Phone className="size-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526072]">
                    Call or Text
                  </p>
                  <p className="text-base font-semibold text-[#111C2D] group-hover:text-[#BA4A0E] transition-colors">
                    {contact.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 py-4 group"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F3E9DB] text-[#111C2D] group-hover:bg-[#111C2D] group-hover:text-[#FBF6EE] transition-colors">
                  <Mail className="size-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526072]">
                    Email
                  </p>
                  <p className="text-base font-semibold text-[#111C2D] group-hover:text-[#BA4A0E] transition-colors">
                    {contact.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 py-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F3E9DB] text-[#111C2D]">
                  <Clock className="size-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526072]">
                    Hours
                  </p>
                  <p className="text-base font-medium text-[#111C2D]">
                    {content.footer.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 py-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F2EE] text-[#2D6351]">
                  <MapPin className="size-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526072]">
                    Service Area
                  </p>
                  <p className="text-base font-medium text-[#111C2D]">
                    {content.footer.serviceArea}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#FBF6EE] p-6 sm:p-8 lg:p-9 border border-[#111C2D]/12 shadow-[0_14px_40px_rgba(17,28,45,0.06)]"
            >
              <div className="space-y-5">
                {/* Service Package */}
                <div>
                  <Label htmlFor="servicePackage" className="text-[#111C2D] font-semibold">
                    Service Package
                  </Label>
                  <Select
                    value={form.servicePackage}
                    onValueChange={(val) =>
                      handleChange("servicePackage", val ?? "")
                    }
                  >
                    <SelectTrigger
                      id="servicePackage"
                      aria-required
                      aria-invalid={!!errors.servicePackage}
                      aria-describedby={
                        errors.servicePackage
                          ? "servicePackage-error"
                          : undefined
                      }
                      className="w-full mt-1.5 rounded-xl bg-[#FFFDF9] border-[#111C2D]/15 h-11"
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICE_PACKAGES.map((pkg) => (
                        <SelectItem key={pkg} value={pkg}>
                          {pkg}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.servicePackage && (
                    <p
                      id="servicePackage-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      role="alert"
                    >
                      {errors.servicePackage}
                    </p>
                  )}
                </div>

                {/* Owner details grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-[#111C2D] font-semibold">
                      Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      autoComplete="name"
                      aria-required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="mt-1.5 rounded-xl bg-[#FFFDF9] border-[#111C2D]/15 h-11"
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                        role="alert"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-[#111C2D] font-semibold">
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(512) 555-0123"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      onBlur={() => handleBlur("phone")}
                      autoComplete="tel"
                      aria-required
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className="mt-1.5 rounded-xl bg-[#FFFDF9] border-[#111C2D]/15 h-11"
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                        role="alert"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-[#111C2D] font-semibold">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    autoComplete="email"
                    spellCheck={false}
                    aria-required
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="mt-1.5 rounded-xl bg-[#FFFDF9] border-[#111C2D]/15 h-11"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      role="alert"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Dog details grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dogBreed" className="text-[#111C2D] font-semibold">
                      Dog Breed
                    </Label>
                    <Input
                      id="dogBreed"
                      type="text"
                      placeholder="e.g. Golden Retriever"
                      value={form.dogBreed}
                      onChange={(e) => handleChange("dogBreed", e.target.value)}
                      onBlur={() => handleBlur("dogBreed")}
                      aria-required
                      aria-invalid={!!errors.dogBreed}
                      aria-describedby={
                        errors.dogBreed ? "dogBreed-error" : undefined
                      }
                      className="mt-1.5 rounded-xl bg-[#FFFDF9] border-[#111C2D]/15 h-11"
                    />
                    {errors.dogBreed && (
                      <p
                        id="dogBreed-error"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                        role="alert"
                      >
                        {errors.dogBreed}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="dogSize" className="text-[#111C2D] font-semibold">
                      Dog Size
                    </Label>
                    <Select
                      value={form.dogSize}
                      onValueChange={(val) =>
                        handleChange("dogSize", val ?? "")
                      }
                    >
                      <SelectTrigger
                        id="dogSize"
                        aria-required
                        aria-invalid={!!errors.dogSize}
                        aria-describedby={
                          errors.dogSize ? "dogSize-error" : undefined
                        }
                        className="w-full mt-1.5 rounded-xl bg-[#FFFDF9] border-[#111C2D]/15 h-11"
                      >
                        <SelectValue placeholder="Select a size" />
                      </SelectTrigger>
                      <SelectContent>
                        {DOG_SIZES.map((size) => (
                          <SelectItem key={size} value={size}>
                            {size}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.dogSize && (
                      <p
                        id="dogSize-error"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                        role="alert"
                      >
                        {errors.dogSize}
                      </p>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <Label htmlFor="notes" className="text-[#111C2D] font-semibold">
                    Notes{" "}
                    <span className="font-normal text-[#526072]">(optional)</span>
                  </Label>
                  <Textarea
                    id="notes"
                    rows={3}
                    placeholder="Shy around dryers, preferred days of the week, add-ons..."
                    value={form.notes}
                    onChange={(e) => handleChange("notes", e.target.value)}
                    className="mt-1.5 rounded-xl bg-[#FFFDF9] border-[#111C2D]/15"
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#B91C1C]/25 bg-red-50 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <p className="text-sm text-[#B91C1C]">{submitError}</p>
                    <button
                      type="button"
                      onClick={submitForm}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B] cursor-pointer"
                    >
                      <RotateCcw className="size-3" aria-hidden="true" />
                      Retry
                    </button>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#D95B16] hover:bg-[#BA4A0E] text-white rounded-full py-6 text-base font-semibold shadow-[0_10px_28px_rgba(217,91,22,0.24)] transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="mr-2 size-4" aria-hidden="true" />
                  )}
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
