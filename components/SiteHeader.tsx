import Link from "next/link";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          ~/kim-youngbin
        </Link>
        <nav aria-label="주요 섹션">
          <ul className={styles.nav}>
            <li>
              <Link href="/#about">about</Link>
            </li>
            <li>
              <Link href="/#projects">projects</Link>
            </li>
            <li>
              <Link href="/#contact">contact</Link>
            </li>
            <li>
              <a
                href="https://huynsolm.github.io/homepage-clinic/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sister}
              >
                홈페이지 진료실 <span aria-hidden="true">↗</span>
                <span className="sr-only"> (새 탭)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
