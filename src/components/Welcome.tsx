import { SchoolConfig } from "../types";

interface WelcomeProps {
  config: SchoolConfig;
}

export default function Welcome({ config }: WelcomeProps) {
  const introduction = config.content.introduction;

  return (
    <section id="about" className="bg-white px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <p
          className="text-xs font-extrabold uppercase tracking-widest"
          style={{ color: config.secondaryColor }}
        >
          About the Academy
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">
          Welcome to {config.name}
        </h2>
        <div className="mt-5 h-1 w-16 rounded-full" style={{ backgroundColor: config.primaryColor }} />
        <p className="mt-6 text-base leading-relaxed text-gray-600">
          {introduction.status === "approved"
            ? introduction.value
            : "The academy introduction is awaiting approval. Please check back for confirmed school information."}
        </p>
      </div>
    </section>
  );
}
