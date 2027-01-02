"use client";

import Link from "next/link";
import { createContext, useContext, useState, ViewTransition, type ComponentProps, type ReactNode } from "react";

const Picked = createContext<{ name?: string; pick: () => void }>({ pick: () => {} });

// 목록의 캡처가 상세 페이지의 큰 그림으로 이어지게 한다.
// 같은 작업이 첫 화면과 목록에 함께 있고 전환 이름은 한 화면에 하나여야 해서, 누른 쪽에만 이름을 붙인다.
export function CaptureScope({ slug, children }: { slug: string; children: ReactNode }) {
  const [picked, setPicked] = useState(false);
  return (
    <Picked value={{ name: picked ? `capture-${slug}` : undefined, pick: () => setPicked(true) }}>{children}</Picked>
  );
}

// onNavigate는 같은 창에서 이동할 때만 불린다(새 탭으로 열 때는 아무것도 하지 않는다).
export function CaptureLink(props: ComponentProps<typeof Link>) {
  const { pick } = useContext(Picked);
  return <Link {...props} onNavigate={pick} />;
}

export function Capture({ children }: { children: ReactNode }) {
  const { name } = useContext(Picked);
  return (
    <ViewTransition name={name} share="capture" default="none">
      {children}
    </ViewTransition>
  );
}
