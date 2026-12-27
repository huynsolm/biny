import type { Values } from "./schema";

export type CmsExample = { typeId: string; values: Values; note: string };

// 주소(?example=이름)로 불러오는 예시. 홈페이지 진료실의 가상 병원 공지 한 건만 둔다.
const EXAMPLES = new Map<string, CmsExample>([
  [
    "saebom",
    {
      typeId: "type01",
      values: {
        title: "토요일도 진료합니다",
        image: "",
        imageMobile: "",
        description: "새봄의원 진료 안내입니다.<br>방문 전에 진료 시간을 확인해 주세요.",
      },
      note: "홈페이지 진료실의 가상 병원 새봄의원 공지를 불러왔습니다. 글을 바꿔 보세요.",
    },
  ],
]);

export function getExample(name: string | null): CmsExample | undefined {
  return name === null ? undefined : EXAMPLES.get(name);
}
