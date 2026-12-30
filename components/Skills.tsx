import SectionHeading from "./SectionHeading";
import styles from "./Skills.module.css";

// 실제로 쓰고 확인된 것만 적는다. 숙련도 막대나 퍼센트는 근거 없는 수치라서 쓰지 않는다.
// icon은 public/icons/skills.svg 안의 symbol id다. 로고가 없는 일은 notes에 글로 적는다.
type Skill = { name: string; icon: string };

export const GROUPS: { label: string; items: Skill[]; notes?: string[] }[] = [
  {
    label: "업무에서 사용",
    items: [
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css" },
      { name: "SCSS", icon: "sass" },
      { name: "JavaScript", icon: "javascript" },
      { name: "jQuery", icon: "jquery" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Gulp", icon: "gulp" },
      { name: "Babel", icon: "babel" },
    ],
    notes: ["반응형 UI", "접근성·브라우저 점검", "CMS 운영"],
  },
  {
    label: "개인 프로젝트로 구현",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Vitest", icon: "vitest" },
      { name: "Playwright", icon: "playwright" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={`container ${styles.skills}`} aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title="다루는 기술" />
      <dl className={styles.list}>
        {GROUPS.map((group) => (
          <div key={group.label} className={styles.row}>
            <dt>{group.label}</dt>
            <dd>
              <ul className={styles.icons}>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <svg width="24" height="24" aria-hidden="true">
                      <use href={`/icons/skills.svg#${item.icon}`} />
                    </svg>
                    {item.name}
                  </li>
                ))}
              </ul>
              {group.notes && <p className={styles.notes}>{group.notes.join(", ")}</p>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
