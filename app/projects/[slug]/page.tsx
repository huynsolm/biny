import type { Metadata, ResolvingMetadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { adjacentProjects, getAllProjects, getProject, getProjectSlugs } from "@/lib/projects";
import SiteShots from "@/components/SiteShots";
import motion from "@/styles/projectMotion.module.css";
import styles from "./page.module.css";

// 파일 개수만큼 빌드 시점에 페이지를 미리 만든다. 목록에 없는 슬러그는 404.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getProjectSlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.meta.title} | 김영빈`;
  const description = project.meta.summary;
  // 상세 페이지를 공유했을 때 홈이 아니라 이 프로젝트의 미리보기가 나오도록 openGraph도 따로 지정한다.
  // openGraph를 새로 지정하면 상위의 공유 그림이 빠지므로 이어받는다.
  const images = (await parent).openGraph?.images;
  return { title, description, openGraph: { title, description, type: "website", locale: "ko_KR", images } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { meta, content } = project;
  const { prev, next } = adjacentProjects(getAllProjects(), slug);

  return (
    <main id="main" className={`container ${styles.page}`}>
      <Link href="/#projects" className={styles.back}>
        &larr; 프로젝트
      </Link>
      <header className={styles.header}>
        <p className={styles.kind}>{meta.kind === "publishing" ? "퍼블리싱" : "프론트엔드"}</p>
        <h1 className={styles.title}>{meta.title}</h1>
        <p className={styles.summary}>{meta.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>역할</dt>
            <dd>{meta.role}</dd>
          </div>
          <div>
            <dt>사용 기술</dt>
            <dd>{meta.stack.join(" / ")}</dd>
          </div>
        </dl>
        {(meta.liveUrl || meta.repoUrl) && (
          <p className={styles.links}>
            {meta.liveUrl && (
              <a href={meta.liveUrl} target="_blank" rel="noopener noreferrer">
                실제 화면 보기 (새 탭)
              </a>
            )}
            {meta.repoUrl && (
              <a href={meta.repoUrl} target="_blank" rel="noopener noreferrer">
                저장소 보기 (새 탭)
              </a>
            )}
          </p>
        )}
      </header>
      {meta.image && (
        <figure className={`${styles.figure} ${motion.detail}`}>
          {/* 목록에서 누른 캡처와 이름이 같으면 그 자리에서 이 크기로 이어진다. */}
          <ViewTransition name={`capture-${slug}`} share="capture" default="none">
            <Image
              src={meta.image}
              alt={meta.imageAlt ?? ""}
              width={1280}
              height={800}
              sizes="(min-width: 60rem) 52rem, 100vw"
              className={styles.figureImage}
              priority
            />
          </ViewTransition>
        </figure>
      )}
      <div className={styles.prose}>
        <MDXRemote source={content} components={{ SiteShots }} />
      </div>
      <nav className={styles.pager} aria-label="다른 프로젝트">
        {prev && (
          <Link href={`/projects/${prev.slug}`} className={styles.pagerLink}>
            <span>&larr; 이전 프로젝트</span>
            {prev.title}
          </Link>
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
            <span>다음 프로젝트 &rarr;</span>
            {next.title}
          </Link>
        )}
      </nav>
    </main>
  );
}
