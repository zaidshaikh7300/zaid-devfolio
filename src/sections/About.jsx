import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Server,
  GraduationCap,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive and interactive user interfaces using React.js, JavaScript, Tailwind CSS and Bootstrap.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Developing REST APIs and backend applications using Node.js and Express.js.",
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Working with MySQL and MongoDB to manage application data efficiently.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--bg)]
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

      <div className="relative z-10 max-w-[1200px] mx-auto">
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
            <Sparkles size={16} />
            Get To Know Me
          </span>

          <h2
            className="text-4xl sm:text-5xl
              font-bold text-[var(--text)]"
          >
            About{" "}
            <span
              className="bg-gradient-to-r
                from-cyan-400 to-blue-500
                bg-clip-text text-transparent"
            >
              Me
            </span>
          </h2>

          <p
            className="mt-4 text-[var(--muted)]
              max-w-2xl mx-auto
              text-sm sm:text-base leading-relaxed"
          >
            A little introduction about my background, technical interests and
            development journey.
          </p>
        </motion.div>

        {/* About Content */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2
            gap-10 lg:gap-16 items-center"
        >
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            <h3
              className="text-2xl sm:text-3xl
                font-bold text-[var(--text)] mb-5"
            >
              I'm a Full Stack Developer
              <span className="text-cyan-400">.</span>
            </h3>

            <p
              className="text-[var(--muted)]
                text-sm sm:text-base
                leading-8 mb-5"
            >
              I'm Zaid Shaikh, a Full Stack Developer from Nashik, Maharashtra.
              I enjoy building responsive web applications and creating useful
              digital experiences.
            </p>

            <p
              className="text-[var(--muted)]
                text-sm sm:text-base
                leading-8 mb-8"
            >
              I work with React.js on the frontend and Node.js with Express.js
              on the backend. I also have experience working with databases,
              developing REST APIs, integrating frontend and backend systems,
              and building reusable components.
            </p>

            {/* Education Card */}
            <div
              className="flex items-start gap-4
                p-5 rounded-2xl
                bg-[var(--card)]
                border border-[var(--border)]
                hover:border-cyan-400/40
                transition-all duration-300"
            >
              <div
                className="w-12 h-12 shrink-0
                  rounded-xl bg-cyan-400/10
                  flex items-center justify-center"
              >
                <GraduationCap size={25} className="text-cyan-400" />
              </div>

              <div>
                <h4
                  className="text-base font-semibold
                    text-[var(--text)]"
                >
                  Education
                </h4>

                <p
                  className="text-sm text-[var(--muted)]
                    mt-1"
                >
                  B.Tech in Computer Science and Design
                </p>

                <p className="text-sm text-cyan-400 mt-1">CGPA: 8.58</p>
              </div>
            </div>

            {/* Contact Button */}
            <a
              href="#contact"
              className="inline-flex items-center
                gap-2 mt-8 px-6 py-3
                rounded-xl bg-cyan-400
                text-slate-950 font-semibold
                hover:bg-cyan-300
                hover:shadow-lg hover:shadow-cyan-400/20
                transition-all duration-300"
            >
              Contact Me
              <ArrowUpRight size={19} />
            </a>
          </motion.div>

          {/* Right Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 gap-5"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                  }}
                  className="group flex items-start gap-4
                    p-5 sm:p-6 rounded-2xl
                    bg-[var(--card)]
                    border border-[var(--border)]
                    hover:border-cyan-400/50
                    hover:-translate-y-1
                    transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 shrink-0
                      rounded-xl bg-cyan-400/10
                      flex items-center justify-center
                      group-hover:bg-cyan-400/20
                      transition-all duration-300"
                  >
                    <Icon size={25} className="text-cyan-400" />
                  </div>

                  <div>
                    <h4
                      className="text-lg font-semibold
                        text-[var(--text)] mb-2"
                    >
                      {item.title}
                    </h4>

                    <p
                      className="text-sm
                        text-[var(--muted)]
                        leading-relaxed"
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
