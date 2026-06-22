import { useEffect, useRef } from 'react'
import styles from './About.module.css'

const stats = [
  { value: '700+', label: 'LeetCode Problems', color: 'var(--cyan)' },
  { value: '1500+', label: 'Problems Solved', color: 'var(--violet)' },
  { value: '8.24', label: 'CGPA', color: 'var(--amber)' },
  { value: '#1', label: 'GFG Institution Rank', color: 'var(--cyan)' },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className={styles.grid}>
          <div className={`${styles.avatar} fade-up`}>
            <div className={styles.avatarInner}>
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00F5FF" stopOpacity="0.8"/>
                    <stop offset="100%" stopColor="#A855F7" stopOpacity="0.8"/>
                  </linearGradient>
                  <linearGradient id="g2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.4"/>
                    <stop offset="100%" stopColor="#00F5FF" stopOpacity="0.4"/>
                  </linearGradient>
                </defs>
                <polygon points="100,10 180,55 180,145 100,190 20,145 20,55" fill="rgba(0,245,255,0.05)" stroke="url(#g1)" strokeWidth="1.5"/>
                <polygon points="100,30 160,65 160,135 100,170 40,135 40,65" fill="rgba(168,85,247,0.05)" stroke="url(#g2)" strokeWidth="1"/>
                <circle cx="100" cy="100" r="35" fill="rgba(0,245,255,0.1)" stroke="url(#g1)" strokeWidth="1.5"/>
                <text x="100" y="109" textAnchor="middle" fontFamily="Space Grotesk" fontWeight="700" fontSize="28" fill="url(#g1)">MR</text>
                <circle cx="100" cy="35" r="4" fill="#00F5FF" opacity="0.7"/>
                <circle cx="170" cy="60" r="3" fill="#A855F7" opacity="0.7"/>
                <circle cx="170" cy="140" r="3" fill="#00F5FF" opacity="0.7"/>
                <circle cx="100" cy="165" r="4" fill="#A855F7" opacity="0.7"/>
                <circle cx="30" cy="140" r="3" fill="#00F5FF" opacity="0.7"/>
                <circle cx="30" cy="60" r="3" fill="#A855F7" opacity="0.7"/>
              </svg>
            </div>
            <div className={styles.ring} />
            <div className={styles.ring2} />
          </div>

          <div className={`${styles.bio} fade-up`}>
            <div className={styles.tag}>
              <span className={styles.mono}>// about.me</span>
            </div>
            <h3 className={styles.bioTitle}>
              Turning algorithms into applications
            </h3>
            <p className={styles.bioText}>
              I'm an Information Technology student at Sri Eshwar College of Engineering,
              Coimbatore (CGPA: 8.24). I specialize in building full-stack web applications
              using Django, MERN stack, and Java Spring Boot.
            </p>
            <p className={styles.bioText}>
              As a competitive programmer with a LeetCode Knight badge and Institution Rank #1
              on GeeksforGeeks, I thrive at the intersection of engineering and problem-solving.
            </p>
            <div className={styles.statsGrid}>
              {stats.map(s => (
                <div key={s.label} className={`${styles.statCard} glass-card`}>
                  <span className={styles.statVal} style={{ color: s.color }}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
