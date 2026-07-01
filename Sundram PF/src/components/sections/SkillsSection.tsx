"use client";

import { motion, Variants } from "framer-motion";

const skills = [
  {
    category: "Programming",
    items: ["Python", "Java", "C", "C++"],
  },
  {
    category: "Web",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    category: "Tools & Core",
    items: ["Git", "GitHub", "REST APIs", "Prompt Engineering", "OOP", "Problem Solving"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100 },
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center"
        >
          <h2 className="mb-4 font-heading text-4xl font-bold text-white md:text-6xl">
            Technical <span className="text-deepOrange">Arsenal</span>
          </h2>
          <p className="text-white/60">The tools I use to build the future.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 md:grid-cols-3"
        >
          {skills.map((skillGroup) => (
            <motion.div
              key={skillGroup.category}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass-panel group relative overflow-hidden p-8"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-deepOrange/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <h3 className="mb-6 font-heading text-2xl font-semibold text-warmAmber">
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm border border-white/10 transition-colors hover:border-deepOrange/50 hover:bg-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
