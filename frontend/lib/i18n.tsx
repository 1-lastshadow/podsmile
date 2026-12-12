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
    brand: "Iasoonic",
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
    heroTitle: "Ultrasonic clean for aligners, retainers & night guards",
    heroSub:
      "Clinical-grade 42,000 Hz technology — built for Dubai routines. Cash on delivery across the UAE.",
    trust1: "42,000 Hz ultrasonic",
    trust2: "Free UAE delivery",
    trust3: "Cash on delivery",
    trust4: "Stainless steel tank",
    problemTitle: "Cloudy trays. Stubborn odor. Daily friction.",
    problemBody:
      "Soaking alone leaves haze in the grooves. Brushing scratches clear plastic. Iasoonic uses ultrasonic cavitation for a deeper, gentler clean.",
    problem: "Your problem",
    problemText: "Bacteria film and cloudy build-up on appliances you wear for hours.",
    solution: "Our solution",
    solutionText: "High-frequency ultrasonic waves + optional tablet boost.",
    result: "The result",
    resultText: "Clearer appliances, fresher feel, a simple nightly ritual.",
    cleansTitle: "What can Iasoonic clean?",
    cleansBody:
      "Designed for oral appliances — aligners, retainers, night guards, mouthguards and more.",
    techTitle: "Trusted ultrasonic technology",
    techBody:
      "Ultrasonic cleaners have been used in clinical dental settings for decades. Iasoonic brings that principle home: remove plaque haze and debris without damaging appliance shape.",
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
    dentistsSub: "Professional endorsement slots — add your clinician photos later.",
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
    langSwitch: "العربية",
  },
  ar: {
    brand: "Iasoonic",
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
    heroTitle: "تنظيف بالموجات فوق الصوتية لتقويم الشفّاف والريتينر وواقي الأسنان",
    heroSub:
      "تقنية 42,000 هرتز بمستوى عيادي — لروتين دبي. الدفع عند الاستلام في كل الإمارات.",
    trust1: "42,000 هرتز فوق صوتي",
    trust2: "توصيل مجاني للإمارات",
    trust3: "الدفع عند الاستلام",
    trust4: "خزان ستانلس ستيل",
    problemTitle: "تقويم غائم. رائحة مزعجة. عناء يومي.",
    problemBody:
      "النقع وحده يترك الضباب في الشقوق. والفرشاة تخدش البلاستيك الشفاف. آياسونيك يستخدم التجويف فوق الصوتي لتنظيف أعمق وألطف.",
    problem: "المشكلة",
    problemText: "طبقة بكتيريا وتراكم غائم على أجهزة ترتديها لساعات.",
    solution: "الحل",
    solutionText: "موجات فوق صوتية عالية التردد + أقراص تنظيف اختيارية.",
    result: "النتيجة",
    resultText: "أجهزة أنظف، إحساس أنقى، وطقس ليلي بسيط.",
    cleansTitle: "ماذا ينظّف آياسونيك؟",
    cleansBody:
      "مصمم لأجهزة الفم — التقويم الشفاف، الريتينر، واقي الليل، واقيات الأسنان والمزيد.",
    techTitle: "تقنية فوق صوتية موثوقة",
    techBody:
      "أجهزة التنظيف فوق الصوتي تُستخدم في العيادات منذ عقود. آياسونيك يجلب هذا المبدأ للمنزل: إزالة الضباب والبقايا دون إتلاف شكل الجهاز.",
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
    dentistsSub: "أماكن توصيات الأطباء — أضف الصور لاحقاً.",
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
    langSwitch: "English",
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
    const saved = window.localStorage.getItem("iasoonic_locale") as Locale | null;
    if (saved === "en" || saved === "ar") setLocaleState(saved);
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem("iasoonic_locale", l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const value = useMemo<I18nCtx>(
    () => ({
      locale,
      setLocale,
      toggleLocale: () => setLocale(locale === "en" ? "ar" : "en"),
      dir: locale === "ar" ? "rtl" : "ltr",
      t: (key) => dict[locale][key] || dict.en[key],
    }),
    [locale, setLocale]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
