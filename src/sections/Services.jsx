import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Layers,
  Workflow,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "Frontend Development",
    description:
      "Building responsive, modern and user-friendly interfaces that provide a smooth experience across devices.",
    icon: Monitor,
    features: [
      "React.js Development",
      "Responsive Web Design",
      "Reusable UI Components",
      "Modern UI Implementation",
    ],
    number: "01",
  },
  {
    id: 2,
    title: "Backend Development",
    description:
      "Developing reliable server-side applications and backend functionality for modern web applications.",
    icon: Server,
    features: [
      "Node.js & Express.js",
      "REST API Development",
      "Database Integration",
      "Authentication & Authorization",
    ],
    number: "02",
  },
  {
    id: 3,
    title: "Full Stack Development",
    description:
      "Building complete web applications by connecting frontend interfaces with backend services and databases.",
    icon: Layers,
    features: [
      "Frontend & Backend Integration",
      "MySQL Database",
      "User Authentication",
      "Complete Web Applications",
    ],
    number: "03",
  },
  {
    id: 4,
    title: "API Integration",
    description:
      "Connecting applications with backend services through REST APIs and handling data efficiently.",
    icon: Workflow,
    features: [
      "REST API Integration",
      "API Request Handling",
      "Error Handling",
      "Postman API Testing",
    ],
    number: "04",
  },
];

function Services() {
  return (
    <section
      id="services"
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
        className="absolute bottom-10 right-[-100px]
          w-72 h-72 bg-indigo-500/10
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
            What I Offer
          </span>

          <h2
            className="text-4xl sm:text-5xl
              font-bold text-[var(--text)]"
          >
            My{" "}
            <span
              className="bg-gradient-to-r
                from-cyan-400 to-blue-500
                bg-clip-text text-transparent"
            >
              Services
            </span>
          </h2>

          <p
            className="mt-4 text-[var(--muted)]
              max-w-2xl mx-auto
              text-sm sm:text-base leading-relaxed"
          >
            I help build modern web applications with responsive interfaces,
            reliable backend systems and smooth integrations.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-5"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative min-w-0
                  p-6 rounded-2xl
                  bg-[var(--card)]
                  border border-[var(--border)]
                  hover:border-cyan-400/50
                  hover:-translate-y-2
                  transition-all duration-300"
              >
                {/* Number */}
                <span
                  className="absolute top-6 right-6
                    text-sm font-bold
                    text-[var(--muted)] opacity-30"
                >
                  {service.number}
                </span>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl
                    flex items-center justify-center
                    bg-cyan-400/10
                    border border-cyan-400/20
                    group-hover:bg-cyan-400/20
                    group-hover:scale-105
                    transition-all duration-300"
                >
                  <Icon size={27} className="text-cyan-400" strokeWidth={1.7} />
                </div>

                {/* Title */}
                <h3
                  className="mt-6 text-xl
                    font-bold text-[var(--text)]
                    group-hover:text-cyan-400
                    transition-colors"
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="mt-3 text-sm
                    text-[var(--muted)]
                    leading-relaxed"
                >
                  {service.description}
                </p>

                {/* Features */}
                <div className="mt-6 space-y-3">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-cyan-400 shrink-0 mt-0.5"
                      />

                      <span
                        className="text-xs sm:text-sm
                          text-[var(--muted)]"
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Contact Link */}
                <a
                  href="#contact"
                  className="mt-7 pt-5
                    border-t border-[var(--border)]
                    flex items-center justify-between
                    text-sm font-semibold
                    text-[var(--text)]
                    hover:text-cyan-400
                    transition-colors"
                >
                  Discuss Your Project
                  <ArrowUpRight size={18} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
