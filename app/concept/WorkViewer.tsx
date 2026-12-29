"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./WorkViewer.module.css";
import type { Shot, Work } from "./works";

type View = "pc" | "mobile";

const VIEW_LABEL: Record<View, string> = { pc: "PC 화면", mobile: "모바일 화면" };
const VIEW_SIZE: Record<View, { width: number; height: number; sizes: string }> = {
  pc: { width: 1280, height: 800, sizes: "(min-width: 56rem) 47rem, 100vw" },
  mobile: { width: 750, height: 1624, sizes: "14rem" },
};

const subscribe = () => () => {};

export default function WorkViewer({ works }: { works: Work[] }) {
  // 서버가 만든 HTML에서는 false. 자바스크립트가 없으면 버튼 대신 상세 페이지 링크가 남는다.
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [openSlug, setOpenSlug] = useState(works[0]?.slug);
  const [view, setView] = useState<View>("pc");
  const [touched, setTouched] = useState(false);
  const pressed = useRef<{ button: HTMLButtonElement; top: number } | null>(null);

  // 좁은 화면에서는 위에 펼쳐져 있던 미리보기가 접히며 목록이 밀린다.
  // 누른 버튼이 화면에서 같은 높이에 남도록 밀린 만큼 되돌린다.
  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { button, top } = pressed.current;
    pressed.current = null;
    window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: "instant" });
  }, [openSlug]);

  function open(slug: string, button: HTMLButtonElement) {
    if (slug === openSlug) return;
    pressed.current = { button, top: button.getBoundingClientRect().top };
    setTouched(true);
    setOpenSlug(slug);
  }

  function show(next: View) {
    setTouched(true);
    setView(next);
  }

  return (
    <ul className={styles.list} style={{ "--rows": works.length } as React.CSSProperties}>
      {works.map((work) => {
        const isOpen = work.slug === openSlug;
        const panelId = `work-${work.slug}`;
        return (
          <li key={work.slug} className={styles.item}>
            <h3 className={styles.title}>
              {ready ? (
                <button
                  type="button"
                  className={styles.name}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-disabled={isOpen || undefined}
                  onClick={(event) => open(work.slug, event.currentTarget)}
                >
                  {work.title}
                </button>
              ) : (
                <Link href={`/projects/${work.slug}`} className={styles.name}>
                  {work.title}
                </Link>
              )}
            </h3>
            <div id={panelId} className={styles.panel} hidden={!isOpen}>
              {/* 고른 작업의 내용만 그려서 다른 작업의 그림은 내려받지 않는다. */}
              {isOpen && <Preview work={work} view={view} onView={ready ? show : undefined} animate={touched} />}
            </div>
          </li>
        );
      })}
      <li className={styles.all}>
        <Link href="/#projects" className={styles.link}>
          전체 프로젝트 보기
        </Link>
      </li>
    </ul>
  );
}

type PreviewProps = { work: Work; view: View; onView?: (view: View) => void; animate: boolean };

function Preview({ work, view, onView, animate }: PreviewProps) {
  // 모바일 그림이 없는 작업에서는 PC 화면으로 돌아간다.
  const shown: View = work.mobile ? view : "pc";
  const shot = (shown === "mobile" && work.mobile) || work.pc;

  return (
    <>
      <div className={styles.views} role={work.mobile && onView ? "group" : undefined} aria-label={work.mobile && onView ? "화면 종류" : undefined}>
        {work.mobile && onView
          ? (["pc", "mobile"] as const).map((value) => (
              <button
                key={value}
                type="button"
                className={styles.view}
                aria-pressed={shown === value}
                onClick={() => onView(value)}
              >
                {VIEW_LABEL[value]}
              </button>
            ))
          : VIEW_LABEL.pc}
      </div>
      <div className={styles.stage}>
        <div className={styles.frame} data-view={shown}>
          <ShotImage key={shot.src} shot={shot} view={shown} animate={animate} />
        </div>
      </div>
      <p className={styles.caption} aria-live="polite">
        {VIEW_LABEL[shown]}
        {shot.date && ` · ${shot.date}`}
      </p>
      <p>{work.summary}</p>
      <dl className={styles.facts}>
        <div>
          <dt>역할</dt>
          <dd>{work.role}</dd>
        </div>
        <div>
          <dt>기술</dt>
          <dd>{work.stack.join(", ")}</dd>
        </div>
      </dl>
      <Link href={`/projects/${work.slug}`} className={styles.link}>
        자세히 보기<span className="sr-only">: {work.title}</span>
      </Link>
    </>
  );
}

// 새로 고른 그림은 다 받은 뒤에 나타난다. 실패해도 대체 텍스트가 보이도록 감춘 상태를 푼다.
function ShotImage({ shot, view, animate }: { shot: Shot; view: View; animate: boolean }) {
  // 처음 그려질 때의 값만 쓴다. 첫 화면의 그림은 감추지 않고 바로 보여 준다.
  const [state, setState] = useState<"waiting" | "shown" | "still">(animate ? "waiting" : "still");
  const reveal = () => setState((now) => (now === "waiting" ? "shown" : now));
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      {...VIEW_SIZE[view]}
      loading="eager"
      className={styles.image}
      data-view={view}
      data-state={state}
      onLoad={reveal}
      onError={reveal}
    />
  );
}
