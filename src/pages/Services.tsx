
import { motion } from 'framer-motion'
import {
  Code2,
  Globe,
  Database,
  BrainCircuit,
  Server,
  Smartphone,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: Code2,
    number: '01',
    title: 'Frontend Development',
    description:
      'Building responsive, modern and user-friendly interfaces with React and TypeScript.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS']
  },
  {
    icon: Server,
    number: '02',
    title: 'Java Backend Development',
    description:
      'Developing structured backend applications and REST APIs using Java and Spring Boot.',
    technologies: ['Java', 'Spring Boot', 'REST APIs']
  },
  {
    icon: Database,
    number: '03',
    title: 'Database Management',
    description:
      'Designing relational database structures and managing application data efficiently.',
    technologies: ['PostgreSQL', 'MySQL', 'SQL']
  },
  {
    icon: BrainCircuit,
    number: '04',
    title: 'AI Integration',
    description:
      'Exploring the integration of AI capabilities and language models into software applications.',
    technologies: ['AI APIs', 'LLM Fundamentals', 'Prompt Engineering']
  },
  {
    icon: Globe,
    number: '05',
    title: 'Full Stack Applications',
    description:
      'Connecting frontend interfaces, backend services and databases to build complete applications.',
    technologies: ['React', 'Spring Boot', 'PostgreSQL']
  },
  {
    icon: Smartphone,
    number: '06',
    title: 'Responsive Web Design',
    description:
      'Creating web experiences that adapt to desktop, tablet and mobile screen sizes.',
    technologies: ['HTML', 'CSS', 'Tailwind CSS']
  }
]

function Services() {
  return (
    <section className="min-h-screen bg-[var(--bg)] px-5 pb-24 pt-32 text-[var(--text)] sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-5 inline-block text-xs font-bold tracking-[0.25em] text-[var(--accent)]">
            WHAT I WORK ON
          </span>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="text-[var(--accent)]">Services.</span>
          </h1>

          <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
            Areas of software development I am learning,
            practicing and building projects with as an
            AI-integrated Java Full Stack Developer.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08
                }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-colors hover:border-[var(--accent)]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon size={27} />
                  </div>

                  <span className="text-xs font-semibold text-[var(--muted)]">
                    {service.number}
                  </span>
                </div>

                <h2 className="text-xl font-semibold">
                  {service.title}
                </h2>

                <p className="mt-4 min-h-20 text-sm leading-7 text-[var(--muted)]">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {service.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--accent)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-2 border-t border-[var(--border)] pt-5 text-xs font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                  <CheckCircle2 size={15} />
                  Learning & Project Experience
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center sm:flex-row sm:text-left"
        >
          <div>
            <h2 className="text-2xl font-bold">
              Have an idea in mind?
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Let's discuss a project or development opportunity.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 rounded-xl bg-[var(--accent-strong)] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:opacity-90"
          >
            Let's Talk
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}

export default Services
