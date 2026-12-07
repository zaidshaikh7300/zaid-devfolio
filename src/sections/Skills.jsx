import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Server,
  Database,
  Wrench,
  Cloud,
  Sparkles,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Palette,
    skills: [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "JavaScript",
      "React.js",
      "React Router",
      "React Hooks",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "RBAC",
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "SQL", "MongoDB"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "Postman", "VS Code", "npm"],
  },
];

const learningSkills = ["AWS", "Docker", "Generative AI"];

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden
        bg-[var(--bg)]
        py-20 sm:py-24 lg:py-28
        px-4 sm:px-6 lg:px-10 xl:px-16"
    >
      {/* Background Glow */}
      <div
        className="absolute top-20 left-[-100px]
          w-72 h-72 bg-cyan-500/10
          blur-[120px] rounded-full
          pointer-events-none"
      />

      <div
        className="relative z-10
          max-w-[1200px] mx-auto"
      >
        {/* Section Heading */}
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
            My Expertise
          </span>

          <h2
            className="text-4xl sm:text-5xl
              font-bold text-[var(--text)]"
          >
            Technical{" "}
            <span
              className="bg-gradient-to-r
                from-cyan-400 to-blue-500
                bg-clip-text text-transparent"
            >
              Skills
            </span>
          </h2>

          <p
            className="mt-4 text-[var(--muted)]
              max-w-2xl mx-auto
              text-sm sm:text-base leading-relaxed"
          >
            Technologies and tools I use to build responsive web applications
            and full-stack solutions.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div
          className="grid grid-cols-1
            sm:grid-cols-2 gap-5 lg:gap-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group p-6 sm:p-7
                  rounded-2xl
                  bg-[var(--card)]
                  border border-[var(--border)]
                  hover:border-cyan-400/50
                  hover:-translate-y-1
                  transition-all duration-300"
              >
                {/* Card Heading */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 shrink-0
                      rounded-xl bg-cyan-400/10
                      flex items-center justify-center
                      group-hover:bg-cyan-400/20
                      transition-all duration-300"
                  >
                    <Icon size={25} className="text-cyan-400" />
                  </div>

                  <h3
                    className="text-lg sm:text-xl
                      font-semibold text-[var(--text)]"
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2
                        rounded-lg
                        bg-[var(--bg)]
                        border border-[var(--border)]
                        text-[var(--muted)]
                        text-xs sm:text-sm
                        hover:text-cyan-400
                        hover:border-cyan-400/50
                        transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 p-6 sm:p-8
            rounded-2xl
            bg-gradient-to-br
            from-cyan-400/10 to-indigo-500/10
            border border-cyan-400/20"
        >
          <div
            className="flex flex-col sm:flex-row
              sm:items-center gap-4
              sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 shrink-0
                  rounded-xl bg-cyan-400/10
                  flex items-center justify-center"
              >
                <Sparkles size={24} className="text-cyan-400" />
              </div>

              <div>
                <h3
                  className="text-lg sm:text-xl
                    font-semibold text-[var(--text)]"
                >
                  Currently Learning
                </h3>

                <p className="text-sm text-[var(--muted)] mt-1">
                  Continuously improving my technical skills.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {learningSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2
                    px-3 py-2 rounded-lg
                    bg-[var(--card)]
                    border border-cyan-400/20
                    text-sm text-cyan-400"
                >
                  <Cloud size={15} />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
