import { SchoolConfig } from "../types";

interface TopbarProps {
  config: SchoolConfig;
}

export default function Topbar({ config }: TopbarProps) {
  const phone = config.contact.phone;
  const email = config.contact.email;

  return (
    <div
      className="hidden px-4 py-2 text-xs text-white md:block"
      style={{ backgroundColor: config.primaryColor }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <span>{config.location}, {config.district}</span>
        <div className="flex items-center gap-5">
          {phone.status === "approved" && phone.value.map((number) => (
            <a
              key={number}
              href={`tel:${number.replace(/[^\d+]/g, "")}`}
              className="hover:text-white/80"
            >
              {number}
            </a>
          ))}
          {email.status === "approved" && (
            <a href={`mailto:${email.value}`} className="hover:text-white/80">
              {email.value}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
