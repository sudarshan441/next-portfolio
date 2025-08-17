'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const mockBlogs = [
  {
    id: '1',
    title: 'Building a Crazy Portfolio with Next.js + Payload CMS',
    slug: 'crazy-portfolio-nextjs',
    description: 'How I built a dark, poetic, and stunning developer portfolio site using the latest stack.',
    date: '2025-07-21',
  },
  {
    id: '2',
    title: 'Top 10 Tailwind Tricks Every Developer Should Know',
    slug: 'tailwind-tricks-devs',
    description: 'Take your UI game to the next level with these practical Tailwind CSS techniques.',
    date: '2025-07-18',
  },
]

export default function BlogsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-5xl mx-auto px-6 py-20"
    >
      <h1 className="text-4xl font-bold mb-10 text-center">Blogs</h1>

      <div className="grid gap-8 md:grid-cols-2">
        {mockBlogs.map(blog => (
          <Link key={blog.id} href={`/blogs/${blog.slug}`}>
            <div className="border rounded-2xl p-6 hover:shadow-xl transition bg-white dark:bg-[#111]">
              <h2 className="text-2xl font-semibold mb-2">{blog.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-3">{blog.description}</p>
              <span className="text-sm text-gray-400">{blog.date}</span>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  )
}
