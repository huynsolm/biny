import PublishingSites from "./PublishingSites";
import Image from "next/image";
import Link from "next/link";
import motion from "@/styles/projectMotion.module.css";
import styles from "./Hero.module.css";

const EMAIL = "salbulkyb@gmail.com";

type Row = { what: string; how?: string; examples?: boolean; href?: string };

const COLUMNS: { title: string; rows: Row[] }[] = [
  {
    title: "실무에서 한 일",
    rows: [
      { what: "병원 홈페이지 유지보수·CMS 운영", how: "메인 리뉴얼, 페이지 추가, 콘텐츠와 UI 업데이트를 했고 고객지원, 사업부, 개발 담당자와 협업했습니다." },
      {
        what: "반응형 홈페이지 퍼블리싱",
        how: "힐리언스는 PC와 모바일 화면을, 이지메디컴과 유니와인은 전체 페이지를 맡았습니다.",
        examples: true,
      },
      {
        what: "메디세이 메신저 및 홈페이지 유지보수",
        how: "메디세이 메신저와 홈페이지의 화면을 수정하고 관리했습니다.",
      },
      {
        what: "제작 템플릿 구축",
        how: "반복되는 구조를 Gulp 템플릿으로 묶어 8개 스킨을 한 환경에서 확인하게 했습니다.",
        href: "/projects/gulp-template",
      },
      {
        what: "이미지 최적화",
        href: "/projects/image-optimization",
      },
      { what: "앱 UI 유지보수", how: "위치와 도면을 활용하는 업무용 앱의 화면을 수정했습니다." },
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
  { slug: "ezmedicom", image: "ezmedicom", title: "이지메디컴 기업 홈페이지" },
  { slug: "yuni-wine", image: "yuni-wine", title: "유니와인 브랜드 홈페이지" },
];

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <h1 id="hero-title" className={styles.title}>
        웹 퍼블리셔 김영빈입니다.
      </h1>
      <p className={styles.intro}>
        병원 1,000여 곳의 홈페이지를 유지보수해 왔습니다.{" "}
        <span>병원 40여 곳의 홈페이지는 반응형으로 직접 만들었습니다.</span>
      </p>
      <p className={styles.lead}>지금은 React로 CMS 미리보기 도구를 만들고, Next.js로 이 포트폴리오를 다듬고 있습니다.</p>
      <p className={styles.lead}>
        <a href={`mailto:${EMAIL}`} className={styles.mail}>
          메일로 연락하기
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
                  {row.how && <span className={styles.how}>{row.how}</span>}
                  {row.examples && <PublishingSites />}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <ul className={styles.works} aria-label="작업 화면">
        {WORKS.map((work, index) => (
          <li key={work.slug}>
            <Link href={`/projects/${work.slug}`} className={`${styles.work} ${motion.item}`}>
              <span className={`${styles.shot} ${motion.preview}`}>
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
