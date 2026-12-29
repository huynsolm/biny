import { groupProjects } from "@/lib/filter";
import type { ProjectMeta } from "@/lib/types";
import type { Capture } from "./captures";

export type Shot = { src: string; alt: string; date?: string };

export type Work = Pick<ProjectMeta, "slug" | "title" | "summary" | "role" | "stack"> & {
  pc: Shot;
  mobile?: Shot;
};

// 대표 프로젝트 가운데 화면 그림이 있는 것만 시안 목록에 넣는다. 순서는 입력 그대로 유지한다.
export function pickWorks(projects: ProjectMeta[], captures: Record<string, Capture>): Work[] {
  return groupProjects(projects).featured.flatMap(({ slug, title, summary, role, stack, image, imageAlt }) => {
    if (!image) return [];
    const capture = captures[slug];
    return {
      slug,
      title,
      summary,
      role,
      stack,
      pc: { src: image, alt: imageAlt ?? "", date: capture?.pcDate },
      mobile: capture?.mobile && { ...capture.mobile, date: capture.mobileDate },
    };
  });
}
