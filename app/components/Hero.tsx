"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 lg:px-16 py-28 max-w-7xl mx-auto">
      {/* Subtle animated background glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-linear-to-br from-[#ff7b00]/20 via-transparent to-black blur-3xl pointer-events-none"
      />

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-xl"
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl lg:text-7xl font-bold mb-4 leading-tight"
        >
          Vyom<span className="text-[#ff7b00] drop-shadow-[0_0_10px_#ff7b00]">Garud</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-gray-400 mb-8 text-lg"
        >
          Precision-engineered UAV systems designed for modern defense, autonomy,
          and mission success.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.08, boxShadow: "0px 0px 20px #ff7b00" }}
          whileTap={{ scale: 0.95 }}
          className="group bg-[#ff7b00] hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition relative overflow-hidden"
        >
          <span>Explore More</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          {/* Animated background glow */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.25, scale: 1.4 }}
            className="absolute inset-0 bg-white/10 rounded-xl blur-xl"
          />
        </motion.button>
      </motion.div>

      {/* Right Drone Image with floating animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: 0,
          y: [0, -15, 0], // floating up-down loop
        }}
        transition={{
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="mt-16 md:mt-0 relative z-10"
      >
        <motion.div
          animate={{ rotate: [0, 1, -1, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <Image
            src="/drone.png"
            alt="VyomGarud Drone"
            width={520}
            height={420}
            className="drop-shadow-[0_0_40px_rgba(255,123,0,0.3)]"
          />
          {/* Pulsing orange halo behind drone */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#ff7b00]/20 blur-3xl rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
