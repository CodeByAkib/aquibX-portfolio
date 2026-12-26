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
                <div className="glass relative flex h-full flex-col items-center rounded-[15px] p-6 text-center">
                  {/* Top-right minimal external-link indicator */}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${s.platform} profile`}
                    className="absolute right-4 top-4 text-slate-500 transition-colors duration-200 group-hover:text-cyan-300"
                  >
                    <FiArrowUpRight size={16} />
                  </a>

                  {/* Circular Icon Container */}
                  <div className="mt-1 grid h-14 w-14 place-items-center rounded-full border border-cyan-400/25 bg-gradient-to-br from-cyan-400/15 to-violet-500/15 text-cyan-300">
                    <Icon size={24} />
                  </div>

                  {/* Platform & Username */}
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {s.platform}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300/90">
                    @{s.username}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-400">{s.tagline}</p>

                  {/* Primary Green Button */}
                  <div className="mt-auto w-full pt-5">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-green inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#62BA1B] bg-[#3F8E00] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#47a000]"
                    >
                      <span>Visit Profile</span>
                      <FiArrowUpRight size={14} />
                    </a>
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
