
(() => {
 const params = new URLSearchParams(location.search);
 const lang = params.get("lang") === "en" ? "en" : "ar";
 window.irchaadLanguage = lang;
 document.documentElement.lang = lang;
 document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
 const englishMain = document.querySelector(".english-destination");
 if(englishMain) {
   document.querySelector("main:not(.english-destination)").hidden = lang === "en";
   englishMain.hidden = lang !== "en";
 }
 if(lang === "en") document.title = englishMain ? englishMain.querySelector("h1").textContent + " | Irchaad" : "Irchaad | Study abroad";
 if(lang === "en") {
   const description=document.querySelector('meta[name="description"]');
   if(description) description.content=englishMain ? englishMain.querySelector("p").textContent : "Plan your studies abroad with Irchaad. Explore Italy, Spain, Romania, China and Hungary, admission guidance, scholarships and student support.";
 }
 const dict = window.irchaadEnglish;
 function translate(text) {
   const trimmed = text.trim();
   if (dict[trimmed]) return text.replace(trimmed, dict[trimmed]);
   if (trimmed.startsWith("– ")) return "– " + (dict[trimmed.slice(2)] || trimmed.slice(2));
   return text;
 }
 function process(node) {
   if (node.nodeType === Node.TEXT_NODE) {
     if (!["SCRIPT","STYLE"].includes(node.parentElement?.tagName)) {
       const result = translate(node.textContent);
       if (result !== node.textContent) node.textContent = result;
     }
     return;
   }
   if (node.nodeType !== Node.ELEMENT_NODE) return;
   for (const attr of ["title","aria-label","placeholder","alt"]) {
     if (node.hasAttribute(attr)) {
       const value = node.getAttribute(attr);
       const result = translate(value);
       if(result !== value) node.setAttribute(attr,result);
     }
   }
   if (node.tagName === "A") {
     const href = node.getAttribute("href");
     if(href && !href.startsWith("#") && !/^(https?:|mailto:|tel:)/.test(href)) {
       const url = new URL(href,location.href);
       if((url.pathname === "/" || /^\/pages\/[^/.]+$/.test(url.pathname))) { url.searchParams.set("lang","en"); node.setAttribute("href",url.pathname+url.search+url.hash); }
     }
   }
   for (const child of [...node.childNodes]) process(child);
 }
 const switcher = document.querySelector("[data-english]");
 switcher.textContent = lang === "en" ? "العربية" : "English";
 switcher.setAttribute("aria-label",lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية");
 switcher.addEventListener("click",event => {
   event.stopImmediatePropagation();
   const url = new URL(location.href);
   url.searchParams.set("lang",lang === "en" ? "ar" : "en");
   location.href=url.href;
 },true);
 if(lang === "en") {
   document.querySelectorAll("option").forEach(option => {
     if(!option.hasAttribute("value")) option.value = option.textContent.trim();
   });
   process(document.body);
   // Preserve Arabic option values for WhatsApp destination routing.
   document.querySelectorAll("option").forEach(option => {
     const arabic = Object.keys(dict).find(key => dict[key] === option.textContent.trim());
     if(arabic && !option.hasAttribute("value")) option.value=arabic;
   });
   new MutationObserver(records => {
     for(const record of records) {
       if(record.type === "characterData") process(record.target);
       for(const node of record.addedNodes) process(node);
     }
   }).observe(document.body,{childList:true,subtree:true,characterData:true});
 }
})();
