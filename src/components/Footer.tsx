import { SchoolConfig } from "../types";

interface FooterProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
}

const footerLinks = [
  { id: "about", label: "About the Academy" },
  { id: "nursery", label: "Nursery" },
  { id: "gallery", label: "Gallery" },
  { id: "admissions", label: "Admissions" }
];

export default function Footer({ config, onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-950 px-4 py-10 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={config.logoUrl} alt="" className="h-10 w-14 shrink-0 object-contain" />
            <h2 className="text-sm font-bold uppercase tracking-wide">{config.name}</h2>
          </div>
          <p className="mt-3 text-sm text-gray-300">
            Nursery and primary school information for families.
          </p>
          <p className="mt-2 text-xs text-gray-400">
            {config.location}, {config.district}
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-bold uppercase tracking-wide">Quick links</h2>
          <ul className="mt-3 space-y-2">
            {footerLinks.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-left text-sm text-gray-300 hover:text-white"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide">Contact</h2>
          <div className="mt-3 space-y-2">
            {config.contact.phone.status === "approved" &&
              config.contact.phone.value.map((number) => (
                <a
                  key={number}
                  href={`tel:${number.replace(/[^\d+]/g, "")}`}
                  className="block text-sm text-gray-300 hover:text-white"
                >
                  {number}
                </a>
              ))}
            {config.contact.email.status === "approved" && (
              <a
                href={`mailto:${config.contact.email.value}`}
                className="block text-sm text-gray-300 hover:text-white"
              >
                {config.contact.email.value}
              </a>
            )}
          </div>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-5 text-xs text-gray-500">
        &copy; {new Date().getFullYear()} {config.name}
      </p>
    </footer>
  );
}
