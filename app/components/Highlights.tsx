"use client";
import { motion } from "framer-motion";

const highlights = [
  "Trusted by defense innovators",
  "Engineered for mission success",
  "Powered by next-gen autonomy",
];

export default function Highlights() {
  return (
    <section className="py-16 px-8 bg-[#121212] text-center">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-semibold mb-10 text-[#ff7b00]"
      >
        Why VyomGarud
      </motion.h2>
      <div className="flex flex-col md:flex-row justify-center gap-6 text-gray-300">
        {highlights.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-[#1a1a1a] rounded-xl px-8 py-6 shadow-md"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
