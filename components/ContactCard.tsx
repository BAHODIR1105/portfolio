"use client";

import { motion } from "framer-motion";

export default function ContactCard({
  title,
  value,
  href,
}: {
  title: string;
  value: string;
  href: string;
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="block p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
    >
      <div className="text-sm text-white/60">{title}</div>
      <div className="mt-2 font-semibold">{value}</div>
      <div className="mt-3 text-xs text-white/50">Open →</div>
    </motion.a>
  );
}