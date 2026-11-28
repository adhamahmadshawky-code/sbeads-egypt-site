/* ============================================================
   SBeads Egypt - إعدادات الموقع
   كل اللي محتاج تعديله قبل التسليم موجود في الملف ده بس.
   ============================================================ */

const SITE_CONFIG = {
  brandName: "SBeads Egypt",
  brandNameAr: "إس بيدز إيجيبت",

  /* مهم جدًا قبل ما توري الموقع للعميل:
     حط رقم الواتساب بتاع البراند هنا بصيغة دولية من غير + أو مسافات.
     مثال: "201012345678"
     الرقم ده اللي بتوصله طلبات المنتجات من زراير الموقع. */
  whatsappNumber: "20XXXXXXXXXX", // TODO: replace with the brand's WhatsApp number

  /* قناة الطلب: "instagram" (الحالي) أو "whatsapp".
     whatsapp = تظهر زراير واتساب وبتفتح wa.me برسالة جاهزة (محتاج whatsappNumber).
     instagram = بتفتح رسالة إنستجرام وبتنسخ مسودة الرسالة للكليبورد. */
  orderChannel: "instagram",

  instagram: "https://www.instagram.com/sbead.egy/",
  instagramDm: "https://ig.me/m/sbead.egy",
  instagramHandle: "sbead.egy",
  tiktok: "https://www.tiktok.com/@sbeads.egypt",

  city: "بورسعيد",
  shippingNote: "شحن لكل محافظات مصر",
  freebiesNote: "هدايا مجانية مع كل طلب",
  customOrdersNote: "الطلبات المفصلة مفتوحة",

  /* علامة الديمو - شيلها لما الموقع يبقى رسمي */
  demoMode: true,
};

/* ============================================================
   المنتجات - محتوى تجريبي من إنستجرام البراند
   الأسعار أسعار عرض تجريبية، عدلها على أسعار العميل الحقيقية.
   ============================================================ */

const PRODUCTS = [
  {
    id: "lalaloopsy-charms",
    name: "تشارمز لالالوبسي",
    nameEn: "Lalaloopsy Charms",
    description: "تشارم شنطة على شكل دمية لالالوبسي مع سلسلة خرز ملونة وقلوب ونجوم.",
    price: 0, // 0 = السعر عند الطلب
    image: "assets/products/lalaloopsy-charms.jpg",
    tag: "جديد",
  },
  {
    id: "hello-kitty-costume-charms",
    name: "تشارمز هالو كيتي بالكوستيوم",
    nameEn: "Hello Kitty In Costume",
    description: "اختاري شخصيتك المفضلة: فوكس، باني، يلو أو جوست كيتي. تشارم خرز بشكل كيتي.",
    price: 0,
    image: "assets/products/hello-kitty-costume-charms.jpg",
    tag: "الأكثر طلبًا",
  },
  {
    id: "mlp-bag-charms",
    name: "تشارمز شنط ماي ليتل بوني",
    nameEn: "MLP Bag Charms",
    description: "تشارم شنطة بشخصيات ماي ليتل بوني مع خرز فراشات وقلوب بألوان قوس قزح.",
    price: 0,
    image: "assets/products/mlp-bag-charms.jpg",
    tag: "",
  },
  {
    id: "numnoms-lipgloss-charm",
    name: "تشارم نام نامز مع ليب جلوس",
    nameEn: "NumNoms Lipgloss Charm",
    description: "تشارم نام نامز شكل حلويات مع ليب جلوس صغير متعلق، كيوت وعملي.",
    price: 0,
    image: "assets/products/numnoms-lipgloss-charm.jpg",
    tag: "",
  },
  {
    id: "butter-bear-charm-pin",
    name: "تشارم باتر بير + بينز هدية",
    nameEn: "Butter Bear Charm & Pin",
    description: "تشارم الدب الزبده الناعم، ومعاه بينز هدية مع كل تشارم.",
    price: 0,
    image: "assets/products/butter-bear-charm-pin.jpg",
    tag: "هدية مع الطلب",
  },
];
