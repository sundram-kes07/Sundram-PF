"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="mb-4 font-heading text-4xl font-bold text-white md:text-6xl">
            Let&apos;s <span className="text-deepOrange">Connect</span>
          </h2>
          <p className="text-white/60">Open to opportunities and exciting projects.</p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 border border-white/10 text-deepOrange transition-colors hover:bg-deepOrange hover:text-white">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-wider text-white/50">Email</h3>
                <p className="text-lg text-white">keshrisundram3@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 border border-white/10 text-deepOrange transition-colors hover:bg-deepOrange hover:text-white">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-wider text-white/50">Phone</h3>
                <p className="text-lg text-white">+91-6201672783</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 border border-white/10 text-deepOrange transition-colors hover:bg-deepOrange hover:text-white">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-wider text-white/50">Location</h3>
                <p className="text-lg text-white">Bhopal, India</p>
              </div>
            </div>

            <div className="pt-8">
              <div className="flex gap-4">
                <a href="https://github.com/sundram-kes07" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white transition-colors hover:bg-white hover:text-charcoal">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </a>
                <a href="https://www.linkedin.com/in/sundram-keshri-387ba0386/" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white transition-colors hover:bg-[#0A66C2] hover:border-[#0A66C2]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-12"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  className="peer w-full border-b border-white/20 bg-transparent py-4 text-white placeholder-transparent focus:border-deepOrange focus:outline-none"
                  placeholder="Name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 -top-3.5 text-sm text-white/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/30 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-deepOrange"
                >
                  Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  id="email"
                  className="peer w-full border-b border-white/20 bg-transparent py-4 text-white placeholder-transparent focus:border-deepOrange focus:outline-none"
                  placeholder="Email"
                />
                <label
                  htmlFor="email"
                  className="absolute left-0 -top-3.5 text-sm text-white/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/30 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-deepOrange"
                >
                  Email
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  rows={4}
                  className="peer w-full border-b border-white/20 bg-transparent py-4 text-white placeholder-transparent focus:border-deepOrange focus:outline-none"
                  placeholder="Message"
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute left-0 -top-3.5 text-sm text-white/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/30 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-deepOrange"
                >
                  Message
                </label>
              </div>

              <MagneticButton className="mt-8 w-full bg-white text-charcoal hover:bg-white/90">
                Send Message
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
