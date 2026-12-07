import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    company: "NetLeap IT Training And Solutions",
    position: "Full Stack Developer Intern",
    duration: "Feb 2026 – Present",
    location: "Nashik, Maharashtra",
    type: "Internship",
    description:
      "Working on responsive web applications and full-stack development using modern web technologies.",
    responsibilities: [
      "Developing responsive user interfaces using React.js and JavaScript.",
      "Building reusable components to improve code maintainability.",
      "Working with Node.js and Express.js for backend development.",
      "Integrating REST APIs and connecting frontend applications with databases.",
      "Handling API requests, errors and debugging application issues.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
    current: true,
  },
  {
    company: "Correct Cloud",
    position: "Full Stack Developer Intern",
    duration: "Sep 2025 – Feb 2026",
    location: "Pune, Maharashtra",
    type: "Internship",
    description:
      "Worked on full-stack web applications and frontend-backend integration.",
    responsibilities: [
      "Developed responsive web interfaces using HTML, CSS, Bootstrap, JavaScript and React.js.",
      "Created REST APIs using Node.js and Express.js.",
      "Worked with MySQL for database operations.",
      "Integrated frontend applications with backend APIs.",
      "Tested API endpoints and debugged issues using Postman.",
    ],
    technologies: [
      "HTML",
      "CSS",
      "Bootstrap",
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Postman",
    ],
    current: false,
  },
  {
    company: "NLCS",
    position: "Frontend Developer",
    duration: "Feb 2022 – Mar 2022",
    location: "Nashik, Maharashtra",
    type: "Experience",
    description:
      "Worked on frontend development and created essential website interface components.",
    responsibilities: [
      "Developed website navigation bar components.",
      "Created login page interfaces.",
      "Designed and implemented website footer sections using HTML, CSS and JavaScript.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    current: false,
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden
        bg-[var(--bg)]
        py-20 sm:py-24 lg:py-28
        px-4 sm:px-6 lg:px-10 xl:px-16"
    >
      {/* Background Glow */}
      <div
        className="absolute top-20 right-[-100px]
          w-72 h-72 bg-cyan-500/10
          blur-[120px] rounded-full
          pointer-events-none"
      />

      <div className="relative z-10 max-w-[1000px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-flex items-center gap-2
              text-cyan-400 text-sm font-semibold
              tracking-widest uppercase mb-4"
          >
            <BriefcaseBusiness size={16} />
            My Journey
          </span>

          <h2
            className="text-4xl sm:text-5xl
              font-bold text-[var(--text)]"
          >
            Work{" "}
            <span
              className="bg-gradient-to-r
                from-cyan-400 to-blue-500
                bg-clip-text text-transparent"
            >
              Experience
            </span>
          </h2>

          <p
            className="mt-4 text-[var(--muted)]
              max-w-2xl mx-auto
              text-sm sm:text-base leading-relaxed"
          >
            My professional journey, responsibilities and experience in web
            development.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div
            className="absolute left-[15px] sm:left-[19px]
              top-5 bottom-5 w-px
              bg-gradient-to-b
              from-cyan-400 via-blue-500
              to-indigo-500"
          />

          <div className="space-y-10">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.company}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-[7px] sm:left-[11px]
                    top-6 w-[18px] h-[18px]
                    rounded-full bg-[var(--bg)]
                    border-[3px] border-cyan-400
                    shadow-[0_0_15px_rgba(0,212,255,0.5)]
                    z-10"
                />

                {/* Experience Card */}
                <div
                  className="group p-5 sm:p-7
                    rounded-2xl
                    bg-[var(--card)]
                    border border-[var(--border)]
                    hover:border-cyan-400/50
                    transition-all duration-300"
                >
                  {/* Card Header */}
                  <div
                    className="flex flex-col
                      sm:flex-row sm:items-start
                      sm:justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className="text-xs font-medium
                            px-3 py-1 rounded-full
                            bg-cyan-400/10 text-cyan-400"
                        >
                          {experience.type}
                        </span>

                        {experience.current && (
                          <span
                            className="text-xs font-medium
                              px-3 py-1 rounded-full
                              bg-emerald-400/10
                              text-emerald-400"
                          >
                            Current
                          </span>
                        )}
                      </div>

                      <h3
                        className="text-xl sm:text-2xl
                          font-bold text-[var(--text)]
                          group-hover:text-cyan-400
                          transition-colors"
                      >
                        {experience.position}
                      </h3>

                      <p
                        className="text-base sm:text-lg
                          font-semibold text-cyan-400 mt-1"
                      >
                        {experience.company}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div
                        className="flex items-center gap-2
                          text-sm text-[var(--muted)]"
                      >
                        <CalendarDays
                          size={16}
                          className="text-cyan-400 shrink-0"
                        />
                        {experience.duration}
                      </div>

                      <div
                        className="flex items-center gap-2
                          text-sm text-[var(--muted)]"
                      >
                        <MapPin size={16} className="text-cyan-400 shrink-0" />
                        {experience.location}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm sm:text-base
                      text-[var(--muted)]
                      leading-relaxed mt-5"
                  >
                    {experience.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="mt-6">
                    <h4
                      className="text-sm font-semibold
                        text-[var(--text)] mb-3
                        flex items-center gap-2"
                    >
                      <Code2 size={17} className="text-cyan-400" />
                      Key Responsibilities
                    </h4>

                    <ul className="space-y-3">
                      {experience.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3
                            text-sm text-[var(--muted)]
                            leading-relaxed"
                        >
                          <span
                            className="w-1.5 h-1.5 mt-2
                              rounded-full bg-cyan-400
                              shrink-0"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5
                          rounded-lg
                          bg-[var(--bg)]
                          border border-[var(--border)]
                          text-xs text-[var(--muted)]
                          hover:text-cyan-400
                          hover:border-cyan-400/40
                          transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
