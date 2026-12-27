import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CmsPreview from "@/components/CmsPreview";
import CmsPreviewFromUrl from "@/components/CmsPreviewFromUrl";

export const metadata: Metadata = {
  title: "CMS 컴포넌트 미리보기 | 김영빈",
  description: "텍스트를 입력하면 HTML 소스가 만들어지고 결과를 바로 볼 수 있는 개인 데모입니다.",
};

export default function CmsPreviewPage() {
  return (
    <main
      id="main"
      className="container"
      style={{
        padding: "var(--space-5) var(--space-3)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
      }}
    >
      <h1>CMS 컴포넌트 미리보기</h1>
      <p>개인이 만든 데모입니다. 샘플 데이터를 쓰고 서버에는 저장하지 않습니다.</p>
      <p>컴포넌트 타입 25개를 담았습니다.</p>
      <Suspense fallback={<CmsPreview />}>
        <CmsPreviewFromUrl />
      </Suspense>
      <Link href="/">처음으로 돌아가기</Link>
    </main>
  );
}
