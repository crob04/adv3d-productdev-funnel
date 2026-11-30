"use client";

import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background accent gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(249,115,22,0.10), transparent 55%)",
        }}
      />
      <div className="mx-auto grid max-w-6xl px-6 py-20 md:py-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.4 }}
          className="flex max-w-4xl flex-col justify-center"
        >
          <h1
            className="text-4xl font-bold leading-[1.05] tracking-tight text-brand-white sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            3D printing for medical device prototypes and pilot builds
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-text">
            Share your CAD file or design brief. We’ll help you choose a process and material for fit checks, functional prototypes, and short-run builds.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand-accent px-8 text-base font-semibold text-brand-black transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
            <a
              href="#cta"
              className="inline-flex h-12 items-center justify-center rounded-full border border-brand-white/30 px-8 text-base font-semibold text-brand-white transition-colors hover:border-brand-white hover:bg-brand-white/5"
            >
              Upload files for a quote
            </a>
          </div>

          <p className="mt-6 text-sm text-brand-text/80">
            Made in Kinston, NC &middot; HP MJF, SLS, and FDM
          </p>
        </motion.div>

      </div>
    </section>
  );
}
