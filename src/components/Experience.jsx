import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiMapPin,
  FiCalendar,
  FiExternalLink,
  FiFileText,
} from "react-icons/fi";

import offerLetter from "../assets/adhocx-offer-letter.pdf";
import adhocxLogo from "../assets/adhocx-logo.jpg";

const experiences = [
  {
    id: 1,
    role: "Front End Developer Intern",
    company: "AdhocX",
    organization: "Estemporaneo Technologies Pvt. Ltd.",

    // LinkedIn Company Profile
    linkedinUrl:
      "https://www.linkedin.com/company/adhocx/posts/?feedView=all",

    // Official Company Website
    companyUrl: "https://www.adhocx.com/",

    location: "Hyderabad, Telangana",
    duration: "Nov 2026 – Present",
    status: "Current",

    responsibilities: [
      "Developing and enhancing responsive web interfaces, dashboards, navigation bars, and website layouts using React.js, HTML, CSS, and JavaScript.",
      "Implementing cross-device responsive designs, resolving UI issues, and maintaining visual consistency and user experience across existing web pages.",
      "Collaborating with engineering team members using Git, GitHub, and Jira for version control, sprint task tracking, and code reviews.",
    ],

    type: "On-site",
  },
];

export default function Experience() {
  const experience = experiences[0];

  return (
    <section id="experience" className="section-padding relative">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight [background-image:none] sm:text-4xl">
            <span className="text-white">My</span>{" "}
            <span className="text-sky-400">Experience</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />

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
          whileHover={{ y: -4 }}
          className="glass relative rounded-2xl p-6 shadow-premium transition-shadow hover:shadow-glow sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">

            {/* Company Logo (Tablet & Desktop) */}
            <div className="hidden h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white shadow-sm sm:block">
              <img
                src={adhocxLogo}
                alt="AdhocX logo"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex-1">

              {/* Mobile: Logo + Role side by side | Desktop: Role */}
              <div className="flex items-center gap-3.5 sm:block">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white shadow-sm sm:hidden">
                  <img
                    src={adhocxLogo}
                    alt="AdhocX logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                  {experience.role}
                </h3>
              </div>

              {/* Organization - Clickable Company Name */}
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm sm:text-base">
                <span className="text-slate-400">
                  {experience.organization}
                </span>
                <span className="text-slate-500">-</span>
                <a
                  href={experience.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-gradient transition hover:opacity-80 hover:underline"
                  title="Visit AdhocX LinkedIn Profile"
                >
                  {experience.company}
                  <FiExternalLink size={14} />
                </a>
              </div>

              {/* Duration, Location and Type */}
              <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-slate-400 sm:text-[15px]">

                <span className="flex items-center gap-2">
                  <FiCalendar />
                  {experience.duration}
                </span>

                <span className="flex items-center gap-2">
                  <FiMapPin />
                  {experience.location}
                </span>

                <span className="flex items-center gap-2">
                  <FiBriefcase />
                  {experience.type}
                </span>

              </div>

              {/* Responsibilities */}
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {experience.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Action Buttons */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">

                {/* Official Company Website */}
                <motion.a
                  href={experience.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className="btn-green group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#62BA1B] bg-[#3F8E00] px-3 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#47a000] hover:shadow-[0_6px_20px_rgba(98,186,27,0.3)] sm:px-5 sm:py-3 sm:text-sm"
                >
                  <span>Visit AdhocX</span>
                  <FiExternalLink size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </motion.a>

                {/* View Offer Letter */}
                <a
                  href={offerLetter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/15 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-white/30 hover:text-white sm:px-5 sm:py-3 sm:text-sm"
                >
                  <FiFileText size={16} className="text-cyan-400" />
                  <span>See Offer Letter</span>
                </a>

              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}