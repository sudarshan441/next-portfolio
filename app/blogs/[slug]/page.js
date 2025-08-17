// /app/blogs/[slug]/page.js
'use client'
import React from 'react'
import { notFound } from 'next/navigation'

const mockBlogMap = {
  'crazy-portfolio-nextjs': {
    title: 'Building a Crazy Portfolio with Next.js + Payload CMS',
    date: '2025-07-21',
    content: `
      This is a deep dive into how I built my own poetic portfolio using Next.js App Router, Payload CMS, Tailwind, and Framer Motion.
      Learn about page transitions, dark UI, CMS setup, and deploying on Vercel.
    `,
  },
  'tailwind-tricks-devs': {
    title: 'Top 10 Tailwind Tricks Every Developer Should Know',
    date: '2025-07-18',
    content: `
      1. Use @apply for reusable utilities
      2. Group-hover to style siblings
      3. Custom color palette via tailwind.config.js
      ...
    `,
  },
}

export default function BlogDetailPage({ params }) {
  const unwrappedParams = React.use(params); 
  const post = mockBlogMap[unwrappedParams.slug]

  if (!post) return notFound()

  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-sm text-gray-400 mb-8">{post.date}</p>
      <article className="prose prose-lg dark:prose-invert">
        {post.content.split('\n').map((line, i) => (
          <p key={i}>{line.trim()}</p>
        ))}
      </article>
    </div>
  )
}
