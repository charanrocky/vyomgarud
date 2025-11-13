"use client";
import { motion } from "framer-motion";
import { Shield, Cpu, Radar, Battery } from "lucide-react";

const capabilities = [
  {
    icon: Shield,
    title: "Military-Grade Durability",
    desc: "Built to perform in extreme environments with precision and resilience.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Autonomy",
    desc: "Intelligent flight control and mission automation for zero-compromise accuracy.",
  },
  {
    icon: Radar,
    title: "Advanced Surveillance",
    desc: "High-resolution imaging and radar for defense and reconnaissance.",
  },
  {
    icon: Battery,
    title: "Extended Flight Endurance",
    desc: "Optimized aerodynamics and battery systems for longer missions.",
  },
];

export default function Capabilities() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-[#0e0e0e] via-[#121212] to-[#0e0e0e] text-center">
      {/* 🔥 Background aura */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[300px] bg-[#ff7b00]/20 blur-[100px] rounded-full"
      />

      {/* 🧭 Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative text-4xl md:text-5xl font-bold mb-16 text-[#ff7b00] tracking-wide"
      >
        Capabilities
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="h-[3px] w-24 bg-gradient-to-r from-[#ff7b00] to-transparent mx-auto rounded-full mt-4"
        />
      </motion.h2>

      {/* 🧩 Capability Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {capabilities.map(({ icon: Icon, title, desc }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.8 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(255,123,0,0.25)",
              transition: { type: "spring", stiffness: 200 },
            }}
            className="group relative bg-[#1a1a1a]/90 rounded-2xl p-8 cursor-pointer overflow-hidden backdrop-blur-md border border-gray-800"
          >
            {/* Glow sweep line */}
            <motion.div
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 1 }}
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-[#ff7b00]/10 to-transparent opacity-20"
            />

            {/* Icon animation */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex justify-center mb-6"
            >
              <div className="absolute w-16 h-16 bg-[#ff7b00]/10 blur-2xl rounded-full" />
              <Icon className="w-10 h-10 text-[#ff7b00] relative z-10" />
            </motion.div>

            <motion.h3
              whileHover={{ color: "#ff7b00" }}
              className="font-semibold text-xl mb-3 transition-colors"
            >
              {title}
            </motion.h3>
            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
          </motion.div>
        ))}
      </div>

      {/* 🔶 Floating accent orbs */}
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[5%] w-56 h-56 bg-[#ff7b00]/10 blur-3xl rounded-full"
      />
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[15%] right-[10%] w-64 h-64 bg-[#ff7b00]/10 blur-3xl rounded-full"
      />
    </section>
  );
}
