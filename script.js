"use strict";

const services = [
  {
    title: "القبولات الجامعية", image: "process-campus.jpg",
    summary: "ترشيح التخصصات والجامعات ومراجعة متطلبات القبول والمستندات اللازمة للتقديم.",
    detail: "ابدأ بقائمة قصيرة من البرامج التي تناسب أهدافك. راجع شروط اللغة والمؤهلات الدراسية والمستندات المطلوبة لكل برنامج قبل تقديم الطلب."
  },
  {
    title: "المنح والتمويل الدراسي", image: "editorial/library.jpg",
    summary: "قارن تكلفة الدراسة وتعرّف على خيارات المنح والخصومات المتاحة لدى المؤسسات التعليمية.",
    detail: "ابحث عن المنح حسب التخصص والجامعة، وقارن شروط الأهلية ومواعيد التقديم. ضع ميزانية تشمل الرسوم والسكن والمعيشة والسفر."
  },
  {
    title: "دعم تأشيرة الدراسة",
    summary: "رتّب مستندات التأشيرة وجهّز ما تحتاج إليه قبل موعد التقديم.",
    detail: "بعد الحصول على عرض القبول، راجع قائمة المستندات والإجراءات المنشورة للوجهة التي اخترتها وجهّز نسخًا من الوثائق التي ستحتاج إليها."
  },
  {
    title: "اللغة الإنجليزية والتحضير للاختبارات",
    summary: "اكتشف برامج اللغة والمسارات التحضيرية الملائمة لمستواك وشروط الجامعة.",
    detail: "تحقق من اختبارات اللغة التي تقبلها الجامعة والنتيجة المطلوبة، واترك وقتًا كافيًا للتحضير وإعادة الاختبار إذا احتجت إليه."
  },
  {
    title: "السكن الطلابي",
    summary: "قارن السكن الجامعي والخاص قبل السفر لتختار الخيار المناسب لميزانيتك.",
    detail: "قارن بين خيارات السكن بحسب موقعها وتكلفتها ومدة العقد وقربها من المواصلات والجامعة. تحقق من شروط الوديعة والإلغاء قبل الحجز."
  },
  {
    title: "ما قبل السفر والوصول",
    summary: "جهّز ما تحتاج إليه قبل السفر وخطّط لأيامك الأولى في المدينة الجامعية.",
    detail: "رتّب موعد الوصول والسكن والنقل من المطار. احتفظ بنسخ من وثائقك وتحقّق من خطوات التسجيل والاستقبال لدى جامعتك."
  }
];

const destinations = [
  { slug: "italy", country: "إيطاليا", city: "روما", image: "rome.jpg" },
  { slug: "hungary", country: "المجر", city: "بودابست", image: "budapest.jpg" },
  { slug: "ireland", country: "أيرلندا", city: "دبلن", image: "dublin.jpg" },
  { slug: "lithuania", country: "ليتوانيا", city: "فيلنيوس", image: "vilnius.jpg" },
  { slug: "romania", country: "رومانيا", city: "بوخارست", image: "bucharest.jpg" },
  { slug: "spain", country: "إسبانيا", city: "برشلونة", image: "barcelona.jpg" },
  { slug: "malta", country: "مالطا", city: "فاليتا", image: "valletta.jpg" }
];

const admissionLinks = new Map(
  [...document.querySelectorAll("[data-admission-country]")].map((link) => [link.dataset.admissionCountry, link.href])
);

document.querySelector("#service-grid").innerHTML = services.map(({ title, image, summary }, index) => `
  <article id="service-${index + 1}" class="service-card${image ? " service-card-photo" : ""}" data-reveal>
    ${image ? `<img src="assets/${image}" alt="" loading="lazy" decoding="async">` : ""}
    <h3>${title}</h3>
    <p>${summary}</p>
    <button type="button" class="service-details" data-service="${index}" aria-label="اعرف المزيد عن ${title}">
      اعرف المزيد <span aria-hidden="true">←</span>
    </button>
  </article>
`).join("");

document.querySelector("#destination-grid").innerHTML = destinations.map(({ slug, country, image }, index) => `
  <button type="button" class="destination-card" id="destination-${slug}" data-destination="${index}" data-reveal aria-label="استكشف الدراسة في ${country}">
    <img src="assets/destinations/${image}" alt="" loading="lazy">
    <span><strong>${country}</strong><small>دليل القبول ←</small></span>
  </button>
`).join("");

