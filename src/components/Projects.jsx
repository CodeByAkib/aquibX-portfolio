import { motion } from "framer-motion";
import {
FiGithub,
FiExternalLink,
FiImage,
FiMic,
FiGrid,
FiCpu,
FiUser,
FiShare2,
FiBriefcase,
FiMessageCircle,
FiTrendingUp,
FiLock,
} from "react-icons/fi";

import { projects } from "../data/data";

const iconMap = {
  image: FiImage,
  mic: FiMic,
  grid: FiGrid,
  chatbot: FiCpu,
  portfolio: FiUser,
  social: FiShare2,
  career: FiBriefcase,
  nexora: FiMessageCircle,
  equity: FiTrendingUp,
};

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight [background-image:none] sm:text-4xl">
            <span className="text-white">My</span>{" "}
            <span className="text-sky-400">Projects</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />
        </motion.div>

        <div className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const Icon = iconMap[project.icon] || FiImage;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass flex h-full flex-col rounded-2xl p-6 shadow-premium transition-colors duration-200 hover:border-cyan-400/40 sm:p-7"
              >
                <div className="mb-5 flex items-center gap-4">
                  {project.logo ? (
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white p-0.5 shadow-sm">
                      <img
                        src={project.logo}
                        alt={`${project.title} logo`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-main text-white">
                      <Icon size={26} className="relative" />
                    </div>
                  )}
                  <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                    {project.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-3 border-t border-white/10 pt-5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-white/30 hover:text-white"
                      >
                        <FiGithub /> GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-green inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#62BA1B] bg-[#3F8E00] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#47a000]"
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    )}
                    {!project.github && !project.demo && (
                      <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-400">
                        <FiLock size={13} /> Showcase Project
                      </span>
                    )}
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
