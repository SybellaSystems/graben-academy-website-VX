import { ArrowRight, BookOpen } from "lucide-react";
import { LearningStage, SchoolConfig } from "../types";

interface AcademicsProps {
  config: SchoolConfig;
  onNavigate?: (sectionId: string) => void;
}

const nurseryClasses = [
  { id: "nursery-1", title: "Nursery 1" },
  { id: "nursery-2", title: "Nursery 2" },
  { id: "nursery-3", title: "Nursery 3" }
];

function findApprovedStage(stages: LearningStage[], id: string, title: string) {
  return stages.find(
    (stage) =>
      stage.id.toLowerCase() === id ||
      stage.name.trim().toLowerCase() === title.toLowerCase()
  );
}

export default function Academics({ config, onNavigate }: AcademicsProps) {
  const nurseryContent = config.content.nursery;

  return (
    <section id="learning-stages" className="bg-white px-4 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p
            className="text-2xs font-extrabold uppercase tracking-widest"
            style={{ color: config.secondaryColor }}
          >
            Explore Our Nursery Sections
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-gray-600">
            Explore each nursery level. Age guidance, class details, and learning information will be shared here when confirmed by the academy.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {nurseryClasses.map((nurseryClass) => {
            const stage =
              nurseryContent.status === "approved"
                ? findApprovedStage(nurseryContent.value, nurseryClass.id, nurseryClass.title)
                : undefined;

            return (
              <article
                key={nurseryClass.id}
                className="relative z-0 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-md motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:z-10 motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.02] motion-safe:hover:shadow-lg motion-safe:focus-within:z-10 motion-safe:focus-within:-translate-y-1 motion-safe:focus-within:scale-[1.02]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <BookOpen aria-hidden="true" size={19} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{nurseryClass.title}</h3>
                {stage?.ageRange && (
                  <p className="mt-2 text-sm font-medium text-slate-500">{stage.ageRange}</p>
                )}
                <p className="mt-3 min-h-12 text-sm leading-relaxed text-slate-500">
                  {stage?.description ??
                    `Contact the academy to confirm age guidance, class details, and admissions information for ${nurseryClass.title}.`}
                </p>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate(nurseryClass.id)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold hover:underline"
                    style={{ color: config.secondaryColor }}
                  >
                    Explore {nurseryClass.title}
                    <ArrowRight aria-hidden="true" size={16} />
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
