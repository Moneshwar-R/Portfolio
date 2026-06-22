import { useEffect, useRef, useState } from 'react'
import styles from './CodingProfiles.module.css'

const platforms = [
  {
    name: 'LeetCode',
    icon: '⚡',
    color: '#FFA116',
    badge: 'Knight',
    stats: [
      { label: 'Problems', value: 700, suffix: '+' },
      { label: 'Rating', value: 1880 },
      { label: 'Top', value: 5.27, suffix: '%' },
    ],
    link: 'https://leetcode.com/Moneshwar_R',
  },
  {
    name: 'GeeksforGeeks',
    icon: '🌿',
    color: '#2F8D46',
    badge: 'Rank #1',
    stats: [
      { label: 'Problems', value: 520, suffix: '+' },
      { label: 'Score', value: 1734 },
      { label: 'Inst. Rank', value: 1, prefix: '#' },
    ],
    link: 'https://auth.geeksforgeeks.org/user/Moneshwar',
  },
  {
    name: 'CodeChef',
    icon: '👨‍🍳',
    color: '#5B4638',
    badge: '2-Star',
    stats: [
      { label: 'Problems', value: 1500, suffix: '+' },
      { label: 'Rating', value: 1513 },
      { label: 'Global Rank', value: 27634 },
    ],
    link: 'https://www.codechef.com/users/moneshwar_r',
  },
  {
    name: 'Codeforces',
    icon: '🔵',
    color: '#1F8ACB',
    badge: 'Newbie',
    stats: [
      { label: 'Problems', value: 460, suffix: '+' },
      { label: 'Rating', value: 1125 },
    ],
    link: 'https://codeforces.com/profile/Moneshwar_R',
  },
  {
    name: 'SkillRack',
    icon: '🎯',
    color: '#7C3AED',
    badge: 'Expert',
    stats: [
      { label: 'Problems', value: 870, suffix: '+' },
      { label: 'Global Rank', value: 29429 },
    ],
    link: 'https://www.skillrack.com',
  },
]

function Counter({ target, suffix = '', prefix = '', duration = 1600 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const isFloat = !Number.isInteger(target)
        const steps = 50
        const inc = target / steps
        let current = 0
        const timer = setInterval(() => {
          current += inc
          if (current >= target) { setVal(target); clearInterval(timer) }
          else setVal(isFloat ? parseFloat(current.toFixed(2)) : Math.floor(current))
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration])

  return (
    <span ref={ref} className={styles.counterVal}>
      {prefix}{val.toLocaleString()}{suffix}
    </span>
  )
}

export default function CodingProfiles() {
  return (
    <section id="coding">
      <div className="container">
        <h2 className="section-title">Coding Profiles</h2>
        <div className={styles.grid}>
          {platforms.map((p, i) => (
            <a
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className={`${styles.card} glass-card fade-up`}
              style={{ transitionDelay: `${i * 0.1}s`, '--color': p.color, textDecoration: 'none' }}
            >
              <div className={styles.top}>
                <div className={styles.platformIcon} style={{ background: `${p.color}15`, border: `1px solid ${p.color}30` }}>
                  <span>{p.icon}</span>
                </div>
                <div>
                  <div className={styles.platformName}>{p.name}</div>
                  <div className={styles.badge} style={{ color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}30` }}>{p.badge}</div>
                </div>
              </div>
              <div className={styles.statsRow}>
                {p.stats.map(s => (
                  <div key={s.label} className={styles.stat}>
                    <Counter target={s.value} suffix={s.suffix} prefix={s.prefix} />
                    <span className={styles.statLabel}>{s.label}</span>
                  </div>
                ))}
              </div>
              <div className={styles.bar} style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
