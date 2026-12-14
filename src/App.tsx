import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Image, Info, Mail } from "lucide-react";
import { SCHOOLS_DATA } from "./data/schools";
import Academics from "./components/Academics";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import NewsAnnouncements from "./components/NewsAnnouncements";
import Topbar from "./components/Topbar";
import Welcome from "./components/Welcome";

const homeLinks = [
  {
    title: "About the Academy",
    description: "Learn about Graben Highlight Academy and its confirmed school information.",
    action: "Learn about the academy",
    section: "about",
    icon: Info
  },
  {
    title: "Nursery Classes",
    description: "Explore Nursery 1, Nursery 2, and Nursery 3.",
    action: "Explore the nursery classes",
    section: "nursery",
    icon: BookOpen
  },
  {
    title: "Gallery",
    description: "View photographs shared and approved by the academy.",
    action: "Browse the gallery",
    section: "gallery",
    icon: Image
  },
  {
    title: "Admissions",
    description: "Review admissions guidance and contact the academy with questions.",
    action: "Ask about admissions",
    section: "admissions",
    icon: Mail
  }
];

interface PageDetails {
  title: string;
  subtitle: string;
  description: string;
  section: "about" | "nursery" | "gallery" | "news" | "admissions";
}

const nurseryPage: Omit<PageDetails, "section"> = {
  title: "Nursery",
  subtitle: "Explore nursery learning information approved by the academy.",
  description: "Find nursery learning information approved for Graben Highlight Academy."
};

const pageDetails: Record<string, PageDetails> = {
  about: {
    title: "About the Academy",
    subtitle: "Learn about the academy using information confirmed for publication.",
    description: "Learn about Graben Highlight Academy using information confirmed for publication.",
    section: "about"
  },
  nursery: {
    ...nurseryPage,
    section: "nursery"
  },
  "nursery-1": {
    ...nurseryPage,
    title: "Nursery 1",
    section: "nursery"
  },
  "nursery-2": {
    ...nurseryPage,
    title: "Nursery 2",
    section: "nursery"
  },
  "nursery-3": {
    ...nurseryPage,
    title: "Nursery 3",
    section: "nursery"
  },
  academics: {
    ...nurseryPage,
    section: "nursery"
  },
  gallery: {
    title: "Gallery",
    subtitle: "View school photographs approved for publication.",
    description: "View photographs approved for publication by Graben Highlight Academy.",
    section: "gallery"
  },
  news: {
    title: "News and Announcements",
    subtitle: "Read current announcements supplied and approved by the academy.",
    description: "Read announcements supplied and approved by Graben Highlight Academy.",
    section: "news"
  },
  admissions: {
    title: "Admissions",
    subtitle: "Find admissions information and verified school contact details.",
    description: "Find admissions guidance and verified contact details for Graben Highlight Academy.",
    section: "admissions"
  },
  contact: {
    title: "Admissions and Contact",
    subtitle: "Find admissions information and verified school contact details.",
    description: "Find admissions guidance and verified contact details for Graben Highlight Academy.",
    section: "admissions"
  }
};

function PageHeader({
  title,
  subtitle,
  primaryColor
}: {
  title: string;
  subtitle: string;
  primaryColor: string;
}) {
  return (
    <div className="px-4 py-12 text-white sm:py-16" style={{ backgroundColor: primaryColor }}>
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-200">
          Graben Highlight Academy
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">{subtitle}</p>
      </div>
    </div>
  );
}

