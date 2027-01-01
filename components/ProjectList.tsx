"use client";

import { useState } from "react";
import {
  describeGroupResult,
  describeResult,
  filterProjects,
  groupProjects,
  type KindFilter,
} from "@/lib/filter";
import type { ProjectMeta } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectList.module.css";

const FILTERS: { value: KindFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "publishing", label: "퍼블리싱" },
  { value: "frontend", label: "프론트엔드" },
];

const SUMMARY_COUNT = 4;

function summarizeTitles(projects: ProjectMeta[]): string {
  const names = projects.slice(0, SUMMARY_COUNT).map((project) => project.title).join(", ");
  const rest = projects.length - SUMMARY_COUNT;
  return rest > 0 ? `${names} 외 ${rest}개` : names;
}

// 상태(선택된 필터)가 필요한 이 컴포넌트만 클라이언트 컴포넌트로 둔다.
// 데이터는 서버에서 읽어 props로 받으므로 파일 시스템 코드는 브라우저로 가지 않는다.
export default function ProjectList({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<KindFilter>("all");
  const visible = filterProjects(projects, filter);
  // 필터를 먼저 적용하고 나서 묶으므로, 필터 뒤에도 두 묶음의 개수가 맞는다.
  const { featured, others } = groupProjects(visible);
  const renderItem = (project: ProjectMeta) => (
    <li key={project.slug}>
      <ProjectCard project={project} />
    </li>
  );

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="프로젝트 종류">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={styles.filter}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>
      {/* 필터를 바꾸면 이 영역의 글이 바뀌고, 스크린 리더가 바뀐 내용을 읽어 준다. */}
      <p role="status" className="sr-only">
        {describeGroupResult(featured.length, others.length)}
      </p>
      {visible.length === 0 ? (
        <p className={styles.empty}>{describeResult(0)}</p>
      ) : (
        <div className={styles.groups}>
          {featured.length > 0 && (
            <div>
              <p className={styles.groupLabel}>대표 프로젝트 · {featured.length}</p>
              <ul className={styles.list} aria-label="대표 프로젝트">
                {featured.map(renderItem)}
              </ul>
            </div>
          )}
          {/* 다른 작업은 접어 두고, 대표 프로젝트가 없는 필터에서는 펼친다. details는 키보드와 스크린 리더가 기본으로 다룬다. */}
          {others.length > 0 && (
            <details key={filter} open={featured.length === 0} className={styles.more}>
              <summary className={styles.summary}>
                <span>
                  <span className={styles.summaryTitle}>다른 작업 · {others.length}</span>
                  {/* 접혀 있어도 안에 무엇이 있는지 보이게 이름을 적는다. */}
                  <span className={styles.summaryNames}>
                    {summarizeTitles(others)}
                  </span>
                </span>
              </summary>
              <ul className={styles.list} aria-label="다른 작업">
                {others.map(renderItem)}
              </ul>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