const navigation = document.querySelector("#navigation");
const menuToggle = document.querySelector(".menu-toggle");
const dialog = document.querySelector("#detail-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const form = document.querySelector("#study-form");


function openDialog(title, content) {
  dialogTitle.textContent = title;
  dialogContent.innerHTML = content;
  if (!dialog.open) dialog.showModal();
}

function showDestination(index) {
  const { country, city, image } = destinations[index];
  openDialog(`الدراسة في ${country}`, `
    <img src="assets/destinations/${image}" alt="${city}">
    <p>ابدأ بحثك عن البرامج الجامعية في ${city}. قارن التخصصات ولغة التدريس وشروط القبول قبل إعداد قائمة اختياراتك.</p>
    <p><a class="admission-link" href="${admissionLinks.get(country)}">افتح صفحة القبول الرسمية ↗</a></p>
    <a class="button button-teal" data-select-country="${country}" href="#study-form">اختر ${country} في مخطّط الدراسة</a>
  `);
}

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
}

function syncNavigation() {
  const id = window.location.hash.slice(1) || "home";
  const sectionId = document.getElementById(id)?.closest("section[id]")?.id;
  navigation.querySelectorAll("a[href^='#']").forEach((link) => {
    const current = link.hash === `#${sectionId}`;
    link.classList.toggle("current", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("hashchange", syncNavigation);
syncNavigation();

menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
const compactNavigation = window.matchMedia("(max-width: 1180px)");
compactNavigation.addEventListener("change", () => setMenu(false));
document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") === "true" &&
      !menuToggle.contains(event.target) && !navigation.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
  const anchor = event.target.closest("a[href^='#']");
  if (anchor) {
    if (anchor.dataset.selectCountry) form.elements.country.value = anchor.dataset.selectCountry;
    dialog.close();
  }
});

const searchLinks = [
  ["الصفحة الرئيسية", "home"], ["مخطّط الدراسة", "apply"], ["الخدمات", "services"],
  ["الوجهات", "destinations"], ["دليل القبول", "admissions"],
  ["الجامعات", "universities"], ["أدلة الطلاب", "reviews"], ["الاستشارات الدراسية", "event"],
  ...services.map(({ title }, index) => [title, `service-${index + 1}`]),
  ...destinations.map(({ slug, country }) => [country, `destination-${slug}`])
];

document.querySelector("[data-search]").addEventListener("click", () => {
  openDialog("البحث", `
    <label for="page-search">ابحث في أقسام الصفحة</label><input id="page-search" type="search" placeholder="ابحث عن وجهة أو خدمة">
    <ul id="search-links">${searchLinks.map(([label, id]) =>
      `<li><a href="#${id}">${label}</a></li>`
    ).join("")}</ul>
    <p id="empty-search" role="status" hidden>لا توجد نتائج.</p>
  `);
  const input = dialogContent.querySelector("input");
  const links = [...dialogContent.querySelectorAll("li")];
  const empty = dialogContent.querySelector("#empty-search");
  input.addEventListener("input", () => {
    const query = input.value.trim().replace(/[أإآ]/g, "ا");
    links.forEach((link) => {
      link.hidden = !link.textContent.replace(/[أإآ]/g, "ا").includes(query);
    });
    empty.hidden = links.some((link) => !link.hidden);
  });
  input.focus();
});

document.querySelector("[data-english]").addEventListener("click", () => {
  openDialog("Study abroad with Irchaad", `
    <div lang="en" dir="ltr"><p>Compare European study destinations and learn how to prepare for admission, visas, accommodation and travel.</p>
    <a class="button button-teal" href="#apply">Explore your study options</a></div>
  `);
  dialogTitle.setAttribute("lang", "en");
  dialogTitle.dir = "ltr";
});
dialog.addEventListener("close", () => {
  dialogTitle.removeAttribute("lang");
  dialogTitle.removeAttribute("dir");
});

document.querySelector("#service-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-service]");
  if (!button) return;
  const { title, detail } = services[Number(button.dataset.service)];
  openDialog(title, `<p>${detail}</p><a class="button button-teal" href="#apply">اعرف خياراتك</a>`);
});