export default function App() {
  const config = SCHOOLS_DATA[0];
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.replace(/^\/+|\/+$/g, "") || "home";
  const page = pageDetails[currentPath];
  const schoolTitle = config.name.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());

  useEffect(() => {
    setActiveSection(
      currentPath === "contact"
        ? "admissions"
        : currentPath === "academics"
          ? "nursery"
          : currentPath
    );
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    const title = page?.title
      ? `${page.title} | ${schoolTitle}`
      : currentPath === "home"
        ? schoolTitle
        : `Page not found | ${schoolTitle}`;
    document.title = title;

    let descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement("meta");
      descriptionMeta.name = "description";
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.content = page?.description
      ?? (currentPath === "home"
        ? "Explore Graben Highlight Academy, nursery learning information, the gallery, and admissions guidance."
        : "The requested page could not be found.");
  }, [currentPath, location.hash, page, schoolTitle]);

  const handleNavigate = (sectionId: string) => {
    navigate(sectionId === "home" ? "/" : `/${sectionId}`);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white font-sans">
      <Topbar config={config} />
      <Navbar config={config} onNavigate={handleNavigate} activeSection={activeSection} />
      <main className="flex-1">
        {currentPath === "home" ? (
          <>
            <Hero config={config} onNavigate={handleNavigate} />
            <section
              className="relative z-10 border-y border-slate-200/70 bg-slate-50 px-4 py-16 shadow-[0_10px_14px_-10px_rgba(15,23,42,0.32)] sm:py-20"
              aria-labelledby="home-links-heading"
            >
              <div className="mx-auto max-w-6xl">
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
                  <p
                    className="text-[15px] font-extrabold uppercase tracking-widest"
                    style={{ color: config.secondaryColor }}
                  >
                    Explore our school sections
                  </p>
                  <h2
                    id="home-links-heading"
                    className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
                  >
                    Discover Graben Highlight Academy
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
                    Choose a section to learn about the academy, explore Nursery 1–3, browse
                    the school Gallery, or find admissions guidance.
                  </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {homeLinks.map((card) => {
                    const Icon = card.icon;
                    return (
                      <article
                        key={card.section}
                        className="relative z-0 rounded-2xl border border-slate-100 bg-white p-6 shadow-md motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:z-10 motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.02] motion-safe:hover:shadow-lg motion-safe:focus-within:z-10 motion-safe:focus-within:-translate-y-1 motion-safe:focus-within:scale-[1.02]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                          <Icon aria-hidden="true" size={19} />
                        </div>
                        <h3 className="mt-4 text-base font-bold text-slate-900">{card.title}</h3>
                        <p className="mt-3 min-h-12 text-sm leading-relaxed text-slate-500">
                          {card.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleNavigate(card.section)}
                          className="mt-5 inline-flex items-center gap-2 text-sm font-bold hover:underline"
                          style={{ color: config.secondaryColor }}
                        >
                          {card.action}
                          <ArrowRight aria-hidden="true" size={16} />
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
            <Academics config={config} onNavigate={handleNavigate} />
            <section className="bg-white px-4 py-12 sm:py-16">
              <div
                className="mx-auto flex max-w-6xl flex-col gap-6 rounded-2xl bg-[#fff8ed] px-6 py-8 text-slate-900 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10"
              >
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Nursery Admissions
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                    Give your child a joyful start to learning at Graben Highlight Academy. Contact us to learn more about Nursery 1, Nursery 2, Nursery 3, admission requirements, and the registration process.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate("contact")}
                  className="shrink-0 rounded-xl px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: config.primaryColor }}
                >
                  Contact the Academy
                </button>
              </div>
            </section>
          </>
        ) : page ? (
          <>
            <PageHeader
              title={page.title}
              subtitle={page.subtitle}
              primaryColor={config.primaryColor}
            />
            {page.section === "about" && <Welcome config={config} />}
            {page.section === "nursery" && (
              <Academics config={config} onNavigate={handleNavigate} />
            )}
            {page.section === "gallery" && <Gallery config={config} />}
            {page.section === "news" && <NewsAnnouncements config={config} />}
            {page.section === "admissions" && <Contact config={config} />}
          </>
        ) : (
          <>
            <PageHeader
              title="Page not found"
              subtitle="Choose a page from the navigation to continue."
              primaryColor={config.primaryColor}
            />
          </>
        )}
      </main>
      <Footer config={config} onNavigate={handleNavigate} />
    </div>
  );
}
