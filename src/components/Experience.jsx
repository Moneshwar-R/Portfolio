import styles from './Experience.module.css'

const tech = ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AWS EC2', 'AWS S3', 'AWS IAM']

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className={`${styles.card} glass-card fade-up`}>
          <div className={styles.leftBorder} />
          <div className={styles.content}>
            <div className={styles.header}>
              <div>
                <h3 className={styles.role}>Full Stack Web Development Intern</h3>
                <div className={styles.company}>iGenuine</div>
              </div>
              <div className={styles.duration}>
                <span className={styles.durationBadge}>Internship</span>
              </div>
            </div>
            <ul className={styles.bullets}>
              <li>Built MERN stack applications integrated with AWS cloud infrastructure</li>
              <li>Designed RESTful APIs, JWT authentication systems, and scalable backend services</li>
              <li>Managed cloud deployment using AWS EC2, S3, and IAM with security best practices</li>
              <li>Optimized MongoDB queries reducing API response time significantly</li>
            </ul>
            <div className={styles.tech}>
              {tech.map(t => (
                <span key={t} className={styles.techBadge}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
