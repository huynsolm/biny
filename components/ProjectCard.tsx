import Image from "next/image";
import type { ProjectMeta } from "@/lib/types";
import motion from "@/styles/projectMotion.module.css";
import { Capture, CaptureLink, CaptureScope } from "./CaptureTransition";
import styles from "./ProjectCard.module.css";

const KIND_LABEL: Record<ProjectMeta["kind"], string> = {
  publishing: "퍼블리싱",
  frontend: "프론트엔드",
};

export default function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <CaptureScope slug={project.slug}>
      <article className={`${styles.card} ${motion.item}`}>
        {project.image ? (
          <div className={`${styles.thumb} ${motion.preview}`}>
            <Capture>
              <Image
                src={project.image}
                alt={project.imageAlt ?? ""}
                fill
                sizes="(min-width: 48rem) 16rem, 100vw"
                className={styles.thumbImage}
              />
            </Capture>
          </div>
        ) : (
          // 캡처가 없는 항목은 같은 자리에 종류를 적어 글의 왼쪽 선을 맞춘다.
          <p className={styles.noImage} aria-hidden="true">
            {KIND_LABEL[project.kind]}
          </p>
        )}
        <div className={styles.text}>
        <h3 className={styles.title}>
          <CaptureLink href={`/projects/${project.slug}`} className={styles.link}>
            {project.title}
          </CaptureLink>
        </h3>
        <p className={styles.summary}>{project.summary}</p>
        <p className={styles.meta}>
          {KIND_LABEL[project.kind]} · {project.role}
        </p>
        <p className={styles.meta} aria-label="사용 기술">
          {project.stack.join(", ")}
        </p>
        </div>
      </article>
    </CaptureScope>
  );
}
