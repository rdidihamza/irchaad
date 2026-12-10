const navigation = document.querySelector("#navigation");
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
});
document.querySelector("#whatsapp-button").addEventListener("click", () => { window.location.href = "https://wa.me/212708991984"; });
document.querySelectorAll("[data-legal]").forEach(button => button.addEventListener("click", () => { window.location.href = "../index.html#contact"; }));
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
      link.href = new URL(lastIrchaadSource.url, new URL("../", window.location.href));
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

document.querySelectorAll(".search-toggle, .language-toggle").forEach(button => {
 button.addEventListener("click", () => { window.location.href = "../index.html"; });
});
