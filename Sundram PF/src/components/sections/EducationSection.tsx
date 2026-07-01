"use client";

import { motion } from "framer-motion";

export function EducationSection() {
  return (
    <section id="education" className="relative py-20">
      <div className="container mx-auto px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Education Timeline */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 font-heading text-4xl font-bold text-white"
            >
              Education
            </motion.h2>
            <div className="relative border-l border-white/20 pl-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative mb-12"
              >
                <div className="absolute -left-10 mt-1.5 h-4 w-4 rounded-full bg-deepOrange shadow-[0_0_15px_rgba(255,69,0,0.8)]" />
                <h3 className="mb-2 text-2xl font-bold text-white">
                  B.Tech in Artificial Intelligence & Machine Learning
                </h3>
                <h4 className="mb-4 text-xl text-warmAmber">
                  Technocrats Institute of Technology (Excellence)
                </h4>
                <p className="text-white/60">2025 – 2029</p>
              </motion.div>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 font-heading text-4xl font-bold text-white"
            >
              Achievements
            </motion.h2>
            <div className="space-y-6">
              {[
                "Active learner in AI & Machine Learning.",
                "Hands-on AI project development.",
                "Continuous problem-solving mindset.",
              ].map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="glass-panel p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-xl font-bold text-deepOrange">
                      0{index + 1}
                    </div>
                    <p className="text-lg text-white/80">{achievement}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
