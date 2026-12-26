import { motion } from "framer-motion";
import { FiDownload, FiMail, FiChevronDown } from "react-icons/fi";
import { profile } from "../data/data";
import profileImg from "../assets/profile-about.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="section-padding mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-300">
            <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-emerald-400"
                animate={{ scale: [0.8, 2.2], opacity: [0.8, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-emerald-400"
                animate={{ scale: [0.8, 2.2], opacity: [0.8, 0] }}
                transition={{
                  duration: 1.8,
                  delay: 0.9,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <motion.span
                aria-hidden="true"
                className="relative h-2 w-2 rounded-full bg-emerald-400"
                animate={{ opacity: [1, 0.55, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </span>
            <span>Available for Internship</span>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Hi, I'm{" "}
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <h2 className="mt-3 font-display text-xl font-medium sm:text-2xl">
            <span className="text-gradient">Software Developer</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
            {profile.intro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <motion.a
              href={profile.resumeUrl}
              download
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="btn-green group inline-flex items-center gap-2 rounded-md border border-[#62BA1B] bg-[#3F8E00] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#47a000] hover:shadow-[0_6px_20px_rgba(98,186,27,0.3)]"
            >
              <FiDownload className="transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </motion.a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-white/30 hover:text-white"
            >
              <FiMail className="text-cyan-400" />
              <span>Contact Me</span>
            </a>
          </div>
        </motion.div>

        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            <div className="absolute -inset-4 animate-spin-slow rounded-full bg-gradient-main opacity-30 blur-2xl" />
            <div className="absolute inset-0 rounded-full bg-gradient-main p-[3px] shadow-glow-lg animate-float">
              <div
                className="h-full w-full overflow-hidden rounded-full bg-base-900"
                style={{ aspectRatio: "1 / 1" }}
              >
                <img
                  src={profileImg}
                  alt={`${profile.name} — profile photo`}
                  className="h-full w-full object-cover"
                  style={{ aspectRatio: "1 / 1", objectPosition: "center 15%" }}
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll to About section"
      >
        <FiChevronDown size={26} />
      </motion.a>
    </section>
  );
}
