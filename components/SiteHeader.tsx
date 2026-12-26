import Link from "next/link";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          김영빈
        </Link>
        <nav aria-label="주요 섹션">
          <ul className={styles.nav}>
            <li>
              <Link href="/#about">소개</Link>
            </li>
            <li>
              <Link href="/#projects">프로젝트</Link>
            </li>
            <li>
              <Link href="/#contact">연락처</Link>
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
