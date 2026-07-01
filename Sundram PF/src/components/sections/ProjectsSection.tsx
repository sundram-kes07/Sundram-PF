"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MagneticButton } from "@/components/ui/MagneticButton";

const projects = [
  {
    title: "AI Chat Bot",
    description: "An intelligent chatbot interface featuring glowing lines and neural network aesthetics. Built with advanced AI concepts and seamless API integration.",
    image: "/project-chatbot.png",
    tech: ["Python", "AI Concepts", "API Integration"],
    demo: "#",
    github: "#",
  },
  {
    title: "AI Study Helper",
    description: "A futuristic education dashboard utilizing glassmorphism cards and holographic data visualization to assist in learning.",
    image: "/project-studyhelper.png",
    tech: ["Python", "HTML", "CSS", "APIs"],
    demo: "#",
    github: "#",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-20 font-heading text-4xl font-bold text-white md:text-6xl"
        >
          Featured <span className="text-deepOrange">Projects</span>
        </motion.h2>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col items-center gap-12 lg:flex-row ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Project Image */}
              <div className="w-full lg:w-1/2">
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: index % 2 === 0 ? 5 : -5 }}
                  className="glass-panel relative aspect-video w-full overflow-hidden p-2 transition-transform duration-500 perspective-1000"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-1/2 lg:px-12">
                <h3 className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
                  {project.title}
                </h3>
                <p className="mb-8 text-lg text-white/70">
                  {project.description}
                </p>
                <div className="mb-10 flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-deepOrange/10 px-4 py-2 text-sm font-medium text-deepOrange border border-deepOrange/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <MagneticButton className="bg-white text-charcoal hover:bg-white/90">
                    Live Demo
                  </MagneticButton>
                  <MagneticButton className="bg-transparent border-white/20 hover:bg-white/10">
                    GitHub
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
