
import { motion } from 'framer-motion'
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Award
} from 'lucide-react'

function Education() {
  const subjects = [
    'Programming',
    'Data Structures',
    'Database Management',
    'Web Development',
    'Software Engineering',
    'Artificial Intelligence'
  ]

  return (
    <section className="inner-page education-page">
      <div className="inner-container">

        <motion.div
          className="inner-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">MY ACADEMIC JOURNEY</span>
          <h1>Education & <span>Learning.</span></h1>
          <p>
            My academic background and continuous learning journey
            in computer science and technology.
          </p>
        </motion.div>

        <div className="education-layout">

          <motion.div
            className="education-main-card"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="education-top">
              <div className="education-large-icon">
                <GraduationCap size={34} />
              </div>

              <span className="education-badge">
                CURRENTLY PURSUING
              </span>
            </div>

            <span className="education-type">
              UNDERGRADUATE DEGREE
            </span>

            <h2>
              Bachelor of Engineering
            </h2>

            <h3>Computer Science and Engineering</h3>

            <p className="education-university">
              Sathyabama Institute of Science and Technology
            </p>

            <div className="education-details">
              <div>
                <CalendarDays size={18} />
                <span>2024 – 2028</span>
              </div>

              <div>
                <MapPin size={18} />
                <span>Chennai, Tamil Nadu</span>
              </div>
            </div>

            <div className="education-divider" />

            <h4>Academic Focus</h4>
            <p className="education-description">
              Developing a strong foundation in computer science,
              programming, software development, databases and
              emerging technologies.
            </p>
          </motion.div>

          <motion.div
            className="learning-card"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="learning-heading">
              <BookOpen size={22} />
              <h3>Areas of Learning</h3>
            </div>

            <div className="learning-list">
              {subjects.map((subject, index) => (
                <div className="learning-item" key={subject}>
                  <span>0{index + 1}</span>
                  <p>{subject}</p>
                </div>
              ))}
            </div>

            <div className="learning-footer">
              <Award size={20} />
              <p>
                Focused on strengthening technical knowledge
                through continuous practice and projects.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Education
