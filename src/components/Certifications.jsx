import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiEye, FiX } from "react-icons/fi";
import { certifications } from "../data/data";

export default function Certifications() {
  const [active, setActive] = useState(null);

  return (
    <section id="certifications" className="section-padding relative">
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
            <span className="text-sky-400">Certifications</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />
        </motion.div>

        <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, idx) => (
            <div
              key={cert.id}
              className="glass group flex h-full flex-col overflow-hidden rounded-2xl shadow-premium transition-colors duration-200 hover:border-cyan-400/40"
            >
              <button
                onClick={() => setActive(cert)}
                className="relative block w-full overflow-hidden border-b border-white/10"
                aria-label={`View ${cert.name} certificate`}
              >
                <img
                  src={cert.image}
                  alt={`${cert.name} certificate`}
                  loading="lazy"
                  className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                  <span className="flex items-center gap-2 rounded-md border border-white/20 bg-black/70 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur">
                    <FiEye /> Preview
                  </span>
                </div>
              </button>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">{cert.organization}</p>
                <div className="mt-auto flex justify-center pt-4 sm:block">
                  <button
                    onClick={() => setActive(cert)}
                    className="btn-green inline-flex items-center gap-2 rounded-md border border-[#62BA1B] bg-[#3F8E00] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#47a000]"
                  >
                    <FiEye /> View Certificate
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] max-w-4xl overflow-hidden rounded-2xl shadow-2xl"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/65 text-white transition hover:bg-black/85 keep-white"
              >
                <FiX size={18} />
              </button>
              <img
                src={active.image}
                alt={`${active.name} certificate full view`}
                className="max-h-[88vh] w-auto max-w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
