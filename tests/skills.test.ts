import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { GROUPS } from "@/components/Skills";

it("기술 아이콘이 모두 그림 파일에 있다", () => {
  const sprite = readFileSync("public/icons/skills.svg", "utf8");
  const ids = [...sprite.matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]);
  const used = GROUPS.flatMap((group) => group.items.map((item) => item.icon));

  expect([...used].sort()).toEqual([...ids].sort());
});
