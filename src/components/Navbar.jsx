import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks, profile } from "../data/data";
import useActiveSection from "../hooks/useActiveSection";
import navAvatar from "../assets/nav-avatar.jpg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
  const active = useActiveSection(sectionIds);

  const handleClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const pillSurface =
    "bg-[#0a0a0f]/80 backdrop-blur-xl backdrop-saturate-125 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_0_0_1px_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.65)]";

  return (
    <header className="fixed top-4 left-4 right-4 z-50">
      <nav
        aria-label="Primary Navigation"
        className={`relative mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-4 rounded-[36px] px-6 sm:px-8 ${pillSurface}`}
      >
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleClick("#home");
          }}
          aria-label={profile.brand}
          className="shrink-0 rounded-full"
        >
          <img
            src={navAvatar}
            alt={profile.name}
            className="h-10 w-10 rounded-full border border-cyan-400/50 object-cover object-top shadow-sm"
          />
        </a>

        {/* Center: Desktop Links */}
        <ul className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={link.href} className="shrink-0">
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(link.href);
                  }}
                  className={`relative whitespace-nowrap text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-gradient-main"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions (Mobile Menu Button Only) */}
        <div className="flex shrink-0 items-center gap-3 lg:hidden">
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={19} /> : <FiMenu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={`mx-auto mt-2.5 max-w-[1440px] overflow-hidden rounded-[28px] p-4 lg:hidden ${pillSurface}`}
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = active === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleClick(link.href);
                      }}
                      className={`block rounded-2xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
