import { useEffect, useRef, useState } from 'react'
import { FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi'
import styles from './Hero.module.css'

const PHRASES = [
  'Full Stack Developer',
  'Competitive Programmer',
  'Knight @ LeetCode 🏆',
  'Problem Solver',
]

function CodeRain({ canvasRef }) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}=;'
    const fontSize = 14
    let cols, drops

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      cols = Math.floor(canvas.width / fontSize)
      drops = Array(cols).fill(1)
    }

    function draw() {
      ctx.fillStyle = 'rgba(10,14,26,0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(0,245,255,0.12)'
      ctx.font = `${fontSize}px JetBrains Mono, monospace`
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * fontSize, y * fontSize)
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [canvasRef])

  return null
}

export default function Hero() {
  const canvasRef = useRef(null)
  const [displayed, setDisplayed] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [typing, setTyping] = useState(true)
  const [charIdx, setCharIdx] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  useEffect(() => {
    const phrase = PHRASES[phraseIdx]
    let timeout

    if (typing) {
      if (charIdx < phrase.length) {
        timeout = setTimeout(() => {
          setDisplayed(phrase.slice(0, charIdx + 1))
          setCharIdx(c => c + 1)
        }, 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setDisplayed(phrase.slice(0, charIdx - 1))
          setCharIdx(c => c - 1)
        }, 40)
      } else {
        setPhraseIdx(i => (i + 1) % PHRASES.length)
        setTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [charIdx, typing, phraseIdx])

  return (
    <section className={styles.hero} id="hero">
      <canvas ref={canvasRef} className={styles.canvas} />
      <CodeRain canvasRef={canvasRef} />

      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={`${styles.content} ${visible ? styles.visible : ''}`}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for opportunities
        </div>

        <h1 className={styles.name}>Moneshwar R</h1>

        <div className={styles.typing}>
          <span className={styles.typed}>{displayed}</span>
          <span className={styles.cursor}>|</span>
        </div>

        <p className={styles.desc}>
          Building scalable web applications &amp; solving complex algorithmic challenges.
          700+ LeetCode problems solved. Knight-rated competitive programmer.
        </p>

        <div className={styles.ctas}>
          <a href="#projects" className="btn-primary">View Projects</a>
          <a
            href="https://drive.google.com/file/d/1G8gFP-T2t5xCVSsf4NNs6sEMJGn4BOwt/view?usp=sharing"
            className="btn-ghost"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume
          </a>
        </div>

        <div className={styles.socials}>
          <a href="https://github.com/Monesh-RM" target="_blank" rel="noreferrer" className={styles.social} aria-label="GitHub">
            <FiGithub size={22} />
          </a>
          <a href="https://www.linkedin.com/in/moneshwar-r-bb23ab259/" target="_blank" rel="noreferrer" className={styles.social} aria-label="LinkedIn">
            <FiLinkedin size={22} />
          </a>
        </div>
      </div>

      <a href="#about" className={styles.scroll} aria-label="Scroll down">
        <FiArrowDown size={20} />
      </a>
    </section>
  )
}
