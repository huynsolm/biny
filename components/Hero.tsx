import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

const EMAIL = "salbulkyb@gmail.com";

// 병원 안내판처럼 날짜, 곳, 한 일 순서로 읽히게 한 두 개의 표.
const COLUMNS = [
  {
    title: "해 온 일",
    rows: [
      { when: "2010.01 ~ 2014.11", what: "맥스마인", how: "웹 퍼블리싱" },
      { when: "2020.12 ~ 현재", what: "웹 퍼블리싱", how: "병원 홈페이지와 CMS 운영" },
      { when: "제작 환경", what: "8개 스킨 템플릿", how: "Gulp" },
    ],
  },
  {
    title: "넓히는 일",
    rows: [
      { when: "개인 프로젝트", what: "이 포트폴리오", how: "Next.js, TypeScript" },
      { when: "개인 프로젝트", what: "CMS 컴포넌트 미리보기", how: "React" },
      { when: "개인 프로젝트", what: "Viewport Watch", how: "Playwright" },
    ],
  },
];

const WORKS = [
  { slug: "gulp-template", image: "gulp-template", title: "병원 홈페이지 템플릿" },
  { slug: "ezmedicom", image: "ezmedicom", title: "헬스케어 SCM 기업 사이트" },
  { slug: "yuni-wine", image: "yuni-wine", title: "와인 브랜드 사이트" },
];

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <h1 id="hero-title" className={styles.title}>
        병원 홈페이지를 만들고 운영해 온 웹퍼블리셔입니다.{" "}
        <span className={styles.next}>지금은 React와 Next.js로 넓히고 있습니다.</span>
      </h1>
      <p className={styles.lead}>
        이력과 작업을 한 곳에 정리했습니다.{" "}
        <a href={`mailto:${EMAIL}`} className={styles.mail}>
          메일 보내기
        </a>
      </p>

      <div className={styles.columns}>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className={styles.heading}>{column.title}</h2>
            <ul className={styles.rows}>
              {column.rows.map((row) => (
                <li key={row.what} className={styles.row}>
                  <span className={styles.when}>{row.when}</span>
                  <span>
                    <strong className={styles.what}>{row.what}</strong>
                    <span className={styles.how}>{row.how}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <ul className={styles.works} aria-label="작업 화면">
        {WORKS.map((work, index) => (
          <li key={work.slug}>
            <Link href={`/projects/${work.slug}`} className={styles.work}>
              <span className={styles.shot}>
                <Image
                  src={`/images/${work.image}.jpg`}
                  alt=""
                  fill
                  sizes="(max-width: 48rem) 100vw, 22rem"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </span>
              {work.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
