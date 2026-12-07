import { motion } from "framer-motion";
import {
  ShoppingBag,
  PawPrint,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    id: 1,
    name: "Vexora",
    subtitle: "Full Stack E-commerce Website",
    description:
      "A full-stack e-commerce platform with product browsing, shopping cart, wishlist, secure authentication and online payment integration.",
    icon: ShoppingBag,
    number: "01",
    gradient: "from-cyan-500/20 to-blue-600/10",
    technologies: [
      "React.js",
      "React Bootstrap",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "Razorpay",
    ],
    features: [
      "Product listing and management",
      "Shopping cart and wishlist",
      "JWT-based authentication",
      "Razorpay payment integration",
      "Admin dashboard and order management",
      "PDF invoice generation",
    ],
  },
  {
    id: 2,
    name: "PetsCare",
    subtitle: "Pet Management System",
    description:
      "A pet management application designed for pet owners and administrators to manage pet information, vaccination records and reminders.",
    icon: PawPrint,
    number: "02",
    gradient: "from-indigo-500/20 to-cyan-500/10",
    technologies: [
      "React.js",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
    ],
    features: [
      "Admin and pet-owner dashboards",
      "Pet profile management",
      "Vaccination tracking",
      "JWT-based authentication",
      "Activity logs and pagination",
      "Scheduled reminders and email notifications",
    ],
  },
];

function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[var(--bg)]
        px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16 xl:px-16"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -left-24 top-20
          h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]"
      />

      <div
        className="pointer-events-none absolute -right-24 bottom-20
          h-64 w-64 rounded-full bg-indigo-500/10 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center sm:mb-10"
        >
          <span
            className="mb-2 inline-flex items-center gap-2
              text-xs font-semibold uppercase tracking-widest text-cyan-400"
          >
            <Sparkles size={14} />
            My Work
          </span>

          <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Featured{" "}
            <span
              className="bg-gradient-to-r from-cyan-400 to-blue-500
                bg-clip-text text-transparent"
            >
              Projects
            </span>
          </h2>

          <p
            className="mx-auto mt-3 max-w-2xl text-sm
              leading-relaxed text-[var(--muted)]"
          >
            Here are some of the projects I've built, showcasing my experience
            in frontend and full-stack web development.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="group min-w-0 overflow-hidden rounded-xl
                  border border-[var(--border)] bg-[var(--card)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-cyan-400/50"
              >
                {/* Compact Project Header */}
                <div
                  className={`relative flex h-[110px] items-center
                    justify-center overflow-hidden
                    border-b border-[var(--border)]
                    bg-gradient-to-br sm:h-[125px]
                    ${project.gradient}`}
                >
                  {/* Grid Background */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(0,212,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.15) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />

                  {/* Project Number */}
                  <div
                    className="absolute left-4 top-3
                      text-[10px] font-semibold tracking-widest text-cyan-400"
                  >
                    PROJECT {project.number}
                  </div>

                  {/* Small Project Icon */}
                  <div
                    className="relative flex h-[60px] w-[60px]
                      items-center justify-center rounded-xl
                      border border-cyan-400/30 bg-[var(--card)]
                      shadow-[0_0_25px_rgba(0,212,255,0.12)]
                      transition-transform duration-300
                      group-hover:scale-105"
                  >
                    <Icon
                      size={30}
                      strokeWidth={1.5}
                      className="text-cyan-400"
                    />
                  </div>

                  {/* Project Type */}
                  <div
                    className="absolute bottom-3 right-4
                      flex items-center gap-1.5
                      text-[10px] text-[var(--muted)]"
                  >
                    <Code2 size={13} />
                    Full Stack Project
                  </div>
                </div>

                {/* Project Information */}
                <div className="p-4 sm:p-5">
                  {/* Project Title */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3
                        className="text-xl font-bold text-[var(--text)]
                          transition-colors group-hover:text-cyan-400"
                      >
                        {project.name}
                      </h3>

                      <p className="mt-1 text-xs font-medium text-cyan-400 sm:text-sm">
                        {project.subtitle}
                      </p>
                    </div>

                    <span className="text-xl font-bold text-[var(--muted)] opacity-30">
                      {project.number}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="mt-3 text-xs leading-relaxed
                      text-[var(--muted)] sm:text-sm"
                  >
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mt-4">
                    <h4 className="mb-2 text-xs font-semibold text-[var(--text)] sm:text-sm">
                      Key Features
                    </h4>

                    <ul className="grid grid-cols-1 gap-x-3 gap-y-1.5 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2
                            text-[11px] leading-relaxed
                            text-[var(--muted)] sm:text-xs"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0
                              rounded-full bg-cyan-400"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-4 border-t border-[var(--border)] pt-3">
                    <h4 className="mb-2 text-xs font-semibold text-[var(--text)] sm:text-sm">
                      Technologies
                    </h4>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)]
                            bg-[var(--bg)] px-2 py-1 text-[10px]
                            text-[var(--muted)] transition-all duration-300
                            hover:border-cyan-400/40 hover:text-cyan-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Link */}
                  <div className="mt-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2
                        rounded-lg bg-cyan-400 px-3.5 py-2
                        text-xs font-semibold text-slate-950
                        transition-all duration-300 hover:bg-cyan-300"
                    >
                      Discuss Project
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
