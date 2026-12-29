import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

// /portfolio는 정적 HTML이라 SiteHeader를 함께 쓰지 못한다. 두 메뉴가 어긋나면 알려 준다.
function menuLinks(source: string) {
  const nav = source.match(/<nav aria-label="주요 메뉴">[\s\S]*?<\/nav>/)?.[0] ?? "";
  return [...nav.matchAll(/<(?:a|Link)\s[^>]*?href="([^"]+)"[^>]*>\s*([^<]+?)\s*</g)]
    .map(([, href, label]) => [href, label])
    .filter(([, label]) => label !== "김영빈");
}

it("첫 화면과 /portfolio의 메뉴가 같다", () => {
  const site = menuLinks(readFileSync("components/SiteHeader.tsx", "utf8"));
  const portfolio = menuLinks(readFileSync("public/portfolio/index.html", "utf8"));
  expect(site.map(([, label]) => label)).toEqual(["실무 작업", "프로젝트", "경력·연락처", "홈페이지 진료실"]);
  expect(portfolio).toEqual(site);
});
