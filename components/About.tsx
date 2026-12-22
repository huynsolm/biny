import SectionHeading from "./SectionHeading";
import styles from "./About.module.css";

const OLD_PORTFOLIO = "https://team-library.biny.cloud/portfolio-recruiting-2026/";

export default function About() {
  return (
    <section id="about" className={`container ${styles.about}`} aria-labelledby="about-title">
      <SectionHeading id="about-title" number="01" name="about" />
      <div className={styles.body}>
        <p>
          병원 홈페이지와 기업 사이트, 와인 브랜드 사이트까지 웹 퍼블리셔로 일해 왔습니다.
          작업할 때는 시맨틱 마크업과 반응형 구현, 키보드와 브라우저 점검을 기준으로 삼았습니다.
        </p>
        <p>
          반복되던 제작 과정은 Gulp 템플릿으로 묶어 8개 스킨을 한 환경에서 확인하도록
          바꿨습니다.
        </p>
        <p>
          HTML로 화면을 만들다 보니 데이터를 다루는 방법이 궁금해 React를 보기 시작했습니다.
          지금은 React, Next.js, TypeScript로 직접 만들어 보며 익히고 있습니다.
        </p>
        <p>
          이 사이트도 그렇게 익히면서 만들었습니다. 무엇을 왜 골랐는지는 프로젝트마다 적어
          두었습니다.
        </p>
        <p className={styles.more}>
          더 자세한 퍼블리싱 기록은{" "}
          <a href={OLD_PORTFOLIO} target="_blank" rel="noopener noreferrer">
            기존 포트폴리오
          </a>
          에서 볼 수 있습니다.
        </p>
      </div>
    </section>
  );
}
