import styles from "./Hero.module.css";

const companies = [
  ["힐리언스 (PC·모바일)", "https://www.healience.co.kr/"],
  ["대웅 인도네시아법인", "http://daewoong.id/"],
  ["대웅재단", "https://daewoongfoundation.or.kr/"],
  ["유니와인", "http://www.youneewine.co.kr/"],
  ["이지메디컴", "https://www.ezmedicom.com/main/index"],
];

const hospitals = [
  ["서울본브릿지", "http://seoulbonbridge.com/"],
  ["미래한국병원", "http://asanhankook.kr/"],
  ["미래로21병원", "http://mr21mc.kr/"],
  ["순천희망병원", "http://schope.co.kr/"],
  ["연세모두의원", "http://ysmodu2.drline.net/"],
  ["광주한국병원", "http://hkh.co.kr/"],
  ["여수중앙병원", "http://ysjah.com/"],
  ["에스여성병원", "http://swoman.co.kr/"],
  ["한국순천병원", "http://hankook.or.kr/"],
  ["김용기내과", "http://endocrine-clinic.com/"],
  ["아폴로헬스케어의원", "http://apollohealthcare.co.kr/"],
  ["하성서울의원", "http://hasungclinic2.drline.net/"],
  ["삼성편한내과", "http://sscomfort.co.kr/"],
  ["양정분산부인과", "http://yjbobgy.drline.net/"],
  ["광주KS병원", "http://kshosp.com/"],
  ["온누리피부과", "http://onnuriskin.co.kr/"],
  ["목포현대병원", "http://mphyundai.co.kr/"],
  ["아산힐링탑산본점", "http://sb-healingtop.drline.net/"],
  ["삼성서울연합 내과", "http://im.ssunclinic.com/"],
  ["삼성서울연합 정형외과", "http://ssunclinic.com/index.asp"],
  ["국제베드로요양병원", "http://xnom3bn4fo9du3ajgsd.com/"],
  ["위드유내과", "http://withyoo.co.kr/"],
  ["화인메트로병원", "http://hmetro.co.kr/"],
  ["정앤김이비인후과", "http://nosecafe.co.kr/"],
  ["김앤권", "http://www.kimnkwon.com/"],
  ["365plus병원", "http://365plusclinic.co.kr/"],
  ["w여성병원", "http://whospital.co.kr/"],
  ["초이성형외과", "http://choiplasticsurgery.co.kr/"],
  ["잠실연세내과의원", "http://jsyonsei.co.kr/"],
  ["퀸즈메디산부인과", "http://queensmedi.co.kr/"],
  ["명은병원", "http://myungeun.co.kr/"],
  ["최앤박의원", "http://nyhang7175.co.kr/"],
  ["이홍근정형외과의원", "http://lhkos.co.kr/"],
];

export default function PublishingSites() {
  return (
    <details className={styles.sites}>
      <summary>제작 사례 보기 · 기업·기관 {companies.length}곳, 병원 {hospitals.length}곳</summary>
      {[
        { title: "기업·기관", sites: companies },
        { title: "병원·의원", sites: hospitals },
      ].map(({ title, sites }) => (
        <div key={title}>
          <h3>{title}</h3>
          <ul>
            {sites.map(([name, url]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {name} <span aria-hidden="true">↗</span>
                  <span className="sr-only">(새 탭)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  );
}
