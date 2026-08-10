/* Shared content engine for the complete static university portal. */
const DATA = {
  faculties: [
    { name: "Technology Faculty", ar: "كلية التكنولوجيا", students: 4200, teachers: 210, spec: ["Computer Science", "Telecommunications", "Process Engineering"] },
    { name: "Science Faculty", ar: "كلية العلوم", students: 3100, teachers: 170, spec: ["Biology", "Mathematics", "Physics"] },
    { name: "Economics Faculty", ar: "كلية العلوم الاقتصادية", students: 2800, teachers: 130, spec: ["Management", "Accounting", "Finance"] },
    { name: "Law Faculty", ar: "كلية الحقوق", students: 2500, teachers: 120, spec: ["Public Law", "Private Law", "Political Science"] }
  ],
  news: [
    { cat: "Research", title: "Informatics research council reviews AI projects", ar: "مجلس البحث في الإعلام الآلي يراجع مشاريع الذكاء الاصطناعي", text: "Teachers and students present applied computing work for academic follow-up.", textAr: "يعرض الأساتذة والطلبة أعمالا تطبيقية في الحوسبة للمتابعة الأكاديمية.", image: "im/resrsh.jpg", icon: "fa-flask" },
    { cat: "Students", title: "Web development labs updated for L2 groups", ar: "تحديث مخابر تطوير الويب لأفواج السنة الثانية", text: "DEV-WEB practical sessions now align with the official Informatics timetable.", textAr: "أصبحت الأعمال التطبيقية في تطوير الويب متوافقة مع الجدول الرسمي للإعلام الآلي.", image: "im/copm.jpg", icon: "fa-code" },
    { cat: "Administration", title: "Database and networking tutorials confirmed", ar: "تأكيد الأعمال الموجهة لقواعد البيانات والشبكات", text: "Group rooms and teacher assignments are now visible in the student portal.", textAr: "أصبحت القاعات وتوزيع الأساتذة حسب الأفواج ظاهرة في بوابة الطالب.", image: "im/master.jpg", icon: "fa-calendar-check" }
  ],
  events: [
    { title: "AI and Informatics Seminar", ar: "ندوة الذكاء الاصطناعي والإعلام الآلي", date: "2026-06-12", place: "Amphi 1", placeAr: "المدرج 1", image: "im/photo_2026-05-07_01-27-04.jpg", icon: "fa-brain" },
    { title: "Web Development Workshop", ar: "ورشة تطوير الويب", date: "2026-06-20", place: "SM Lab", placeAr: "مخبر SM", image: "im/copm.jpg", icon: "fa-laptop-code" },
    { title: "Networking Lab Open Day", ar: "يوم مفتوح لمخبر الشبكات", date: "2026-07-02", place: "SMaster", placeAr: "قاعة SMaster", image: "im/opus.jpg", icon: "fa-network-wired" },
    { title: "Applied Research Conference", ar: "ملتقى البحث التطبيقي", date: "2026-06-16", place: "Conference Room", placeAr: "قاعة المؤتمرات", image: "im/resrsh.jpg", icon: "fa-flask" },
    { title: "Masters Career Day", ar: "يوم التوجيه المهني للماستر", date: "2026-06-25", place: "Grand Hall", placeAr: "القاعة الكبرى", image: "im/master.jpg", icon: "fa-user-graduate" },
    { title: "Campus Innovation Expo", ar: "معرض الابتكار الجامعي", date: "2026-06-29", place: "University Square", placeAr: "ساحة الجامعة", image: "im/669074616_1589208966544165_1670925353777280780_n.jpg", icon: "fa-lightbulb" },
    { title: "El Tarf Open Day", ar: "اليوم المفتوح للطارف", date: "2026-07-05", place: "Campus Center", placeAr: "مركز الحرم", image: "im/tarf.jpg", icon: "fa-city" },
    { title: "Student Clubs Forum", ar: "منتدى النوادي الطلابية", date: "2026-07-09", place: "Student House", placeAr: "دار الطالب", image: "im/photo_2026-05-07_01-27-04.jpg", icon: "fa-people-group" },
    { title: "Introduction to Computing Workshop", ar: "ورشة مدخل إلى الحوسبة", date: "2026-07-14", place: "SM Lab", placeAr: "مخبر SM", image: "im/copm.jpg", icon: "fa-laptop" }
  ],
  teachers: ["Mme Matallah", "Mr. Chemam", "Mme Gasmi", "Mme Ziani", "Mme Chebat", "Mr. Touahri", "Mme Ahmed Malek", "Melle Boufaida", "Ms. Boutabia", "Mr. Betouil", "Mr. Frihia"],
  modules: ["SE 1 (Operating Systems 1)", "TL (Language Theory)", "THL (Formal Languages Theory)", "DEV-WEB (Web Development)", "POO (Object-Oriented Programming)", "Réseau (Networking)", "BDD (Databases)", "Artificial Intelligence"],
  lessons: [
    { title: "SE 1 (Operating Systems 1)", ar: "أنظمة التشغيل 1", type: "Lecture", year: "L2", teacher: "Mme Gasmi", image: "im/photo_2026-05-07_01-27-04.jpg", icon: "fa-microchip" },
    { title: "TL (Language Theory)", ar: "نظرية اللغات", type: "Tutorial", year: "L2", teacher: "Mme Matallah", image: "im/opus.jpg", icon: "fa-language" },
    { title: "THL (Formal Languages Theory)", ar: "نظرية اللغات الشكلية", type: "Lecture", year: "L2", teacher: "Mme Matallah", image: "im/tarf.jpg", icon: "fa-square-root-variable" },
    {
    title: "Algorithm",
    ar: "الخوارزميات",
    type: "Lecture",
    year: "L2",
    teacher: "Mr. Chemam",
    image: "im/copm.jpg",
    icon: "fa-code",
    link: "https://www.youtube.com/watch?v=m_yj2p6SCEM&list=PLZpzLuUp9qXwrApSukhtvpi4U6l-INcTI"
    },
    { title: "DEV-WEB (Web Development)", ar: "تطوير الويب", type: "Lecture", year: "L2", teacher: "Mr. Chemam", image: "im/master.jpg", icon: "fa-code" },
    { title: "POO (Object-Oriented Programming)", ar: "البرمجة كائنية التوجه", type: "Lab", year: "L2", teacher: "Mr. Touahri", image: "im/669074616_1589208966544165_1670925353777280780_n.jpg", icon: "fa-laptop-code" },
    { title: "Réseau (Networking)", ar: "الشبكات", type: "Lecture", year: "L2", teacher: "Mme Ahmed Malek", image: "im/resrsh.jpg", icon: "fa-network-wired" },
    { title: "BDD (Databases)", ar: "قواعد البيانات", type: "Lecture", year: "L2", teacher: "Mr. Betouil", image: "im/tarf.jpg", icon: "fa-database" },
    { title: "Artificial Intelligence", ar: "الذكاء الاصطناعي", type: "Seminar", year: "L2", teacher: "Informatics Department", image: "im/resrsh.jpg", icon: "fa-brain" }
  ],
  students: [
    { id: "INF-2401", name: "Mokhtar", ar: "مختار", year: "L2", specialization: "Artificial Intelligence", gpa: "15.42", attendance: 94 },
    { id: "INF-2402", name: "Yacine Merabet", ar: "ياسين مرابط", year: "L2", specialization: "Computer Science", gpa: "14.10", attendance: 91 },
    { id: "INF-2403", name: "Lina Boudiaf", ar: "لينا بوضياف", year: "L2", specialization: "Web Development", gpa: "13.85", attendance: 88 },
    { id: "INF-2404", name: "Karim Saadi", ar: "كريم سعدي", year: "L2", specialization: "Networking", gpa: "12.90", attendance: 86 },
    { id: "INF-2405", name: "Sara Benali", ar: "سارة بن علي", year: "L2", specialization: "Databases", gpa: "15.05", attendance: 96 },
    { id: "INF-2406", name: "Nour El Houda Kaci", ar: "نور الهدى قاسي", year: "L2", specialization: "Operating Systems", gpa: "13.40", attendance: 89 }
  ],
  services: [["Library", "fa-book-open-reader"], ["Scholarships", "fa-hand-holding-dollar"], ["Online Registration", "fa-file-signature"], ["E-learning", "fa-laptop-code"], ["University Email", "fa-envelope"], ["Student Services", "fa-users-gear"], ["Certificates", "fa-certificate"], ["Administration", "fa-building-columns"]],
  timetable: [
    { day: "Sunday", label: "Dimanche", slots: [
      { time: "09:30 - 11:00", module: "TL (Language Theory)", type: "Tutorial", teacher: "Mme Matallah", room: "S9", group: "G1" },
      { time: "12:30 - 14:00", module: "DEV-WEB (Web Development)", type: "Lecture", teacher: "Mr. Chemam", room: "Amphi 1", group: "All" }
    ] },
    { day: "Monday", label: "Lundi", slots: [
      { time: "08:00 - 09:30", module: "SE 1 (Operating Systems 1)", type: "Lecture", teacher: "Mme Gasmi", room: "Amphi 1", group: "All" },
      { time: "09:30 - 11:00", module: "SE 1 (Operating Systems 1)", type: "Tutorial", teacher: "Mme Ziani", room: "S8", group: "G1" },
      { time: "09:30 - 11:00", module: "SE 1 (Operating Systems 1)", type: "Lab", teacher: "Mme Gasmi", room: "SM", group: "G2" },
      { time: "09:30 - 11:00", module: "TL (Language Theory)", type: "Lab", teacher: "Mme Chebat", room: "SMaster", group: "G3" },
      { time: "11:00 - 12:30", module: "SE 1 (Operating Systems 1)", type: "Lab", teacher: "Mme Gasmi", room: "SM", group: "G1" },
      { time: "11:00 - 12:30", module: "TL (Language Theory)", type: "Lab", teacher: "Mme Chebat", room: "SMaster", group: "G2" },
      { time: "11:00 - 12:30", module: "SE 1 (Operating Systems 1)", type: "Tutorial", teacher: "Mme Ziani", room: "S8", group: "G3" },
      { time: "12:30 - 14:00", module: "TL (Language Theory)", type: "Lab", teacher: "Mme Chebat", room: "SMaster", group: "G1" },
      { time: "12:30 - 14:00", module: "SE 1 (Operating Systems 1)", type: "Lab", teacher: "Mme Gasmi", room: "SM", group: "G3" }
    ] },
    { day: "Tuesday", label: "Mardi", slots: [
      { time: "08:00 - 09:30", module: "POO (Object-Oriented Programming)", type: "Lab", teacher: "Mr. Touahri", room: "SM", group: "G3" },
      { time: "09:30 - 11:00", module: "POO (Object-Oriented Programming)", type: "Lecture", teacher: "Mr. Touahri", room: "Amphi 1", group: "All" },
      { time: "11:00 - 12:30", module: "Réseau (Networking)", type: "Lecture", teacher: "Mme Ahmed Malek", room: "Amphi 1", group: "All" },
      { time: "12:30 - 14:00", module: "POO (Object-Oriented Programming)", type: "Lab", teacher: "Mr. Touahri", room: "SMaster", group: "G2" },
      { time: "12:30 - 14:00", module: "DEV-WEB (Web Development)", type: "Lab", teacher: "Melle Boufaida", room: "SM", group: "G3" },
      { time: "14:00 - 15:30", module: "POO (Object-Oriented Programming)", type: "Lab", teacher: "Mr. Touahri", room: "SMaster", group: "G1" },
      { time: "14:00 - 15:30", module: "DEV-WEB (Web Development)", type: "Lab", teacher: "Melle Boufaida", room: "SM", group: "G2" },
      { time: "15:30 - 17:00", module: "DEV-WEB (Web Development)", type: "Lab", teacher: "Melle Boufaida", room: "SM", group: "G1" }
    ] },
    { day: "Wednesday", label: "Mercredi", slots: [
      { time: "08:00 - 09:30", module: "BDD (Databases)", type: "Tutorial", teacher: "Ms. Boutabia", room: "S9", group: "G3" },
      { time: "09:30 - 11:00", module: "BDD (Databases)", type: "Lab", teacher: "Mme Chebat", room: "SMaster", group: "G2" },
      { time: "11:00 - 12:30", module: "BDD (Databases)", type: "Lab", teacher: "Mme Chebat", room: "SM", group: "G1" },
      { time: "11:00 - 12:30", module: "BDD (Databases)", type: "Tutorial", teacher: "Ms. Boutabia", room: "S8", group: "G2" },
      { time: "12:30 - 14:00", module: "BDD (Databases)", type: "Lecture", teacher: "Mr. Betouil", room: "Amphi 1", group: "All" },
      { time: "14:00 - 15:30", module: "BDD (Databases)", type: "Tutorial", teacher: "Ms. Boutabia", room: "S7CM", group: "G1" },
      { time: "14:00 - 15:30", module: "SE 1 (Operating Systems 1)", type: "Tutorial", teacher: "Mme Gasmi", room: "S8", group: "G2" },
      { time: "14:00 - 15:30", module: "BDD (Databases)", type: "Lab", teacher: "Mme Chebat", room: "SMaster", group: "G3" }
    ] },
    { day: "Thursday", label: "Jeudi", slots: [
      { time: "08:00 - 09:30", module: "Réseau (Networking)", type: "Tutorial", teacher: "Mme Ahmed Malek", room: "S8", group: "G2" },
      { time: "08:00 - 09:30", module: "Réseau (Networking)", type: "Lab", teacher: "Mr. Frihia", room: "SMaster", group: "G3" },
      { time: "09:30 - 11:00", module: "Réseau (Networking)", type: "Tutorial", teacher: "Mme Ahmed Malek", room: "S8", group: "G1" },
      { time: "09:30 - 11:00", module: "Réseau (Networking)", type: "Lab", teacher: "Mr. Frihia", room: "SM", group: "G2" },
      { time: "09:30 - 11:00", module: "TL (Language Theory)", type: "Tutorial", teacher: "Mme Matallah", room: "S9", group: "G3" },
      { time: "11:00 - 12:30", module: "Réseau (Networking)", type: "Lab", teacher: "Mr. Frihia", room: "SM", group: "G1" },
      { time: "11:00 - 12:30", module: "TL (Language Theory)", type: "Tutorial", teacher: "Mme Matallah", room: "S7CM", group: "G2" },
      { time: "11:00 - 12:30", module: "Réseau (Networking)", type: "Tutorial", teacher: "Mme Ahmed Malek", room: "S8", group: "G3" },
      { time: "12:30 - 14:00", module: "THL (Formal Languages Theory)", type: "Lecture", teacher: "Mme Matallah", room: "Amphi 1", group: "All" }
    ] }
  ]
};

