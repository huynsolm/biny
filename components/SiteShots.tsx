import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./SiteShots.module.css";

type Props = {
  name: string;
  period: string;
  pc?: string;
  pcAlt?: string;
  mobile?: string;
  mobileAlt?: string;
  children?: ReactNode;
};

// 프로젝트 글(MDX) 안에서 사이트 하나의 이름, 작업 기간, PC와 모바일 캡처를 보여 준다.
export default function SiteShots({ name, period, pc, pcAlt = "", mobile, mobileAlt = "", children }: Props) {
  return (
    <section>
      <h2>{name}</h2>
      <p className={styles.period}>{period}</p>
      <div className={styles.shots}>
        {pc && <Image src={pc} alt={pcAlt} width={1440} height={810} sizes="(min-width: 48rem) 33rem, 80vw" className={styles.pc} />}
        {mobile && <Image src={mobile} alt={mobileAlt} width={468} height={1013} sizes="9rem" className={styles.mobile} />}
      </div>
      {children}
    </section>
  );
}
