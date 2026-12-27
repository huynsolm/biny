import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

const EMAIL = "salbulkyb@gmail.com";

type Row = { what: string; how: string; href?: string };

const COLUMNS: { title: string; rows: Row[] }[] = [
  {
    title: "실무에서 한 일",
    rows: [
      { what: "병원 홈페이지·CMS 운영", how: "메인 리뉴얼, 페이지 추가, 콘텐츠와 UI 업데이트를 했고 고객지원, 사업부, 개발 담당자와 협업했습니다." },
      { what: "반응형 홈페이지 제작", how: "리뉴얼을 포함해 공통 스킨과 개별 디자인을 함께 다뤘습니다." },
      {
        what: "제작 템플릿 구축",
        how: "반복되는 구조를 Gulp 템플릿으로 묶어 8개 스킨을 한 환경에서 확인하게 했습니다.",
        href: "/projects/gulp-template",
      },
      {
        what: "이미지 최적화",
        how: "병원 사이트 이미지 14장을 WebP로 바꿔 8.10MB에서 2.78MB로 줄였습니다.",
        href: "/projects/image-optimization",
      },
      { what: "앱 UI 유지보수", how: "메신저 앱과 위치·도면 기반 업무 화면을 작업했습니다." },
    ],
  },
  {
    title: "직접 만든 것",
    rows: [
      {
        what: "CMS 컴포넌트 미리보기",
        how: "컴포넌트 타입 25개의 HTML과 화면을 바로 확인하는 React 도구입니다.",
        href: "/projects/react-cms-preview",
      },
      {
        what: "Viewport Watch",
        how: "기준 화면과 달라진 곳을 기록하는 CLI입니다. TypeScript, Playwright",
        href: "/projects/viewport-watch",
      },
      {
        what: "홈페이지 진료실",
        how: "고장 난 가상 병원 화면을 고쳐 보는 자기소개 사이트입니다.",
        href: "/projects/homepage-clinic",
      },
      {
        what: "이 포트폴리오",
        how: "Next.js, TypeScript, MDX로 만들고 테스트를 붙였습니다.",
        href: "/projects/this-portfolio",
      },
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
        웹 퍼블리싱 경력은 10년이 넘습니다. 이력과 작업을 한 곳에 정리했습니다.{" "}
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
                  {row.href ? (
                    <Link href={row.href} className={styles.what}>
                      {row.what}
                    </Link>
                  ) : (
                    <strong className={styles.what}>{row.what}</strong>
                  )}
                  <span className={styles.how}>{row.how}</span>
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
