import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { FiArrowRight } from "react-icons/fi";
import Button from "./Button";

/**
 * Design notes
 * ------------
 * Palette   paper #FAF7F2 · ink #131316 · brand (violet) #5B4FE9 · accent (coral) #FF6B4A
 * Type      Space Grotesk (display) + Inter (body/UI)
 * Signature A slow-rotating dashed ring behind the photo cluster, a floating
 *           gradient blob, and a hand-drawn arrow that draws itself toward the CTA.
 * Motion    Staggered entrance on load, continuous slow spin on the ring,
 *           gentle floaty motion on the stat card, hover-lift on the photo cluster.
 */

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const navigate = useNavigate();

  const images = [
    {
      url: "https://plus.unsplash.com/premium_photo-1689539137236-b68e436248de?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotate: -6,
      className: "w-40 h-52 md:w-44 md:h-60 -translate-y-4",
    },
    {
      url: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotate: 4,
      className: "w-36 h-48 md:w-40 md:h-56 translate-y-6",
    },
    {
      url: "https://plus.unsplash.com/premium_photo-1770660306212-ab28df3a7dfa?q=80&w=973&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotate: -3,
      className: "w-32 h-44 md:w-36 md:h-48 -translate-y-2",
    },
  ];

  return (
    <section className="relative overflow-hidden px-6 py-20 md:px-16 lg:py-28">
      {/* ambient texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#131316 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* soft gradient blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[var(--brand)]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[var(--accent)]/15 blur-3xl" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 lg:flex-row lg:items-center lg:justify-between"
      >
        {/* Left: copy */}
        <div className="max-w-xl text-center lg:text-left">
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--brand)]/25 bg-[var(--brand-soft)] px-4 py-1.5 font-medium tracking-wide text-[var(--brand-dark)] text-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            New season drops, every week
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display font-semibold text-[2.6rem] leading-[1.08] text-[var(--ink)] sm:text-6xl lg:text-[3.75rem]"
          >
            Shop smarter, not{" "}
            <span className="relative inline-block text-[var(--brand)]">
              harder
              <svg
                viewBox="0 0 200 20"
                className="absolute -bottom-2 left-0 w-full text-[var(--accent)]"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 14C40 4 160 4 198 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg text-[var(--muted)]"
          >
            Curated products, honest prices, and delivery that actually shows up on time. Welcome to shopping done right.
          </motion.p>

          <motion.div variants={fadeUp} className="relative mt-10 inline-flex items-center gap-4">
            {/* hand-drawn arrow pointing at the CTA — draws itself in */}
            <motion.svg
              width="90"
              height="60"
              viewBox="0 0 90 60"
              fill="none"
              className="mr-[-14px] hidden -translate-y-8 -rotate-[8deg] md:block"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: "easeInOut" }}
            >
              <motion.path
                d="M4 6C28 6 46 26 82 40"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M68 34L83 41L74 53"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            <Button
              value="Shop Now"
              textSize="text-base"
              variant="primary"
              icon={<FiArrowRight />}
              onclick={() => navigate("/shop")}
              className="px-6 py-3"
            />
            <Button
              value="Learn more"
              textSize="text-base"
              variant="outline"
              onclick={() => navigate("/about")}
              className="px-6 py-3"
            />
          </motion.div>
        </div>

        {/* Right: photo cluster + stat */}
        <motion.div variants={fadeUp} className="relative flex flex-col items-center gap-8">
          <div className="relative flex h-64 w-72 items-center justify-center sm:h-72 sm:w-80">
            {/* signature: slow-rotating dashed ring */}
            <svg
              viewBox="0 0 300 300"
              className="absolute inset-0 h-full w-full animate-[spin_38s_linear_infinite] motion-reduce:animate-none"
            >
              <circle
                cx="150"
                cy="150"
                r="138"
                fill="none"
                stroke="var(--brand)"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="3 9"
                strokeLinecap="round"
              />
            </svg>

            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="flex items-end gap-3"
            >
              {images.map((img, i) => (
                <div
                  key={i}
                  style={{ transform: `rotate(${img.rotate}deg)` }}
                  className={`overflow-hidden rounded-[2rem] border-4 border-[var(--surface)] shadow-[0_18px_30px_-14px_rgba(19,19,22,0.35)] ${img.className}`}
                >
                  <img src={img.url} className="h-full w-full object-cover" />
                </div>
              ))}
            </motion.div>
          </div>

          {/* floating stat card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="animate-floaty flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-4 shadow-[0_20px_40px_-24px_rgba(19,19,22,0.4)]"
          >
            <h2 className="font-display font-bold text-3xl text-[var(--accent)]">500+</h2>
            <p className="text-sm leading-tight text-[var(--muted)]">
              Happy
              <br />
              Customers
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
