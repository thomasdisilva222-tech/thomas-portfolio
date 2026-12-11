
import { motion } from 'framer-motion'
import {
  Code2,
  GraduationCap,
  Target,
  Lightbulb,
  BriefcaseBusiness
} from 'lucide-react'

function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Development',
      description: 'Building modern and responsive web applications.'
    },
    {
      icon: Lightbulb,
      title: 'AI Integration',
      description: 'Exploring intelligent solutions using AI technologies.'
    },
    {
      icon: Target,
      title: 'Problem Solving',
      description: 'Learning and developing practical technical solutions.'
    },
    {
      icon: BriefcaseBusiness,
      title: 'Career Focus',
      description: 'Growing as an AI-integrated Java Full Stack Developer.'
    }
  ]

  return (
    <section className="section about-section" id="about">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me.</span></h2>
          <p>
            A little introduction about who I am and what I aspire to become.
          </p>
        </motion.div>

        <div className="about-grid">

          <motion.div
            className="about-main-card"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="about-number">01 / INTRODUCTION</span>

            <h3>
              Passionate about building
              <span> meaningful technology.</span>
            </h3>

            <p>
              I'm Thomas Disilva P, an aspiring AI-Integrated Java
              Full Stack Developer and a Computer Science and
              Engineering student at Sathyabama University, Chennai.
            </p>

            <p>
              I am interested in developing modern web applications
              using Java, Spring Boot, React and database technologies.
              I also enjoy exploring how artificial intelligence can
              improve software applications.
            </p>

            <p>
              My focus is on continuously improving my programming,
              problem-solving and application development skills
              through learning and practical projects.
            </p>

            <div className="about-education">
              <div className="education-icon">
                <GraduationCap size={25} />
              </div>

              <div>
                <span>CURRENT EDUCATION</span>
                <h4>B.E. Computer Science and Engineering</h4>
                <p>Sathyabama University, Chennai</p>
                <small>2024 – 2028</small>
              </div>
            </div>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  className="highlight-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="highlight-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
