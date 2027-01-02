// /portfolio의 스크롤 효과. 이 파일이 없거나 동작 줄이기를 켜면 페이지는 효과 없이 그대로 보인다.
(() => {
  if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.classList.add("fx");
  const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];
  const clamp = (n) => Math.min(1, Math.max(0, n));

  const bar = document.body.appendChild(document.createElement("div"));
  bar.className = "fx-progress";
  bar.setAttribute("aria-hidden", "true");

  // 글과 항목은 화면에 들어올 때 차례로 올라온다.
  const rise = $$(
    "main h2, .sub, .sub+.tech, .lead-work>div:not(.shots)>*, .gantt, .site:not(:first-child) h3, .site .when, .site p, .thumbs li, .recent article, .care>div>*"
  );
  rise.forEach((el) => {
    el.classList.add("fx-rise");
    el.style.setProperty("--i", Math.min([...el.parentElement.children].indexOf(el), 5));
  });

  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("fx-in");
        seen.unobserve(entry.target);
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  [...rise, ...$$(".years, .gantt")].forEach((el) => seen.observe(el));

  // 병원 사례: 넓은 화면에서는 큰 화면을 붙잡아 두고, 읽는 글에 맞춰 바꾼다.
  const sites = document.querySelector(".sites");
  const list = $$(".site", sites);
  const stage = document.createElement("div");
  stage.className = "fx-stage";
  stage.setAttribute("aria-hidden", "true");
  const screens = list.map((site) => {
    const screen = stage.appendChild(site.querySelector(".shots").cloneNode(true));
    $$("img", screen).forEach((img) => (img.alt = ""));
    return screen;
  });
  sites.prepend(stage);
  const pick = (index) => {
    screens.forEach((screen, i) => screen.classList.toggle("fx-on", i === index));
    list.forEach((site, i) => site.classList.toggle("fx-on", i === index));
  };
  pick(0);
  const reading = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && pick(list.indexOf(entry.target))),
    { rootMargin: "-50% 0px -50% 0px" }
  );
  list.forEach((site) => reading.observe(site));

  // 스크롤 위치를 따라 움직이는 값. --p는 화면 조각이 맞춰진 정도(0~1)다.
  const shots = $$(".lead-work .shots, .site .shots, .wide>img");
  const hero = document.querySelector(".hero");
  let queued = false;
  const update = () => {
    queued = false;
    const height = innerHeight;
    const max = root.scrollHeight - height;
    bar.style.scale = `${max > 0 ? scrollY / max : 0} 1`;
    hero.style.setProperty("--y", Math.min(scrollY, hero.offsetHeight));
    shots.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      el.style.setProperty("--p", clamp((height - top) / (height * 0.65)).toFixed(3));
    });
  };
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  update();

  // 숫자는 처음 보일 때 한 번 올라간다.
  const count = new IntersectionObserver((entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      count.unobserve(entry.target);
      const el = entry.target;
      const text = el.textContent;
      const found = text.match(/[\d,]+/);
      const end = Number(found[0].replace(/,/g, ""));
      const start = performance.now();
      const step = (now) => {
        const t = clamp((now - start) / 1200);
        const value = Math.round(end * (1 - (1 - t) ** 3)).toLocaleString("ko-KR");
        el.textContent = t < 1 ? text.replace(found[0], value) : text;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    })
  );
  $$(".dark h2, .facts b, .num").forEach((el) => count.observe(el));
})();
