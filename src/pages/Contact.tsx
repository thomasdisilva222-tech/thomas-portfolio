
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
 
} from 'lucide-react'

function Contact() {
  const email = 'thomasdisilva222@gmail.com'

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const contactData = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      subject: String(formData.get('subject') || ''),
      message: String(formData.get('message') || '')
    }

    try {
      setLoading(true)
      setStatus('')
      setSuccess(false)

     const response = await fetch('https://portfolio-backend-tvae.onrender.com/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(contactData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send your message.')
      }

      setSuccess(true)
      setStatus('Your message has been sent successfully!')
      form.reset()

    } catch (error) {
      setSuccess(false)
      setStatus(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="inner-page contact-page">
      <div className="inner-container">

        <motion.div
          className="inner-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h1>Let's <span>Connect.</span></h1>
          <p>
            Have a project idea, opportunity or technical discussion?
            I'd be happy to hear from you.
          </p>
        </motion.div>

        <div className="contact-layout">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="contact-small-label">
              CONTACT INFORMATION
            </span>

            <h2>
              Let's build something
              <span> meaningful.</span>
            </h2>

            <p>
              I'm interested in learning, collaborating and
              exploring opportunities in Java Full Stack
              and AI-integrated development.
            </p>

            <a
              href={`mailto:${email}`}
              className="contact-info-item"
            >
              <div className="contact-icon">
                <Mail size={22} />
              </div>
              <div>
                <span>EMAIL ADDRESS</span>
                <strong>{email}</strong>
              </div>
              <ArrowUpRight size={18} />
            </a>

            <div className="contact-info-item">
              <div className="contact-icon">
                <MapPin size={22} />
              </div>
              <div>
                <span>LOCATION</span>
                <strong>Chennai, Tamil Nadu, India</strong>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/thomasdisilva222-tech"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* <Github size={18} /> */}
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/thomas-disilva-926b0733a"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* <Linkedin size={18} /> */}
                LinkedIn ↗
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="contact-form-heading">
              <div>
                <span className="section-label">SAY HELLO</span>
                <h3>Send me a message</h3>
              </div>
              <Send size={24} />
            </div>

            <p className="contact-form-description">
              Complete the details below to send me a message.
            </p>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                maxLength={100}
                required
              />

              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                maxLength={150}
                required
              />

              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What would you like to discuss?"
                maxLength={200}
                required
              />

              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
              />

              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
                <ArrowUpRight size={19} />
              </button>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  style={{
                    color: success ? '#16a34a' : '#dc2626',
                    marginTop: '12px',
                    fontWeight: 600
                  }}
                >
                  {status}
                </p>
              )}
            </form>

            <p className="contact-note">
              Your message will be securely submitted
              to the portfolio database through Spring Boot.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Contact
