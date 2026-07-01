"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "50vh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const avatarY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section ref={container} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-charcoal">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 animate-blob rounded-full bg-deepOrange mix-blend-screen blur-[128px]" />
          <div className="absolute right-1/4 top-1/2 h-96 w-96 animate-blob rounded-full bg-warmAmber mix-blend-screen blur-[128px] animation-delay-2000" />
        </div>

        <motion.div
          style={{ y, opacity, scale }}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 mt-10 md:mt-0"
          >
            <h2 className="mb-4 text-xl font-medium tracking-widest text-deepOrange md:text-2xl">
              Hi, I&apos;m
            </h2>
            <h1 className="mb-4 font-heading text-6xl font-black uppercase tracking-tighter text-white md:text-8xl lg:text-[7rem] leading-none">
              Sundram <br />
              <span className="animate-text-gradient bg-gradient-to-r from-deepOrange via-warmAmber to-deepOrange bg-clip-text text-transparent">
                Keshri
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-balance text-lg text-white/70 md:text-2xl">
              AI & ML Student • Future Software Engineer • Creative Problem Solver
            </p>
          </motion.div>

          {/* AI Avatar */}
          <motion.div
            style={{ y: avatarY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="relative mb-8 flex h-56 w-56 shrink-0 items-center justify-center md:h-72 md:w-72"
          >
            <div className="absolute inset-0 animate-pulse-slow rounded-full bg-deepOrange/20 blur-3xl" />
            
            <div 
              className="relative h-full w-full animate-float overflow-hidden rounded-full border-4 border-white/20 bg-[#1a1a1a] shadow-[0_0_50px_rgba(255,87,34,0.3)]"
              style={{ borderRadius: "50%", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
            >
              <Image
                src="/avatar.png"
                alt="Sundram Keshri 3D Avatar"
                fill
                className="scale-95 object-contain"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton 
              intensity={0.2} 
              className="bg-deepOrange hover:bg-warmAmber"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Projects
            </MagneticButton>
            <MagneticButton 
              intensity={0.2}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </MagneticButton>
          </motion.div>
        </motion.div>
        
        {/* Floating AI Elements */}
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
           <motion.div 
             animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }} 
             transition={{ duration: 4, repeat: Infinity }}
             className="absolute left-10 top-1/3 text-4xl text-white/10"
           >
             &lt;/&gt;
           </motion.div>
           <motion.div 
             animate={{ y: [0, 30, 0], opacity: [0.3, 0.8, 0.3] }} 
             transition={{ duration: 6, repeat: Infinity }}
             className="absolute right-20 top-1/4 h-32 w-32 rounded-full border border-white/5 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md"
           />
        </div>
      </div>
    </section>
  );
}
