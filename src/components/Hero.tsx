import { SchoolConfig } from "../types";

interface HeroProps {
  config: SchoolConfig;
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ config, onNavigate }: HeroProps) {
  const introduction = config.content.introduction;

  return (
    <section className="relative z-20 bg-[#fff8ed] px-4 py-12 text-gray-900 shadow-[0_12px_18px_-8px_rgba(15,23,42,0.28)] sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p
            className="text-xs font-bold uppercase tracking-[0.16em]"
            style={{ color: config.primaryColor }}
          >
            {config.name}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Welcome to Graben Highlight Academy
          </h1>
          <p className="mt-4 text-lg font-bold leading-relaxed" style={{ color: config.primaryColor }}>
            “{config.tagline}”
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-700">
            {introduction.status === "approved"
              ? introduction.value
              : "School information is being reviewed with the academy and will be shared here once approved."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="rounded-xl px-5 py-3 text-sm font-bold text-white hover:opacity-90"
              style={{ backgroundColor: config.primaryColor }}
            >
              Ask about admissions
            </button>
            <button
              type="button"
              onClick={() => onNavigate("nursery")}
              className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-gray-800 hover:bg-gray-50"
            >
              Explore Nursery
            </button>
          </div>
        </div>
        <img
          src={config.heroImageUrl}
          alt="Children and staff with a Graben Highlight Academy banner"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
        />
      </div>
    </section>
  );
}
