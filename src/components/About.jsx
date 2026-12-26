import { motion } from "framer-motion";
import { profile, highlights } from "../data/data";
import profileImg from "../assets/profile.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mb-10 text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight [background-image:none] sm:text-4xl">
            <span className="text-white">About</span>{" "}
            <span className="text-sky-400">Me</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />
        </motion.div>

        {/* About Content */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mx-auto md:mx-0"
          >
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-main p-[3px] shadow-glow animate-float-slow">
                {/* Circular Image Container */}
                <div className="h-full w-full overflow-hidden rounded-full bg-base-900">
                  <img
                    src={profileImg}
                    alt={`${profile.name} portrait`}
                    className="block h-full w-full rounded-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="min-w-0 md:pt-2"
          >
            <h3 className="mb-5 font-display text-2xl font-bold sm:text-3xl">
              The person behind{" "}
              <span className="text-gradient">the code</span>
            </h3>

            <div className="space-y-4 border-l-2 border-cyan-400/40 pl-5 text-base leading-[1.8] text-slate-300 sm:text-lg">
              {profile.about.split("\n\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Right-to-Left Moving Highlights Marquee */}
            <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <motion.div
                className="flex w-max gap-8"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 24,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...highlights, ...highlights].map((item, idx) => (
                  <div
                    key={`${item}-${idx}`}
                    className="flex shrink-0 items-center gap-1.5 py-2 font-display text-sm font-semibold tracking-wide text-slate-200"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span className="whitespace-nowrap">{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}