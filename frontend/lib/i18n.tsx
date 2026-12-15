"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "ar";

const dict = {
  en: {
    brand: "Podsmile",
    navHow: "How it works",
    navProduct: "Product",
    navFaq: "FAQ",
    navReviews: "Reviews",
    orderCod: "Order COD",
    cart: "Cart",
    cartEmpty: "Your cart is empty",
    checkout: "Checkout COD",
    addToCart: "Add to cart",
    buyCod: "Buy with COD",
    freeShipping: "Free UAE shipping",
    riskFree: "Pay on delivery",
    warranty: "1-Year Warranty",
    guarantee: "30-Day Guarantee",
    reviewsCount: "4.9/5 (1,284 reviews)",
    upsellTitle: "Add 60-Day Cleaning Tablets",
    upsellPrice: "+ AED 89.00",
    upsellDesc: "Two-month boost for your ultrasonic cycles.",
    upsellAdd: "Add",
    upsellAdded: "Added",
    accDetails: "Product Details",
    accShipping: "Shipping & Returns",
    accFaq: "Frequently Asked Questions",
    accDetailsBody: "The Podsmile pod uses 42,000 Hz ultrasonic waves to clean your aligners, retainers, and night guards at a microscopic level. It features a durable stainless steel tank and runs a quiet ~5 minute cycle.",
    accShippingBody: "We offer free shipping across the UAE. Orders are delivered within 1-3 business days. You can pay securely with Cash on Delivery when your package arrives.",
    accFaqBody: "Q: Is it safe for Invisalign?\nA: Yes, it is perfectly safe for all clear aligners and retainers.\n\nQ: Do I need the tablets?\nA: The pod cleans well with just water, but the tablets provide an extra boost for odor and tough stains.",
    heroTitle: "Ultrasonic clean for aligners, retainers & night guards",
    heroSub:
      "Clinical-grade 42,000 Hz technology — built for Dubai routines. Cash on delivery across the UAE.",
    trust1: "42,000 Hz ultrasonic",
    trust2: "Free UAE delivery",
    trust3: "Cash on delivery",
    trust4: "Stainless steel tank",
    problemTitle: "Cloudy trays. Stubborn odor. Daily friction.",
    problemBody:
      "Soaking alone leaves haze in the grooves. Brushing scratches clear plastic. Podsmile uses ultrasonic cavitation for a deeper, gentler clean.",
    problem: "Your problem",
    problemText: "Bacteria film and cloudy build-up on appliances you wear for hours.",
    solution: "Our solution",
    solutionText: "High-frequency ultrasonic waves + optional tablet boost.",
    result: "The result",
    resultText: "Clearer appliances, fresher feel, a simple nightly ritual.",
    cleansTitle: "What can Podsmile clean?",
    cleansBody:
      "Designed for oral appliances — aligners, retainers, night guards, mouthguards and more.",
    techTitle: "Trusted ultrasonic technology",
    techBody:
      "Ultrasonic cleaners have been used in clinical dental settings for decades. Podsmile brings that principle home: remove plaque haze and debris without damaging appliance shape.",
    whyNoUvTitle: "Why no UV?",
    whyNoUvBody:
      "UV light struggles in cloudy water and cannot reach every surface. Ultrasonic energy cleans mechanically across the whole appliance — even hard-to-reach areas.",
    howTitle: "How it works",
    howSub: "Just add water? Here’s the science — and the simple ritual.",
    videoPlaceholder: "Video slot — upload later",
    stepWave: "Ultrasonic waves",
    stepWaveBody: "High-frequency waves are generated in the water inside the pod.",
    stepCavitation: "Cavitation (nano-bubbles)",
    stepCavitationBody:
      "Millions of nano-scale bubbles form and burst, releasing energy that lifts plaque and debris.",
    stepMicro: "Microscopic action",
    stepMicroBody:
      "Energy works on a microscopic level to remove residue, bacteria film and cosmetic stains.",
    stepsTitle: "Deep clean at the touch of a button",
    step1: "Fill with water",
    step1Body: "Fill the stainless tank to MAX and plug in.",
    step2: "Place appliance in",
    step2Body: "Drop your aligner, retainer or guard. Add a tablet if you like.",
    step3: "Secure the lid",
    step3Body: "Close the lid and run a ~5 minute cycle.",
    step4: "Retrieve & rinse",
    step4Body: "Lift out a clearer appliance and rinse. Done.",
    colorsTitle: "Choose your finish",
    colorWhite: "Arctic White",
    colorBlue: "Sky Blue",
    specsTitle: "Technical specifications",
    kitTitle: "What’s in the kit",
    dentistsTitle: "Dentists trust ultrasonic cleaning",
    dentistsSub: "Clinicians who use ultrasonic cleaning in practice — the same principle Podsmile brings home.",
    reviewsTitle: "What customers say",
    faqTitle: "Got questions? We’ve got answers",
    ctaTitle: "Ready for a clearer appliance?",
    ctaBody: "Free UAE shipping. Pay only when it arrives.",
    productBadge: "Ultrasonic cleaner",
    saleFrom: "From",
    qty: "Quantity",
    emirate: "Emirate",
    continueShopping: "Continue shopping",
    remove: "Remove",
    total: "Total",
    delivery: "Delivery",
    free: "Free",
    checkoutTitle: "Checkout",
    firstName: "First name",
    lastName: "Last name (optional)",
    cityArea: "City / area",
    cityPlaceholder: "e.g. Dubai · Abu Dhabi · Sharjah",
    mobileNumber: "Mobile number",
    mobileHint: "UAE mobile · e.g. 50 123 4567",
    mobilePlaceholder: "50 XXX XXXX",
    placeOrder: "Place order",
    placingOrder: "Placing order…",
    noCardCod: "No card · Cash on delivery",
    callConfirm: "Cash on delivery · We will call to confirm your address and delivery time",
    agreeTerms: "By placing the order you agree to the Terms of use and Privacy policy.",
    termsOfUse: "Terms of use",
    privacyPolicy: "Privacy policy",
    closeCheckout: "Close",
    unlockedFreeDelivery: "You unlocked free UAE delivery",
    langSwitch: "AR",
  },
  ar: {
    brand: "Podsmile",
    navHow: "طريقة الاستخدام",
    navProduct: "المنتج",
    navFaq: "الأسئلة",
    navReviews: "التقييمات",
    orderCod: "اطلب الدفع عند الاستلام",
    cart: "السلة",
    cartEmpty: "سلتك فارغة",
    checkout: "إتمام الطلب — دفع عند الاستلام",
    addToCart: "أضف إلى السلة",
    buyCod: "اشترِ بالدفع عند الاستلام",
    freeShipping: "توصيل مجاني داخل الإمارات",
    riskFree: "ادفع عند الاستلام",
    warranty: "ضمان لمدة سنة",
    guarantee: "ضمان 30 يوم",
    reviewsCount: "4.9/5 (1,284 تقييم)",
    upsellTitle: "أضف أقراص التنظيف (تكفي 60 يوم)",
    upsellPrice: "+ 89.00 درهم",
    upsellDesc: "دفعة إضافية لدورات التنظيف فوق الصوتي.",
    upsellAdd: "إضافة",
    upsellAdded: "تمت الإضافة",
    accDetails: "تفاصيل المنتج",
    accShipping: "الشحن والاسترجاع",
    accFaq: "الأسئلة الشائعة",
    accDetailsBody: "يستخدم جهاز بودسمايل موجات فوق صوتية بتردد 42,000 هرتز لتنظيف التقويم والريتينر على مستوى مجهري. يتميز بخزان متين من الستانلس ستيل ودورة هادئة تستغرق حوالي 5 دقائق.",
    accShippingBody: "نوفر شحن مجاني لجميع أنحاء الإمارات. تصل الطلبات خلال 1-3 أيام عمل. يمكنك الدفع بأمان عند الاستلام.",
    accFaqBody: "س: هل هو آمن لتقويم إنفزلاين؟\nج: نعم، آمن تماماً لجميع أنواع التقويم الشفاف والريتينر.\n\nس: هل أحتاج إلى الأقراص؟\nج: ينظف الجهاز جيداً بالماء فقط، لكن الأقراص توفر دفعة إضافية لإزالة الروائح والبقع الصعبة.",
    heroTitle: "تنظيف بالموجات فوق الصوتية لتقويم الشفّاف والريتينر وواقي الأسنان",
    heroSub:
      "تقنية 42,000 هرتز بمستوى عيادي — لروتين دبي. الدفع عند الاستلام في كل الإمارات.",
    trust1: "42,000 هرتز فوق صوتي",
    trust2: "توصيل مجاني للإمارات",
    trust3: "الدفع عند الاستلام",
    trust4: "خزان ستانلس ستيل",
    problemTitle: "تقويم غائم. رائحة مزعجة. عناء يومي.",
    problemBody:
      "النقع وحده يترك الضباب في الشقوق. والفرشاة تخدش البلاستيك الشفاف. بودسمايل يستخدم التجويف فوق الصوتي لتنظيف أعمق وألطف.",
    problem: "المشكلة",
    problemText: "طبقة بكتيريا وتراكم غائم على أجهزة ترتديها لساعات.",
    solution: "الحل",
    solutionText: "موجات فوق صوتية عالية التردد + أقراص تنظيف اختيارية.",
    result: "النتيجة",
    resultText: "أجهزة أنظف، إحساس أنقى، وطقس ليلي بسيط.",
    cleansTitle: "ماذا ينظّف بودسمايل؟",
    cleansBody:
      "مصمم لأجهزة الفم — التقويم الشفاف، الريتينر، واقي الليل، واقيات الأسنان والمزيد.",
    techTitle: "تقنية فوق صوتية موثوقة",
    techBody:
      "أجهزة التنظيف فوق الصوتي تُستخدم في العيادات منذ عقود. بودسمايل يجلب هذا المبدأ للمنزل: إزالة الضباب والبقايا دون إتلاف شكل الجهاز.",
    whyNoUvTitle: "لماذا بدون UV؟",
    whyNoUvBody:
      "ضوء UV يضعف في الماء العكر ولا يصل لكل الأسطح. الطاقة فوق الصوتية تنظّف ميكانيكياً على كامل الجهاز.",
    howTitle: "كيف يعمل",
    howSub: "فقط أضف الماء؟ هذا هو العلم — والطقس البسيط.",
    videoPlaceholder: "مكان الفيديو — ارفعه لاحقاً",
    stepWave: "موجات فوق صوتية",
    stepWaveBody: "تُولَّد موجات عالية التردد في الماء داخل الجهاز.",
    stepCavitation: "التجويف (فقاعات نانوية)",
    stepCavitationBody:
      "ملايين الفقاعات تتكوّن وتنفجر لتفكيك البلاك والبقايا.",
    stepMicro: "فعل مجهري",
    stepMicroBody:
      "الطاقة تعمل على مستوى مجهري لإزالة الرواسب والبقع التجميلية.",
    stepsTitle: "تنظيف عميق بضغطة زر",
    step1: "املأ بالماء",
    step1Body: "املأ الخزان حتى علامة MAX وصِل الكهرباء.",
    step2: "ضع الجهاز",
    step2Body: "أسقط التقويم أو الريتينر أو الواقي. أضف قرصاً إن رغبت.",
    step3: "أغلق الغطاء",
    step3Body: "أغلق الغطاء وشغّل دورة نحو 5 دقائق.",
    step4: "أخرج واشطف",
    step4Body: "أخرج جهازاً أنظف واشطفه. انتهى.",
    colorsTitle: "اختر اللون",
    colorWhite: "أبيض قطبي",
    colorBlue: "أزرق سماوي",
    specsTitle: "المواصفات التقنية",
    kitTitle: "محتويات الطقم",
    dentistsTitle: "أطباء الأسنان يثقون بالتنظيف فوق الصوتي",
    dentistsSub: "أطباء يستخدمون التنظيف فوق الصوتي في عياداتهم — نفس المبدأ الذي يجلبه Podsmile إلى المنزل.",
    reviewsTitle: "ماذا يقول العملاء",
    faqTitle: "أسئلة؟ لدينا الإجابات",
    ctaTitle: "جاهز لجهاز أنظف؟",
    ctaBody: "شحن مجاني داخل الإمارات. ادفع فقط عند الوصول.",
    productBadge: "منظّف فوق صوتي",
    saleFrom: "من",
    qty: "الكمية",
    emirate: "الإمارة",
    continueShopping: "متابعة التسوق",
    remove: "إزالة",
    total: "الإجمالي",
    delivery: "التوصيل",
    free: "مجاني",
    checkoutTitle: "إتمام الطلب",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة (اختياري)",
    cityArea: "المدينة / المنطقة",
    cityPlaceholder: "مثال: دبي · أبوظبي · الشارقة",
    mobileNumber: "رقم الجوال",
    mobileHint: "جوال إماراتي · مثال: 50 123 4567",
    mobilePlaceholder: "50 XXX XXXX",
    placeOrder: "تأكيد الطلب",
    placingOrder: "جاري إرسال الطلب…",
    noCardCod: "بدون بطاقة · الدفع عند الاستلام",
    callConfirm: "الدفع عند الاستلام · سنتصل لتأكيد العنوان ووقت التوصيل",
    agreeTerms: "بتأكيد الطلب فإنك توافق على شروط الاستخدام وسياسة الخصوصية.",
    termsOfUse: "شروط الاستخدام",
    privacyPolicy: "سياسة الخصوصية",
    closeCheckout: "إغلاق",
    unlockedFreeDelivery: "لقد حصلت على توصيل مجاني داخل الإمارات",
    langSwitch: "EN",
  },
} as const;

export type DictKey = keyof typeof dict.en;

type I18nCtx = {
  locale: Locale;
  t: (key: DictKey) => string;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  dir: "ltr" | "rtl";
};

const Ctx = createContext<I18nCtx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("Podsmile_locale") as Locale | null;
    if (saved === "en" || saved === "ar") setLocaleState(saved);
  }, []);

  const dir = locale === "ar" ? "rtl" : "ltr";

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem("Podsmile_locale", l);
    // lang on <html> for a11y; keep html.dir = ltr so scrollbar side never flips
    document.documentElement.lang = l;
    document.documentElement.dir = "ltr";
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = "ltr";
  }, [locale]);

  const value = useMemo<I18nCtx>(
    () => ({
      locale,
      setLocale,
      toggleLocale: () => setLocale(locale === "en" ? "ar" : "en"),
      dir,
      t: (key) => dict[locale][key] || dict.en[key],
    }),
    [locale, setLocale, dir]
  );

  return (
    <Ctx.Provider value={value}>
      <div className="app-shell" dir={dir} lang={locale}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
