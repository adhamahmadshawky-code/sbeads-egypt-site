/* SBeads Egypt - بناء الكتالوج ولينكات الواتساب */

(function () {
  "use strict";

  var cfg = SITE_CONFIG;

  // رقم الواتساب لسه متظبطش؟
  var waReady = /^\d{10,15}$/.test(cfg.whatsappNumber);

  function waLink(productName) {
    var text = productName
      ? "أهلاً SBeads Egypt! 🩷\nعايز أطلب: " + productName + "\nممكن التفاصيل والسعر؟"
      : "أهلاً SBeads Egypt! 🩷 عندي استفسار عن المنتجات.";
    return "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(text);
  }

  // بناء كروت المنتجات
  var grid = document.getElementById("product-grid");

  PRODUCTS.forEach(function (p) {
    var card = document.createElement("article");
    card.className = "card";

    var priceHtml =
      p.price > 0
        ? '<span class="price">' + p.price + " ج.م" + (cfg.demoMode ? "<small>سعر تجريبي</small>" : "") + "</span>"
        : '<span class="price">السعر عند الطلب</span>';

    card.innerHTML =
      '<div class="card-img">' +
      '<img src="' + p.image + '" alt="' + p.name + " - " + p.nameEn + '" loading="lazy" />' +
      (p.tag ? '<span class="card-tag">' + p.tag + "</span>" : "") +
      "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-name">' + p.name + "</h3>" +
      '<span class="card-name-en">' + p.nameEn + "</span>" +
      '<p class="card-desc">' + p.description + "</p>" +
      '<div class="card-foot">' +
      priceHtml +
      '<a class="btn btn-order" href="' + waLink(p.name) + '" target="_blank" rel="noopener">اطلبي واتساب 💬</a>' +
      "</div></div>";

    grid.appendChild(card);
  });

  // لينكات واتساب العامة (الهيرو + الفوتر)
  ["hero-whatsapp", "footer-whatsapp"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = waLink(null);
  });

  // لينكات السوشيال من الكونفيج
  var ig = document.getElementById("ig-link");
  if (ig) ig.href = cfg.instagram;
  var tt = document.getElementById("tt-link");
  if (tt) tt.href = cfg.tiktok;

  // علامة الديمو
  if (cfg.demoMode) {
    var fd = document.getElementById("footer-demo");
    if (fd) fd.hidden = false;
  }

  // لو رقم الواتساب لسه placeholder، نبين تنبيه في الكونسول بس (الموقع يفضل شغال)
  if (!waReady) {
    console.warn("[SBeads demo] whatsappNumber in config.js is still the placeholder - replace it with the brand's real number.");
  }
})();
