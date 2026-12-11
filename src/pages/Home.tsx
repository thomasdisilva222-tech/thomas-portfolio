
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  Sparkles,
  GitBranch
} from 'lucide-react'
import { Link } from 'react-router-dom'

function Home() {
  const technologies = [
    'Java',
    'Spring Boot',
    'React',
    'TypeScript',
    'PostgreSQL',
    'JavaScript',
    'REST APIs',
    'AI Integration'
  ]

  return (
    <section className="home-section" id="home">
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="availability">
            <span className="status-dot" />
            COMPUTER SCIENCE STUDENT
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1>
            THOMAS
            <br />
            <span>DISILVA P</span>
          </h1>

          <h2>
            AI-Integrated <span>Java</span>
            <br />
            Full Stack Developer
          </h2>

          <p className="hero-description">
            I build modern web applications by combining
            Java development, React experiences and
            intelligent AI-powered solutions.
            Passionate about turning ideas into practical
            digital products.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="primary-button">
              Explore My Work
              <ArrowUpRight size={19} />
            </Link>

            <Link to="/contact" className="secondary-button">
              Contact Me
              <Mail size={18} />
            </Link>
          </div>

         <div className="social-links">
  <a
    href="https://github.com/thomasdisilva222-tech"
    target="_blank"
    rel="noopener noreferrer"
    className="social-link"
  >
    <GitBranch size={20} />
    <span>GitHub</span>
    <ArrowUpRight size={15} className="social-arrow" />
  </a>

  <a
    href="https://www.linkedin.com/in/thomas-disilva-926b0733a"
    target="_blank"
    rel="noopener noreferrer"
    className="social-link"
  >
    <span className="linkedin-mark">in</span>
    <span>LinkedIn</span>
    <ArrowUpRight size={15} className="social-arrow" />
  </a>

  <a
    href="mailto:thomasdisilva222@gmail.com"
    className="social-link"
  >
    <Mail size={20} />
    <span>Email</span>
    <ArrowUpRight size={15} className="social-arrow" />
  </a>
</div>
        </motion.div>

        <motion.div
          className="hero-side"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="developer-card">
            <div className="card-top">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span>developer.ts</span>
            </div>

            <div className="code-content">
              <p><span className="code-purple">const</span> developer = {'{'}</p>
              <p className="code-indent">
                name: <span className="code-green">'Thomas Disilva P'</span>,
              </p>
              <p className="code-indent">
                role: <span className="code-green">'Full Stack Developer'</span>,
              </p>
              <p className="code-indent">
                degree: <span className="code-green">'B.E. CSE'</span>,
              </p>
              <p className="code-indent">
                university: <span className="code-green">'Sathyabama'</span>,
              </p>
              <p className="code-indent">
                technologies: [
              </p>
              <p className="code-indent code-indent-two">
                <span className="code-green">'Java'</span>,
                <span className="code-green">' React'</span>
              </p>
              <p className="code-indent code-indent-two">
                <span className="code-green">'Spring Boot'</span>,
              </p>
              <p className="code-indent code-indent-two">
                <span className="code-green">'AI Integration'</span>
              </p>
              <p className="code-indent">],</p>
              <p className="code-indent">
                batch: <span className="code-orange">'2024-2028'</span>
              </p>
              <p>{'}'}</p>
            </div>

            <div className="card-bottom">
              <Sparkles size={16} />
              <span>Building. Learning. Innovating.</span>
            </div>
          </div>

          <div className="floating-tech">
            <Code2 size={19} />
            <span>Full Stack Development</span>
          </div>
        </motion.div>
      </div>

      <div className="tech-strip">
        <div className="tech-heading">
          <span />
          TECHNOLOGIES I WORK WITH
          <span />
        </div>

        <div className="tech-list">
          {technologies.map((tech) => (
            <span key={tech} className="tech-item">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <Link to="/about" className="scroll-indicator">
        <ArrowDown size={17} />
        SCROLL TO EXPLORE
      </Link>
    </section>
  )
}

export default Home
