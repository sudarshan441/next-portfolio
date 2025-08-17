'use client'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated Blobs */}
      <div className="absolute -top-10 -left-10 w-[300px] h-[300px] bg-purple-500 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
      <div className="absolute top-20 right-0 w-[200px] h-[200px] bg-pink-500 opacity-30 rounded-full mix-blend-multiply filter blur-2xl animate-spin-slow"></div>

      <motion.div
        className="relative z-10 text-center py-32 space-y-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-5xl font-bold">Sudarshan Pujari</h1>
        <p className="text-xl max-w-2xl mx-auto">I build real-time apps, AI tools, and crazy portfolios in MERN + Payload CMS.</p>
      </motion.div>
    </div>
  )
}
