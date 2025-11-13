"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-20 px-8 text-center max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-semibold mb-6 text-[#ff7b00]"
      >
        Contact Us
      </motion.h2>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          className="bg-[#1a1a1a] p-3 rounded-lg text-white outline-none"
        />
        <input
          type="email"
          placeholder="Email"
          className="bg-[#1a1a1a] p-3 rounded-lg text-white outline-none"
        />
        <textarea
          placeholder="Message"
          className="bg-[#1a1a1a] p-3 rounded-lg text-white outline-none"
          rows={4}
        ></textarea>
        <button className="bg-[#ff7b00] hover:bg-orange-600 py-3 rounded-lg font-semibold transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
