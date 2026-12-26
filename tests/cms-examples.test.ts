import { describe, expect, test } from "vitest";
import { getExample } from "@/lib/cms/examples";
import { renderHtml } from "@/lib/cms/format";
import { getType } from "@/lib/cms/registry";
import { normalizeValues } from "@/lib/cms/schema";

describe("getExample", () => {
  test("saebom fills the notice into type 01 without images", () => {
    const example = getExample("saebom");
    const type = getType(example!.typeId)!;
    const html = renderHtml(type, normalizeValues(type.fields, example!.values));
    expect(type.id).toBe("type01");
    expect(html).toContain("토요일도 진료합니다");
    expect(html).toContain("새봄의원");
    expect(html).not.toContain("<img");
  });

  test.each([null, "", "unknown", "toString", "__proto__"])("returns nothing for %s", (name) => {
    expect(getExample(name)).toBeUndefined();
  });
});
