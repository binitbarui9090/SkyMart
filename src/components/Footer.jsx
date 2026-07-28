import React from "react";
import { motion } from "motion/react";
import { FiShoppingBag, FiInstagram, FiTwitter, FiFacebook } from "react-icons/fi";

/**
 * Design notes
 * ------------
 * Ink footer to bookend the paper-colored pages. Wordmark in Space Grotesk,
 * fine print in Inter. Small social icon row + gradient-ring logo mark to
 * echo the CTA block above it.
 */

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[var(--ink)] px-6 py-14 md:px-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#FAF7F2 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 text-center"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white">
            <FiShoppingBag size={16} />
          </div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Kev<span className="text-[var(--accent)]">Za</span>
          </h1>
        </div>

        <div className="flex items-center gap-4 text-white/50">
          <FiInstagram className="cursor-pointer transition-colors hover:text-white" size={17} />
          <FiTwitter className="cursor-pointer transition-colors hover:text-white" size={17} />
          <FiFacebook className="cursor-pointer transition-colors hover:text-white" size={17} />
        </div>

        <div className="flex w-full max-w-xs items-center gap-3 sm:max-w-sm">
          <span className="h-px flex-1 bg-white/10" />
          <svg width="20" height="20" viewBox="0 0 20 20" className="shrink-0">
            <circle
              cx="10"
              cy="10"
              r="8.5"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.2"
              strokeDasharray="2 5"
              strokeLinecap="round"
            />
          </svg>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <p className="text-sm tracking-wide text-white/45">
          &copy; {year} KevZa.com — All rights reserved. Built with React.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
