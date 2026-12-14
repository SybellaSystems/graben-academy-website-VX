import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { SchoolConfig } from "../types";

interface NavbarProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

const leadingMenuItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" }
];

const trailingMenuItems = [
  { id: "gallery", label: "Gallery" },
  { id: "admissions", label: "Admissions" }
];

const nurseryItems = [
  { id: "nursery", label: "Nursery" },
  { id: "nursery-1", label: "Nursery 1" },
  { id: "nursery-2", label: "Nursery 2" },
  { id: "nursery-3", label: "Nursery 3" }
];

export default function Navbar({ config, onNavigate, activeSection }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNurseryMenuOpen, setIsNurseryMenuOpen] = useState(false);
  const [isMobileNurseryOpen, setIsMobileNurseryOpen] = useState(false);
  const desktopNurseryMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen && !isNurseryMenuOpen && !isMobileNurseryOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsNurseryMenuOpen(false);
        setIsMobileNurseryOpen(false);
      }
    };

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !desktopNurseryMenuRef.current?.contains(event.target)
      ) {
        setIsNurseryMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("mousedown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("mousedown", closeOnOutsideClick);
    };
  }, [isMobileMenuOpen, isMobileNurseryOpen, isNurseryMenuOpen]);

  const navigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsMobileMenuOpen(false);
    setIsMobileNurseryOpen(false);
    setIsNurseryMenuOpen(false);
  };

  const nurseryIsActive = activeSection.startsWith("nursery");

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <button
          type="button"
          onClick={() => navigate("home")}
          className="flex min-w-0 items-center gap-3 text-left"
          aria-label={`${config.name} home`}
        >
          <img src={config.logoUrl} alt="" className="h-10 w-14 shrink-0 object-contain" />
          <span className="truncate text-sm font-extrabold uppercase tracking-tight text-gray-900">
            {config.name}
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {leadingMenuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: activeSection === item.id ? config.primaryColor : "#4b5563" }}
            >
              {item.label}
            </button>
          ))}
          <div className="relative" ref={desktopNurseryMenuRef}>
            <button
              type="button"
              onClick={() => setIsNurseryMenuOpen((isOpen) => !isOpen)}
              aria-expanded={isNurseryMenuOpen}
              aria-controls="desktop-nursery-navigation"
              className="flex items-center gap-1 rounded-full border border-gray-200 px-3 py-2 text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: nurseryIsActive ? config.primaryColor : "#4b5563" }}
            >
              Nursery
              <ChevronDown
                aria-hidden="true"
                size={16}
                className={`transition-transform ${isNurseryMenuOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              id="desktop-nursery-navigation"
              hidden={!isNurseryMenuOpen}
              className="absolute right-0 top-full z-50 mt-2 w-52 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl"
            >
              {nurseryItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={activeSection === item.id ? "page" : undefined}
                  className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ color: activeSection === item.id ? config.primaryColor : "#4b5563" }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          {trailingMenuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: activeSection === item.id ? config.primaryColor : "#4b5563" }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-primary-navigation"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isMobileMenuOpen ? (
            <X aria-hidden="true" size={22} />
          ) : (
            <Menu aria-hidden="true" size={22} />
          )}
        </button>
      </div>

      <nav
        id="mobile-primary-navigation"
        hidden={!isMobileMenuOpen}
        className="border-t border-gray-100 px-4 py-2 lg:hidden"
        aria-label="Mobile navigation"
      >
        {leadingMenuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.id)}
            aria-current={activeSection === item.id ? "page" : undefined}
            className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: activeSection === item.id ? config.primaryColor : "#4b5563" }}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setIsMobileNurseryOpen((isOpen) => !isOpen)}
          aria-expanded={isMobileNurseryOpen}
          aria-controls="mobile-nursery-navigation"
          className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ color: nurseryIsActive ? config.primaryColor : "#4b5563" }}
        >
          Nursery
          <ChevronDown
            aria-hidden="true"
            size={16}
            className={`transition-transform ${isMobileNurseryOpen ? "rotate-180" : ""}`}
          />
        </button>
        <div
          id="mobile-nursery-navigation"
          hidden={!isMobileNurseryOpen}
          className="ml-3 border-l border-gray-200 pl-2"
        >
          {nurseryItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={activeSection === item.id ? "page" : undefined}
              className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: activeSection === item.id ? config.primaryColor : "#4b5563" }}
            >
              {item.label}
            </button>
          ))}
        </div>
        {trailingMenuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.id)}
            aria-current={activeSection === item.id ? "page" : undefined}
            className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: activeSection === item.id ? config.primaryColor : "#4b5563" }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
