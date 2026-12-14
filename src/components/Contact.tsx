import { FormEvent, useState } from "react";
import { ReviewableContent, SchoolConfig } from "../types";

interface ContactProps {
  config: SchoolConfig;
}

function ContactDetail({
  label,
  detail
}: {
  label: string;
  detail: ReviewableContent<string | string[]>;
}) {
  if (detail.status !== "approved") return null;

  const isEmail = label === "Email";
  const isPhone = label === "Phone";
  const values = Array.isArray(detail.value) ? detail.value : [detail.value];

  return (
    <div className="border-t border-gray-100 py-4 first:border-0 first:pt-0">
      <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">{label}</h3>
      {values.map((value) => {
        const href = isEmail
          ? `mailto:${value}`
          : isPhone
            ? `tel:${value.replace(/[^\d+]/g, "")}`
            : undefined;
        return href ? (
          <a
            key={value}
            className="mt-1 block text-sm font-medium text-gray-900 underline"
            href={href}
          >
            {value}
          </a>
        ) : (
          <p key={value} className="mt-1 text-sm text-gray-900">{value}</p>
        );
      })}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-medium text-red-500">{message}</p>;
}

export default function Contact({ config }: ContactProps) {
  const admissions = config.content.admissions;
  const [formStatus, setFormStatus] = useState<"idle" | "saved" | "error">("idle");
  const [passportName, setPassportName] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const clearFieldError = (fieldName: string) => {
    setFieldErrors((currentErrors) => {
      if (!currentErrors[fieldName]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[fieldName];
      return nextErrors;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const passport = data.get("passport") as File | null;
    const nextErrors: Record<string, string> = {};
    const requiredFields = [
      ["studentName", "Please enter the student's name."],
      ["parentOneName", "Please enter the first parent's or guardian's name."],
      ["parentTwoName", "Please enter the second parent's or guardian's name."],
      ["phoneNumber", "Please enter a phone number."],
      ["dateOfBirth", "Please enter the child's date of birth."]
    ] as const;

    requiredFields.forEach(([fieldName, message]) => {
      if (!String(data.get(fieldName) ?? "").trim()) {
        nextErrors[fieldName] = message;
      }
    });

    if (!String(data.get("registrationLevel") ?? "").trim()) {
      nextErrors.registrationLevel = "Please select a registration level.";
    }

    if (passport && passport.size > 5 * 1024 * 1024) {
      nextErrors.passport = "Please select an image smaller than 5 MB.";
    }

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormStatus("idle");
      const firstField = Object.keys(nextErrors)[0];
      window.requestAnimationFrame(() => {
        form.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
      });
      return;
    }

    const inquiry = {
      studentName: String(data.get("studentName") ?? "").trim(),
      parentOneName: String(data.get("parentOneName") ?? "").trim(),
      parentTwoName: String(data.get("parentTwoName") ?? "").trim(),
      phoneNumber: String(data.get("phoneNumber") ?? "").trim(),
      registrationLevel: String(data.get("registrationLevel") ?? ""),
      dateOfBirth: String(data.get("dateOfBirth") ?? ""),
      location: String(data.get("location") ?? "").trim(),
      passportFileName: passport?.name ?? "",
      passportFileSize: passport?.size ?? 0,
      submittedAt: new Date().toISOString()
    };

    try {
      const savedInquiries = JSON.parse(
        localStorage.getItem("graben-admissions-inquiries") ?? "[]"
      ) as unknown[];
      localStorage.setItem(
        "graben-admissions-inquiries",
        JSON.stringify([...savedInquiries, inquiry])
      );
    } catch {
      setFormStatus("error");
      return;
    }

    const email = config.contact.email.status === "approved"
      ? config.contact.email.value
      : "";
    const subject = encodeURIComponent(`Admissions inquiry - ${inquiry.studentName}`);
    const body = encodeURIComponent(
      [
        "Admissions inquiry",
        "",
        `Student name: ${inquiry.studentName}`,
        `First parent/guardian name: ${inquiry.parentOneName}`,
        `Second parent/guardian name: ${inquiry.parentTwoName}`,
        `Phone number: ${inquiry.phoneNumber}`,
        `Registration level: ${inquiry.registrationLevel}`,
        `Date of birth: ${inquiry.dateOfBirth}`,
        `Location: ${inquiry.location}`,
        `Child passport image: ${inquiry.passportFileName}`,
        "",
        "Please attach the child's passport image manually before sending this email."
      ].join("\n")
    );

    form.reset();
    setPassportName("");
    setFieldErrors({});
    setFormStatus("saved");
    if (email) {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section id="contact" className="bg-white px-4 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="min-w-0">
          <p
            className="text-xs font-extrabold uppercase tracking-widest"
            style={{ color: config.secondaryColor }}
          >
            Admissions
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">
            Admissions information
          </h2>
          {admissions.status === "approved" ? (
            <div className="mt-5 space-y-5 text-sm leading-relaxed text-gray-600">
              <div>
                <h3 className="font-bold text-gray-900">Information requested</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {admissions.value.informationToProvide.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Registration level</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {admissions.value.registrationLevels.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Document requested</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {admissions.value.documents.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-gray-600">
              Admissions steps and requirements are being confirmed. Please check back for approved information.
            </p>
          )}

          <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h3 className="mb-4 text-lg font-bold text-gray-900">Verified contact details</h3>
            <ContactDetail label="Phone" detail={config.contact.phone} />
            <ContactDetail label="Email" detail={config.contact.email} />
            <ContactDetail label="Address" detail={config.contact.address} />
            {config.contact.phone.status !== "approved" &&
              config.contact.email.status !== "approved" &&
              config.contact.address.status !== "approved" && (
                <p className="text-sm leading-relaxed text-gray-600">
                  School contact details are awaiting confirmation and will appear here once approved.
                </p>
              )}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:p-6">
          <h3 className="mb-4 text-lg font-bold text-gray-900">Admission inquiry</h3>
          <form className="space-y-4" noValidate onSubmit={handleSubmit}>
            <div>
              <label className="mb-1 block text-sm font-bold text-gray-800" htmlFor="studentName">
                Student name <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="studentName"
                name="studentName"
                required
                autoComplete="name"
                aria-invalid={Boolean(fieldErrors.studentName)}
                onChange={() => clearFieldError("studentName")}
                className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-800 ${fieldErrors.studentName ? "border-red-500" : "border-gray-300"}`}
              />
              <FieldError message={fieldErrors.studentName} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-bold text-gray-800" htmlFor="parentOneName">
                  First parent/guardian name <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="parentOneName"
                  name="parentOneName"
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.parentOneName)}
                  onChange={() => clearFieldError("parentOneName")}
                  className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-800 ${fieldErrors.parentOneName ? "border-red-500" : "border-gray-300"}`}
                />
                <FieldError message={fieldErrors.parentOneName} />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-gray-800" htmlFor="parentTwoName">
                  Second parent/guardian name <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="parentTwoName"
                  name="parentTwoName"
                  required
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.parentTwoName)}
                  onChange={() => clearFieldError("parentTwoName")}
                  className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-800 ${fieldErrors.parentTwoName ? "border-red-500" : "border-gray-300"}`}
                />
                <FieldError message={fieldErrors.parentTwoName} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-bold text-gray-800" htmlFor="phoneNumber">
                  Phone number <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  required
                  autoComplete="tel"
                  aria-invalid={Boolean(fieldErrors.phoneNumber)}
                  onChange={() => clearFieldError("phoneNumber")}
                  className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-800 ${fieldErrors.phoneNumber ? "border-red-500" : "border-gray-300"}`}
                />
                <FieldError message={fieldErrors.phoneNumber} />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-gray-800" htmlFor="dateOfBirth">
                  Date of birth <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  required
                  aria-invalid={Boolean(fieldErrors.dateOfBirth)}
                  onChange={() => clearFieldError("dateOfBirth")}
                  className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-800 ${fieldErrors.dateOfBirth ? "border-red-500" : "border-gray-300"}`}
                />
                <FieldError message={fieldErrors.dateOfBirth} />
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-bold text-gray-800">
                Registration level <span className="text-red-500" aria-hidden="true">*</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {admissions.status === "approved"
                  ? admissions.value.registrationLevels.map((level) => (
                      <label
                        key={level}
                        className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                      >
                        <input type="radio" name="registrationLevel" value={level} required onChange={() => clearFieldError("registrationLevel")} />
                        {level}
                      </label>
                    ))
                  : (
                      <>
                        <label className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm">
                          <input type="radio" name="registrationLevel" value="Transfer from another school" required onChange={() => clearFieldError("registrationLevel")} />
                          Transfer from another school
                        </label>
                        <label className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm">
                          <input type="radio" name="registrationLevel" value="New registration" required onChange={() => clearFieldError("registrationLevel")} />
                          New registration
                        </label>
                      </>
                    )}
              </div>
              <FieldError message={fieldErrors.registrationLevel} />
            </fieldset>

            <div>
              <label className="mb-1 block text-sm font-bold text-gray-800" htmlFor="location">
                Location
              </label>
              <input
                id="location"
                name="location"
                autoComplete="street-address"
                aria-invalid={Boolean(fieldErrors.location)}
                onChange={() => clearFieldError("location")}
                className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-800 ${fieldErrors.location ? "border-red-500" : "border-gray-300"}`}
              />
              <FieldError message={fieldErrors.location} />
            </div>

            <div>
              <label className="mb-1 block text-sm font-bold text-gray-800" htmlFor="passport">
                Child passport image
              </label>
              <input
                id="passport"
                name="passport"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-invalid={Boolean(fieldErrors.passport)}
                onChange={(event) => {
                  setPassportName(event.target.files?.[0]?.name ?? "");
                  clearFieldError("passport");
                }}
                className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 file:mr-3 file:border-0 file:bg-gray-100 file:px-3 file:py-1 file:text-sm file:font-bold ${fieldErrors.passport ? "border-red-500" : "border-gray-300"}`}
              />
              <FieldError message={fieldErrors.passport} />
              {passportName && (
                <p className="mt-1 text-xs text-gray-500">Selected: {passportName}</p>
              )}
            </div>

            {formStatus === "saved" && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-800" role="status">
                Your inquiry was saved.
              </p>
            )}
            {formStatus === "error" && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">
                Browser storage is unavailable. Enable it to save the inquiry before preparing the email.
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: config.primaryColor }}
            >
              Submit admissions inquiry
            </button>
          </form>
          {admissions.status === "approved" && (
            <p className="mt-4 rounded-xl bg-orange-50 p-4 text-sm leading-relaxed text-gray-700">
              {admissions.value.submissionGuidance}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
