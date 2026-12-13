"use client";

import { Suspense, useId, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ChevronDown,
  CircleCheck,
  Copy,
  LoaderCircle,
  MessageSquareText,
  Phone,
  TriangleAlert,
} from "lucide-react";

import { requestServiceOptions } from "@/lib/services";
import {
  normalize,
  summarize,
  validate,
  type FieldErrors,
  type ServiceRequest,
} from "@/lib/serviceRequest";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "sent" | "fallback";

const empty: ServiceRequest = {
  name: "",
  phone: "",
  email: "",
  service: "",
  propertyType: "",
  address: "",
  preferredDate: "",
  message: "",
};

const inputCls =
  "block w-full rounded-md border border-steel-300 bg-white px-4 py-3 text-ink shadow-[inset_0_1px_2px_rgb(11_13_16/0.04)] transition-colors placeholder:text-steel-400 hover:border-steel-400 focus:border-cool-500 focus:ring-2 focus:ring-cool-500/25 focus:outline-none aria-[invalid=true]:border-heat-500 aria-[invalid=true]:ring-heat-500/20";

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-display text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-heat-500" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-sans font-normal text-steel-500"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-steel-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-heat-600">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * The form is prerendered without URL data (the Suspense fallback), then
 * swapped on the client for a copy prefilled from links such as
 * /contact?service=ac-repair or /contact?property=commercial.
 */
export function ServiceRequestForm() {
  return (
    <Suspense fallback={<RequestForm />}>
      <RequestFormFromUrl />
    </Suspense>
  );
}

function RequestFormFromUrl() {
  const params = useSearchParams();
  const service = params.get("service") ?? "";
  const property = params.get("property") ?? "";
  const prefill: Partial<ServiceRequest> = {
    service: requestServiceOptions.some((o) => o.value === service) ? service : "",
    propertyType: property === "residential" || property === "commercial" ? property : "",
  };
  const now = new Date();
  const minDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  return <RequestForm key={`${service}|${property}`} prefill={prefill} minDate={minDate} />;
}

