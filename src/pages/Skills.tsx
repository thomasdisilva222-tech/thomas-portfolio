
import { motion } from 'framer-motion'
import {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Wrench
} from 'lucide-react'

const skillGroups = [
  {
    icon: Code2,
    title: 'Programming Languages',
    subtitle: 'Core programming knowledge',
    skills: ['Java', 'JavaScript', 'TypeScript']
  },
  {
    icon: Monitor,
    title: 'Frontend Development',
    subtitle: 'Modern user interfaces',
    skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS']
  },
  {
    icon: Server,
    title: 'Backend Development',
    subtitle: 'Application development',
    skills: ['Java', 'Spring Boot', 'REST APIs']
  },
  {
    icon: Database,
    title: 'Database Management',
    subtitle: 'Data storage and management',
    skills: ['PostgreSQL', 'MySQL', 'SQL']
  },
  {
    icon: BrainCircuit,
    title: 'AI & Emerging Technologies',
    subtitle: 'Intelligent application concepts',
    skills: ['AI Integration', 'LLM Fundamentals', 'Prompt Engineering']
  },
  {
    icon: Wrench,
    title: 'Development Tools',
    subtitle: 'Development workflow',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman']
  }
]

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">TECHNICAL EXPERTISE</span>
          <h2>Skills & <span>Technologies.</span></h2>
          <p>
            Technologies and tools I use while learning and building
            software applications.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1
                }}
              >
                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon size={24} />
                  </div>

                  <span className="skill-index">
                    0{index + 1}
                  </span>
                </div>

                <h3>{group.title}</h3>
                <p className="skill-subtitle">{group.subtitle}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="skills-bottom-note">
          <Code2 size={19} />
          <p>
            Continuously learning new technologies and improving
            my development skills through practical projects.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Skills
