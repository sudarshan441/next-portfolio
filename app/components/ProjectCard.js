'use client'
import { motion } from 'framer-motion'

export default function ProjectCard({ title, desc, image }) {
  return (
    <motion.div
      className="rounded-xl shadow-lg overflow-hidden border border-gray-200 bg-white dark:bg-gray-900"
      whileHover={{ scale: 1.05 }}
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-sm mt-2">{desc}</p>
      </div>
    </motion.div>
  )
}
