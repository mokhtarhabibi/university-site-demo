/* Icon-only navigation with click and hover friendly mega menus. */
window.PortalMenuData = {
  home: [
    ["index.html", "Home", "الرئيسية", "Portal entrance", "مدخل البوابة", "fa-house"],
    ["about.html", "About", "عن الجامعة", "History, mission, and access", "التاريخ والرسالة والوصول", "fa-landmark"],
    ["services.html", "Services", "الخدمات", "Digital student services", "خدمات الطالب الرقمية", "fa-briefcase"],
    ["dashboard.html", "Dashboard", "لوحة التحكم", "Student academic space", "فضاء الطالب الأكاديمي", "fa-table-cells-large"]
  ],
  faculty: [
    ["faculty.html", "Faculties", "الكليات", "Academic structure", "الهيكل الأكاديمي", "fa-building-columns"],
    ["specialization.html", "Computer Science", "الإعلام الآلي", "AI and informatics track", "مسار الذكاء الاصطناعي والإعلام الآلي", "fa-brain"],
    ["year.html", "L1 / L2 / L3", "L1 / L2 / L3", "Study years and modules", "سنوات الدراسة والمقاييس", "fa-layer-group"],
    ["lessons.html", "Lessons", "الدروس", "PDF, TD, and TP resources", "ملفات PDF والأعمال الموجهة والتطبيقية", "fa-file-pdf"],
    ["schedule.html", "Schedule", "الجدول", "Weekly timetable", "الجدول الأسبوعي", "fa-calendar-days"],
    ["students.html", "Students", "الطلبة", "Student directory", "دليل الطلبة", "fa-user-graduate"]
  ],
  news: [
    ["news.html", "News", "الأخبار", "Research and campus updates", "أخبار البحث والحرم", "fa-newspaper"],
    ["events.html", "Events", "الفعاليات", "Workshops and conferences", "ورشات ومؤتمرات", "fa-calendar-check"],
    ["news.html#announcements", "Announcements", "الإعلانات", "Official notices", "إعلانات رسمية", "fa-bullhorn"]
  ],
  contact: [
    ["contact.html", "Contact", "اتصل بنا", "Forms, hours, and transport", "النماذج والأوقات والنقل", "fa-envelope"],
    ["contact.html#maps", "Google Maps", "خرائط جوجل", "Directions to El Tarf campus", "اتجاهات إلى حرم الطارف", "fa-map-location-dot"],
    ["login.html", "Login", "تسجيل الدخول", "Secure student access", "دخول الطالب الآمن", "fa-user-lock"]
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector("[data-mega-menu]");
  let timer;

  function isArabic() {
    return PortalLang.current === "ar";
  }

  function label(item) {
    return isArabic() ? item[2] : item[1];
  }

  function description(item) {
    return isArabic() ? item[4] : item[3];
  }

  function open(key) {
    clearTimeout(timer);
    const groups = PortalMenuData[key] || [];
    menu.innerHTML = `
      <div class="mega-grid">
        ${groups.map((item) => `
          <a class="mega-item" href="${item[0]}">
            <i class="fa-solid ${item[5]}"></i>
            <strong>${label(item)}</strong>
            <span>${description(item)}</span>
          </a>`).join("")}
        <div class="mega-column">
          <strong><i class="fa-solid fa-sitemap"></i>${isArabic() ? "هيكل الكلية" : "Faculty hierarchy"}</strong>
          <div class="tree">
            <details open>
              <summary><i class="fa-solid fa-building-columns"></i>${isArabic() ? "كلية التكنولوجيا" : "Technology Faculty"}</summary>
              <details>
                <summary><i class="fa-solid fa-brain"></i>${isArabic() ? "الإعلام الآلي والذكاء الاصطناعي" : "Computer Science and AI"}</summary>
                <a href="year.html">L1</a> · <a href="lessons.html">${t("lessons")}</a> · <a href="schedule.html">${t("schedule")}</a> · <a href="students.html">${t("students")}</a>
              </details>
            </details>
          </div>
        </div>
      </div>`;
    menu.classList.add("open");
  }

  function closeSoon() {
    timer = setTimeout(() => menu.classList.remove("open"), 450);
  }

  document.querySelectorAll("[data-menu]").forEach((button) => {
    button.addEventListener("mouseenter", () => open(button.dataset.menu));
    button.addEventListener("click", (event) => {
      event.preventDefault();
      open(button.dataset.menu);
    });
    button.addEventListener("mouseleave", closeSoon);
  });

  menu.addEventListener("mouseenter", () => clearTimeout(timer));
  menu.addEventListener("mouseleave", closeSoon);
  document.addEventListener("languagechange", () => {
    if (menu.classList.contains("open")) menu.classList.remove("open");
  });
});
