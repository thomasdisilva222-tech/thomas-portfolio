
import { motion } from 'framer-motion'
import {
   ExternalLink,
  Code2,
  GraduationCap,
  ShieldCheck
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Student Management System',
    category: 'FULL STACK DEVELOPMENT',
    description:
      'A student management application designed to organize student information, academic records and administrative activities.',
    technologies: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    icon: GraduationCap,
    status: 'Project Showcase',
    github: '',
    demo: ''
  },
  {
    number: '02',
    title: 'Authentication System',
    category: 'JAVA FULL STACK',
    description:
      'A secure registration and login application with authentication, protected routes and user account management.',
    technologies: ['React', 'Java', 'Spring Boot', 'JWT', 'PostgreSQL'],
    icon: ShieldCheck,
    status: 'Project Showcase',
    github: '',
    demo: ''
  },
  {
    number: '03',
    title: 'AI Integrated Application',
    category: 'AI APPLICATION DEVELOPMENT',
    description:
      'An application concept exploring how AI capabilities can be integrated into modern software to provide useful functionality.',
    technologies: ['React', 'TypeScript', 'Java', 'AI Integration'],
    icon: Code2,
    status: 'In Development',
    github: '',
    demo: ''
  }
]

function Projects() {
  return (
    <section className="inner-page projects-page">
      <div className="inner-container">

        <motion.div
          className="inner-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">MY WORK</span>
          <h1>Featured <span>Projects.</span></h1>
          <p>
            A collection of applications and practical projects
            demonstrating my development journey.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="project-visual">
                  <div className="project-visual-icon">
                    <Icon size={46} />
                  </div>
                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h2>{project.title}</h2>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span className="project-status">
                      {project.status}
                    </span>

                    <div className="project-links">
                     {project.github && (
  <a
    href={project.github}
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub repository"
  >
    GitHub ↗
  </a>
)}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Live demo"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="projects-note">
          <Code2 size={20} />
          <p>
            More projects and development experiments will be
            added as I continue building and learning.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Projects
