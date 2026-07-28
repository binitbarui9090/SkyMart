import React from "react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import { FiShoppingBag } from "react-icons/fi";
import { BsBoxSeam } from "react-icons/bs";
import { FaUserFriends } from "react-icons/fa";
import { IoMdStarOutline } from "react-icons/io";
import { TbTruckDelivery, TbHeartHandshake } from "react-icons/tb";
import { IoShieldCheckmark, IoStarHalfOutline } from "react-icons/io5";
import CtaBlock from "../components/CtaBlock";

/**
 * Design notes
 * ------------
 * Same system as Hero/Footer: paper #FAF7F2, ink #131316, brand violet
 * #5B4FE9, accent coral #FF6B4A. Space Grotesk for display, Inter for body.
 * The dashed ring motif reappears once more, behind the badge icon, so all
 * pieces of the page read as one family.
 */

const stats = [
  { icon: <BsBoxSeam />, title: "20k", desc: "Products" },
  { icon: <FaUserFriends />, title: "50k", desc: "Happy Customers" },
  { icon: <IoMdStarOutline />, title: "4.8", desc: "Average Rating" },
  { icon: <TbTruckDelivery />, title: "99%", desc: "On-time Delivery" },
];

const values = [
  {
    icon: <IoShieldCheckmark />,
    title: "Trust",
    desc: "Every product is verified for quality and authenticity before listing.",
  },
  {
    icon: <TbTruckDelivery />,
    title: "Speed",
    desc: "We obsess over delivery times so your orders arrive when promised.",
  },
  {
    icon: <TbHeartHandshake />,
    title: "Community",
    desc: "Built around real customer feedback, not just business metrics.",
  },
  {
    icon: <IoStarHalfOutline />,
    title: "Quality",
    desc: "We curate the best — no filler, no junk, just great products.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const About = () => {
  return (
    <div className="bg-[var(--paper)]">
      {/* Intro */}
      <section className="relative overflow-hidden px-6 py-24 text-center md:px-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(#131316 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={container}
          className="relative mx-auto max-w-2xl"
        >
          <motion.div variants={fadeUp} className="relative mx-auto mb-6 h-16 w-16">
            <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full animate-[spin_38s_linear_infinite] motion-reduce:animate-none">
              <circle cx="32" cy="32" r="29" fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="2 6" strokeLinecap="round" />
            </svg>
            <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-xl text-white">
              <FiShoppingBag />
            </div>
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-display font-semibold text-4xl text-[var(--ink)] sm:text-5xl">
            About <span className="text-[var(--brand)]">KevZa</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-5 text-lg text-[var(--muted)]">
            KevZa is a next-generation e-commerce platform built to make online shopping fast, fair, and enjoyable — for everyone.
          </motion.p>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="px-6 pb-20 md:px-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={container}
          className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
        >
          {stats.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-8 text-center shadow-[0_16px_30px_-22px_rgba(19,19,22,0.4)] transition-shadow hover:shadow-[0_20px_36px_-20px_rgba(19,19,22,0.45)]"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-soft)] text-lg text-[var(--brand)]">
                {item.icon}
              </div>
              <h2 className="font-display font-bold text-2xl text-[var(--ink)]">{item.title}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="mx-4 rounded-[2.5rem] bg-[var(--ink)] px-6 py-24 md:mx-16 md:px-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={container}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h1 variants={fadeUp} className="font-display font-semibold text-3xl text-white sm:text-4xl">
            Our Story
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 leading-relaxed text-white/70">
            KevZa started in 2022 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves: what if shopping online was actually enjoyable?
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 leading-relaxed text-white/70">
            Three years later, KevZa serves over 10,000 customers across the country. We stock electronics, fashion, jewelry, and everyday essentials — all at prices that don't require a second mortgage.
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 leading-relaxed text-white/70">
            We're still the same team at heart: obsessed with speed, transparency, and making you feel good about every purchase you make here.
          </motion.p>
        </motion.div>
      </section>

      {/* What We Stand For */}
      <section className="px-6 py-24 md:px-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="text-center font-display font-semibold text-3xl text-[var(--ink)] sm:text-4xl"
        >
          What We Stand For
        </motion.h1>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
          className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2"
        >
          {values.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -3 }}
              className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_16px_30px_-22px_rgba(19,19,22,0.35)] transition-shadow"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-lg text-[var(--accent-dark)]">
                {item.icon}
              </div>
              <div>
                <h2 className="font-display font-semibold text-xl text-[var(--ink)]">{item.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-14">
          <CtaBlock />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
