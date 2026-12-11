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
  {
    "slug": "italy",
    "country": "إيطاليا",
    "city": "روما وبولونيا وميلانو",
    "image": "rome.jpg"
  },
  {
    "slug": "spain",
    "country": "إسبانيا",
    "city": "مدريد وبرشلونة وفالنسيا",
    "image": "barcelona.jpg"
  },
  {
    "slug": "romania",
    "country": "رومانيا",
    "city": "بوخارست وكلوج نابوكا وياش",
    "image": "bucharest.jpg"
  },
  {
    "slug": "china",
    "country": "الصين",
    "city": "بكين وشنغهاي وهانغتشو",
    "image": "beijing.jpg"
  },
  {
    "slug": "hungary",
    "country": "المجر",
    "city": "بودابست وديبريسين وسيغيد",
    "image": "budapest.jpg"
  },
  {
    "slug": "germany",
    "country": "ألمانيا",
    "city": "برلين وميونخ وهامبورغ",
    "image": "berlin.jpg"
  }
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

document.querySelector("#destination-grid").innerHTML = destinations.map(({ slug, country, image }) => `
  <a class="destination-card" id="destination-${slug}" href="pages/${slug}.html" data-reveal aria-label="دليل الدراسة في ${country}">
    <img src="assets/destinations/${image}" alt="معالم من ${country}" loading="lazy">
    <span><strong>${country}</strong><small>اكتشف الوجهة</small></span>
  </a>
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
  window.location.href = "pages/" + destinations[index].slug + ".html?lang=" + (window.irchaadLanguage || "ar");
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
  if (!form.reportValidity()) return;
  const { country, level } = form.elements;
  const phone = ["إيطاليا", "إسبانيا"].includes(country.value)
    ? "212786612730"
    : "212708991984";
  const message = [
    window.irchaadLanguage === "en" ? "Hello Irchaad, I would like a study consultation." : "مرحبًا إرشاد، أرغب في الحصول على استشارة دراسية.",
    (window.irchaadLanguage === "en" ? "Destination: " : "الوجهة: ") + country.selectedOptions[0].textContent,
    (window.irchaadLanguage === "en" ? "Study level: " : "المستوى الدراسي: ") + level.selectedOptions[0].textContent
  ].join("\n");
  window.location.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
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

document.querySelector("#whatsapp-button").addEventListener("click", () => {
  window.location.href = "https://wa.me/212708991984";
});

const chatToggle = document.querySelector("#chat-toggle");
const chatPanel = document.querySelector("#irchaad-chat-panel");
const chatInvitation = document.querySelector("#chat-invitation");
const chatQuestion = document.querySelector("#chat-question");
const chatMessages = document.querySelector("#chat-messages");
let chatUsed = false;

function setChatOpen(open) {
  chatUsed = true;
  chatPanel.hidden = !open;
  chatInvitation.hidden = true;
  chatToggle.setAttribute("aria-expanded", String(open));
  if (open) chatQuestion.focus();
  else chatToggle.focus();
}
chatToggle.addEventListener("click", () => setChatOpen(chatPanel.hidden));
document.querySelector("#chat-close").addEventListener("click", () => setChatOpen(false));
document.querySelector("#chat-invite-open").addEventListener("click", () => setChatOpen(true));
document.querySelector("#chat-invite-close").addEventListener("click", () => {
  chatUsed = true;
  chatInvitation.hidden = true;
});
setTimeout(() => { if (!chatUsed) chatInvitation.hidden = false; }, 5000);
chatPanel.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setChatOpen(false);
});

function getWebsiteFallbackAnswer(question) {
  const text = question.toLowerCase().normalize("NFKC").replace(/[أإآ]/g, "ا").replace(/[ًٌٍَُِّْ]/g, "");
  if (/سعر|تكلف|رسوم|ميزاني|cost|price|budget|fee/.test(text))
    return "تختلف تكلفة الدراسة حسب الدولة والجامعة والتخصص والمدينة. احسب الرسوم الدراسية والسكن والمعيشة والتأمين والسفر. ما الدولة والمستوى الدراسي اللذان تريدهما؟ للحصول على مبالغ دقيقة، راجع رسوم البرنامج على موقع الجامعة.";
  if (/تاشير|فيزا|visa/.test(text))
    return "تختلف متطلبات تأشيرة الدراسة حسب الدولة وجنسيتك. راجع قائمة الوثائق والمواعيد على الموقع الرسمي للقنصلية المختصة. يمكن لإرشاد مساعدتك في تنظيم الملف، ويصدر القرار عن الجهة القنصلية.";
  if (/منح|تمويل|scholarship|fund/.test(text))
    return "تختلف المنح وشروطها ومواعيدها حسب الجامعة والبرنامج. ابحث في صفحة المنح الرسمية للجامعة وتحقق من الأهلية والوثائق المطلوبة. ما وجهتك ومستواك الدراسي؟";
  if (/وثائق|مستند|قبول|تقديم|document|admission|apply/.test(text))
    return "قد يتطلب ملف القبول جواز سفر وشهادة دراسية وكشوف النقط وإثبات اللغة، مع ترجمة الوثائق عند الحاجة. وقد يطلب البرنامج مستندات إضافية. راجع صفحة البرنامج الرسمية وحدد الدولة والمستوى في مخطّط الدراسة.";
  if (/سكن|housing|accommodation/.test(text))
    return "يمكنك مقارنة السكن الجامعي والسكن الخاص حسب المدينة والميزانية والمسافة من الجامعة. تحقق من شروط الحجز والعقد قبل الدفع. ما المدينة التي ترغب في الدراسة فيها؟";
  if (/صين|china/.test(text))
    return "للدراسة في الصين، ابدأ بتحديد التخصص ولغة التدريس والجامعة. راجع شروط القبول والرسوم والمواعيد على موقع الجامعة، ثم متطلبات التأشيرة لدى القنصلية. يمكنك اختيار الصين في مخطّط الدراسة.";
  if (/ايطاليا|italy|italia/.test(text))
    return "للدراسة في إيطاليا، حدد التخصص ولغة التدريس ثم راجع شروط البرنامج ومواعيد التقديم. تتوفر روابط القبول الرسمية في دليل الطالب. اختر إيطاليا في مخطّط الدراسة لبدء تنظيم خطواتك.";
  if (/اسبانيا|spain|espa/.test(text))
    return "للدراسة في إسبانيا، قارن البرامج ولغة التدريس وراجع شروط قبول شهادتك لدى الجامعة. تتوفر روابط رسمية في دليل الطالب. اختر إسبانيا في مخطّط الدراسة.";
  if (/رومانيا|romania/.test(text))
    return "للدراسة في رومانيا، حدد البرنامج ولغة التدريس وراجع متطلبات الشهادة والوثائق والمواعيد لدى الجامعة. يمكنك فتح دليل القبول واختيار رومانيا في مخطّط الدراسة.";
  if (/دول|وجه|countr|destination/.test(text))
    return "يتيح مخطّط الدراسة اختيار إيطاليا وإسبانيا ورومانيا والصين والمجر وألمانيا. ما الوجهة والتخصص والمستوى الدراسي الذي يهمك؟";
  if (/مرحبا|سلام|اهلا|hello|hi\b/.test(text))
    return "مرحبًا! أنا مساعد إرشاد الآلي. اسألني عن الوجهات أو وثائق القبول أو التأشيرة أو السكن أو تكاليف الدراسة.";
  if (/تواصل|واتساب|whatsapp|contact|هاتف/.test(text))
    return "يمكنك التواصل معنا عبر زر واتساب أسفل الصفحة. أرسل مخطّط الدراسة لتوجيه طلبك إلى الفريق المختص حسب وجهتك.";
  return "أستطيع تقديم معلومات عامة عن الوجهات ووثائق القبول والتكاليف والمنح والتأشيرة والسكن. اذكر موضوع سؤالك والدولة التي تهمك. تحتاج التفاصيل الخاصة ببرنامج معين إلى مراجعة موقع الجامعة الرسمي.";
}
function sendChatQuestion(question) {
  const message = question.trim();
  if (!message) return;
  for (const [content, isUser] of [[message, true], [getIrchaadAnswer(message), false]]) {
    const bubble = document.createElement("p");
    bubble.className = isUser ? "chat-message chat-message-user" : "chat-message";
    bubble.textContent = content;
    if (!isUser && lastIrchaadSource && lastIrchaadSource.url) {
      const link = document.createElement("a");
      link.href = new URL(lastIrchaadSource.url, new URL("./", window.location.href));
      link.textContent = lastIrchaadSource.source;
      link.className = "chat-source";
      link.target = "_blank";
      link.rel = "noopener";
      bubble.append(document.createElement("br"), link);
    }
    chatMessages.append(bubble);
  }
  chatQuestion.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
document.querySelector("#chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  sendChatQuestion(chatQuestion.value);
});
document.querySelectorAll(".chat-suggestions button").forEach((button) => {
  button.addEventListener("click", () => sendChatQuestion(button.textContent));
});

const requestedDestination = new URLSearchParams(window.location.search).get("country");
const selectedDestination = destinations.find(entry => entry.slug === requestedDestination);
if (selectedDestination) form.elements.country.value = selectedDestination.country;


const resultsWindow = document.querySelector("#results-window");
const resultSlides = [...resultsWindow.querySelectorAll('.results-group li')];
let centerResult = 0;
let resultsPaused = false;

function positionResults() {
  const count = resultSlides.length;
  const half = Math.floor(count / 2);
  resultSlides.forEach((slide, index) => {
    const slot = (index - centerResult + count + half) % count - half;
    const distance = Math.abs(slot);
    slide.style.setProperty('--slot', Math.max(-3, Math.min(3, slot)));
    slide.style.setProperty('--tilt', -Math.sign(slot) * 12 + 'deg');
    slide.style.setProperty('--scale', [1, .87, .76][distance] ?? .7);
    slide.style.setProperty('--opacity', [1, .84, .60][distance] ?? 0);
    slide.style.setProperty('--layer', Math.max(0, 3 - distance));
  });
}
positionResults();
resultsWindow.classList.add('is-ready');
setInterval(() => {
  if (resultsPaused || reducedMotion.matches || document.hidden) return;
  centerResult = (centerResult + 1) % resultSlides.length;
  positionResults();
}, 2000);
document.querySelector('#results-pause').addEventListener('click', (event) => {
  resultsPaused = !resultsPaused;
  event.currentTarget.setAttribute('aria-pressed', String(resultsPaused));
  event.currentTarget.textContent = resultsPaused ? 'استئناف الحركة' : 'إيقاف الحركة مؤقتًا';
});

const storyCards = [...document.querySelectorAll(".story-card")];
let currentStory = 1;
function showStory(index) {
  const count = storyCards.length;
  currentStory = ((index % count) + count) % count;
  document.querySelector("#story-prev").disabled = false;
  document.querySelector("#story-next").disabled = false;
  storyCards.forEach((card, i) => {
    let offset = (i - currentStory + count) % count;
    if (offset > Math.floor(count / 2)) offset -= count;
    card.classList.remove("is-center", "is-before", "is-after");
    card.classList.add(offset === 0 ? "is-center" : offset > 0 ? "is-after" : "is-before");
    card.style.setProperty("--story-x", (offset * 235) + "px");
    card.style.setProperty("--story-mobile-x", (offset * 165) + "px");
    card.style.setProperty("--story-scale", offset === 0 ? "1" : Math.abs(offset) === 1 ? ".88" : ".76");
    card.style.zIndex = String(count - Math.abs(offset));
    card.style.visibility = "visible";
  });
}
document.querySelector("#story-prev").addEventListener("click", () => showStory(currentStory - 1));
document.querySelector("#story-next").addEventListener("click", () => showStory(currentStory + 1));
const storyPlayer = document.querySelector("#story-player");
const storyVideo = document.querySelector("#story-video");
storyCards.forEach((card, index) => card.addEventListener("click", () => {
  storyVideo.src = card.dataset.video;
  storyVideo.poster = card.querySelector("img").getAttribute("src");
  storyPlayer.setAttribute("aria-label", card.dataset.title);
  storyPlayer.showModal();
  storyVideo.play().catch(() => {});
}));
document.querySelector("#story-player-close").addEventListener("click", () => storyPlayer.close());
storyPlayer.addEventListener("close", () => {
  storyVideo.pause();
  storyVideo.removeAttribute("src");
  storyVideo.load();
});
showStory(currentStory);

function getIrchaadAnswer(question) {
 if (/germany|german|deutsch|ausbildung|المانيا|ألمانيا|اوسبيلد|أوسبيلد|اوسبيلون|اوسبيلدون/i.test(question)) {
  lastIrchaadSource = {source: window.irchaadLanguage === "en" ? "Germany guide" : "دليل ألمانيا", url:"pages/germany.html"};
  return window.irchaadLanguage === "en"
   ? "Irchaad supports Germany routes for Ausbildung, university study and job applications. We help compare options, organise documents, prepare CVs and applications and get ready for interviews. Requirements depend on the route and receiving institution. Which route interests you, and what is your qualification and language level?"
   : "تواكبك إرشاد في مسارات ألمانيا: التكوين المهني Ausbildung، الدراسة الجامعية، والمساعدة في البحث عن عمل. نساعدك على مقارنة الخيارات وتنظيم الوثائق وتجهيز السيرة الذاتية وطلبات الترشح والاستعداد للمقابلات. تختلف الشروط حسب المسار والجهة المستقبلة. ما المسار الذي يهمك، وما شهادتك ومستواك اللغوي؟";
 }

 if (window.irchaadLanguage === "en") {
   lastIrchaadSource = null;
   return getEnglishIrchaadAnswer(question);
 }
 const otherCountry = /اسبانيا|إسبانيا|المجر|رومانيا|الصين|spain|hungary|romania|china/i.test(question);
 const found = lookupIrchaadKnowledge(question);
 if (found && (!otherCountry || !found.number)) {
   lastIrchaadSource = found;
   return found.answer;
 }
 lastIrchaadSource = null;
 if (otherCountry) return getWebsiteFallbackAnswer(question);
 if (/مرحبا|سلام|اهلا|hello|^hi$/i.test(question)) return getWebsiteFallbackAnswer(question);
 return "يمكنني البحث في دليل إرشاد عن القبول واللغة والمنح والتأشيرة والضمان المالي والرسوم والحياة في إيطاليا، وفي صفحات وجهاتنا الأخرى. اذكر الدولة وموضوعًا محددًا في كل سؤال حتى أجد إجابة مناسبة. للتقييم الشخصي، تواصل مع فريق إرشاد عبر واتساب.";
}

let lastIrchaadSource = null;


// Offer Germany-specific routes while retaining the existing study levels elsewhere.
const defaultLevelOptions = [...form.elements.level.options].map(option => ({
 value: option.value, text: option.textContent, disabled: option.disabled
}));
function syncGermanyRoutes() {
 const level = form.elements.level;
 const previous = level.value;
 const germanRoutes = [
  {value:"",text:"اختر المسار",disabled:true},
  {value:"التكوين المهني — Ausbildung",text:"التكوين المهني — Ausbildung"},
  {value:"البكالوريوس",text:"البكالوريوس"},
  {value:"الماجستير",text:"الماجستير"},
  {value:"برنامج لغة",text:"برنامج لغة"},
  {value:"المساعدة في البحث عن عمل",text:"المساعدة في البحث عن عمل"}
 ];
 const options = form.elements.country.value === "ألمانيا" ? germanRoutes : defaultLevelOptions;
 level.replaceChildren(...options.map(item => {
  const option = document.createElement("option");
  option.value=item.value; option.textContent=item.text; option.disabled=Boolean(item.disabled);
  return option;
 }));
 level.value=options.some(item=>item.value===previous) ? previous : "";
}
form.elements.country.addEventListener("change", syncGermanyRoutes);
syncGermanyRoutes();
