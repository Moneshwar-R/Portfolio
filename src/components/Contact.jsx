import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import styles from './Contact.module.css'

const contactItems = [
  { icon: <FiMail />, label: 'Email', value: 'moneshwarr66@gmail.com', href: 'mailto:moneshwarr66@gmail.com' },
  { icon: <FiPhone />, label: 'Phone', value: '+91 9842517108', href: 'tel:+919842517108' },
  { icon: <FiMapPin />, label: 'Location', value: 'Coimbatore, India', href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`mailto:moneshwarr66@gmail.com?subject=${subject}&body=${body}`)
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title">Let's Connect</h2>
        <div className={styles.grid}>
          <div className={`${styles.infoPanel} fade-up`}>
            <p className={styles.intro}>
              Open to exciting opportunities, collaborations, and interesting problems. Let's build something amazing together.
            </p>
            <div className={styles.contactItems}>
              {contactItems.map(c => (
                <div key={c.label} className={`${styles.contactItem} glass-card`}>
                  <div className={styles.contactIcon}>{c.icon}</div>
                  <div>
                    <div className={styles.contactLabel}>{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className={styles.contactVal}>{c.value}</a>
                    ) : (
                      <span className={styles.contactVal}>{c.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.socials}>
              <a href="https://github.com/Monesh-RM" target="_blank" rel="noreferrer" className={styles.social}>
                <FiGithub size={20} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/moneshwar-r-bb23ab259/" target="_blank" rel="noreferrer" className={styles.social}>
                <FiLinkedin size={20} /> LinkedIn
              </a>
            </div>
          </div>

          <form className={`${styles.form} glass-card fade-up`} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label>Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                required
              />
            </div>
            <div className={styles.field}>
              <label>Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
                required
              />
            </div>
            <div className={styles.field}>
              <label>Message</label>
              <textarea
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={e => setForm({...form, message: e.target.value})}
                required
              />
            </div>
            <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
              <FiSend size={16} />
              {sent ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
