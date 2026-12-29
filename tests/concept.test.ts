import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { CAPTURES } from "@/app/concept/captures";
import { pickWorks } from "@/app/concept/works";
import { getAllProjects } from "@/lib/projects";
import type { ProjectMeta } from "@/lib/types";

const make = (slug: string, extra: Partial<ProjectMeta> = {}): ProjectMeta => ({
  slug,
  title: slug,
  summary: "요약",
  kind: "publishing",
  group: "featured",
  role: "역할",
  stack: ["HTML"],
  order: 1,
  image: `/images/${slug}.jpg`,
  imageAlt: "설명",
  ...extra,
});

describe("pickWorks", () => {
  test("keeps only featured projects that have an image, in the given order", () => {
    const projects = [
      make("b"),
      make("no-image", { image: undefined, imageAlt: undefined }),
      make("small", { group: "experiment" }),
      make("a"),
    ];
    expect(pickWorks(projects, {}).map((work) => work.slug)).toEqual(["b", "a"]);
  });

  test("leaves mobile empty when there is no mobile capture", () => {
    expect(pickWorks([make("a")], {})[0].mobile).toBeUndefined();
  });

  test("adds the mobile capture and the capture dates", () => {
    const captures = { a: { mobile: { src: "/images/a-m.jpg", alt: "모바일" }, pcDate: "10월", mobileDate: "12월" } };
    const [work] = pickWorks([make("a")], captures);
    expect(work.pc).toEqual({ src: "/images/a.jpg", alt: "설명", date: "10월" });
    expect(work.mobile).toEqual({ src: "/images/a-m.jpg", alt: "모바일", date: "12월" });
  });
});

describe("concept content", () => {
  const works = pickWorks(getAllProjects(), CAPTURES);

  test("shows the works in order", () => {
    expect(works.map((work) => work.slug)).toEqual([
      "gulp-template",
      "hospital-sites",
      "ezmedicom",
      "medisay",
      "yuni-wine",
      "health-checkup-landing",
      "react-cms-preview",
      "homepage-clinic",
      "this-portfolio",
    ]);
  });

  test.each(Object.entries(CAPTURES))("%s: capture belongs to a listed work and its file exists", (slug, capture) => {
    expect(works.some((work) => work.slug === slug)).toBe(true);
    if (!capture.mobile) return;
    expect(capture.mobile.alt).not.toBe("");
    expect(fs.existsSync(path.join(process.cwd(), "public", capture.mobile.src))).toBe(true);
  });
});
