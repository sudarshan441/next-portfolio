'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()
      if (data.success) {
        setSuccess(true)
        setForm({ name: '', email: '', message: '' })
      } else {
        setSuccess(false)
      }
    } catch {
      setSuccess(false)
    }

    setLoading(false)
  }

  return (
    <motion.main
      className="min-h-screen px-6 py-20 flex flex-col items-center justify-center text-center"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl font-bold mb-6">Contact Me</h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl space-y-4 text-left"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-md dark:bg-zinc-900"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-md dark:bg-zinc-900"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-md min-h-[150px] dark:bg-zinc-900"
        ></textarea>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-md hover:scale-105 transition-transform"
        >
          {loading ? 'Sending...' : 'Send Message'}
        </button>

        {success === true && (
          <p className="text-green-600">Message sent successfully!</p>
        )}
        {success === false && (
          <p className="text-red-500">Failed to send. Try again later.</p>
        )}
      </form>
    </motion.main>
  )
}
