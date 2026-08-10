/* Dashboard widgets, charts UI, notifications, and logout behavior. */
document.addEventListener("DOMContentLoaded", () => {
  const isArabic = () => PortalLang.current === "ar";
  const text = (en, ar) => (isArabic() ? ar : en);

  const widgets = document.querySelector("[data-dashboard-widgets]");
  if (widgets) {
    widgets.innerHTML = [
      ["128", "Total students", "إجمالي الطلبة", "fa-users"],
      ["11", "Active teachers", "الأساتذة النشطون", "fa-user-tie"],
      ["3", "Upcoming exams", "امتحانات قادمة", "fa-clipboard-check"],
      ["92%", "Attendance", "الحضور", "fa-user-check"],
      ["13.84", "Average grades", "متوسط النقاط", "fa-chart-line"],
      ["7", "Informatics modules", "مقاييس الإعلام الآلي", "fa-laptop-code"]
    ].map(([value, en, ar, icon]) => `
      <article class="widget">
        <i class="fa-solid ${icon}"></i>
        <span>${text(en, ar)}</span>
        <strong>${value}</strong>
        <p>${text("Live academic management metric", "مؤشر مباشر للتسيير الأكاديمي")}</p>
      </article>`).join("");
  }

  const grades = document.querySelector("[data-grade-bars]");
  if (grades) {
    grades.innerHTML = [
      ["SE 1 (Operating Systems 1)", "أنظمة التشغيل 1", 84],
      ["DEV-WEB (Web Development)", "تطوير الويب", 91],
      ["BDD (Databases)", "قواعد البيانات", 88],
      ["POO (Object-Oriented Programming)", "البرمجة كائنية التوجه", 86],
      ["Réseau (Networking)", "الشبكات", 82],
      ["TL / THL", "نظرية اللغات", 79]
    ].map(([en, ar, value]) => `
      <div class="progress-row">
        <span>${text(en, ar)}</span>
        <div class="bar"><span style="--value:${value}%"></span></div>
      </div>`).join("");
  }

  const mini = document.querySelector("[data-mini-schedule]");
  if (mini) {
    mini.innerHTML = [
      ["08:00 - 09:30", "SE 1 Lecture", "محاضرة أنظمة التشغيل 1", "Mme Gasmi", "Amphi 1"],
      ["09:30 - 11:00", "POO Lecture", "محاضرة البرمجة كائنية التوجه", "Mr. Touahri", "Amphi 1"],
      ["12:30 - 14:00", "BDD Lecture", "محاضرة قواعد البيانات", "Mr. Betouil", "Amphi 1"],
      ["12:30 - 14:00", "THL Lecture", "محاضرة نظرية اللغات الشكلية", "Mme Matallah", "Amphi 1"]
    ].map(([time, en, ar, teacher, room]) => `
      <div class="mini-item">
        <span><i class="fa-solid fa-clock"></i>${time} · ${text(en, ar)}</span>
        <b>${teacher} · ${room}</b>
      </div>`).join("");
  }

  const notes = document.querySelector("[data-notifications]");
  if (notes) {
    notes.innerHTML = [
      ["DEV-WEB lecture with Mr. Chemam is scheduled Sunday at 12:30 in Amphi 1.", "محاضرة تطوير الويب مع Mr. Chemam يوم الأحد 12:30 في Amphi 1.", "fa-code"],
      ["BDD lecture with Mr. Betouil is scheduled Wednesday at 12:30.", "محاضرة قواعد البيانات مع Mr. Betouil يوم الأربعاء 12:30.", "fa-database"],
      ["Réseau labs with Mr. Frihia run Thursday for G1, G2, and G3.", "أعمال تطبيقية في الشبكات مع Mr. Frihia يوم الخميس للأفواج G1 و G2 و G3.", "fa-network-wired"],
      ["THL lecture with Mme Matallah is scheduled Thursday at 12:30.", "محاضرة THL مع Mme Matallah يوم الخميس 12:30.", "fa-language"]
    ].map(([en, ar, icon]) => `<li><i class="fa-solid ${icon}"></i>${text(en, ar)}</li>`).join("");
  }

  const cal = document.querySelector("[data-calendar-mini]");
  if (cal) {
    cal.innerHTML = `
      <div class="activity-feed">
        <div><strong>Sunday</strong><span>DEV-WEB · Mr. Chemam</span></div>
        <div><strong>Monday</strong><span>SE 1 · Mme Gasmi / Mme Ziani</span></div>
        <div><strong>Tuesday</strong><span>POO · Mr. Touahri</span></div>
        <div><strong>Wednesday</strong><span>BDD · Mr. Betouil / Ms. Boutabia</span></div>
        <div><strong>Thursday</strong><span>Réseau · Mme Ahmed Malek / Mr. Frihia</span></div>
      </div>`;
  }

  document.querySelector("[data-logout]")?.addEventListener("click", () => {
    localStorage.removeItem("portalLoggedIn");
    location.href = "login.html";
  });
});
