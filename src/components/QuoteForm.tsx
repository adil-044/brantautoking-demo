"use client";

import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STEPS = ["Vehicle", "Issue", "Photos", "Contact", "Review"] as const;

const ISSUE_CHIPS = [
  "Bumper / body damage",
  "Dent or scratch",
  "Paint",
  "Engine / check-engine light",
  "Steering & suspension",
  "Tires",
  "Something else",
] as const;

const CONTACT_METHODS = [
  { id: "instagram", label: "Instagram DM", field: "Instagram handle", placeholder: "@yourhandle" },
  { id: "text", label: "Text", field: "Mobile number", placeholder: "Your number for texting" },
  { id: "email", label: "Email", field: "Email address", placeholder: "you@example.com" },
] as const;

const DROP_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 45 }, (_, i) => String(CURRENT_YEAR + 1 - i));

type ContactMethod = (typeof CONTACT_METHODS)[number]["id"];

type FormState = {
  year: string;
  make: string;
  model: string;
  colour: string;
  issues: string[];
  description: string;
  driveable: "" | "yes" | "no";
  photos: { id: string; file: File; url: string }[];
  name: string;
  contactMethod: ContactMethod | "";
  contactValue: string;
  dropDays: string[];
};

type Errors = Partial<Record<keyof FormState | "form", string>>;

const initial: FormState = {
  year: "",
  make: "",
  model: "",
  colour: "",
  issues: [],
  description: "",
  driveable: "",
  photos: [],
  name: "",
  contactMethod: "",
  contactValue: "",
  dropDays: [],
};

function validateStep(step: number, data: FormState): Errors {
  const errors: Errors = {};
  if (step === 0) {
    if (!data.year) errors.year = "Select the vehicle year.";
    if (!data.make.trim()) errors.make = "Enter the make.";
    if (!data.model.trim()) errors.model = "Enter the model.";
  }
  if (step === 1) {
    if (data.issues.length === 0) errors.issues = "Pick at least one issue.";
    if (!data.description.trim()) errors.description = "Add a short description.";
    if (!data.driveable) errors.driveable = "Tell us if the car is driveable.";
  }
  if (step === 2) {
    if (data.photos.length === 0) errors.photos = "Add at least one photo.";
  }
  if (step === 3) {
    if (!data.name.trim()) errors.name = "Enter your name.";
    if (!data.contactMethod) errors.contactMethod = "Choose how to reach you.";
    if (!data.contactValue.trim()) {
      errors.contactValue = "Enter your contact details.";
    } else if (data.contactMethod === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contactValue.trim())) {
      errors.contactValue = "Enter a valid email address.";
    }
    if (data.dropDays.length === 0) errors.dropDays = "Pick at least one preferred day.";
  }
  return errors;
}