const AR = {
  Technology: "التكنولوجيا", Science: "العلوم", Law: "الحقوق", "Technology Faculty": "كلية التكنولوجيا", "Computer Science": "الإعلام الآلي",
  Telecommunications: "الاتصالات", "Process Engineering": "هندسة الطرائق", Biology: "البيولوجيا", Mathematics: "الرياضيات", Physics: "الفيزياء",
  Management: "التسيير", Accounting: "المحاسبة", Finance: "المالية", "Public Law": "القانون العام", "Private Law": "القانون الخاص", "Political Science": "العلوم السياسية",
  Research: "البحث", Students: "الطلبة", Administration: "الإدارة", Library: "المكتبة", Scholarships: "المنح", "Online Registration": "التسجيل الإلكتروني",
  "E-learning": "التعليم الإلكتروني", "University Email": "البريد الجامعي", "Student Services": "خدمات الطلبة", Certificates: "الشهادات",
  "SE 1 (Operating Systems 1)": "أنظمة التشغيل 1", "TL (Language Theory)": "نظرية اللغات", "THL (Formal Languages Theory)": "نظرية اللغات الشكلية",
  "DEV-WEB (Web Development)": "تطوير الويب", "POO (Object-Oriented Programming)": "البرمجة كائنية التوجه", "Réseau (Networking)": "الشبكات",
  "BDD (Databases)": "قواعد البيانات", "Artificial Intelligence": "الذكاء الاصطناعي", Lecture: "محاضرة", Tutorial: "أعمال موجهة", Lab: "أعمال تطبيقية", Seminar: "ندوة",
  All: "كل الأفواج", Modules: "المقاييس", Lessons: "الدروس", "TD / TP": "أعمال موجهة / تطبيقية", Schedule: "الجدول", Exams: "الامتحانات", Announcements: "الإعلانات",
  Sunday: "الأحد", Monday: "الإثنين", Tuesday: "الثلاثاء", Wednesday: "الأربعاء", Thursday: "الخميس", Day: "اليوم", GPA: "المعدل", Subjects: "المواد", Messages: "الرسائل",
  Open: "فتح", Preview: "معاينة", Download: "تحميل", Specialization: "التخصص", Attendance: "الحضور", Actions: "إجراءات", Details: "التفاصيل", Edit: "تعديل", Delete: "حذف", Add: "إضافة"
};

