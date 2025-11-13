"use client";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function About() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-[#0e0e0e] via-[#121212] to-[#0e0e0e] text-center">
      {/* 🔥 Animated orange glow background */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.4 }}
        transition={{ duration: 2 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[300px] bg-[#ff7b00]/20 blur-[120px] rounded-full"
      />

      {/* 🌟 Floating background accents */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] top-[15%] w-40 h-40 bg-[#ff7b00]/10 blur-3xl rounded-full"
      />
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] bottom-[10%] w-56 h-56 bg-[#ff7b00]/10 blur-3xl rounded-full"
      />

      {/* 🧭 Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10"
      >
        <div className="flex items-center justify-center mb-3 gap-2">
          <Sparkles className="w-5 h-5 text-[#ff7b00]" />
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
            About <span className="text-[#ff7b00]">VyomGarud</span>
          </h2>
        </div>

        {/* ✴ Glowing accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[3px] w-24 bg-gradient-to-r from-[#ff7b00] to-transparent mx-auto rounded-full mb-8"
        />
      </motion.div>

      {/* 🪶 Paragraph with staggered animation */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="max-w-3xl mx-auto relative z-10 text-gray-300 text-lg leading-relaxed"
      >
        {[
          "VyomGarud is a pioneer in UAV and autonomous flight systems, engineered for military, industrial, and research missions.",
          "Our drones combine AI-driven autonomy, long-range endurance, and robust aerostructural design to empower next-generation aerial intelligence.",
          "Every system we build reflects our core principles — precision, reliability, and mission success.",
        ].map((line, index) => (
          <motion.p
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`mb-4 ${
              index === 2 ? "text-[#ff7b00]/90 font-medium" : ""
            }`}
          >
            {line}
          </motion.p>
        ))}
      </motion.div>
    </section>
  );
}
