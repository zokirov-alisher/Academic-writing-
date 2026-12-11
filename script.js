const $ = (id) => document.getElementById(id);
const editor = $("editor");
const issuesBox = $("issues");
const paraphraseOutput = $("paraphraseOutput");
const translations = {
  uz: {
    brandCaption:"Akademik yozuv yordamchisi",workspace:"Ish maydoni",language:"Til",guideLink:"Qo‘llanma",
    eyebrow:"ACADEMIC WRITING STUDIO",headline:'Fikringizni aniq yozing.<br><em>Matningizni mukammallashtiring.</em>',
    subhead:"Matnni bir joyda yozing, tahlil qiling va akademik uslubga moslang.",noteTitle:"Yozish maydoni",noteText:"Tartibli. Sodda. Bir oynada.",
    yourText:"YOUR DOCUMENT",editorTitle:"Matn muharriri",autosave:"Tahrirlash maydoni",document:"Yangi hujjat",sample:"Namuna",
    editorPlaceholder:"Matningizni shu yerga yozing yoki joylashtiring...",localOnly:"Matn brauzeringizda qoladi",
    hint:"Yaxshi matn — aniq fikr va ishonchli dalildan boshlanadi.",analyze:"Matnni tahlil qilish",writingAssistant:"WRITING ASSISTANT",
    resultsTitle:"Tahlil natijalari",waiting:"Kutilmoqda",tabReview:"Xatolar va tavsiyalar",tabParaphrase:"Parafraz",
    emptyTitle:"Matningizni tahlil qilishga tayyormiz",emptyText:"Chap tomonga matn kiriting va “Matnni tahlil qilish” tugmasini bosing. Tavsiyalar shu yerda chiqadi.",
    paraTitle:"Akademik parafraz",paraDesc:"Matnning mazmunini saqlagan holda boshqacha ifodalash.",paraPlaceholder:"Parafraz natijasi shu yerda ko‘rinadi.",
    paraDisclaimer:"Natijani ishlatishdan oldin mazmunini tekshiring.",copy:"Nusxalash",makeParaphrase:"Parafraz yaratish",
    footNote:"Avtomatik tavsiyalar matnni yaxshilashga yordam beradi, lekin ekspert tekshiruvining o‘rnini bosmaydi.",
    guideKicker:"QUICK WRITING GUIDE",guideTitle:"Akademik yozuv <em>qoidalari</em>",guideSub:"Yaxshi ilmiy matn uchun to‘rtta asosiy tamoyil.",
    g1Title:"Rasmiy uslub",g1Text:"So‘zlashuv iboralari o‘rniga aniq, xolis va adabiy ifodalarni tanlang.",g1Bad:"zo‘r",g1Good:"samarali",
    g2Title:"Aniq fikr",g2Text:"Har bir xatboshida bitta asosiy g‘oyani dalil bilan yoritib bering.",g2Bad:"Fikr",g2Good:"Dalil",
    g3Title:"Ishonchli manba",g3Text:"Boshqa muallif fikridan foydalansangiz, manbani to‘g‘ri ko‘rsating.",g3Bad:"Iqtibos",g3Good:"Manba",
    g4Title:"Qayta tahrirlash",g4Text:"Imlo, tinish belgilari va fikrlar izchilligini qayta tekshiring.",g4Bad:"Yozish",g4Good:"Tahrirlash",
    footerText:"Akademik yozuvni o‘rganish uchun ishlab chiqilgan",words:"so‘z",chars:"belgi",emptyInput:"Avval matn yozing yoki joylashtiring.",
    done:"Tahlil yakunlandi",issuesFound:"ta tavsiya topildi",noIssues:"Oddiy qoidalar bo‘yicha aniq kamchilik topilmadi. Mazmun va dalillarni ham tekshiring.",
    issueStyle:"Akademik uslub",issueWord:"So‘z tanlash",issuePunct:"Tinish belgisi",issueFormat:"Formatlash",issueLength:"Matn hajmi",
    replace:"Tavsiya",addPeriod:"Gap oxiriga nuqta qo‘ying",shortText:"Fikrni izoh, misol yoki ishonchli manba bilan kengaytiring",
    repeated:"Ortiqcha bo‘sh joylar mavjud.",noSpace:"So‘zlar orasida bitta bo‘sh joy qoldiring.",
    personal:"“Menimcha” shaxsiy fikrni bildiradi. Akademik matnda dalilga tayangan ifoda ma’qul.",
    veryGood:"“Juda yaxshi” umumiy ifoda. Aniqroq va mazmunga mos sifat tanlang.",
    slang:"So‘zlashuvga xos ibora. Rasmiyroq muqobilini ishlating.",
    vague:"Bu so‘z juda umumiy bo‘lishi mumkin. Imkon bo‘lsa, miqdor yoki aniq tavsif kiriting.",
    needText:"Parafraz uchun avval matn kiriting.",paraReady:"Parafraz varianti tayyor. Mazmuni va grammatikasini tekshiring.",
    copied:"Matn nusxalandi.",copyFail:"Nusxalash amalga oshmadi.",sampleLoaded:"Namuna matn kiritildi.",
    paraLimit:"Bu demo parafraz vositasi so‘zlarni cheklangan qoidalar asosida almashtiradi. To‘liq AI parafraz uchun server va AI API kerak."
  },
  en: {
    brandCaption:"Academic writing assistant",workspace:"Workspace",language:"Language",guideLink:"Writing guide",
    eyebrow:"ACADEMIC WRITING STUDIO",headline:'Express your ideas clearly.<br><em>Refine your writing.</em>',
    subhead:"Write, review and improve your academic text in one workspace.",noteTitle:"Writing workspace",noteText:"Organized. Simple. In one place.",
    yourText:"YOUR DOCUMENT",editorTitle:"Text editor",autosave:"Editing area",document:"New document",sample:"Sample",
    editorPlaceholder:"Write or paste your text here...",localOnly:"Your text stays in this browser",
    hint:"Strong writing starts with a clear idea and reliable evidence.",analyze:"Analyze text",writingAssistant:"WRITING ASSISTANT",
    resultsTitle:"Review results",waiting:"Waiting",tabReview:"Issues & suggestions",tabParaphrase:"Paraphrase",
    emptyTitle:"Ready to review your text",emptyText:"Enter text on the left and select “Analyze text”. Suggestions will appear here.",
    paraTitle:"Academic paraphrase",paraDesc:"Rephrase while keeping the original meaning.",paraPlaceholder:"Your paraphrase will appear here.",
    paraDisclaimer:"Review meaning before using the result.",copy:"Copy",makeParaphrase:"Create paraphrase",
    footNote:"Automatic suggestions can help improve writing, but do not replace expert review.",
    guideKicker:"QUICK WRITING GUIDE",guideTitle:"Academic writing <em>principles</em>",guideSub:"Four foundations of clear academic writing.",
    g1Title:"Formal style",g1Text:"Choose precise, neutral language instead of conversational expressions.",g1Bad:"great",g1Good:"effective",
    g2Title:"Clear argument",g2Text:"Develop one central idea in each paragraph and support it with evidence.",g2Bad:"Claim",g2Good:"Evidence",
    g3Title:"Reliable sources",g3Text:"When using another author’s ideas, cite the source correctly.",g3Bad:"Quotation",g3Good:"Source",
    g4Title:"Revise carefully",g4Text:"Check spelling, punctuation and the logical flow of ideas.",g4Bad:"Draft",g4Good:"Revision",
    footerText:"Created to support academic writing practice",words:"words",chars:"characters",emptyInput:"Please enter or paste some text first.",
    done:"Review complete",issuesFound:"suggestion(s) found",noIssues:"No obvious issues were found by the basic rules. Review meaning and evidence too.",
    issueStyle:"Academic style",issueWord:"Word choice",issuePunct:"Punctuation",issueFormat:"Formatting",issueLength:"Text length",
    replace:"Suggestion",addPeriod:"Add a full stop at the end of the sentence",shortText:"Develop the idea with an explanation, example or reliable source",
    repeated:"Repeated spaces were found.",noSpace:"Use a single space between words.",
    personal:"“I think” can sound subjective. Prefer a claim supported by evidence in academic writing.",
    veryGood:"“Very good” is broad. Choose a more precise adjective that fits the context.",
    slang:"This expression is conversational. Consider a more formal alternative.",
    vague:"This word may be vague. Add a specific quantity or description where possible.",
    needText:"Enter text before paraphrasing.",paraReady:"A paraphrase draft is ready. Check its meaning and grammar.",
    copied:"Text copied.",copyFail:"Could not copy the text.",sampleLoaded:"Sample text inserted.",
    paraLimit:"This demo paraphraser uses limited word substitutions. A full AI paraphraser requires a server and an AI API."
  },
  ru: {
    brandCaption:"Помощник по академическому письму",workspace:"Рабочая область",language:"Язык",guideLink:"Руководство",
    eyebrow:"ACADEMIC WRITING STUDIO",headline:'Излагайте мысли ясно.<br><em>Совершенствуйте свой текст.</em>',
    subhead:"Пишите, проверяйте и улучшайте академический текст в одном окне.",noteTitle:"Рабочая область",noteText:"Удобно. Просто. В одном месте.",
    yourText:"ВАШ ДОКУМЕНТ",editorTitle:"Текстовый редактор",autosave:"Область редактирования",document:"Новый документ",sample:"Пример",
    editorPlaceholder:"Напишите или вставьте текст сюда...",localOnly:"Текст остаётся в этом браузере",
    hint:"Хороший текст начинается с ясной мысли и надёжных доказательств.",analyze:"Проверить текст",writingAssistant:"WRITING ASSISTANT",
    resultsTitle:"Результаты проверки",waiting:"Ожидание",tabReview:"Ошибки и советы",tabParaphrase:"Парафраз",
    emptyTitle:"Готовы проверить ваш текст",emptyText:"Введите текст слева и нажмите «Проверить текст». Советы появятся здесь.",
    paraTitle:"Академический парафраз",paraDesc:"Переформулирование текста с сохранением смысла.",paraPlaceholder:"Результат появится здесь.",
    paraDisclaimer:"Проверьте смысл перед использованием результата.",copy:"Копировать",makeParaphrase:"Создать парафраз",
    footNote:"Автоматические советы помогают улучшить текст, но не заменяют экспертную проверку.",
    guideKicker:"QUICK WRITING GUIDE",guideTitle:"Принципы <em>академического письма</em>",guideSub:"Четыре основы качественного научного текста.",
    g1Title:"Официальный стиль",g1Text:"Используйте точные и нейтральные выражения вместо разговорных.",g1Bad:"классно",g1Good:"эффективно",
    g2Title:"Ясная мысль",g2Text:"Раскрывайте одну основную идею в абзаце и подкрепляйте её фактами.",g2Bad:"Тезис",g2Good:"Доказательство",
    g3Title:"Надёжные источники",g3Text:"Правильно указывайте источник, если используете идеи другого автора.",g3Bad:"Цитата",g3Good:"Источник",
    g4Title:"Повторная редактура",g4Text:"Проверьте орфографию, пунктуацию и последовательность мыслей.",g4Bad:"Черновик",g4Good:"Правка",
    footerText:"Создано для практики академического письма",words:"слов",chars:"символов",emptyInput:"Сначала введите или вставьте текст.",
    done:"Проверка завершена",issuesFound:"рекомендаций найдено",noIssues:"Базовые правила не выявили явных ошибок. Проверьте также смысл и доказательства.",
    issueStyle:"Академический стиль",issueWord:"Выбор слова",issuePunct:"Пунктуация",issueFormat:"Форматирование",issueLength:"Объём текста",
    replace:"Совет",addPeriod:"Добавьте точку в конце предложения",shortText:"Раскройте мысль с помощью пояснения, примера или надёжного источника",
    repeated:"Обнаружены повторяющиеся пробелы.",noSpace:"Оставляйте один пробел между словами.",
    personal:"«Я считаю» выражает субъективное мнение. В академическом тексте лучше опираться на доказательства.",
    veryGood:"«Очень хорошо» — слишком общее выражение. Выберите более точное слово.",
    slang:"Это разговорное выражение. Используйте более формальный вариант.",
    vague:"Это слово может быть слишком общим. По возможности добавьте точное описание.",
    needText:"Сначала введите текст для парафраза.",paraReady:"Черновик парафраза готов. Проверьте смысл и грамматику.",
    copied:"Текст скопирован.",copyFail:"Не удалось скопировать текст.",sampleLoaded:"Пример текста добавлен.",
    paraLimit:"В этой демонстрационной версии парафраз основан на ограниченных заменах слов. Для полноценного AI-парафраза нужны сервер и AI API."
  }
};
let lang="uz", lastParaphrase="";
const t=(key)=>translations[lang][key]||translations.uz[key]||key;
function notify(message){const box=$("toast");box.textContent=message;box.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>box.classList.remove("show"),2400)}
function countWords(value){const m=value.trim().match(/[\p{L}\p{N}’'-]+/gu);return m?m.length:0}
function updateCounts(){$("wordCount").textContent=`${countWords(editor.value)} ${t("words")}`;$("charCount").textContent=`${editor.value.length} ${t("chars")}`}
function setLanguage(value){lang=value;document.documentElement.lang=value;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const key=el.dataset.i18nPlaceholder;if(translations[lang][key])el.placeholder=translations[lang][key]});updateCounts()}
$("language").addEventListener("change",e=>setLanguage(e.target.value));
editor.addEventListener("input",()=>{updateCounts();lastParaphrase="";paraphraseOutput.textContent=t("paraPlaceholder")});
function switchTab(name){document.querySelectorAll(".tab").forEach(tab=>{const active=tab.dataset.tab===name;tab.classList.toggle("active",active);tab.setAttribute("aria-selected",String(active))});$("correctionsView").classList.toggle("hidden",name!=="corrections");$("paraphraseView").classList.toggle("hidden",name!=="paraphrase")}
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>switchTab(tab.dataset.tab)));
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function addIssue(list,type,original,note,suggestion){list.push({type,original,note,suggestion})}
function analyzeText(){
  const source=editor.value.trim();
  if(!source){notify(t("emptyInput"));editor.focus();return}
  const found=[];
  const add=(category,original,problem,suggestion)=>{
    const key=(category+"|"+original+"|"+problem).toLowerCase();
    if(!found.some(x=>x.key===key))found.push({category,original,problem,suggestion,key});
  };

  if(lang==="uz"){
    const rules=[
      {re:/\bo‘ynidi\b|\boynidi\b/giu,cat:"Imlo va fe’l shakli",problem:"Fe’lning yozilishi noto‘g‘ri.",fix:"o‘ynaydi"},
      {re:/\bmanimcha\b/giu,cat:"Akademik uslub",problem:"So‘zlashuvga xos shakl. Akademik matnda neytral ifoda ishlating.",fix:"Internetning foydali jihatlari mavjud bo‘lsa-da, ..."},
      {re:/\b(telefonda o‘tiradi|telefonda o'tiradi)\b/giu,cat:"Uslubiy xato",problem:"Bu birikma og‘zaki nutqqa xos.",fix:"telefondan foydalanadi / mobil qurilmadan foydalanadi"},
      {re:/\b(har xil videolar)\b/giu,cat:"So‘z tanlash",problem:"Akademik matnda aniqroq ifoda ma’qul.",fix:"turli videomateriallar"},
      {re:/\b(bekorga vaqtini ketkazadi|bekorga vaqt sarflaydi)\b/giu,cat:"Uslubiy xato",problem:"So‘zlashuvga xos va noaniq ifoda.",fix:"vaqtini behuda sarflaydi"},
      {re:/\binternetni foydali tomonlariyam\b/giu,cat:"Grammatik xato",problem:"Egalik va yuklama shakli noto‘g‘ri tuzilgan.",fix:"internetning foydali tomonlari ham"},
      {re:/\bko‘p ishlatish\b/giu,cat:"Uslubiy xato",problem:"Rasmiy matnda aniqroq birikma ishlating.",fix:"haddan tashqari foydalanish"},
      {re:/\bdars qilishni o‘rniga\b/giu,cat:"Grammatik xato",problem:"Kelishik qo‘shimchasi noto‘g‘ri qo‘llangan.",fix:"dars qilish o‘rniga"},
      {re:/\binstagram\b/giu,cat:"Imlo va nomlar",problem:"Platforma nomi bosh harf bilan yoziladi.",fix:"Instagram"},
      {re:/\btik tok\b|\btiktok\b/giu,cat:"Imlo va nomlar",problem:"Platforma nomining rasmiy yozilishi.",fix:"TikTok"},
      {re:/\bsoatlab o‘tirishadi\b/giu,cat:"Uslubiy xato",problem:"Og‘zaki nutqqa xos ifoda.",fix:"uzoq vaqt sarflashadi"},
      {re:/\byomon tasir\b/giu,cat:"Imlo va uslub",problem:"“Ta’sir” so‘zida tutuq belgisi qo‘llanadi; birikmani akademikroq yozing.",fix:"salbiy ta’sir ko‘rsatadi"},
      {re:/\byoshlarni ko‘pi\b/giu,cat:"Grammatik xato",problem:"Qaratqich kelishigi qo‘shimchasi tushib qolgan.",fix:"yoshlarning ko‘pchiligi"},
      {re:/\bumuman qiziqmaydi\b/giu,cat:"Uslubiy xato",problem:"Keskin umumlashtirish. Ilmiy matnda ehtiyotkor ifoda tanlang.",fix:"yetarlicha qiziqish bildirmaydi"},
      {re:/\b(bunaqa|manavi|unaqa)\b/giu,cat:"So‘zlashuv uslubi",problem:"Adabiy tilga xos shaklni qo‘llang.",fix:"bunday"},
      {re:/\bo‘zi izlanishi\b/giu,cat:"Uslubiy xato",problem:"Akademik matnda mustaqil izlanish mazmuni aniqroq ifodalanadi.",fix:"mustaqil ravishda izlanishi"},
      {re:/\bmalumot\b/giu,cat:"Imlo xatosi",problem:"So‘zda tutuq belgisi bo‘lishi kerak.",fix:"ma’lumot"},
      {re:/\bko‘rgan narsasiga\b/giu,cat:"Uslubiy xato",problem:"Noaniq va so‘zlashuvga xos ifoda.",fix:"duch kelgan axborotga"},
      {re:/\bo‘yin kulgi\b|\bo‘yin-kulgi\b|\bo‘yin kulgi\b/giu,cat:"Imlo xatosi",problem:"Qo‘shma so‘z imlosini tekshiring.",fix:"ko‘ngilochar"},
      {re:/\bo‘yin-kulgi\b|\bo‘yin kulgi\b/giu,cat:"So‘z tanlash",problem:"Akademik matnda mazmunni aniqroq ifodalang.",fix:"ko‘ngilochar mashg‘ulotlar"},
      {re:/\btog‘ri\b|\btogri\b/giu,cat:"Imlo xatosi",problem:"So‘z noto‘g‘ri yozilgan.",fix:"to‘g‘ri"},
      {re:/\brol o‘ynidi\b|\brol oynidi\b/giu,cat:"Imlo xatosi",problem:"Fe’l shaklida xato bor.",fix:"rol o‘ynaydi"},
      {re:/\bbilim olishiga yomon ta’sir\b/giu,cat:"Uslubiy xato",problem:"Akademik uslubda salbiy oqibat aniqroq ifodalanadi.",fix:"bilim olish jarayoniga salbiy ta’sir ko‘rsatadi"},
      {re:/\bularni bilim olishiga\b/giu,cat:"Grammatik xato",problem:"Egalik munosabatida qaratqich kelishigi qo‘shimchasi kerak.",fix:"ularning bilim olishiga"},
      {re:/\bdeyarli hamma odam\b/giu,cat:"Uslubiy xato",problem:"Umumlashtirish og‘zaki va noaniq ifodalangan.",fix:"aksariyat insonlar"},
      {re:/\bHozir yoshlarning?\b/giu,cat:"Uslubiy xato",problem:"Vaqtni bildiruvchi ifodani akademikroq shaklda berish mumkin.",fix:"Hozirgi vaqtda"},
      {re:/\bMasalan talabalar\b/giu,cat:"Tinish belgisi",problem:"Kirish so‘zdan keyin vergul qo‘yiladi.",fix:"Masalan, talabalar"},
      {re:/\bXulosa qilib aytganda internetdan\b/giu,cat:"Tinish belgisi",problem:"Kirish birikmasidan keyin vergul qo‘yiladi.",fix:"Xulosa qilib aytganda, internetdan"},
      {re:/\bShunga qaramasdan ko‘pchilik\b/giu,cat:"Tinish belgisi",problem:"Kirish birikmasidan keyin vergul qo‘yish kerak.",fix:"Shunga qaramasdan, ko‘pchilik"},
      {re:/\bvaqtini tog‘ri taqsimlasa\b/giu,cat:"Imlo xatosi",problem:"“To‘g‘ri” so‘zi noto‘g‘ri yozilgan.",fix:"vaqtini to‘g‘ri taqsimlasa"}
    ];
    rules.forEach(rule=>{
      for(const match of source.matchAll(rule.re)){
        add(rule.cat,match[0],rule.problem,rule.fix);
      }
    });
    if(/\b(ham|yam)\b/iu.test(source) && /tomonlariyam/iu.test(source)) {
      add("Grammatik xato","tomonlariyam","“Ham” yuklamasi alohida yoziladi va so‘zning egalik shakli to‘g‘rilanishi kerak.","tomonlari ham");
    }
  } else if(lang==="en"){
    const rules=[
      {re:/\bi think\b/giu,cat:"Academic tone",problem:"This is subjective and conversational.",fix:"The evidence suggests / The findings indicate"},
      {re:/\ba lot of\b/giu,cat:"Word choice",problem:"Informal and imprecise expression.",fix:"numerous / a substantial number of"},
      {re:/\bvery good\b/giu,cat:"Word choice",problem:"Vague intensifier; choose a precise adjective.",fix:"effective / beneficial / significant"},
      {re:/\bkids\b/giu,cat:"Academic tone",problem:"Informal noun.",fix:"children / young people"},
      {re:/\bcan't\b|\bdon't\b/giu,cat:"Academic style",problem:"Contractions are often avoided in formal academic prose.",fix:"cannot / do not"}
    ];
    rules.forEach(r=>{for(const m of source.matchAll(r.re))add(r.cat,m[0],r.problem,r.fix)});
  } else {
    const rules=[
      {re:/\bя думаю\b/giu,cat:"Академический стиль",problem:"Субъективная разговорная формулировка.",fix:"Данные свидетельствуют / Результаты показывают"},
      {re:/\bочень хороший\b/giu,cat:"Выбор слова",problem:"Слишком общее выражение.",fix:"эффективный / значимый"},
      {re:/\bмного\b/giu,cat:"Точность выражения",problem:"В академическом тексте желательно уточнить количество.",fix:"значительное количество / многочисленные"},
      {re:/\bтипа\b/giu,cat:"Разговорный стиль",problem:"Разговорное слово.",fix:"например / такого рода"}
    ];
    rules.forEach(r=>{for(const m of source.matchAll(r.re))add(r.cat,m[0],r.problem,r.fix)});
  }

  if(/\s{2,}/.test(source))add(t("issueFormat"),"Повторные пробелы",t("repeated"),t("noSpace"));
  const sentences=source.split(/(?<=[.!?])\s+/u).filter(Boolean);
  sentences.forEach(sentence=>{
    if(sentence.length>0 && !/[.!?…»”)]$/u.test(sentence.trim()))
      add(t("issuePunct"),sentence.trim().slice(-45),t("addPeriod"),t("addPeriod"));
  });
  if(countWords(source)<45)add(t("issueLength"),`${countWords(source)} ${t("words")}`,t("shortText"),t("shortText"));

  $("issueCount").textContent=found.length;
  $("resultStatus").classList.add("ready");
  $("resultStatus").querySelector("span").textContent=t("done");
  $("issues").innerHTML=found.length?found.map(item=>`<article class="issue"><div class="issue-top"><span class="issue-type">${escapeHTML(item.category)}</span></div><p><strong>“${escapeHTML(item.original)}”</strong> — ${escapeHTML(item.problem)}</p><div class="suggestion">${escapeHTML(t("replace"))}: <strong>${escapeHTML(item.suggestion)}</strong></div></article>`).join(""):`<div class="empty-state">${escapeHTML(t("noIssues"))}</div>`;
  $("correctionsView").querySelector(".empty-illustration").classList.add("hidden");
  switchTab("corrections");
  notify(`${t("done")}: ${found.length} ${t("issuesFound")}`);
}
$("analyzeBtn").addEventListener("click",analyzeText);
$("exampleBtn").addEventListener("click",()=>{const samples={
  uz:"Hozirgi paytda ko‘pchilik yoshlar internetda juda ko‘p vaqt o‘tkazadi. Rostini aytsam, telefonni qo‘ldan qo‘yish qiyin bo‘lib qolgan: ertalab uyg‘onishimiz bilan ijtimoiy tarmoqlarni ko‘ramiz, kun davomida esa har xil videolarni tomosha qilib o‘tiramiz. Ba’zida odam faqat besh daqiqa kiraman deb o‘ylaydi, lekin qarasa bir-ikki soat o‘tib ketgan bo‘ladi.\n\nYana bir gap, internetning foydali tomonlari ham yo‘q emas. Masalan, kerakli ma’lumotni tez topish, onlayn dars ko‘rish yoki boshqa davlatdagi odamlar bilan gaplashish mumkin. Lekin ko‘pchilik bundan to‘g‘ri foydalanmaydi. Talabalar dars qilish o‘rniga TikTok yoki Instagramda vaqtini ketkazadi, keyin esa topshiriqlarni oxirgi daqiqada bajarishga majbur bo‘ladi. Bu holat o‘qishga ham, kundalik hayotga ham ta’sir qiladi.\n\nMeni yana bir narsa o‘ylantiradi: internetdagi hamma gapga ishonib bo‘lmaydi. Kimdir biror xabarni joylaydi, boshqalar esa tekshirmasdan tarqatib yuboradi. Aslida esa ma’lumot qayerdan olinganini ko‘rish, boshqa manbalar bilan solishtirish kerak. Shunchaki ko‘rgan narsamizga ishonib ketish yaxshi emas.\n\nXullas, internet yomon narsa deb aytib bo‘lmaydi, hammasi undan qanday foydalanishimizga bog‘liq. Vaqtimizni sal tartibga solsakk, foydali sahifalarni kuzatsak va internetdan o‘qish uchun ham foydalansak, ancha yaxshi natijaga erishamiz.",
  en:"I think education is very good for society. A lot of students need better opportunities, and this can help them improve their future. Education is important for economic and social development.",
  ru:"Я думаю, что образование очень хорошее для общества. Много студентов нуждаются в новых возможностях, и это помогает им улучшить своё будущее. Образование важно для развития общества."
};editor.value=samples[lang];updateCounts();editor.focus();notify(t("sampleLoaded"))});
function paraphrase(){
  const source=editor.value.trim();
  if(!source){notify(t("needText"));editor.focus();return}
  let result=source;

  if(lang==="uz"){
    // Whole-sentence academic rewrites for common colloquial constructions.
    const sentenceRewrites=[
      [/^Hozirgi kunda internet yoshlar hayotida juda katta rol o‘ynidi\.?$/iu,
       "Bugungi kunda internet yoshlar hayotida muhim o‘rin egallaydi."],
      [/^Chunki deyarli hamma odam telefonda o‘tiradi, har xil videolar ko‘radi va bekorga vaqtini ketkazadi\.?$/iu,
       "Aksariyat insonlar mobil qurilmalardan foydalanib, turli videomateriallarni tomosha qiladi va buning natijasida vaqtini samarasiz sarflashi mumkin."],
      [/^Manimcha internetni foydali tomonlariyam bor, lekin ko‘p ishlatish odamga zarar\.?$/iu,
       "Internetning foydali jihatlari mavjud bo‘lsa-da, undan me’yoridan ortiq foydalanish inson faoliyati va salomatligiga salbiy ta’sir ko‘rsatishi mumkin."],
      [/^Masalan talabalar dars qilishni o‘rniga instagram yoki tik tokda soatlab o‘tirishadi\.?$/iu,
       "Masalan, ayrim talabalar dars tayyorlash o‘rniga Instagram yoki TikTok platformalarida uzoq vaqt vaqt o‘tkazadi."],
      [/^Bu esa ularni bilim olishiga yomon tasir qiladi\.?$/iu,
       "Bunday holat talabalarning bilim olish jarayoniga salbiy ta’sir ko‘rsatadi."],
      [/^Hozir yoshlarni ko‘pi kitob o‘qishga umuman qiziqmaydi\.?$/iu,
       "Hozirgi vaqtda yoshlarning bir qismi kitob mutolaasiga yetarlicha qiziqish bildirmayotgani kuzatiladi."],
      [/^Chunki internetda hamma narsa tayyor, qidirib topsa bo‘ldi\.?$/iu,
       "Buning sabablaridan biri internet orqali zarur ma’lumotlarni qisqa vaqt ichida topish imkoniyatining mavjudligidir."],
      [/^Lekin bunaqa qilish to‘g‘ri emas, odam o‘zi izlanishi va fikrlashni o‘rganishi kerak\.?$/iu,
       "Biroq faqat tayyor ma’lumotlardan foydalanish maqsadga muvofiq emas; inson mustaqil izlanishi, tahlil qilishi va tanqidiy fikrlash ko‘nikmalarini rivojlantirishi lozim."],
      [/^Yana bitta muammo shuki, internetdagi hamma malumot ham to‘g‘ri bo‘lavermaydi\.?$/iu,
       "Yana bir muhim muammo shundaki, internetda joylashtirilgan barcha ma’lumotlar ham ishonchli va haqqoniy bo‘lavermaydi."],
      [/^Shunga qaramasdan ko‘pchilik ko‘rgan narsasiga ishonib ketaveradi\.?$/iu,
       "Shunga qaramay, ayrim foydalanuvchilar axborot manbasini tekshirmasdan, duch kelgan ma’lumotlariga ishonishadi."],
      [/^Xulosa qilib aytganda internetdan to‘g‘ri foydalanish kerak\.?$/iu,
       "Xulosa qilib aytganda, internet resurslaridan oqilona va maqsadga muvofiq foydalanish zarur."],
      [/^Uni faqat o‘yin kulgi uchun emas, balki bilim olish uchun ham ishlatishimiz kerak\.?$/iu,
       "Internetdan faqat ko‘ngilochar maqsadlarda emas, balki bilim va ko‘nikmalarni oshirish vositasi sifatida ham foydalanish lozim."],
      [/^Agar yoshlar vaqtini tog‘ri taqsimlasa, internet ularga juda katta foyda berishi mumkin\.?$/iu,
       "Yoshlar vaqtini to‘g‘ri rejalashtirgan taqdirda, internet ta’lim olish va shaxsiy rivojlanish uchun samarali vositaga aylanishi mumkin."]
    ];
    const paragraphs=result.split(/\n+/u).map(paragraph=>{
      const sentences=paragraph.match(/[^.!?]+[.!?]?/gu)||[paragraph];
      return sentences.map(raw=>{
        const trimmed=raw.trim();
        const match=sentenceRewrites.find(([pattern])=>pattern.test(trimmed));
        if(match)return transformUzbekSentence(match[1]);
        return transformUzbekSentence(trimmed);
      }).join(" ");
    });
    result=paragraphs.join("\n\n");
  } else if(lang==="en"){
    const swaps=[
      [/\bi think\b/giu,"the available evidence suggests"],[/\ba lot of\b/giu,"numerous"],[/\bvery good\b/giu,"highly beneficial"],[/\bimportant\b/giu,"significant"],[/\bhelp\b/giu,"support"],[/\bshows\b/giu,"demonstrates"],[/\bget information\b/giu,"obtain information"],[/\bkids\b/giu,"young people"]
    ];
    swaps.forEach(([re,to])=>result=result.replace(re,to));
    result=result.replace(/\s+/g," ").replace(/\s+([,.!?;:])/g,"$1").trim();
  } else {
    const swaps=[
      [/\bя думаю\b/giu,"имеющиеся данные свидетельствуют"],[/\bочень хороший\b/giu,"весьма полезный"],[/\bмного\b/giu,"значительное количество"],[/\bважно\b/giu,"имеет существенное значение"],[/\bпомогает\b/giu,"способствует"],[/\bпоказывает\b/giu,"демонстрирует"],[/\bтипа\b/giu,"например"]
    ];
    swaps.forEach(([re,to])=>result=result.replace(re,to));
    result=result.replace(/\s+/g," ").replace(/\s+([,.!?;:])/g,"$1").trim();
  }

  lastParaphrase=result;
  paraphraseOutput.textContent=result;
  switchTab("paraphrase");
  notify(t("paraReady"));
}
function transformUzbekSentence(sentence){
  let s=sentence.trim();
  const rules=[
    [/\bhozirgi paytda\b/giu,"bugungi kunda"],[/\bRostini aytsam,?\s*/giu,"Kuzatishlar shuni ko‘rsatadiki, "],
    [/\bmenimcha\b|\bmanimcha\b/giu,"fikrimizcha"],[/\btelefonni qo‘ldan qo‘yish qiyin bo‘lib qolgan\b/giu,"mobil qurilmalardan foydalanish kundalik odatga aylangan"],
    [/\berta(?:lab)? uyg‘onishimiz bilan\b/giu,"kun boshlanishi bilanoq"],[/\bhar xil videolar(?:ni)?\b/giu,"turli videomateriallar"],
    [/\bko‘p vaqt o‘tkazadi\b/giu,"uzoq vaqtini sarflaydi"],[/\bvaqtini ketkazadi\b/giu,"vaqtini samarasiz sarflaydi"],
    [/\bqarasa\b/giu,"natijada"],[/\bbir-ikki soat\b/giu,"sezilarli vaqt"],[/\bYana bir gap,?\s*/giu,"Shu bilan birga, "],
    [/\bfoydali tomonlari ham yo‘q emas\b/giu,"bir qator ijobiy jihatlarga ham ega"],
    [/\bkerakli ma’lumotni tez topish\b/giu,"zarur axborotni tezkor izlab topish"],[/\bonlayn dars ko‘rish\b/giu,"masofaviy ta’lim mashg‘ulotlarida qatnashish"],
    [/\bLekin\b/gu,"Biroq"],[/\blekin\b/gu,"biroq"],[/\bdars qilish o‘rniga\b/giu,"mustaqil ta’lim bilan shug‘ullanish o‘rniga"],
    [/\bTikTok\b/giu,"TikTok"],[/\bInstagram\b/giu,"Instagram"],[/\boxirgi daqiqada\b/giu,"belgilangan muddat yakunida"],
    [/\bBu holat\b/giu,"Mazkur holat"],[/\bta’sir qiladi\b/giu,"ta’sir ko‘rsatadi"],
    [/\bMeni yana bir narsa o‘ylantiradi:?\s*/giu,"Yana bir e’tiborli jihat shundaki, "],
    [/\bhamma gapga ishonib bo‘lmaydi\b/giu,"barcha axborotga ham ishonch bildirish mumkin emas"],
    [/\bKimdir\b/gu,"Ayrim foydalanuvchilar"],[/\bboshqalar esa\b/giu,"boshqa foydalanuvchilar esa"],
    [/\btekshirmasdan\b/giu,"ishonchliligini tekshirmagan holda"],[/\bAslida esa\b/giu,"Shu sababli"],
    [/\bqayerdan olinganini\b/giu,"kelib chiqish manbasini"],[/\bboshqa manbalar bilan solishtirish\b/giu,"muqobil manbalar orqali tekshirish"],
    [/\bShunchaki\b/gu,"Faqatgina"],[/\bko‘rgan narsamizga\b/giu,"duch kelgan axborotga"],
    [/\bXullas,?\s*/giu,"Umuman olganda, "],[/\byomon narsa deb aytib bo‘lmaydi\b/giu,"bir tomonlama salbiy hodisa sifatida baholash to‘g‘ri emas"],
    [/\bhammasi undan qanday foydalanishimizga bog‘liq\b/giu,"uning samaradorligi foydalanish maqsadi va usullariga bevosita bog‘liq"],
    [/\bsal tartibga solsakk\b/giu,"vaqtni oqilona rejalashtirsak"],[/\bfaydali sahifalarni kuzatsak\b/giu,"ishonchli va ta’limiy resurslardan foydalansak"],
    [/\bancha yaxshi natijaga erishamiz\b/giu,"ijobiy natijalarga erishish imkoniyati ortadi"],
    [/\brol o‘ynidi\b|\brol oynidi\b/giu,"muhim o‘rin egallaydi"],[/\binternetni foydali tomonlariyam\b/giu,"internetning foydali jihatlari ham"],
    [/\bko‘p ishlatish\b/giu,"haddan tashqari foydalanish"],[/\btelefonda o‘tiradi\b/giu,"mobil qurilmalardan foydalanadi"],
    [/\bbekorga vaqtini ketkazadi\b/giu,"vaqtini behuda sarflaydi"],[/\bdars qilishni o‘rniga\b/giu,"dars tayyorlash o‘rniga"],
    [/\bsoatlab o‘tirishadi\b/giu,"uzoq vaqt sarflashadi"],[/\byomon tasir qiladi\b/giu,"salbiy ta’sir ko‘rsatadi"],
    [/\byoshlarni ko‘pi\b/giu,"yoshlarning ko‘pchiligi"],[/\bumuman qiziqmaydi\b/giu,"yetarlicha qiziqish bildirmaydi"],
    [/\bbunaqa\b/giu,"bunday"],[/\bmalumot\b/giu,"ma’lumot"],[/\btog‘ri\b/giu,"to‘g‘ri"],
    [/\bjuda ko‘p\b/giu,"sezilarli darajada"],[/\bzo‘r\b/giu,"samarali"],[/\bshunaqa\b/giu,"bunday"]
  ];
  rules.forEach(([re,to])=>s=s.replace(re,to));
  s=s.replace(/\s+/g," ").replace(/\s+([,.!?;:])/g,"$1").trim();
  if(s && !/[.!?…]$/u.test(s)) s += ".";
  return s ? s.charAt(0).toLocaleUpperCase("uz-UZ")+s.slice(1) : s;
}
$("paraphraseBtn").addEventListener("click",paraphrase);
$("copyParaphrase").addEventListener("click",async()=>{if(!lastParaphrase){notify(t("needText"));return}try{await navigator.clipboard.writeText(lastParaphrase);notify(t("copied"))}catch{paraphraseOutput.focus?.();notify(t("copyFail"))}});
$("guideJump").addEventListener("click",()=>$("writingGuide").scrollIntoView({behavior:"smooth"}));
setLanguage("uz");updateCounts();
