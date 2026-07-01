"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function AboutSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  return (
    <section id="about" ref={container} className="relative py-20">
      <motion.div
        style={{ opacity, y }}
        className="container mx-auto px-6 text-center"
      >
        <h2 className="mb-16 font-heading text-4xl font-bold text-white md:text-6xl">
          About <span className="text-deepOrange">Me</span>
        </h2>

        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-xl leading-relaxed text-white/80 md:text-3xl">
            A highly motivated first-year Computer Science Engineering student specializing in{" "}
            <span className="font-semibold text-warmAmber">
              Artificial Intelligence and Machine Learning
            </span>
            .
          </p>
          <p className="text-lg leading-relaxed text-white/60 md:text-2xl">
            Passionate about solving real-world problems through AI-powered applications, software
            development, APIs, and intelligent systems. Constantly exploring the boundaries of
            what&apos;s possible with modern technology.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute left-1/4 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-pulse-slow rounded-full bg-deepOrange/10 blur-[100px]" />
      </motion.div>
    </section>
  );
}
