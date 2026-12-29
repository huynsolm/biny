import type { Metadata } from "next";
import HeroIntro from "@/components/HeroIntro";
import { getAllProjects } from "@/lib/projects";
import { CAPTURES } from "./captures";
import styles from "./page.module.css";
import WorkViewer from "./WorkViewer";
import { pickWorks } from "./works";

// 첫 화면과 비교하려고 만든 시안. 검색에 나오지 않게 하고 메뉴에도 링크를 두지 않는다.
export const metadata: Metadata = {
  title: "새 배치 시안 | 김영빈",
  robots: { index: false, follow: false },
};

export default function ConceptPage() {
  return (
    <main id="main" className={`container ${styles.page}`}>
      <HeroIntro />
      <section className={styles.works} aria-labelledby="works-title">
        <h2 id="works-title" className="sr-only">
          작업 화면
        </h2>
        <WorkViewer works={pickWorks(getAllProjects(), CAPTURES)} />
      </section>
    </main>
  );
}
