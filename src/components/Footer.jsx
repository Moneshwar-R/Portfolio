import { FiGithub, FiLinkedin } from 'react-icons/fi'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>MR</a>
        <p className={styles.copy}>
          Moneshwar R © 2025 — Built with passion &amp; precision
        </p>
        <div className={styles.socials}>
          <a href="https://github.com/Monesh-RM" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/moneshwar-r-bb23ab259/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
