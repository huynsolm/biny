"use client";

import { useSearchParams } from "next/navigation";
import { getExample } from "@/lib/cms/examples";
import CmsPreview from "./CmsPreview";

// 주소의 ?example= 값을 읽는 부분만 따로 둔다. 페이지는 그대로 정적 생성된다.
export default function CmsPreviewFromUrl() {
  const name = useSearchParams().get("example");
  // key: 예시 주소가 바뀌면 입력 상태를 처음부터 다시 만든다.
  return <CmsPreview key={name ?? ""} example={getExample(name)} />;
}
