import { motion } from "framer-motion";

import {
  Wallet,
  ShieldCheck,
  Building2,
  Gift,
  ArrowUpRight,
  Code2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    name: "Expense Tracker",
    category: "Personal Project",
    description:
      "An expense tracking project focused on managing and organizing personal expenses.",
    icon: Wallet,
    number: "01",
    color: "from-emerald-500/20 to-cyan-500/10",
  },
  {
    id: 2,
    name: "User Authentication Module",
    category: "Development Module",
    description:
      "A dedicated project focused on user authentication and account access functionality.",
    icon: ShieldCheck,
    number: "02",
    color: "from-blue-500/20 to-indigo-500/10",
  },
  {
    id: 3,
    name: "Company Management App",
    category: "Web Application",
    description:
      "A company management application developed as part of my web development projects.",
    icon: Building2,
    number: "03",
    color: "from-violet-500/20 to-blue-500/10",
  },
  {
    id: 4,
    name: "Birthday Surprise",
    category: "Creative Project",
    description:
      "A creative web project built to deliver a personalized birthday experience.",
    icon: Gift,
    number: "04",
    color: "from-pink-500/20 to-purple-500/10",
  },
];

function AdditionalProjects() {
  return (
    <section
      id="additional-projects"
      className="relative overflow-hidden
        bg-[var(--bg)]
        py-20 sm:py-24 lg:py-28
        px-4 sm:px-6 lg:px-10 xl:px-16"
    >
      {/* Background Glow */}
      <div
        className="absolute top-20 right-[-100px]
          w-72 h-72 bg-indigo-500/10
          blur-[120px] rounded-full
          pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-flex items-center gap-2
              text-cyan-400 text-sm font-semibold
              tracking-widest uppercase mb-4"
          >
            <Code2 size={16} />
            More Of My Work
          </span>

          <h2
            className="text-4xl sm:text-5xl
              font-bold text-[var(--text)]"
          >
            Additional{" "}
            <span
              className="bg-gradient-to-r
                from-cyan-400 to-blue-500
                bg-clip-text text-transparent"
            >
              Projects
            </span>
          </h2>

          <p
            className="mt-4 text-[var(--muted)]
              max-w-2xl mx-auto
              text-sm sm:text-base leading-relaxed"
          >
            More projects that reflect my learning, creativity and development
            experience.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-5"
        >
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group min-w-0
                  rounded-2xl overflow-hidden
                  bg-[var(--card)]
                  border border-[var(--border)]
                  hover:border-cyan-400/50
                  hover:-translate-y-1
                  transition-all duration-300"
              >
                {/* Visual Area */}
                <div
                  className={`relative h-40
                    flex items-center justify-center
                    bg-gradient-to-br ${project.color}`}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(0,212,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.15) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />

                  <span
                    className="absolute top-4 left-4
                      text-xs tracking-widest
                      text-cyan-400 font-semibold"
                  >
                    {project.number}
                  </span>

                  <div
                    className="relative w-20 h-20
                      rounded-2xl
                      bg-[var(--card)]
                      border border-cyan-400/30
                      flex items-center justify-center
                      shadow-[0_0_30px_rgba(0,212,255,0.12)]
                      group-hover:scale-110
                      transition-transform duration-300"
                  >
                    <Icon
                      size={38}
                      strokeWidth={1.5}
                      className="text-cyan-400"
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-5">
                  <span
                    className="text-xs text-cyan-400
                      font-medium"
                  >
                    {project.category}
                  </span>

                  <h3
                    className="mt-2 text-lg
                      font-bold text-[var(--text)]
                      group-hover:text-cyan-400
                      transition-colors"
                  >
                    {project.name}
                  </h3>

                  <p
                    className="mt-3 text-sm
                      text-[var(--muted)]
                      leading-relaxed"
                  >
                    {project.description}
                  </p>

                  <a
                    href="https://github.com/zaidshaikh7300"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex
                      items-center gap-2
                      text-sm font-semibold
                      text-[var(--text)]
                      hover:text-cyan-400
                      transition-colors"
                  >
                    <FaGithub size={17} />
                    GitHub Profile
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AdditionalProjects;
