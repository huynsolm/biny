import SectionHeading from "./SectionHeading";
import styles from "./Career.module.css";

// 2020.12부터는 작성자의 인사 발령 기록을 기준으로 한다. 그 이전(맥스마인 기간 등)은 작성자가 알려준 사실만 적는다.
// 팀 이름, 직책, 직무급, 연봉 같은 내부 정보는 적지 않는다.
type Company = { name: string; period: string; tasks: string[] };

// 대웅제약 관계사 사이의 이동이고 하는 일이 이어졌기 때문에, 공통 업무는 한 번만 적고 회사별로는 그 시기의 일만 적는다.
const COMMON_TASKS = [
  "병원 홈페이지 1,000여 곳을 운영·제작하며 반응형 메인·서브·이벤트 페이지를 HTML, CSS, JavaScript로 만듭니다.",
  "CMS 콘텐츠, 배너·팝업, 메뉴·링크를 관리하고 화면 오류를 고칩니다.",
  "브라우저와 접근성을 점검합니다.",
];

// 최신순.
const AFFILIATES: Company[] = [
  {
    name: "페이지원",
    period: "2024.11 ~ 현재",
    tasks: [
      "버튼·폼·탭·모달 같은 공통 UI를 재사용하기 쉽게 정리합니다. 관리자 화면 개선에도 참여합니다.",
      "배포 전 체크리스트로 누락을 줄입니다.",
    ],
  },
  {
    name: "아이디에스앤트러스트",
    period: "2022.03 ~ 2024.10",
    tasks: [
      "힐리언스(PC·모바일), 대웅 인도네시아법인, 대웅재단, 유니와인의 반응형 홈페이지를 작업했습니다.",
      "병원 40여 곳의 반응형 홈페이지를 퍼블리싱했습니다.",
    ],
  },
  {
    name: "엠서클 (현 하나누리)",
    period: "2020.12 ~ 2022.02",
    tasks: ["Flash 기반 기능을 JavaScript와 jQuery로 다시 만들었습니다."],
  },
];

const EARLIER: { period: string; title: string; detail?: string }[] = [
  { period: "2014.12 ~ 2020.11", title: "방과후 로봇강사, 학원강사" },
  { period: "2010.01 ~ 2014.11", title: "맥스마인", detail: "웹 퍼블리싱 · 계약직 3개월 포함 · 4년 10개월" },
];

export default function Career() {
  return (
    <section id="career" className={`container ${styles.career}`} aria-labelledby="career-title">
      <SectionHeading id="career-title" title="경력" />
      <ol className={styles.list}>
        <li className={styles.item}>
          <span className={styles.period}>2020.12 ~ 현재</span>
          <div>
            <p className={styles.title}>대웅제약 관계사</p>
            <p className={styles.detail}>관계사 이동으로 웹 퍼블리싱 업무를 이어 왔습니다.</p>
            <ul className={styles.tasks}>
              {COMMON_TASKS.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
            <ol className={styles.companies}>
              {AFFILIATES.map((company) => (
                <li key={company.name}>
                  <p className={styles.company}>
                    {company.name} <span className={styles.period}>{company.period}</span>
                  </p>
                  <ul className={styles.tasks}>
                    {company.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </li>
        {EARLIER.map((item) => (
          <li key={item.title} className={styles.item}>
            <span className={styles.period}>{item.period}</span>
            <div>
              <p className={styles.title}>{item.title}</p>
              {item.detail && <p className={styles.detail}>{item.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
