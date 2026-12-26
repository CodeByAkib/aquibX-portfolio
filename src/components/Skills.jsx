import { motion } from "framer-motion";
import {
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiTool,
  FiCpu,
} from "react-icons/fi";
import { skills } from "../data/data";

const categoryIcons = {
  "Programming Languages": FiCode,
  "Frontend Development": FiLayout,
  "Backend Development": FiServer,
  Databases: FiDatabase,
  "Tools & Platforms": FiTool,
  "Computer Science Fundamentals": FiCpu,
};

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="section-padding relative">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight [background-image:none] sm:text-4xl">
            <span className="text-white">My</span>{" "}
            <span className="text-sky-400">Skills</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />
        </motion.div>

        <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(([category, items], idx) => {
            const Icon = categoryIcons[category] || FiCode;
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass group flex h-full flex-col rounded-2xl p-6 transition-colors duration-200 hover:border-cyan-400/40"
              >
                <div className="mb-5 flex items-center gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-400">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-base font-semibold leading-snug text-white sm:text-lg">
                    {category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-cyan-400/40 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
