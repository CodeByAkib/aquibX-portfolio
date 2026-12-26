import { FaGithub, FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiArrowUp } from "react-icons/fi";
import { navLinks, profile, socials } from "../data/data";

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  x: FaXTwitter,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#06080d]/90 px-4 pb-8 pt-12 sm:px-6 lg:px-8">
      {/* Subtle top gradient hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
        {/* Brand */}
        <div className="text-center md:col-span-4 md:text-left">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#home")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block font-display text-2xl font-bold tracking-tight"
          >
            <span className="text-white">Aquib</span>
            <span className="text-sky-400">X</span>
          </a>
          <p className="mx-auto mt-2.5 max-w-xs text-sm leading-relaxed text-slate-400 md:mx-0">
            Building scalable, user-friendly web experiences — one project at a time.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            <FiMail className="h-3.5 w-3.5 text-cyan-400" />
            <span>{profile.email}</span>
          </a>
        </div>

        {/* Quick Links */}
        <div className="text-center md:col-span-5 md:text-left">
          <p className="mb-3.5 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Quick Links
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 md:justify-start">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(link.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-sm text-slate-400 transition-colors hover:text-cyan-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow */}
        <div className="text-center md:col-span-3 md:text-right">
          <p className="mb-3.5 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Follow
          </p>
          <div className="flex justify-center gap-2.5 md:justify-end">
            {socials.map((s) => {
              const Icon = iconMap[s.id];
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1440px] flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <button
          type="button"
          onClick={() =>
            document
              .querySelector("#home")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-cyan-400"
        >
          <span>Back to top</span>
          <FiArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
