import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import { socials } from "../data/data";

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  x: FaXTwitter,
};

export default function Connect() {
  return (
    <section id="connect" className="section-padding relative">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight [background-image:none] sm:text-4xl">
            <span className="text-white">Connect</span>{" "}
            <span className="text-sky-400">With Me</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />
        </motion.div>

        <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s, idx) => {
            const Icon = iconMap[s.id];
            return (
              <div
                key={s.id}
                className="group relative h-full rounded-2xl bg-gradient-to-br from-cyan-400/25 via-white/10 to-violet-500/25 p-[1px] transition-colors duration-200 hover:from-cyan-400/50 hover:via-sky-400/30 hover:to-violet-500/50"
              >
                <div className="glass relative flex h-full flex-col items-start rounded-[15px] p-5 text-left sm:items-center sm:p-6 sm:text-center">
                  {/* Top-right minimal external-link indicator (Tablet & Desktop) */}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${s.platform} profile`}
                    className="absolute right-4 top-4 hidden text-slate-500 transition-colors duration-200 group-hover:text-cyan-300 sm:block"
                  >
                    <FiArrowUpRight size={16} />
                  </a>

                  {/* Mobile: Icon + Platform Name side by side | Desktop: Stacked */}
                  <div className="flex items-center gap-3.5 sm:flex-col sm:gap-0">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cyan-400/25 bg-gradient-to-br from-cyan-400/15 to-violet-500/15 text-cyan-300 sm:mt-1 sm:h-14 sm:w-14">
                      <Icon size={22} className="sm:h-6 sm:w-6" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white sm:mt-4">
                      {s.platform}
                    </h3>
                  </div>

                  {/* Mobile: Username/Tagline on left + compact Visit Profile on right | Desktop: Stacked */}
                  <div className="mt-3 flex w-full items-center justify-between gap-3 sm:mt-0 sm:flex-1 sm:flex-col sm:items-center">
                    <div className="min-w-0 sm:text-center">
                      <p className="truncate text-sm font-medium text-cyan-300/90 sm:mt-1">
                        @{s.username}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400 sm:mt-1.5">{s.tagline}</p>
                    </div>

                    <div className="shrink-0 sm:mt-auto sm:w-full sm:pt-5">
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-green inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[#62BA1B] bg-[#3F8E00] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#47a000] sm:w-full sm:px-4 sm:py-2.5"
                      >
                        <span>Visit Profile</span>
                        <FiArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