function arMode(){return PortalLang.current==="ar"}
function tr(value){return arMode()?(AR[value]||value):value}
function localName(item){return arMode()?(item.ar||item.name||item.title):(item.name||item.title)}
function localText(item){return arMode()?(item.textAr||item.text):item.text}
function toast(message){const region=document.querySelector(".toast-region");if(!region)return;const el=document.createElement("div");el.className="toast";el.textContent=message;region.appendChild(el);setTimeout(()=>el.remove(),2600)}
function mediaMarkup(path,icon="fa-building-columns",label=""){const cleanPath=path||"im/academic-placeholder.jpg";const imageType=cleanPath.replace("im/","").replace(/\.(jpg|webp|png)$/i,"").replaceAll("-"," ");const safeLabel=(label||"").replace(/"/g,"&quot;");return `<div class="media-frame" data-media="${cleanPath}"><img src="${cleanPath}" alt="${safeLabel||imageType}" loading="lazy" onerror="this.remove();this.parentElement.classList.add('image-needed')"><span class="media-icon"><i class="fa-solid ${icon}"></i></span><small>${safeLabel||t("heroImageSlot")}</small></div>`}
function card({title,meta,text,href="#",image="im/academic-placeholder.jpg",icon="fa-building-columns",action}){return `<article class="card reveal">${mediaMarkup(image,icon,title)}<span class="meta">${meta}</span><h3>${title}</h3><p>${text}</p><a class="primary-btn" href="${href}"><i class="fa-solid fa-arrow-right"></i><span>${action||tr("Open")}</span></a></article>`}

function renderFooter(){document.querySelectorAll(".site-footer").forEach(f=>{f.innerHTML=`<div class="footer-grid"><div><img class="footer-logo" src="im/logo.png" alt="Chadli Bendjedid University logo"><strong>${t("brand")}</strong><p>${t("aboutIntro")}</p><p><i class="fa-solid fa-location-dot"></i> ${t("location")} · 1992</p></div><div><strong>${t("faculties")}</strong><p>${tr("Technology")} · ${tr("Computer Science")}</p></div><div><strong>${t("services")}</strong><p>${tr("Library")} · ${tr("E-learning")} · ${tr("Certificates")}</p></div><div><strong>${t("contact")}</strong><p>${t("location")}</p><a href="https://www.google.com/maps/dir//جامعة+الشاذلي+بن+جديد"><i class="fa-solid fa-map-location-dot"></i> ${t("openMaps")}</a></div></div>`})}
function renderFaculty(){const images=["im/tarf.jpg","im/opus.jpg","im/master.jpg","im/resrsh.jpg"];document.querySelectorAll("[data-faculty-cards]").forEach(w=>w.innerHTML=DATA.faculties.map((f,i)=>card({title:localName(f),meta:`${f.students} ${t("students")} · ${f.teachers} ${t("teachers")}`,text:f.spec.map(tr).join(" · "),href:"specialization.html",image:images[i%images.length],icon:"fa-building-columns"})).join(""));document.querySelectorAll("[data-faculty-tree]").forEach(w=>w.innerHTML=`<div class="tree">${DATA.faculties.map(f=>`<details><summary><i class="fa-solid fa-building-columns"></i>${localName(f)}</summary>${f.spec.map(s=>`<details><summary><i class="fa-solid fa-graduation-cap"></i>${tr(s)}</summary><a href="year.html">L1</a> · <a href="year.html">L2</a> · <a href="year.html">L3</a><p><a href="lessons.html">${t("lessons")}</a> · <a href="schedule.html">${t("schedule")}</a> · <a href="students.html">${t("students")}</a></p></details>`).join("")}</details>`).join("")}</div>`)}
function renderNews(){const list=document.querySelector("[data-news-list]");if(!list)return;const limit=Number(list.dataset.limit||99);const q=(document.querySelector("[data-filter-input='news']")?.value||"").toLowerCase();const cat=document.querySelector("[data-filter-category='news']")?.value||"all";const items=DATA.news.filter(n=>(cat==="all"||n.cat===cat)&&(n.title.toLowerCase().includes(q)||n.text.toLowerCase().includes(q)||n.ar.includes(q))).slice(0,limit);list.innerHTML=items.map(n=>card({title:arMode()?n.ar:n.title,meta:tr(n.cat),text:localText(n),href:"news.html",image:n.image,icon:n.icon})).join("");const featured=document.querySelector("[data-featured-news]");if(featured)featured.innerHTML=`<span class="meta"><i class="fa-solid ${DATA.news[0].icon}"></i>${tr(DATA.news[0].cat)}</span><h2>${arMode()?DATA.news[0].ar:DATA.news[0].title}</h2><p>${localText(DATA.news[0])}</p>`;const trending=document.querySelector("[data-trending-news]");if(trending)trending.innerHTML=DATA.news.map(n=>`<p><a href="#"><i class="fa-solid ${n.icon}"></i>${arMode()?n.ar:n.title}</a></p>`).join("");const p=document.querySelector("[data-pagination='news']");if(p)p.innerHTML=`<button class="active">1</button><button>2</button>`}
function renderEvents(){const eventDays=DATA.events.map(e=>Number(e.date.slice(-2)));document.querySelectorAll("[data-events-list]").forEach(w=>{const limit=Number(w.dataset.limit||99);w.innerHTML=DATA.events.slice(0,limit).map((e,i)=>card({title:arMode()?e.ar:e.title,meta:`${e.date} · ${arMode()?e.placeAr:e.place}`,text:arMode()?"فعالية أكاديمية لقسم الإعلام الآلي.":"Academic Informatics department event.",href:"#",image:e.image,icon:e.icon,action:arMode()?"التفاصيل":"Details"}).replace("<article",`<article data-event="${i}"`)).join("")});document.querySelectorAll("[data-event]").forEach(el=>el.onclick=(ev)=>{ev.preventDefault();const e=DATA.events[Number(el.dataset.event)];document.querySelector("[data-event-detail]").innerHTML=`<h2>${arMode()?e.ar:e.title}</h2><p>${e.date} · ${arMode()?e.placeAr:e.place}</p><button class="primary-btn"><i class="fa-solid fa-ticket"></i><span>${arMode()?"تسجيل":"Register"}</span></button>`;document.querySelector("[data-event-dialog]")?.showModal()});const cal=document.querySelector("[data-calendar]");if(cal){const monthLabel=arMode()?"جوان 2026":"June 2026";cal.innerHTML=`<h2>${t("calendar")}</h2><p class="calendar-month">${monthLabel}</p><div class="calendar-grid">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=>`<span class="calendar-head">${arMode()?["أحد","إثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"][["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(d)]:d}</span>`).join("")}${Array.from({length:30},(_,i)=>{const day=i+1;const has=eventDays.includes(day);return`<span class="${has?"has-event":""}"${has?` title="${arMode()?"فعالية":"Event"}"`:""}>${day}</span>`}).join("")}</div>`}const cd=document.querySelector("[data-countdown]");if(cd){const next=DATA.events.map(e=>new Date(e.date).getTime()).filter(t=>t>Date.now()).sort((a,b)=>a-b)[0]||new Date("2026-06-12").getTime();const tick=()=>{const diff=Math.max(0,next-Date.now());const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);cd.innerHTML=[d,h,m,s].map(n=>`<span>${String(n).padStart(2,"0")}</span>`).join("")};tick();setInterval(tick,1000)}}
function renderLessons(){
const w=document.querySelector("[data-lessons-list]");
if(!w)return;

const q=(document.querySelector("[data-filter-input='lessons']")?.value||"").toLowerCase();
const cat=document.querySelector("[data-filter-category='lessons']")?.value||"all";

w.innerHTML=DATA.lessons
.filter(l=>
(cat==="all"||l.type===cat)&&
(l.title.toLowerCase().includes(q)||l.ar.includes(q))
)

.map(l=>card({
title:localName(l),
meta:`${tr(l.type)} · ${l.year} · ${l.teacher}`,
text:arMode()
?"مورد رسمي لقسم الإعلام الآلي مرتبط بالجدول والأعمال الموجهة والتطبيقية."
:"Official Informatics module resource aligned with lectures, tutorials, and labs.",
href:l.link || "#",
image:l.image,
icon:l.icon
})

.replace("</article>",`

<button class="chip" data-preview="${localName(l)}">
<i class="fa-solid fa-eye"></i>
<span>${tr("Preview")}</span>
</button>

<button class="chip">
<i class="fa-solid fa-download"></i>
<span>${tr("Download")}</span>
</button>

</article>`))

.join("");

document.querySelectorAll("[data-preview]").forEach(b=>
b.onclick=()=>{
document.querySelector("[data-preview-detail]").innerHTML=`
<h2>${b.dataset.preview}</h2>

<div class="media-placeholder" style="min-height:280px">
<i class="fa-solid fa-file-pdf"></i>
<span>${arMode()?"نظام معاينة PDF":"PDF Preview System"}</span>
</div>
`;

document.querySelector("[data-preview-dialog]")?.showModal();
});
}
function getStudents(){const saved=localStorage.getItem("portalStudents");if(!saved)return DATA.students;try{return JSON.parse(saved)}catch{return DATA.students}}
function saveStudents(students){localStorage.setItem("portalStudents",JSON.stringify(students))}
function renderStudents(){const w=document.querySelector("[data-students-list]");if(!w)return;const students=getStudents();const q=(document.querySelector("[data-filter-input='students']")?.value||"").toLowerCase();const year=document.querySelector("[data-filter-category='students']")?.value||"all";const spec=document.querySelector("[data-filter-specialization='students']")?.value||"all";const filtered=students.filter(s=>{const text=`${s.id} ${s.name} ${s.ar||""} ${s.specialization}`.toLowerCase();return(year==="all"||s.year===year)&&(spec==="all"||s.specialization===spec)&&text.includes(q)});w.innerHTML=filtered.length?`<div class="student-table"><table><thead><tr><th>ID</th><th>${arMode()?"الطالب":"Student"}</th><th>${tr("Specialization")}</th><th>${arMode()?"السنة":"Year"}</th><th>${tr("GPA")}</th><th>${tr("Attendance")}</th><th>${tr("Actions")}</th></tr></thead><tbody>${filtered.map(s=>`<tr><td>${s.id}</td><td><strong>${localName(s)}</strong></td><td>${s.specialization}</td><td>${s.year}</td><td>${s.gpa}</td><td>${s.attendance}%</td><td class="student-actions"><button class="chip" data-student-detail="${s.id}"><i class="fa-solid fa-eye"></i><span>${tr("Details")}</span></button><button class="chip" data-student-edit="${s.id}"><i class="fa-solid fa-pen"></i><span>${tr("Edit")}</span></button><button class="chip danger" data-student-delete="${s.id}"><i class="fa-solid fa-trash"></i><span>${tr("Delete")}</span></button></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty-state"><i class="fa-solid fa-magnifying-glass"></i><h3>${arMode()?"لا توجد نتائج":"No students found"}</h3><p>${arMode()?"جرّب بحثا أو مرشحا آخر.":"Try another search or filter."}</p></div>`;const p=document.querySelector("[data-pagination='students']");if(p)p.innerHTML=`<button class="active">1</button>`;wireStudentActions()}
function renderServices(){const images=["im/photo_2026-05-07_01-27-04.jpg","im/copm.jpg","im/master.jpg","im/opus.jpg","im/tarf.jpg","im/resrsh.jpg","im/669074616_1589208966544165_1670925353777280780_n.jpg","im/photo_2026-05-07_01-27-04.jpg"];document.querySelectorAll("[data-services-list]").forEach(w=>w.innerHTML=DATA.services.map(([name,icon],i)=>card({title:tr(name),meta:t("services"),text:arMode()?"خدمة رقمية جامعية لقسم الإعلام الآلي.":"Digital university service for Informatics academic life.",href:"dashboard.html",image:images[i%images.length],icon})).join(""))}
function renderAcademics(){const teachers=document.querySelector("[data-teacher-list]");if(teachers)teachers.innerHTML=DATA.teachers.map(n=>`<li><i class="fa-solid fa-user-tie"></i>${n}</li>`).join("");const tags=document.querySelector("[data-module-tags]");if(tags)tags.innerHTML=DATA.modules.map(n=>`<span class="tag"><i class="fa-solid fa-book"></i>${tr(n)}</span>`).join("");const board=document.querySelector("[data-year-board]");if(board){const year=document.querySelector("[data-year-tabs] .active")?.dataset.year||"L2";board.innerHTML=["Modules","Lessons","TD / TP","Schedule","Exams","Students","Announcements"].map(item=>`<article class="card"><span class="meta">${year}</span><h3><i class="fa-solid fa-layer-group"></i>${tr(item)}</h3><p>${arMode()?"خدمات ومحتوى أكاديمي لقسم الإعلام الآلي.":"Academic content and services for the Informatics department."}</p><a class="primary-btn" href="${item==="Schedule"?"schedule.html":item==="Students"?"students.html":"lessons.html"}"><i class="fa-solid fa-arrow-right"></i><span>${tr("Open")}</span></a></article>`).join("")}document.querySelectorAll("[data-year-tabs] button").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-year-tabs] button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderAcademics()})}
function renderSchedule(){const w=document.querySelector("[data-schedule-table]");if(!w)return;const slots=[...new Set(DATA.timetable.flatMap(d=>d.slots.map(s=>s.time)))];w.innerHTML=`<table class="timetable"><thead><tr><th>${tr("Day")}</th>${slots.map(s=>`<th>${s}</th>`).join("")}</tr></thead><tbody>${DATA.timetable.map(day=>`<tr><th>${tr(day.day)}<small>${day.label}</small></th>${slots.map(time=>{const sessions=day.slots.filter(s=>s.time===time);return`<td>${sessions.length?sessions.map(s=>`<span class="session session-${s.type.toLowerCase()}"><strong>${tr(s.module)}</strong><small>${s.group} · ${tr(s.type)} · ${s.teacher}</small><em>${s.room}</em></span>`).join(""):`<span class="session is-empty"><small>—</small></span>`}</td>`}).join("")}</tr>`).join("")}</tbody></table>`}
function openStudentModal(mode,id=""){const dialog=document.querySelector("[data-student-dialog]");const body=document.querySelector("[data-student-dialog-body]");if(!dialog||!body)return;const students=getStudents();const student=students.find(s=>s.id===id)||{id:`INF-${Date.now().toString().slice(-4)}`,name:"",ar:"",year:"L2",specialization:"Artificial Intelligence",gpa:"12.00",attendance:90};if(mode==="detail"){body.innerHTML=`<h2>${localName(student)}</h2><div class="student-detail-grid"><p><strong>ID:</strong> ${student.id}</p><p><strong>${tr("Specialization")}:</strong> ${student.specialization}</p><p><strong>${tr("GPA")}:</strong> ${student.gpa}</p><p><strong>${tr("Attendance")}:</strong> ${student.attendance}%</p><p><strong>${arMode()?"السنة":"Year"}:</strong> ${student.year}</p></div>`}else{body.innerHTML=`<h2>${mode==="add"?tr("Add"):tr("Edit")} ${arMode()?"طالب":"Student"}</h2><form data-student-form data-mode="${mode}" data-id="${student.id}"><label>ID<input name="id" value="${student.id}" required></label><label>${arMode()?"الاسم":"Name"}<input name="name" value="${student.name}" required></label><label>${arMode()?"الاسم بالعربية":"Arabic name"}<input name="ar" value="${student.ar||""}"></label><label>${arMode()?"السنة":"Year"}<select name="year"><option ${student.year==="L1"?"selected":""}>L1</option><option ${student.year==="L2"?"selected":""}>L2</option><option ${student.year==="L3"?"selected":""}>L3</option></select></label><label>${tr("Specialization")}<select name="specialization">${["Artificial Intelligence","Computer Science","Web Development","Networking","Databases","Operating Systems","Programming","Cybersecurity"].map(spec=>`<option ${student.specialization===spec?"selected":""}>${spec}</option>`).join("")}</select></label><label>${tr("GPA")}<input name="gpa" type="number" step="0.01" min="0" max="20" value="${student.gpa}" required></label><label>${tr("Attendance")}<input name="attendance" type="number" min="0" max="100" value="${student.attendance}" required></label><button class="primary-btn"><i class="fa-solid fa-floppy-disk"></i><span>${arMode()?"حفظ":"Save"}</span></button></form>`}dialog.showModal()}
function wireStudentActions(){document.querySelectorAll("[data-student-detail]").forEach(b=>b.onclick=()=>openStudentModal("detail",b.dataset.studentDetail));document.querySelectorAll("[data-student-edit]").forEach(b=>b.onclick=()=>openStudentModal("edit",b.dataset.studentEdit));document.querySelectorAll("[data-student-delete]").forEach(b=>b.onclick=()=>{if(!confirm(arMode()?"هل تريد حذف هذا الطالب؟":"Delete this student?"))return;saveStudents(getStudents().filter(s=>s.id!==b.dataset.studentDelete));toast(arMode()?"تم حذف الطالب":"Student deleted");renderStudents()})}
function wireStudentManagement(){document.querySelector("[data-add-student]")?.addEventListener("click",()=>openStudentModal("add"));document.querySelector("[data-reset-students]")?.addEventListener("click",()=>{localStorage.removeItem("portalStudents");toast(arMode()?"تمت استعادة القائمة الأصلية":"Default student list restored");renderStudents()});document.querySelector("[data-student-dialog-close]")?.addEventListener("click",()=>document.querySelector("[data-student-dialog]")?.close());document.addEventListener("submit",e=>{const form=e.target.closest("[data-student-form]");if(!form)return;e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());data.attendance=Number(data.attendance);const students=getStudents();const index=students.findIndex(s=>s.id===form.dataset.id);if(index>=0&&form.dataset.mode==="edit")students[index]=data;else students.push(data);saveStudents(students);document.querySelector("[data-student-dialog]")?.close();toast(arMode()?"تم حفظ بيانات الطالب":"Student saved");renderStudents()})}
function wireForms(){document.querySelectorAll("[data-filter-input], [data-filter-category], [data-filter-specialization]").forEach(el=>el.addEventListener("input",()=>{renderNews();renderLessons();renderStudents()}));document.querySelectorAll("[data-close-dialog]").forEach(b=>b.onclick=()=>b.closest("dialog").close());document.querySelector("[data-print]")?.addEventListener("click",()=>print());document.querySelector("[data-newsletter]")?.addEventListener("submit",e=>{e.preventDefault();toast(arMode()?"تم الاشتراك بنجاح":"Subscribed successfully")});document.querySelector("[data-contact-form]")?.addEventListener("submit",e=>{e.preventDefault();toast(arMode()?"تم إرسال الرسالة":"Message sent")});document.querySelector("[data-global-search]")?.addEventListener("submit",e=>{e.preventDefault();location.href="faculty.html"})}
function updateAuthLink(){const link=document.querySelector("[data-auth-link]");if(!link)return;const logged=localStorage.getItem("portalLoggedIn")==="true";link.href=logged?"dashboard.html":"login.html";link.innerHTML=`<i class="fa-solid ${logged?"fa-id-card":"fa-user"}"></i><span>${logged?t("profile"):t("login")}</span>`}
function ensureFloatingActions(){if(document.querySelector("[data-floating-actions]"))return;const stack=document.createElement("div");stack.className="fab-stack";stack.dataset.floatingActions="true";stack.innerHTML=`<a href="dashboard.html" aria-label="Dashboard"><i class="fa-solid fa-table-cells-large"></i></a><a href="schedule.html" aria-label="Schedule"><i class="fa-solid fa-calendar-days"></i></a><a href="lessons.html" aria-label="Lessons"><i class="fa-solid fa-file-pdf"></i></a>`;document.body.appendChild(stack)}
function renderAll(){renderFooter();renderFaculty();renderNews();renderEvents();renderLessons();renderStudents();renderServices();renderAcademics();renderSchedule();updateAuthLink();ensureFloatingActions();document.querySelectorAll(".reveal,.card").forEach(el=>el.classList.add("is-visible"))}
document.addEventListener("DOMContentLoaded",()=>{renderAll();wireForms();wireStudentManagement()});
document.addEventListener("languagechange",renderAll);
