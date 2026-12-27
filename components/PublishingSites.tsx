import styles from "./Hero.module.css";

const companies = [
  "힐리언스 (PC·모바일)",
  "대웅 인도네시아법인",
  "대웅재단",
  "유니와인",
  "이지메디컴",
];

const hospitals = [
  "서울본브릿지",
  "미래한국병원",
  "미래로21병원",
  "순천희망병원",
  "연세모두의원",
  "광주한국병원",
  "여수중앙병원",
  "에스여성병원",
  "한국순천병원",
  "김용기내과",
  "아폴로헬스케어의원",
  "하성서울의원",
  "삼성편한내과",
  "양정분산부인과",
  "광주KS병원",
  "온누리피부과",
  "목포현대병원",
  "아산힐링탑산본점",
  "삼성서울연합 내과",
  "삼성서울연합 정형외과",
  "국제베드로요양병원",
  "위드유내과",
  "화인메트로병원",
  "정앤김이비인후과",
  "김앤권",
  "365plus병원",
  "w여성병원",
  "초이성형외과",
  "잠실연세내과의원",
  "퀸즈메디산부인과",
  "명은병원",
  "최앤박의원",
  "이홍근정형외과의원",
];

export default function PublishingSites() {
  return (
    <details className={styles.sites}>
      <summary>제작한 홈페이지 목록 · 기업·기관 {companies.length}곳, 병원 {hospitals.length}곳</summary>
      <p className={styles.how}>플랫폼 전환 전 작업한 홈페이지입니다.</p>
      {[
        { title: "기업·기관", sites: companies },
        { title: "병원·의원", sites: hospitals },
      ].map(({ title, sites }) => (
        <div key={title}>
          <h3>{title}</h3>
          <ul>
            {sites.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  );
}