document.querySelector("#destination-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-destination]");
  if (button) showDestination(Number(button.dataset.destination));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const { country, level } = form.elements;
  const destination = destinations.find((entry) => entry.country === country.value);
  const nextSteps = {
    "البرنامج التأسيسي / المسار التحضيري": "تحقّق من شروط الالتحاق بالمسار التحضيري والبرامج التي يمكنك متابعتها بعده.",
    "البكالوريوس": "راجع متطلبات شهادة الثانوية، ولغة التدريس، والوثائق المطلوبة للبرنامج.",
    "الماجستير": "راجع التخصصات المقبولة والوثائق الخاصة بشهادة البكالوريوس وشروط اللغة.",
    "برنامج لغة": "تحقّق من مستوى اللغة المطلوب ومدّة الدراسة لدى المؤسسة التي تختارها."
  };
  openDialog("ملخص خطتك الدراسية", `
    <p id="study-summary"></p>
    <p id="study-next-step"></p>
    <div class="actions">
      <a class="button button-teal" href="${destination ? `#admission-${destination.slug}` : "#admissions"}">اطّلع على دليل القبول</a>
      <a class="button button-teal" href="#process">راجع خطوات التقديم</a>
    </div>
  `);
  dialogContent.querySelector("#study-summary").textContent = `الوجهة: ${country.value} · المستوى: ${level.value}`;
  dialogContent.querySelector("#study-next-step").textContent = nextSteps[level.value] ?? "";
});
form.querySelector('button[type="submit"]').disabled = false;

const legal = {
  terms: ["شروط الاستخدام", "تقدّم الصفحة معلومات عامة لمساعدتك على التخطيط. تعتمد شروط القبول والرسوم والمواعيد النهائية على الجامعة والبرنامج."],
  privacy: ["سياسة الخصوصية", "يعرض مخطّط الدراسة ملخصًا للوجهة والمستوى اللذين تختارهما. تُعالج الاختيارات في متصفحك دون جمع اسمك أو رقم هاتفك."]
};

document.querySelectorAll("[data-legal]").forEach((button) => {
  button.addEventListener("click", () => {
    const [title, copy] = legal[button.dataset.legal];
    openDialog(title, `<p>${copy}</p>`);
  });
});

const logos = document.querySelector("#university-logos");
const logosToggle = document.querySelector(".logos-toggle");

logos.querySelectorAll(".logo-group").forEach((group) => {
  const repeat = group.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  group.after(repeat);
});
logos.classList.add("is-animated");
logosToggle.hidden = false;

logosToggle.addEventListener("click", () => {
  const paused = logos.classList.toggle("is-paused");
  logosToggle.setAttribute("aria-pressed", String(paused));
});

const heroVideo = document.querySelector("#hero-video");
const heroVideoToggle = document.querySelector(".hero-video-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, intersectionRatio, target }) => {
      if (!isIntersecting) target.classList.remove("is-revealed");
      else if (intersectionRatio >= 0.18) target.classList.add("is-revealed");
    });
  }, { rootMargin: "36px 0px", threshold: [0, 0.18] });
  document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
}

function playHeroVideo() {
  if (!heroVideo.hasAttribute("src")) heroVideo.src = heroVideo.dataset.src;
  heroVideo.playbackRate = 0.75;
  // A browser can block autoplay even when the video is silent.
  heroVideo.play().catch(() => {});
}

function syncHeroMotion() {
  if (reducedMotion.matches) {
    heroVideo.pause();
    heroVideo.classList.remove("is-visible");
    heroVideoToggle.hidden = true;
    return;
  }
  heroVideoToggle.hidden = false;
  if (!navigator.connection?.saveData) playHeroVideo();
}

heroVideo.addEventListener("playing", () => {
  heroVideo.classList.add("is-visible");
  heroVideoToggle.setAttribute("aria-pressed", "false");
});
heroVideo.addEventListener("pause", () => heroVideoToggle.setAttribute("aria-pressed", "true"));
heroVideo.addEventListener("error", () => {
  heroVideo.classList.remove("is-visible");
  heroVideoToggle.hidden = true;
});
heroVideoToggle.addEventListener("click", () => {
  if (heroVideo.paused) playHeroVideo();
  else heroVideo.pause();
});
reducedMotion.addEventListener("change", syncHeroMotion);
syncHeroMotion();
