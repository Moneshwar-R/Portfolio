import styles from './Achievements.module.css'

const items = [
  { title: 'LeetCode Knight Badge', desc: 'Peak rating 1880 — Top competitive programmers', color: '#FFA116', icon: '🏆' },
  { title: 'Institution Rank #1 — GeeksforGeeks', desc: 'Highest scorer at Sri Eshwar College of Engineering', color: '#2F8D46', icon: '🥇' },
  { title: 'Finalist — Invariant Solo CP Contest', desc: 'Scaler School of Technology, Bangalore', color: 'var(--cyan)', icon: '🎯' },
  { title: 'Finalist — Impulse ICPC-style Contest', desc: 'Scaler School of Technology, Bangalore', color: 'var(--violet)', icon: '⚔️' },
  { title: 'IICPC Preliminary Round', desc: 'National Institute of Technology, Trichy', color: 'var(--amber)', icon: '🔱' },
  { title: 'ICPC Preliminary Round', desc: 'Amrita Vishwa Vidyapeetham, Coimbatore', color: 'var(--cyan)', icon: '🌐' },
  { title: 'Third Prize — Freshathon', desc: 'Sri Eshwar College of Engineering', color: 'var(--amber)', icon: '🥉' },
  { title: '1500+ Problems Solved', desc: 'Across all competitive programming platforms', color: 'var(--violet)', icon: '💡' },
]

export default function Achievements() {
  return (
    <section id="achievements" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <h2 className="section-title">Awards & Recognition</h2>
        <div className={styles.timeline}>
          {items.map((item, i) => (
            <div key={i} className={`${styles.item} fade-up`} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className={styles.dotWrapper}>
                <div className={styles.dot} style={{ background: item.color, boxShadow: `0 0 12px ${item.color}` }} />
                {i < items.length - 1 && <div className={styles.line} />}
              </div>
              <div className={`${styles.card} glass-card`} style={{ '--color': item.color }}>
                <span className={styles.icon}>{item.icon}</span>
                <div>
                  <div className={styles.title} style={{ color: item.color }}>{item.title}</div>
                  <div className={styles.desc}>{item.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
