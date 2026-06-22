import styles from './Skills.module.css'

const categories = [
  {
    label: 'Languages',
    color: '#00F5FF',
    skills: ['C', 'C++', 'Java', 'Python'],
  },
  {
    label: 'Frameworks',
    color: '#A855F7',
    skills: ['Django', 'React', 'Express.js', 'Node.js', 'Spring Boot', 'NumPy', 'Pandas'],
  },
  {
    label: 'Databases',
    color: '#F59E0B',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    label: 'Tools & Cloud',
    color: '#00F5FF',
    skills: ['Git', 'GitHub', 'AWS EC2', 'AWS S3', 'AWS IAM', 'Postman', 'VS Code', 'Jupyter Notebook'],
  },
]

export default function Skills() {
  return (
    <section id="skills" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <h2 className="section-title">Tech Arsenal</h2>
        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <div key={cat.label} className={`${styles.category} glass-card fade-up`} style={{ '--delay': `${i * 0.1}s`, transitionDelay: `${i * 0.1}s` }}>
              <div className={styles.catHeader}>
                <span className={styles.catDot} style={{ background: cat.color, boxShadow: `0 0 10px ${cat.color}` }} />
                <span className={styles.catLabel} style={{ color: cat.color }}>{cat.label}</span>
              </div>
              <div className={styles.badges}>
                {cat.skills.map(skill => (
                  <span key={skill} className={styles.badge} style={{ '--color': cat.color }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
