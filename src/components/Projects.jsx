import { FiGithub, FiExternalLink } from 'react-icons/fi'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'Social Book',
    desc: 'A dynamic social media platform built with Django featuring user profiles, post updates, and real-time interaction. Includes authentication, media upload support, and a responsive UI.',
    tech: ['Django', 'HTML', 'CSS', 'JavaScript', 'SQLite'],
    github: 'https://github.com/Monesh-RM',
    color: '#00F5FF',
  },
  {
    title: 'CRM Web Application',
    desc: 'A full-stack Customer Relationship Management system with secure JWT authentication, CRUD operations for customers/leads/sales, and optimized MongoDB queries.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    github: 'https://github.com/Monesh-RM',
    color: '#A855F7',
  },
  {
    title: 'Complaint Management & Resolution Tracking',
    desc: 'A complaint management platform using Spring Boot featuring role-based access control, complaint registration, status tracking, and automated timestamps.',
    tech: ['Java', 'Spring Boot', 'Thymeleaf'],
    github: 'https://github.com/Monesh-RM',
    color: '#F59E0B',
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="grid-3">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`${styles.card} glass-card fade-up`}
              style={{ transitionDelay: `${i * 0.12}s`, '--color': p.color }}
            >
              <div className={styles.shimmer} />
              <div className={styles.topBar} style={{ background: p.color }} />
              <div className={styles.body}>
                <h3 className={styles.title} style={{ color: p.color }}>{p.title}</h3>
                <p className={styles.desc}>{p.desc}</p>
                <div className={styles.tech}>
                  {p.tech.map(t => (
                    <span key={t} className={styles.badge}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.footer}>
                <a href={p.github} target="_blank" rel="noreferrer" className={styles.link}>
                  <FiGithub size={16} /> GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
