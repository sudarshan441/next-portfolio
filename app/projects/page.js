'use client'
import ProjectCard from '../components/ProjectCard'
import PageWrapper from '../components/PageWrapper'

const projects = [
  {
    title: 'Inventory Management System',
    desc: 'Real-time inventory tracking with low stock alerts and supplier management.',
    image: '/images/inventory.jpg',
  },
  {
    title: 'E-commerce Platform',
    desc: 'Full-featured shopping app with Razorpay payments and product filters.',
    image: '/images/ecommerce.jpg',
  },
  {
    title: 'Resume Builder AI',
    desc: 'AI-powered resume and portfolio builder with custom templates.',
    image: '/images/resume.jpg',
  },
]

export default function Projects() {
  return (
    <PageWrapper>
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-center">Projects 🚀</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </div>
    </PageWrapper>
  )
}