export function QuoteForm() {
  const reduce = useReducedMotion();
  const formId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [dragging, setDragging] = useState(false);

  const progress = ((step + 1) / STEPS.length) * 100;

  const contactMeta = useMemo(
    () => CONTACT_METHODS.find((m) => m.id === data.contactMethod),
    [data.contactMethod],
  );

  const revokePhotos = useCallback((photos: FormState["photos"]) => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
  }, []);

  const addFiles = useCallback(
    (fileList: FileList | File[]) => {
      const incoming = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
      setData((prev) => {
        const room = 6 - prev.photos.length;
        if (room <= 0) return prev;
        const nextFiles = incoming.slice(0, room).map((file) => ({
          id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
          file,
          url: URL.createObjectURL(file),
        }));
        return { ...prev, photos: [...prev.photos, ...nextFiles] };
      });
      setErrors((e) => ({ ...e, photos: undefined }));
    },
    [],
  );

  const removePhoto = (id: string) => {
    setData((prev) => {
      const target = prev.photos.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return { ...prev, photos: prev.photos.filter((p) => p.id !== id) };
    });
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
  };

  const goNext = () => {
    const errs = validateStep(step, data);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const onSubmit = () => {
    const all: Errors = {
      ...validateStep(0, data),
      ...validateStep(1, data),
      ...validateStep(2, data),
      ...validateStep(3, data),
    };
    setErrors(all);
    if (Object.keys(all).length) {
      const firstBad = [0, 1, 2, 3].find((s) => Object.keys(validateStep(s, data)).length);
      if (firstBad !== undefined) setStep(firstBad);
      return;
    }
    setSubmitted(true);
  };

  const reset = () => {
    revokePhotos(data.photos);
    setData(initial);
    setErrors({});
    setStep(0);
    setSubmitted(false);
  };

  const toggleIssue = (label: string) => {
    setData((prev) => {
      const has = prev.issues.includes(label);
      return {
        ...prev,
        issues: has ? prev.issues.filter((x) => x !== label) : [...prev.issues, label],
      };
    });
    setErrors((e) => ({ ...e, issues: undefined }));
  };

  const toggleDay = (day: string) => {
    setData((prev) => {
      const has = prev.dropDays.includes(day);
      return {
        ...prev,
        dropDays: has ? prev.dropDays.filter((x) => x !== day) : [...prev.dropDays, day],
      };
    });
    setErrors((e) => ({ ...e, dropDays: undefined }));
  };

  const stepMotion = {
    initial: reduce ? false : { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    exit: reduce ? undefined : { opacity: 0, x: -18 },
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section
      id="quote"
      className="relative scroll-mt-24 border-t border-[var(--line)] py-12 sm:py-16"
      aria-labelledby="quote-heading"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--red)_40%,transparent)] to-transparent" />
      <div className="container section-pad">
        <div className="mx-auto max-w-2xl">
          <div className="mb-2.5 flex items-center gap-2.5">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--red)] shadow-[0_0_10px_rgba(224,16,42,0.7)]"
              aria-hidden
            />
            <p className="font-display text-sm tracking-[0.2em] text-[var(--red)]">
              Quote request
            </p>
          </div>
          <h2
            id="quote-heading"
            className="mt-1 font-display text-[clamp(1.85rem,5.5vw,2.55rem)] leading-none text-[var(--ink)]"
          >
            Get a quote
          </h2>
          <p className="mt-3.5 text-[var(--fog)]">
            Takes about a minute. Photos help us price the job accurately.
          </p>

          <div className="mt-7 overflow-hidden rounded-[calc(var(--radius)+6px)] border border-[var(--line)] bg-[var(--bg-panel)] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            {!submitted && (
              <div className="border-b border-[var(--line)] px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[var(--silver)]">
                    Step {step + 1} of {STEPS.length}
                    <span className="text-[var(--muted)]"> · {STEPS[step]}</span>
                  </p>
                  <p className="text-xs text-[var(--muted)]">{Math.round(progress)}%</p>
                </div>
                <div
                  className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/40"
                  role="progressbar"
                  aria-valuenow={step + 1}
                  aria-valuemin={1}
                  aria-valuemax={STEPS.length}
                  aria-label="Form progress"
                >
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--red-deep)] via-[var(--red)] to-[var(--red-hot)]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: reduce ? 0 : 0.35 }}
                  />
                </div>
                <ol className="mt-3 hidden gap-1 sm:flex" aria-hidden>
                  {STEPS.map((label, i) => (
                    <li
                      key={label}
                      className={`flex-1 text-center text-[0.68rem] font-medium tracking-wide ${
                        i <= step ? "text-[var(--silver)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {label}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="px-4 py-5 sm:px-6 sm:py-6">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-6 text-center"
                  >
                    <div
                      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--success)_45%,transparent)] bg-[rgba(61,207,142,0.12)] text-2xl text-[var(--success)]"
                      aria-hidden
                    >
                      ✓
                    </div>
                    <h3 className="mt-5 font-display text-3xl leading-none text-[var(--ink)]">
                      Request received
                    </h3>
                    <p className="mt-3 text-[var(--silver)]">
                      Brant Auto King will reply with a price.
                    </p>
                    <p className="mt-4 text-sm text-[var(--muted)]">
                      Demo: this preview doesn&apos;t send anything yet.
                    </p>
                    <button type="button" className="btn-ghost mt-8" onClick={reset}>
                      Start another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key={step} {...stepMotion}>
                    {step === 0 && (
                      <fieldset className="space-y-4 border-0 p-0">
                        <legend className="sr-only">Vehicle details</legend>
                        <div className="field">
                          <label htmlFor={`${formId}-year`}>Year</label>
                          <select
                            id={`${formId}-year`}
                            value={data.year}
                            onChange={(e) => {
                              setData({ ...data, year: e.target.value });
                              setErrors((err) => ({ ...err, year: undefined }));
                            }}
                            className={errors.year ? "field-error" : ""}
                            aria-invalid={!!errors.year}
                            aria-describedby={errors.year ? `${formId}-year-err` : undefined}
                          >
                            <option value="">Select year</option>
                            {YEARS.map((y) => (
                              <option key={y} value={y}>
                                {y}
                              </option>
                            ))}
                          </select>
                          {errors.year && (
                            <p id={`${formId}-year-err`} className="error-text" role="alert">
                              {errors.year}
                            </p>
                          )}
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="field">
                            <label htmlFor={`${formId}-make`}>Make</label>
                            <input
                              id={`${formId}-make`}
                              value={data.make}
                              onChange={(e) => {
                                setData({ ...data, make: e.target.value });
                                setErrors((err) => ({ ...err, make: undefined }));
                              }}
                              placeholder="Honda"
                              autoComplete="off"
                              className={errors.make ? "field-error" : ""}
                              aria-invalid={!!errors.make}
                              aria-describedby={errors.make ? `${formId}-make-err` : undefined}
                            />
                            {errors.make && (
                              <p id={`${formId}-make-err`} className="error-text" role="alert">
                                {errors.make}
                              </p>
                            )}
                          </div>
                          <div className="field">
                            <label htmlFor={`${formId}-model`}>Model</label>
                            <input
                              id={`${formId}-model`}
                              value={data.model}
                              onChange={(e) => {
                                setData({ ...data, model: e.target.value });
                                setErrors((err) => ({ ...err, model: undefined }));
                              }}
                              placeholder="Civic"
                              autoComplete="off"
                              className={errors.model ? "field-error" : ""}
                              aria-invalid={!!errors.model}
                              aria-describedby={errors.model ? `${formId}-model-err` : undefined}
                            />
                            {errors.model && (
                              <p id={`${formId}-model-err`} className="error-text" role="alert">
                                {errors.model}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="field">
                          <label htmlFor={`${formId}-colour`}>
                            Colour <span className="text-[var(--muted)]">(optional)</span>
                          </label>
                          <input
                            id={`${formId}-colour`}
                            value={data.colour}
                            onChange={(e) => setData({ ...data, colour: e.target.value })}
                            placeholder="Grey"
                            autoComplete="off"
                          />
                        </div>
                      </fieldset>
                    )}

                    {step === 1 && (
                      <fieldset className="space-y-5 border-0 p-0">
                        <legend className="mb-3 text-sm font-medium text-[var(--silver)]">
                          What&apos;s wrong?
                        </legend>
                        <div
                          className="flex flex-wrap gap-2"
                          role="group"
                          aria-label="Issue type"
                          aria-describedby={errors.issues ? `${formId}-issues-err` : undefined}
                        >
                          {ISSUE_CHIPS.map((label) => (
                            <button
                              key={label}
                              type="button"
                              className="chip"
                              aria-pressed={data.issues.includes(label)}
                              onClick={() => toggleIssue(label)}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                        {errors.issues && (
                          <p id={`${formId}-issues-err`} className="error-text" role="alert">
                            {errors.issues}
                          </p>
                        )}

                        <div className="field">
                          <label htmlFor={`${formId}-desc`}>Short description</label>
                          <textarea
                            id={`${formId}-desc`}
                            value={data.description}
                            onChange={(e) => {
                              setData({ ...data, description: e.target.value });
                              setErrors((err) => ({ ...err, description: undefined }));
                            }}
                            placeholder="e.g. Scratched rear bumper after a parking scrape"
                            className={errors.description ? "field-error" : ""}
                            aria-invalid={!!errors.description}
                            aria-describedby={
                              errors.description ? `${formId}-desc-err` : undefined
                            }
                          />
                          {errors.description && (
                            <p id={`${formId}-desc-err`} className="error-text" role="alert">
                              {errors.description}
                            </p>
                          )}
                        </div>

                        <fieldset className="border-0 p-0">
                          <legend className="mb-2 text-sm font-medium text-[var(--silver)]">
                            Is the car driveable?
                          </legend>
                          <div className="flex gap-2">
                            {(["yes", "no"] as const).map((val) => (
                              <button
                                key={val}
                                type="button"
                                className="chip min-w-[5.5rem]"
                                aria-pressed={data.driveable === val}
                                onClick={() => {
                                  setData({ ...data, driveable: val });
                                  setErrors((err) => ({ ...err, driveable: undefined }));
                                }}
                              >
                                {val === "yes" ? "Yes" : "No"}
                              </button>
                            ))}
                          </div>
                          {errors.driveable && (
                            <p className="error-text mt-2" role="alert">
                              {errors.driveable}
                            </p>
                          )}
                        </fieldset>
                      </fieldset>
                    )}

                    {step === 2 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-sm font-medium text-[var(--silver)]">
                            Photos of the damage
                          </h3>
                          <p className="mt-1 text-sm text-[var(--muted)]">
                            Up to 6 photos. Use your camera or photo library.
                          </p>
                        </div>

                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragging(true);
                          }}
                          onDragLeave={() => setDragging(false)}
                          onDrop={onDrop}
                          className={`rounded-[var(--radius)] border border-dashed p-5 text-center transition-colors ${
                            dragging
                              ? "border-[var(--red)] bg-[rgba(224,16,42,0.08)]"
                              : "border-[var(--line-strong)] bg-black/25"
                          } ${errors.photos ? "border-[#ff6b7a]" : ""}`}
                        >
                          <input
                            ref={inputRef}
                            id={`${formId}-photos`}
                            type="file"
                            accept="image/*"
                            capture="environment"
                            multiple
                            className="sr-only"
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              if (e.target.files) addFiles(e.target.files);
                              e.target.value = "";
                            }}
                          />
                          <p className="text-[var(--silver)]">
                            Drop photos here, or
                          </p>
                          <button
                            type="button"
                            className="btn-primary mt-3 !min-h-11"
                            onClick={() => inputRef.current?.click()}
                          >
                            Add photos
                          </button>
                          <p className="mt-3 text-xs text-[var(--muted)]">
                            {data.photos.length}/6 selected · JPEG, PNG, HEIC, WebP
                          </p>
                        </div>
                        {errors.photos && (
                          <p className="error-text" role="alert">
                            {errors.photos}
                          </p>
                        )}

                        {data.photos.length > 0 && (
                          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-3">
                            {data.photos.map((photo) => (
                              <li
                                key={photo.id}
                                className="relative aspect-square overflow-hidden rounded-xl border border-[var(--line)] bg-black"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={photo.url}
                                  alt="Upload preview"
                                  className="h-full w-full object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={() => removePhoto(photo.id)}
                                  className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-sm text-white"
                                  aria-label="Remove photo"
                                >
                                  ×
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {step === 3 && (
                      <fieldset className="space-y-5 border-0 p-0">
                        <legend className="sr-only">Contact details</legend>
                        <div className="field">
                          <label htmlFor={`${formId}-name`}>Your name</label>
                          <input
                            id={`${formId}-name`}
                            value={data.name}
                            onChange={(e) => {
                              setData({ ...data, name: e.target.value });
                              setErrors((err) => ({ ...err, name: undefined }));
                            }}
                            autoComplete="name"
                            className={errors.name ? "field-error" : ""}
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                          />
                          {errors.name && (
                            <p id={`${formId}-name-err`} className="error-text" role="alert">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <fieldset className="border-0 p-0">
                          <legend className="mb-2 text-sm font-medium text-[var(--silver)]">
                            Preferred contact method
                          </legend>
                          <div className="flex flex-wrap gap-2">
                            {CONTACT_METHODS.map((method) => (
                              <button
                                key={method.id}
                                type="button"
                                className="chip"
                                aria-pressed={data.contactMethod === method.id}
                                onClick={() => {
                                  setData({
                                    ...data,
                                    contactMethod: method.id,
                                    contactValue: "",
                                  });
                                  setErrors((err) => ({
                                    ...err,
                                    contactMethod: undefined,
                                    contactValue: undefined,
                                  }));
                                }}
                              >
                                {method.label}
                              </button>
                            ))}
                          </div>
                          {errors.contactMethod && (
                            <p className="error-text mt-2" role="alert">
                              {errors.contactMethod}
                            </p>
                          )}
                        </fieldset>

                        {contactMeta && (
                          <div className="field">
                            <label htmlFor={`${formId}-contact`}>{contactMeta.field}</label>
                            <input
                              id={`${formId}-contact`}
                              value={data.contactValue}
                              onChange={(e) => {
                                setData({ ...data, contactValue: e.target.value });
                                setErrors((err) => ({ ...err, contactValue: undefined }));
                              }}
                              placeholder={contactMeta.placeholder}
                              inputMode={
                                data.contactMethod === "text"
                                  ? "tel"
                                  : data.contactMethod === "email"
                                    ? "email"
                                    : "text"
                              }
                              autoComplete={
                                data.contactMethod === "email"
                                  ? "email"
                                  : data.contactMethod === "text"
                                    ? "tel"
                                    : "off"
                              }
                              className={errors.contactValue ? "field-error" : ""}
                              aria-invalid={!!errors.contactValue}
                              aria-describedby={
                                errors.contactValue ? `${formId}-contact-err` : undefined
                              }
                            />
                            {errors.contactValue && (
                              <p
                                id={`${formId}-contact-err`}
                                className="error-text"
                                role="alert"
                              >
                                {errors.contactValue}
                              </p>
                            )}
                          </div>
                        )}

                        <fieldset className="border-0 p-0">
                          <legend className="mb-2 text-sm font-medium text-[var(--silver)]">
                            Preferred days to drop the car off
                          </legend>
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                            {DROP_DAYS.map((day) => (
                              <button
                                key={day}
                                type="button"
                                className="chip !px-2"
                                aria-pressed={data.dropDays.includes(day)}
                                onClick={() => toggleDay(day)}
                              >
                                {day}
                              </button>
                            ))}
                          </div>
                          {errors.dropDays && (
                            <p className="error-text mt-2" role="alert">
                              {errors.dropDays}
                            </p>
                          )}
                        </fieldset>
                      </fieldset>
                    )}

                    {step === 4 && (
                      <div className="space-y-4">
                        <h3 className="font-display text-2xl leading-none text-[var(--ink)]">
                          Review your request
                        </h3>
                        <dl className="space-y-3 text-sm">
                          <ReviewRow
                            label="Vehicle"
                            value={`${data.year} ${data.make} ${data.model}${data.colour ? ` · ${data.colour}` : ""}`}
                          />
                          <ReviewRow label="Issues" value={data.issues.join(", ")} />
                          <ReviewRow label="Description" value={data.description} />
                          <ReviewRow
                            label="Driveable"
                            value={data.driveable === "yes" ? "Yes" : "No"}
                          />
                          <ReviewRow
                            label="Photos"
                            value={`${data.photos.length} attached`}
                          />
                          <ReviewRow label="Name" value={data.name} />
                          <ReviewRow
                            label="Contact"
                            value={`${contactMeta?.label ?? ""} · ${data.contactValue}`}
                          />
                          <ReviewRow
                            label="Drop-off days"
                            value={data.dropDays.join(", ")}
                          />
                        </dl>
                        {data.photos.length > 0 && (
                          <ul className="grid grid-cols-4 gap-2 pt-1">
                            {data.photos.map((photo) => (
                              <li
                                key={photo.id}
                                className="aspect-square overflow-hidden rounded-lg border border-[var(--line)]"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={photo.url}
                                  alt=""
                                  className="h-full w-full object-cover"
                                />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {!submitted && (
                <div className="mt-7 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
                  <button
                    type="button"
                    className="btn-ghost !min-h-11"
                    onClick={goBack}
                    disabled={step === 0}
                    aria-disabled={step === 0}
                    style={step === 0 ? { opacity: 0.4, pointerEvents: "none" } : undefined}
                  >
                    Back
                  </button>
                  {step < STEPS.length - 1 ? (
                    <button type="button" className="btn-primary !min-h-11" onClick={goNext}>
                      Continue
                    </button>
                  ) : (
                    <button type="button" className="btn-primary !min-h-11" onClick={onSubmit}>
                      Submit request
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-b border-[var(--line)] pb-3 sm:grid-cols-[140px_1fr] sm:gap-4">
      <dt className="text-[var(--muted)]">{label}</dt>
      <dd className="font-medium text-[var(--silver)]">{value}</dd>
    </div>
  );
}
