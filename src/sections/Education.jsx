import { GraduationCap, School, BookOpen, Award } from "lucide-react";

const educationData = [
  {
    level: "Bachelor's Degree",
    title: "B.Tech – Computer Science and Design",
    institution: "Bhujbal Knowledge City",
    location: "Nashik, Maharashtra",
    board: "Dr. Babasaheb Ambedkar Technological University (DBATU)",
    year: "2025",
    score: "8.58 CGPA",
    icon: GraduationCap,
    description:
      "Completed a Bachelor's degree in Computer Science and Design, focusing on software development and computer science fundamentals.",
  },
  {
    level: "Higher Secondary Education",
    title: "12th – Science",
    institution: "Shree Mahavir Jain Junior and Senior College",
    location: "Lasalgaon, Maharashtra",
    board: "Maharashtra State Board",
    year: "2021",
    score: "76.50%",
    icon: BookOpen,
    description: "Completed higher secondary education in the Science stream.",
  },
  {
    level: "Secondary Education",
    title: "10th – SSC",
    institution: "Loknete Dattaji Patil Vidyalaya",
    location: "Lasalgaon, Maharashtra",
    board: "Maharashtra State Board",
    year: "2019",
    score: "70%",
    icon: School,
    description:
      "Completed secondary education under the Maharashtra State Board.",
  },
];

function Education() {
  return (
    <section id="education" className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            My Academic Background
          </span>

          <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl lg:text-5xl">
            Education <span className="text-cyan-400">Journey</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            My academic journey, from secondary education to completing my
            Bachelor's degree in Computer Science and Design.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Timeline Line */}
          <div className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-cyan-400 via-indigo-500 to-cyan-400 sm:left-8" />

          <div className="space-y-8">
            {educationData.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={item.level} className="relative pl-16 sm:pl-20">
                  {/* Timeline Icon */}
                  <div className="absolute left-0 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-[var(--card)] text-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.12)] sm:left-2 sm:h-14 sm:w-14">
                    <Icon size={23} />
                  </div>

                  {/* Education Card */}
                  <div className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_10px_35px_rgba(0,212,255,0.08)] sm:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <span className="inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                          {item.level}
                        </span>

                        <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text)] sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-2 font-medium text-[var(--text)]">
                          {item.institution}
                        </p>

                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {item.location}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 self-start rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-semibold text-cyan-400">
                        <Award size={17} />
                        {item.year}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-sm text-[var(--muted)]">
                        {item.board}
                      </span>

                      <span className="w-fit rounded-lg bg-indigo-500/10 px-3 py-2 text-sm font-bold text-indigo-400">
                        {item.score}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