function RequestForm({
  prefill,
  minDate,
}: {
  prefill?: Partial<ServiceRequest>;
  minDate?: string;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [values, setValues] = useState<ServiceRequest>(() => ({ ...empty, ...prefill }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const set =
    (key: keyof ServiceRequest) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = normalize(values as unknown as Record<string, unknown>);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const honeypot = (form.elements.namedItem("company") as HTMLInputElement | null)?.value;
      const res = await fetch("/api/service-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot }),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      if (res.status === 422) {
        const json = await res.json().catch(() => null);
        setErrors(json?.errors ?? {});
        setStatus("idle");
        return;
      }
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  const summary = summarize(normalize(values as unknown as Record<string, unknown>));
  const smsHref = `sms:${site.phone.e164}?&body=${encodeURIComponent(summary)}`;

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-steel-200 bg-white p-8 text-center sm:p-12">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-cool-500/10 text-cool-600">
          <CircleCheck aria-hidden="true" className="size-8" />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-ink">Thanks — your request was sent.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-steel-600">
          We&rsquo;ll reach out using the phone number you provided. If your heating or cooling
          problem is urgent, please call us directly.
        </p>
        <a
          href={site.phone.href}
          className="mt-8 inline-flex items-center gap-2 font-display text-lg font-bold text-ink hover:text-cool-600"
        >
          <Phone aria-hidden="true" className="size-5" />
          {site.phone.display}
        </a>
      </div>
    );
  }

  const describedBy = (key: keyof ServiceRequest, hint?: boolean) =>
    errors[key] ? `${id(key)}-error` : hint ? `${id(key)}-hint` : undefined;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative rounded-2xl border border-steel-200 bg-white p-6 shadow-[0_30px_60px_-35px_rgb(11_13_16/0.35)] sm:p-10"
      aria-labelledby={`${uid}-title`}
    >
      <div className="flex flex-col gap-1">
        <h3 id={`${uid}-title`} className="text-2xl font-bold text-ink">
          Request Service
        </h3>
        <p className="text-steel-600">
          Fields marked <span className="text-heat-500">*</span> are required.
        </p>
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id={id("name")} label="Full Name" required error={errors.name}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={inputCls}
          />
        </Field>

        <Field id={id("phone")} label="Phone Number" required error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="(662) 555-0123"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            className={inputCls}
          />
        </Field>

        <Field id={id("email")} label="Email Address" error={errors.email} className="sm:col-span-2">
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={inputCls}
          />
        </Field>

        <Field id={id("service")} label="Service Needed" required error={errors.service}>
          <div className="relative">
            <select
              id={id("service")}
              name="service"
              required
              value={values.service}
              onChange={set("service")}
              aria-invalid={!!errors.service}
              aria-describedby={describedBy("service")}
              className={`${inputCls} appearance-none pr-11`}
            >
              <option value="" disabled>
                Choose a service…
              </option>
              {requestServiceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-steel-500"
            />
          </div>
        </Field>

        <fieldset aria-describedby={describedBy("propertyType")}>
          <legend className="mb-2 block font-display text-sm font-semibold text-ink">
            Residential or Commercial
            <span className="text-heat-500" aria-hidden="true">
              {" "}
              *
            </span>
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {(["residential", "commercial"] as const).map((type) => (
              <label
                key={type}
                className={`flex h-[3.125rem] cursor-pointer items-center justify-center gap-2 rounded-md border font-display text-[0.9375rem] font-semibold capitalize transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cool-500/40 ${
                  values.propertyType === type
                    ? "border-ink bg-ink text-white"
                    : errors.propertyType
                      ? "border-heat-500 text-steel-600"
                      : "border-steel-300 text-steel-600 hover:border-steel-400"
                }`}
              >
                <input
                  type="radio"
                  name="propertyType"
                  value={type}
                  checked={values.propertyType === type}
                  onChange={set("propertyType")}
                  className="sr-only"
                  required
                />
                {values.propertyType === type && <Check aria-hidden="true" className="size-4" />}
                {type}
              </label>
            ))}
          </div>
          {errors.propertyType && (
            <p id={`${id("propertyType")}-error`} className="mt-1.5 text-sm font-medium text-heat-600">
              {errors.propertyType}
            </p>
          )}
        </fieldset>

        <Field
          id={id("address")}
          label="Property Address"
          required
          error={errors.address}
          className="sm:col-span-2"
        >
          <input
            id={id("address")}
            name="address"
            type="text"
            autoComplete="street-address"
            required
            placeholder="Street, city"
            value={values.address}
            onChange={set("address")}
            aria-invalid={!!errors.address}
            aria-describedby={describedBy("address")}
            className={inputCls}
          />
        </Field>

        <Field
          id={id("preferredDate")}
          label="Preferred Appointment Date"
          error={errors.preferredDate}
          hint="We'll confirm the actual time with you."
          className="sm:col-span-2"
        >
          <input
            id={id("preferredDate")}
            name="preferredDate"
            type="date"
            min={minDate}
            value={values.preferredDate}
            onChange={set("preferredDate")}
            aria-invalid={!!errors.preferredDate}
            aria-describedby={describedBy("preferredDate", true)}
            className={`${inputCls} sm:max-w-xs`}
          />
        </Field>

        <Field
          id={id("message")}
          label="Description of the Problem"
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id={id("message")}
            name="message"
            rows={5}
            placeholder="What's happening with your system? When did it start? Any noises, smells or error codes?"
            value={values.message}
            onChange={set("message")}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message")}
            className={`${inputCls} resize-y`}
          />
        </Field>
      </div>

      {status === "fallback" ? (
        <div
          role="alert"
          className="mt-8 rounded-xl border border-amber-300 bg-amber-50 p-6"
        >
          <p className="flex items-start gap-3 font-display font-semibold text-ink">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-600" />
            We couldn&rsquo;t send your request online.
          </p>
          <p className="mt-2 pl-8 text-steel-700">
            Your details are still here. Please call us, or send them as a text message — we&rsquo;ve
            filled it in for you.
          </p>
          <div className="mt-5 grid gap-2 pl-8 sm:grid-cols-3">
            <a
              href={site.phone.href}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-heat-500 px-4 font-display text-sm font-semibold text-white hover:bg-heat-600"
            >
              <Phone aria-hidden="true" className="size-4" />
              Call {site.phone.display}
            </a>
            <a
              href={smsHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-ink px-4 font-display text-sm font-semibold text-white hover:bg-ink-3"
            >
              <MessageSquareText aria-hidden="true" className="size-4" />
              Send as Text
            </a>
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-steel-300 bg-white px-4 font-display text-sm font-semibold text-ink hover:border-steel-400"
            >
              {copied ? (
                <Check aria-hidden="true" className="size-4 text-cool-600" />
              ) : (
                <Copy aria-hidden="true" className="size-4" />
              )}
              {copied ? "Copied" : "Copy Details"}
            </button>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-4 border-t border-steel-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-steel-500">
          Prefer to talk?{" "}
          <a href={site.phone.href} className="font-semibold text-ink underline underline-offset-4">
            Call {site.phone.display}
          </a>
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-14 items-center justify-center gap-2.5 rounded-md bg-heat-500 px-8 font-display text-base font-semibold text-white shadow-[0_8px_24px_-10px_rgb(216_50_63/0.7)] transition-colors hover:bg-heat-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heat-500 disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
              Sending…
            </>
          ) : (
            "Request Service"
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "submitting" ? "Sending your request" : ""}
      </p>
    </form>
  );
}
