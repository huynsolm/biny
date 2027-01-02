import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
// 한글과 영문을 한 가족으로 그린다. 화면에 쓰인 글자 조각만 내려받는다. 디자인 규칙은 MASTER.md에 있다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/styles/tokens.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "김영빈 | 포트폴리오",
  description: "병원 1,000여 곳의 홈페이지를 유지보수해 온 웹 퍼블리셔 김영빈의 포트폴리오입니다.",
  // 링크를 메신저나 메일에 붙였을 때 보이는 미리보기 문구. 그림은 app/opengraph-image.png.
  openGraph: {
    title: "김영빈 | 포트폴리오",
    description: "병원 1,000여 곳의 홈페이지를 유지보수해 온 웹 퍼블리셔 김영빈의 포트폴리오입니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // 페이지를 옮길 때는 바로 맨 위로 가게 한다. 안 그러면 전환이 상세 그림을 화면 밖으로 보고 건너뛴다.
  return (
    <html lang="ko" data-scroll-behavior="smooth">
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
