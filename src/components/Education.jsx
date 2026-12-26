import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiHome } from "react-icons/fi";
import { education } from "../data/data";

const iconMap = { cap: FiAward, book: FiBookOpen, school: FiHome };

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight [background-image:none] sm:text-4xl">
            <span className="text-white">My</span>{" "}
            <span className="text-sky-400">Education</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />
        </motion.div>

        {/* Alternating Zig-Zag Timeline */}
        <div className="relative mx-auto max-w-6xl">
          {/* Central Vertical Line (Left on mobile, Center on md+) */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/70 via-sky-400/35 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {education.map((item, idx) => {
              const Icon = iconMap[item.icon] || FiAward;
              // idx 0 (B.Tech) -> Right, idx 1 (Class XII) -> Left, idx 2 (Class X) -> Right
              const onLeft = idx % 2 === 1;

              return (
                <div
                  key={item.id}
                  className={`relative flex items-center pl-14 md:pl-0 ${
                    onLeft ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Glowing Timeline Node */}
                  <div className="absolute left-5 top-8 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-cyan-400/60 bg-[#07080d] text-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.45)] md:left-1/2">
                    <Icon size={16} />
                  </div>

                  {/* Mobile Horizontal Connector */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-[51px] h-[2px] w-9 bg-cyan-400/35 md:hidden"
                  />

                  {/* Opposite Spacer on Desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card Wrapper + Desktop Horizontal Connector */}
                  <div
                    className={`relative w-full md:w-1/2 ${
                      onLeft ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    {/* Desktop Horizontal Connector Line */}
                    <div
                      aria-hidden="true"
                      className={`hidden md:block absolute top-[51px] h-[2px] w-12 bg-gradient-to-r ${
                        onLeft
                          ? "right-0 from-cyan-400/20 to-cyan-400/60"
                          : "left-0 from-cyan-400/60 to-cyan-400/20"
                      }`}
                    />

                    {/* Education Card */}
                    <div className="glass rounded-2xl p-6 shadow-premium transition-colors duration-200 hover:border-cyan-400/45 sm:p-7">
                      {/* Top Row: Date (left) & Grade/Board (right) */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 text-xs font-semibold tracking-wide text-cyan-400">
                          {item.duration}
                        </span>
                        <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-semibold text-sky-400">
                          {item.grade}
                        </span>
                      </div>

                      {/* Qualification Title */}
                      <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-[1.35rem]">
                        {item.degree}
                      </h3>

                      {/* Institution & Stream */}
                      <p className="mt-1.5 text-sm font-medium text-slate-300 sm:text-base">
                        {item.institution}
                      </p>
                      {item.field && (
                        <p className="mt-0.5 text-sm font-medium text-cyan-400/90">
                          {item.field}
                        </p>
                      )}

                      {/* Compact Subject Badges or Description */}
                      {item.subjects ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.subjects.map((subject) => (
                            <span
                              key={subject}
                              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      ) : (
                        item.description && (
                          <p className="mt-3 text-sm leading-relaxed text-slate-400">
                            {item.description}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
