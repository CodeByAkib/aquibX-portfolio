import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiMapPin,
  FiCalendar,
  FiExternalLink,
  FiFileText,
} from "react-icons/fi";

import offerLetter from "../assets/adhocx-offer-letter.pdf";

const experiences = [
  {
    id: 1,
    role: "Frontend Developer Intern",
    company: "AdhocX",
    organization: "Estemporaneo Technologies Private Limited",

    // LinkedIn Company Profile
    linkedinUrl:
      "https://www.linkedin.com/company/adhocx/posts/?feedView=all",

    // Official Company Website
    companyUrl: "https://www.adhocx.in/",

    location: "Hyderabad, Telangana",
    duration: "Nov 2026 – Feb 2027",
    status: "Selected",

    description:
      "Selected for a 3-month Frontend Development internship at AdhocX. Looking forward to gaining hands-on industry experience, working with experienced developers, and strengthening my frontend development skills.",

    type: "On-site Internship",
  },
];

export default function Experience() {
  const experience = experiences[0];

  return (
    <section id="experience" className="section-padding relative">
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-purple">
            Experience
          </p>

          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            My professional{" "}
            <span className="text-gradient">journey</span>
          </h2>

          <p className="mt-4 text-slate-400">
            Building experience, learning new technologies, and growing as a developer.
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -5 }}
          className="glass relative rounded-2xl p-6 shadow-premium transition-shadow hover:shadow-glow sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row">

            {/* Icon */}
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-main shadow-glow">
              <FiBriefcase size={25} className="text-white" />
            </div>

            {/* Details */}
            <div className="flex-1">

              {/* Role and Status */}
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-xl font-bold text-white">
                  {experience.role}
                </h3>

                <span className="rounded-full border border-accent-purple/30 bg-accent-purple/10 px-3 py-1 text-xs font-semibold text-accent-purple">
                  {experience.status}
                </span>
              </div>

              {/* Clickable Company Name - LinkedIn */}
              <a
                href={experience.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-lg font-semibold text-gradient transition hover:opacity-80 hover:underline"
                title="Visit AdhocX LinkedIn Profile"
              >
                {experience.company}
                <FiExternalLink size={14} />
              </a>

              {/* Organization */}
              <p className="mt-1 text-sm text-slate-400">
                {experience.organization}
              </p>

              {/* Duration and Location */}
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">

                <span className="flex items-center gap-2">
                  <FiCalendar />
                  {experience.duration}
                </span>

                <span className="flex items-center gap-2">
                  <FiMapPin />
                  {experience.location}
                </span>

              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                {experience.description}
              </p>

              {/* Internship Type */}
              <div className="mt-5">
                <span className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-300">
                  {experience.type}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap gap-4">

                {/* Official Company Website */}
                <a
                  href={experience.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-main px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-1 hover:shadow-glow-lg"
                >
                  Visit AdhocX
                  <FiExternalLink size={16} />
                </a>

                {/* View Offer Letter */}
                <a
                  href={offerLetter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-1 hover:border-accent-purple hover:text-white"
                >
                  <FiFileText size={17} />
                  See Offer Letter
                </a>

              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}