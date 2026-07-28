import React from "react";
import { motion } from "motion/react";
import { FiShoppingBag } from "react-icons/fi";
import { useNavigate } from "react-router";

/**
 * Design notes
 * ------------
 * Closing CTA on the ink background — bookends the page with a gradient
 * ring instead of a repeat of any earlier icon, so it reads as "one more
 * thing" rather than filler.
 */

const CtaBlock = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-[var(--ink)] px-4 py-20 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#FAF7F2 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-[var(--brand)]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[var(--accent)]/25 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex max-w-md flex-col items-center"
      >
        <div className="relative mb-6 h-16 w-16">
          <svg
            viewBox="0 0 64 64"
            className="absolute inset-0 h-full w-full animate-[spin_38s_linear_infinite] motion-reduce:animate-none"
          >
            <circle
              cx="32"
              cy="32"
              r="29"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              strokeDasharray="2 6"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white">
            <FiShoppingBag size={22} />
          </div>
        </div>

        <p className="font-display text-2xl font-semibold text-white">Ready to shop?</p>
        <p className="mt-2 text-sm text-white/60">
          Explore thousands of products at unbeatable prices.
        </p>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate("/shop")}
          className="mt-7 rounded-full bg-[var(--accent)] px-7 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
        >
          Explore Products
        </motion.button>
      </motion.div>
    </section>
  );
};

export default CtaBlock;
