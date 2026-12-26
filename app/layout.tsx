import type { Metadata } from "next";
import { IBM_Plex_Sans_KR } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "@/styles/tokens.css";
import "@/styles/globals.css";

// 한글과 영문을 한 가족으로 그린다. 디자인 규칙은 MASTER.md에 있다.
const plex = IBM_Plex_Sans_KR({ variable: "--font-plex", weight: ["400", "600"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "김영빈 | 포트폴리오",
  description: "반응형·접근성·CMS 운영 경험을 바탕으로 React와 Next.js로 화면을 만듭니다.",
  // 링크를 메신저나 메일에 붙였을 때 보이는 미리보기 문구. 이미지는 아직 만들지 않는다.
  openGraph: {
    title: "김영빈 | 포트폴리오",
    description: "반응형·접근성·CMS 운영 경험을 바탕으로 React와 Next.js로 화면을 만듭니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={plex.variable}>
      <body>
        <a href="#main" className="skip-link">
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
