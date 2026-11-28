/* SBeads Egypt - بناء الكتالوج وقنوات الطلب (إنستجرام / واتساب) */

(function () {
  "use strict";

  var cfg = SITE_CONFIG;

  // رقم الواتساب لسه متظبطش؟
  var waReady = /^\d{10,15}$/.test(cfg.whatsappNumber);

  var channel = cfg.orderChannel === "whatsapp" ? "whatsapp" : "instagram";

  // نص الرسالة الجاهزة (مشترك بين القناتين)
  function draftText(productName) {
    return productName
      ? "أهلاً SBeads Egypt!\nعايز أطلب: " + productName + "\nممكن التفاصيل والسعر؟"
      : "أهلاً SBeads Egypt! عندي استفسار عن المنتجات.";
  }

  // واتساب (مخفي حاليًا، محتفظ بيه للتبديل)
  function waLink(productName) {
    var text = draftText(productName);
    return "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(text);
  }

  // نسخ الرسالة للكليبورد + توست
  var toastEl = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 4500);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function onOrderClick(name) {
    // الرابط بيتفتح بشكل طبيعي، والنسخ بيحصل في نفس الضغطة
    copyText(draftText(name)).then(function (ok) {
      showToast(ok
        ? "تم نسخ رسالة الطلب. الصقيها في شات إنستجرام وابعتيها."
        : "افتحي الشات واكتبي اسم المنتج: " + name);
    });
  }

  // بناء كروت المنتجات
  var IG_ICON = '<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-10.5a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>';
  var grid = document.getElementById("product-grid");

  PRODUCTS.forEach(function (p) {
    var orderBtn = channel === "whatsapp"
      ? '<a class="btn btn-order btn-order-wa" href="' + waLink(p.name) + '" target="_blank" rel="noopener">اطلبي واتساب</a>'
      : '<a class="btn btn-order btn-order-ig" data-product="' + p.name + '" href="' + cfg.instagramDm + '" target="_blank" rel="noopener">' + IG_ICON + "اطلبي من إنستجرام</a>";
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
      orderBtn +
      "</div></div>";

    grid.appendChild(card);
  });

  // زراير الطلب في إنستجرام: نسخ الرسالة عند الضغط
  grid.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".btn-order-ig") : null;
    if (b) onOrderClick(b.getAttribute("data-product"));
  });
  var heroOrder = document.getElementById("hero-order");
  if (heroOrder) heroOrder.addEventListener("click", function () { onOrderClick(null); });

  // واتساب: بيظهر بس لو orderChannel = "whatsapp"
  ["hero-whatsapp", "footer-whatsapp"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.href = waLink(null);
    el.hidden = channel !== "whatsapp";
  });
  if (channel === "whatsapp") {
    var ho = document.getElementById("hero-order");
    if (ho) ho.hidden = true;
  }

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
  if (channel === "whatsapp" && !waReady) {
    console.warn("[SBeads demo] whatsappNumber in config.js is still the placeholder - replace it with the brand's real number.");
  }
})();
