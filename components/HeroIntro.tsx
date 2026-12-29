import styles from "./Hero.module.css";

const EMAIL = "salbulkyb@gmail.com";

// 소개 문장과 메일 링크. 첫 화면과 배치 시안(/concept)이 같은 글을 쓴다.
export default function HeroIntro() {
  return (
    <>
      <h1 id="hero-title" className={styles.title}>
        웹 퍼블리셔 김영빈입니다.
      </h1>
      <p className={styles.intro}>
        병원 1,000여 곳의 홈페이지를 유지보수해 왔습니다.{" "}
        <span>병원 40여 곳의 홈페이지는 반응형으로 직접 만들었습니다.</span>
      </p>
      <p className={styles.lead}>지금은 React로 CMS 미리보기 도구를 만듭니다. Next.js로 이 포트폴리오도 다듬고 있습니다.</p>
      <p className={styles.lead}>
        <a href={`mailto:${EMAIL}`} className={styles.mail}>
          메일로 연락하기
        </a>
      </p>
    </>
  );
}
