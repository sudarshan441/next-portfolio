// app/resume/page.js
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download } from "lucide-react";

export default function ResumePage() {
  return (
    <motion.main
      className="min-h-screen px-6 py-20 flex flex-col items-center justify-center text-center"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl font-bold mb-6">My Resume</h1>

      <p className="text-lg mb-8 text-gray-500 dark:text-gray-400 max-w-xl">
        Download or preview my full resume below. It covers my full-stack
        experience in MERN, Payload CMS, Inventory Management Systems, and more.
      </p>

      <Link
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        download
        className="flex items-center gap-2 bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-lg shadow hover:scale-105 transition-transform"
      >
        <Download className="w-5 h-5" />
        Download Resume
      </Link>

      <iframe
        src="/resume.pdf"
        className="mt-10 w-full max-w-4xl h-[600px] border rounded-lg shadow-lg"
      ></iframe>
    </motion.main>
  );
}
