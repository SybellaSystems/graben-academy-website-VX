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

export default function Contact({ config }: ContactProps) {
  const admissions = config.content.admissions;

  return (
    <section id="contact" className="bg-white px-4 py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <div>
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
              <p className="rounded-xl bg-orange-50 p-4 text-gray-700">
                {admissions.value.submissionGuidance}
              </p>
            </div>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-gray-600">
              Admissions steps and requirements are being confirmed. Please check back for approved information.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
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
    </section>
  );
}
