export type Capture = {
  mobile?: { src: string; alt: string };
  // 다른 회사의 공개 사이트는 바뀔 수 있어 촬영한 때를 그림 아래에 적는다.
  pcDate?: string;
  mobileDate?: string;
};

// 시안에서만 쓰는 모바일 캡처(375×812, 2배). 채택하면 content/projects의 front matter로 옮긴다.
export const CAPTURES: Record<string, Capture> = {
  "gulp-template": {
    mobile: {
      src: "/images/gulp-template-m.jpg",
      alt: 'Gulp 템플릿 데모 페이지의 모바일 첫 화면. "Eight skins. One workflow." 제목이 세 줄로 놓이고 그 아래로 설명과 스킨 목록이 한 줄로 이어집니다.',
    },
  },
  "hospital-sites": {
    mobile: {
      src: "/images/hospital-01-m.webp",
      alt: "미래로21병원 홈페이지의 모바일 첫 화면. 병원 건물 전경 아래로 진료센터 카드가 옆으로 이어집니다.",
    },
    pcDate: "2026년 12월 촬영",
    mobileDate: "2026년 12월 촬영",
  },
  ezmedicom: {
    mobile: {
      src: "/images/ezmedicom-m.jpg",
      alt: "이지메디컴 기업 사이트의 모바일 첫 화면. 메뉴가 버튼 하나로 접히고 입찰공고 등 바로가기 네 개가 위쪽에 한 줄로 놓입니다. 그 아래 물류 창고 사진과 문구가 보입니다.",
    },
    pcDate: "2026년 10월 촬영",
    mobileDate: "2026년 12월 촬영",
  },
  medisay: {
    mobile: {
      src: "/images/medisay-m.webp",
      alt: "메디세이 소개 페이지의 모바일 첫 화면. 파란 바탕에 소개 문구와 노란 버튼이 한 줄로 놓입니다.",
    },
    pcDate: "2026년 12월 촬영",
    mobileDate: "2026년 12월 촬영",
  },
  "health-checkup-landing": { pcDate: "2026년 12월 촬영" },
  "yuni-wine": {
    mobile: {
      src: "/images/yuni-wine-m.jpg",
      alt: "유니와인 사이트의 모바일 첫 화면. 메뉴가 버튼 하나로 접히고 포도밭 사진 위에 와인 소개 문구가 있습니다. 아래로 와인 목록이 이어집니다.",
    },
    pcDate: "2026년 10월 촬영",
    mobileDate: "2026년 12월 촬영",
  },
  "react-cms-preview": {
    mobile: {
      src: "/images/react-cms-preview-m.jpg",
      alt: "CMS 컴포넌트 미리보기 데모의 모바일 화면. 미리보기 폭으로 모바일(360px)이 선택되어 있고 제목, 이미지, 본문이 한 줄로 쌓인 결과가 보입니다.",
    },
  },
  "homepage-clinic": {
    mobile: {
      src: "/images/homepage-clinic-m.jpg",
      alt: "홈페이지 진료실의 모바일 첫 화면. 제목 아래에 질문 입력칸, 두 칸씩 놓인 질문 버튼 여섯 개, 대표 작업 그림 세 개가 보입니다.",
    },
  },
  "this-portfolio": {
    mobile: {
      src: "/images/this-portfolio-m.jpg",
      alt: '이 포트폴리오의 모바일 첫 화면. "웹 퍼블리셔 김영빈입니다." 제목과 소개 문장 아래로 "실무에서 한 일" 표가 한 줄로 이어집니다.',
    },
  },
};
