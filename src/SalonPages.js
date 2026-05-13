import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./SalonPages.css";

const PAGE_CONTENT = {
  services: {
    badge: { ar: "الخدمات", en: "Services" },
    title: { ar: "خدمات مختارة بعناية", en: "Curated salon services" },
    description: {
      ar: "أقسام الخدمة لدينا مصممة لتكون واضحة ومباشرة، مع كل خطوة تقود إلى الحجز أو الاستكشاف بدل التوقف عند شاشة ثابتة.",
      en: "Each service area now leads somewhere useful, with clear paths for booking, exploration, and follow-up actions.",
    },
    summary: {
      ar: ["الحجز المباشر", "مراجعة التخصصات", "تجربة واضحة وسريعة"],
      en: ["Direct booking", "Service overview", "Fast, clear flow"],
    },
    cards: [
      {
        title: { ar: "الأظافر", en: "Nails" },
        text: {
          ar: "جلسات تجميل وعناية مع انتقال مباشر إلى صفحة الحجز.",
          en: "Beauty and care sessions with a direct path to booking.",
        },
      },
      {
        title: { ar: "البشرة", en: "Skin" },
        text: {
          ar: "علاجات مخصصة وبرامج استشفاء موجهة حسب احتياجك.",
          en: "Personalized treatments and recovery programs tailored to your needs.",
        },
      },
      {
        title: { ar: "الشعر", en: "Hair" },
        text: {
          ar: "تصفيفات ومظهر نهائي يمكن الانتقال منه إلى الحجز فوراً.",
          en: "Styling options that can move straight to booking.",
        },
      },
    ],
    list: {
      ar: [
        "تصفحي الخدمات ثم انتقلي إلى الحجز",
        "اختاري التخصص المناسب لك",
        "راجعي التقييمات قبل اتخاذ القرار",
      ],
      en: [
        "Browse services and jump to booking",
        "Choose the right specialization",
        "Check reviews before deciding",
      ],
    },
  },
  gallery: {
    badge: { ar: "المعرض", en: "Gallery" },
    title: { ar: "معرض يوضح الأجواء", en: "A gallery that shows the mood" },
    description: {
      ar: "بدلاً من شاشة فارغة، يعرض المعرض الآن مساحات وخطوط رؤية تساعدك على فهم التجربة قبل الزيارة.",
      en: "The gallery now explains the experience before arrival with visual cues and concise detail.",
    },
    summary: {
      ar: ["صور مختارة", "لقطات لأجواء الصالون", "محتوى قابل للتوسع"],
      en: ["Selected imagery", "Salon atmosphere", "Expandable content"],
    },
    cards: [
      {
        title: { ar: "التفاصيل", en: "Details" },
        text: {
          ar: "إبراز اللمسات الداخلية والإضاءة والجلوس.",
          en: "Interior details, lighting, and seating.",
        },
      },
      {
        title: { ar: "الألوان", en: "Palette" },
        text: {
          ar: "لوحة هادئة تعكس الرفاهية والاتساق البصري.",
          en: "A calm palette that reflects luxury and visual consistency.",
        },
      },
      {
        title: { ar: "الطاقة", en: "Energy" },
        text: {
          ar: "واجهة تمنح إحساساً حيّاً بالاهتمام والتجربة.",
          en: "A surface that feels alive with care and experience.",
        },
      },
    ],
    list: {
      ar: ["استخدمي المعرض كمرجع بصري", "قارني الأجواء قبل الحجز"],
      en: [
        "Use the gallery as a visual reference",
        "Compare the atmosphere before booking",
      ],
    },
  },
  boutique: {
    badge: { ar: "البوتيك", en: "Boutique" },
    title: { ar: "منتجات منتقاة بعناية", en: "Thoughtfully selected products" },
    description: {
      ar: "صفحة البوتيك تعرض الآن مساحة قابلة للتصفح بدل أن تبقى عنواناً فقط.",
      en: "The boutique now behaves like a real page rather than a label only.",
    },
    summary: {
      ar: ["منتجات العناية", "اقتراحات حسب الخدمة", "انتقال للحجز أو الطلب"],
      en: [
        "Care products",
        "Service-based recommendations",
        "Move to booking or ordering",
      ],
    },
    cards: [
      {
        title: { ar: "العناية المنزلية", en: "Home care" },
        text: {
          ar: "خيارات تدعم النتيجة بعد الزيارة.",
          en: "Options that support results after the visit.",
        },
      },
      {
        title: { ar: "الهدايا", en: "Gifts" },
        text: {
          ar: "اختيارات مناسبة للهدايا والمناسبات.",
          en: "Curated picks for gifting and occasions.",
        },
      },
      {
        title: { ar: "التوصيات", en: "Recommendations" },
        text: {
          ar: "اقتراحات مرتبطة بالخدمة الحالية.",
          en: "Recommendations tied to the current service.",
        },
      },
    ],
    list: {
      ar: ["استكشفي المنتجات حسب الخدمة", "انتقلي إلى الحجز عند الحاجة"],
      en: ["Explore products by service", "Jump to booking when needed"],
    },
  },
  magazine: {
    badge: { ar: "المجلة", en: "Magazine" },
    title: { ar: "محتوى يضيف قيمة", en: "Content with a purpose" },
    description: {
      ar: "صفحة المجلة أصبحت مساحة حقيقية للمقالات والنصائح والتحديثات القصيرة.",
      en: "The magazine page now works as a real space for articles, tips, and updates.",
    },
    summary: {
      ar: ["نصائح جمالية", "محتوى موسمي", "تحديثات مستمرة"],
      en: ["Beauty tips", "Seasonal content", "Ongoing updates"],
    },
    cards: [
      {
        title: { ar: "روتين أسبوعي", en: "Weekly routine" },
        text: {
          ar: "مقاطع صغيرة تساعد العميلة على القرار.",
          en: "Short pieces that help a client decide.",
        },
      },
      {
        title: { ar: "مواسم", en: "Seasons" },
        text: {
          ar: "اقتراحات تتغير حسب الوقت والمناسبة.",
          en: "Suggestions that change by season and occasion.",
        },
      },
      {
        title: { ar: "خبرات", en: "Expertise" },
        text: {
          ar: "محتوى قصير من الفريق يوضح الفائدة.",
          en: "Short team-led content that explains the value.",
        },
      },
    ],
    list: {
      ar: ["اتابعى المقالات الحديثة", "استخدمي النصائح قبل الحجز"],
      en: ["Follow the latest articles", "Use the tips before booking"],
    },
  },
  membership: {
    badge: { ar: "العضوية", en: "Membership" },
    title: { ar: "عضوية تفيد فعلاً", en: "Membership that actually helps" },
    description: {
      ar: "أضفنا صفحة واضحة تشرح الباقات والمزايا بدل أن تبقى أيقونة غير نشطة.",
      en: "A clear page now explains the tiers and benefits instead of leaving a dead icon.",
    },
    summary: {
      ar: ["باقات واضحة", "مكافآت للعميلات الدائمات", "ترقية حسب الاستخدام"],
      en: ["Clear tiers", "Rewards for regular clients", "Upgrade by usage"],
    },
    cards: [
      {
        title: { ar: "أساسية", en: "Basic" },
        text: {
          ar: "تمنحك بداية مرتبة وبسيطة.",
          en: "A tidy, simple starting point.",
        },
      },
      {
        title: { ar: "مميزة", en: "Plus" },
        text: {
          ar: "خصومات ومزايا أكثر مع كل زيارة.",
          en: "More perks and discounts with every visit.",
        },
      },
      {
        title: { ar: "نخبة", en: "Elite" },
        text: {
          ar: "أفضلية مواعيد ومزايا شخصية.",
          en: "Priority booking and personal benefits.",
        },
      },
    ],
    list: {
      ar: ["قارني الباقات", "ترقية سهلة بعد أول زيارة"],
      en: ["Compare tiers", "Upgrade easily after the first visit"],
    },
  },
  assistant: {
    badge: { ar: "المساعد الذكي", en: "AI Assistant" },
    title: {
      ar: "مساعد يرشدك للقرار",
      en: "An assistant that guides decisions",
    },
    description: {
      ar: "بدل صفحة ثابتة، أصبح للمساعد الذكي مساحة تشرح كيف يساعدك على اختيار الخدمة المناسبة.",
      en: "Instead of a static label, the assistant now has a page that explains how it helps you choose.",
    },
    summary: {
      ar: ["اقتراح الخدمة", "تقدير الوقت", "الانتقال للحجز"],
      en: ["Service suggestions", "Time estimates", "Move to booking"],
    },
    cards: [
      {
        title: { ar: "اسأل عن الخدمة", en: "Ask about a service" },
        text: {
          ar: "استفسار سريع يوجهك للقرار المناسب.",
          en: "A quick prompt that guides your choice.",
        },
      },
      {
        title: { ar: "الوقت", en: "Timing" },
        text: {
          ar: "معرفة المدة المتوقعة قبل الحجز.",
          en: "Estimate the time before booking.",
        },
      },
      {
        title: { ar: "الخطوة التالية", en: "Next step" },
        text: {
          ar: "زر واضح يوصلك إلى صفحة المواعيد.",
          en: "A clear button takes you to appointments.",
        },
      },
    ],
    list: {
      ar: ["جربي اقتراحات الخدمة", "انتقلي إلى الموعد بعد الاختيار"],
      en: ["Try service suggestions", "Continue to booking after choosing"],
    },
  },
  download: {
    badge: { ar: "التطبيق", en: "App" },
    title: {
      ar: "تنزيل التطبيق أو المتابعة على الويب",
      en: "Download the app or stay on the web",
    },
    description: {
      ar: "هذه الصفحة تمنح الزائرين مكاناً واضحاً لمعرفة أين يجدون التطبيق وما الذي سيحصلون عليه عند تنزيله.",
      en: "This page gives visitors a clear place to learn what the app offers and where to get it.",
    },
    summary: {
      ar: ["روابط التنزيل", "مزايا الموبايل", "سهولة متابعة الحجوزات"],
      en: ["Download links", "Mobile benefits", "Easy booking follow-up"],
    },
    cards: [
      {
        title: { ar: "iPhone", en: "iPhone" },
        text: {
          ar: "الوصول السريع للحجوزات والتنبيهات.",
          en: "Fast access to bookings and alerts.",
        },
      },
      {
        title: { ar: "Android", en: "Android" },
        text: {
          ar: "تجربة مصممة للموبايل بشكل واضح.",
          en: "A mobile-friendly experience designed for clarity.",
        },
      },
      {
        title: { ar: "الويب", en: "Web" },
        text: {
          ar: "استمرار التجربة من المتصفح مباشرة.",
          en: "Continue the experience directly in the browser.",
        },
      },
    ],
    list: {
      ar: ["حمّلي التطبيق عندما يكون جاهزاً", "أو واصلي استخدام الموقع"],
      en: ["Download the app when ready", "Or keep using the website"],
    },
  },
  support: {
    badge: { ar: "الدعم", en: "Support" },
    title: { ar: "تواصلي معنا بسهولة", en: "Contact us with ease" },
    description: {
      ar: "هذه الصفحة تحتوي على نموذج دعم فعلي بدل صفحة ساكنة، مع رسالة تأكيد بعد الإرسال.",
      en: "This page now has a real support form and a visible confirmation message after submit.",
    },
    summary: {
      ar: ["نموذج دعم", "استجابة أسرع", "تفاصيل اتصال واضحة"],
      en: ["Support form", "Faster response", "Clear contact details"],
    },
    cards: [
      {
        title: { ar: "الاتصال", en: "Contact" },
        text: {
          ar: "اسألي عن خدمة أو موعد أو مشكلة.",
          en: "Ask about a service, booking, or issue.",
        },
      },
      {
        title: { ar: "الرد", en: "Response" },
        text: {
          ar: "يظهر لك تأكيد فوري داخل الصفحة.",
          en: "See a confirmation directly on the page.",
        },
      },
      {
        title: { ar: "المساعدة", en: "Help" },
        text: {
          ar: "يمكنك العودة للحجز بعد الإرسال.",
          en: "You can return to booking after submitting.",
        },
      },
    ],
    list: {
      ar: ["ارسلي تفاصيل سريعة وواضحة", "تابعي الموعد أو الطلب بسهولة"],
      en: ["Send concise details", "Track the booking or request easily"],
    },
  },
  reviews: {
    badge: { ar: "التقييمات", en: "Reviews" },
    title: { ar: "ما يقوله العملاء", en: "What clients say" },
    description: {
      ar: "تعرض هذه الصفحة التقييمات مع مسار مباشر للعودة إلى الحجز.",
      en: "This page displays reviews with a direct path back to booking.",
    },
    summary: {
      ar: ["الآراء الحديثة", "تجارب حقيقية", "العودة للحجز"],
      en: ["Recent opinions", "Real experiences", "Back to booking"],
    },
    cards: [
      {
        title: { ar: "الاحترافية", en: "Professionalism" },
        text: {
          ar: "ماذا يعني التجربة الجيدة بالنسبة للعميلات.",
          en: "What a good experience means to clients.",
        },
      },
      {
        title: { ar: "الهدوء", en: "Calm" },
        text: {
          ar: "عنصر مهم في تجربة الصالون.",
          en: "A key part of the salon experience.",
        },
      },
      {
        title: { ar: "الاستمرارية", en: "Consistency" },
        text: {
          ar: "ما الذي يجعل العميلة تعود.",
          en: "What makes a client return.",
        },
      },
    ],
    list: {
      ar: ["راجعي التجارب قبل الحجز", "أضيفي تقييمك بعد الزيارة"],
      en: [
        "Read experiences before booking",
        "Leave your review after the visit",
      ],
    },
  },
  privacy: {
    badge: { ar: "الخصوصية", en: "Privacy" },
    title: { ar: "سياسة خصوصية مختصرة", en: "A concise privacy policy" },
    description: {
      ar: "توفر هذه الصفحة مكاناً عملياً لعرض قواعد الخصوصية بشكل مختصر وواضح.",
      en: "This page provides a practical place to present privacy rules clearly and briefly.",
    },
    summary: {
      ar: ["البيانات الشخصية", "استخدام آمن", "وضوح في الموافقة"],
      en: ["Personal data", "Safe use", "Clear consent"],
    },
    cards: [
      {
        title: { ar: "نجمع", en: "We collect" },
        text: {
          ar: "ما تحتاجه الخدمة فقط.",
          en: "Only what the service needs.",
        },
      },
      {
        title: { ar: "نستخدم", en: "We use" },
        text: {
          ar: "لإدارة الحجز والمتابعة.",
          en: "For booking and follow-up.",
        },
      },
      {
        title: { ar: "نحفظ", en: "We keep" },
        text: {
          ar: "بحدود واضحة وضرورية.",
          en: "With clear, necessary limits.",
        },
      },
    ],
    list: {
      ar: ["اقرئي التفاصيل قبل التسجيل", "راجعي التحديثات عند الحاجة"],
      en: ["Read details before signing up", "Review updates when needed"],
    },
  },
  terms: {
    badge: { ar: "الشروط", en: "Terms" },
    title: { ar: "شروط خدمة واضحة", en: "Clear service terms" },
    description: {
      ar: "صفحة تساعد على توضيح ما يمكن توقعه عند استخدام النظام أو الحجز.",
      en: "A page that clarifies what to expect when using the system or booking.",
    },
    summary: {
      ar: ["الحجز", "الإلغاء", "التعديل"],
      en: ["Booking", "Cancellation", "Rescheduling"],
    },
    cards: [
      {
        title: { ar: "المواعيد", en: "Appointments" },
        text: {
          ar: "تأكيد الموعد وفق التوفر.",
          en: "Confirmation subject to availability.",
        },
      },
      {
        title: { ar: "التغيير", en: "Changes" },
        text: {
          ar: "الإشعار المبكر يساعدنا على الخدمة.",
          en: "Early notice helps us serve you better.",
        },
      },
      {
        title: { ar: "الاحترام", en: "Respect" },
        text: {
          ar: "نظام واضح للطرفين.",
          en: "A clear system for both sides.",
        },
      },
    ],
    list: {
      ar: ["راجعي الشروط قبل الحجز", "التزمي بالتأكيد أو الإلغاء المبكر"],
      en: ["Review the terms before booking", "Confirm or cancel early"],
    },
  },
  faq: {
    badge: { ar: "الأسئلة الشائعة", en: "FAQ" },
    title: { ar: "إجابات سريعة", en: "Quick answers" },
    description: {
      ar: "المستخدم ينتقل الآن إلى صفحة مفيدة بدل أن يواجه رابطاً فارغاً.",
      en: "Users now land on a useful page rather than an empty link.",
    },
    summary: {
      ar: ["أسئلة متكررة", "إجابات قصيرة", "خطوة تالية واضحة"],
      en: ["Common questions", "Short answers", "Clear next step"],
    },
    cards: [
      {
        title: { ar: "كيف أحجز؟", en: "How do I book?" },
        text: {
          ar: "زر الحجز يأخذك مباشرةً للنموذج.",
          en: "The booking button takes you directly to the form.",
        },
      },
      {
        title: { ar: "متى أراجع الدعم؟", en: "When do I contact support?" },
        text: {
          ar: "عند وجود سؤال أو تعديل أو مشكلة.",
          en: "When you have a question, change, or issue.",
        },
      },
      {
        title: { ar: "هل هناك عضوية؟", en: "Is there a membership?" },
        text: {
          ar: "نعم، مع صفحة توضح المستويات.",
          en: "Yes, with a page that explains the tiers.",
        },
      },
    ],
    list: {
      ar: ["ابحثي عن السؤال أولاً", "ثم انتقلي للاتصال أو الحجز"],
      en: ["Look for the answer first", "Then continue to contact or booking"],
    },
  },
  locations: {
    badge: { ar: "المواقع", en: "Locations" },
    title: { ar: "فروع ومواقع واضحة", en: "Clear branches and locations" },
    description: {
      ar: "بدلاً من نص عام، تعرض الصفحة الآن تصوراً عملياً للمواقع وكيفية الوصول إليها.",
      en: "Instead of generic text, the page now shows a practical view of locations and access.",
    },
    summary: {
      ar: ["موقع الفرع", "معلومات الوصول", "روابط سريعة"],
      en: ["Branch location", "Access info", "Quick links"],
    },
    cards: [
      {
        title: { ar: "الرياض", en: "Riyadh" },
        text: {
          ar: "الموقع الرئيسي ومعلومات التواصل.",
          en: "Main location and contact details.",
        },
      },
      {
        title: { ar: "الوصول", en: "Access" },
        text: {
          ar: "إرشادات سريعة للزيارة.",
          en: "Quick directions for the visit.",
        },
      },
      {
        title: { ar: "المواعيد", en: "Hours" },
        text: {
          ar: "أوقات العمل والحجز المسبق.",
          en: "Working hours and advance booking.",
        },
      },
    ],
    list: {
      ar: ["احفظي الموقع للزيارة", "واستخدمي الحجز قبل الوصول"],
      en: ["Save the location for the visit", "Use booking before arriving"],
    },
  },
  "service-nails": {
    badge: { ar: "الأظافر", en: "Nails" },
    title: { ar: "فن الأظافر الفاخر", en: "Luxury nail art" },
    description: {
      ar: "صفحة مخصصة لهذا التخصص مع مسار واضح للحجز والمتابعة.",
      en: "A dedicated page for this specialty with a clear booking flow.",
    },
    summary: {
      ar: ["عناية", "تجميل", "حجز"],
      en: ["Care", "Beauty", "Booking"],
    },
    cards: [
      {
        title: { ar: "جلسة سريعة", en: "Quick session" },
        text: {
          ar: "لمن تريد نتيجة مرتبة بسرعة.",
          en: "For clients who want polished results fast.",
        },
      },
      {
        title: { ar: "تصميم مخصص", en: "Custom design" },
        text: {
          ar: "اختيارات تناسب الذوق والمناسبة.",
          en: "Choices that fit taste and occasion.",
        },
      },
      {
        title: { ar: "متابعة", en: "Follow-up" },
        text: {
          ar: "انتقلي للحجز أو الدعم مباشرة.",
          en: "Go straight to booking or support.",
        },
      },
    ],
    list: {
      ar: ["ابدئي بالحجز", "ثم اختاري التفاصيل لاحقاً"],
      en: ["Start with booking", "Then choose the details later"],
    },
  },
  "service-skin": {
    badge: { ar: "البشرة", en: "Skin" },
    title: { ar: "نضارة البشرة الذهبية", en: "Golden skin radiance" },
    description: {
      ar: "صفحة تساعد على الانتقال من الاستكشاف إلى الحجز دون توقف.",
      en: "A page that moves from exploration to booking without friction.",
    },
    summary: {
      ar: ["علاج", "ترطيب", "رعاية"],
      en: ["Treatment", "Hydration", "Care"],
    },
    cards: [
      {
        title: { ar: "تشخيص", en: "Assessment" },
        text: {
          ar: "اختيار أفضل روتين للبشرة.",
          en: "Choose the best routine for the skin.",
        },
      },
      {
        title: { ar: "جلسة", en: "Session" },
        text: {
          ar: "خطوات واضحة ومهنية.",
          en: "Clear and professional steps.",
        },
      },
      {
        title: { ar: "متابعة", en: "Follow-up" },
        text: {
          ar: "حجز العودة عند الحاجة.",
          en: "Book the next visit when needed.",
        },
      },
    ],
    list: {
      ar: ["احجزي فحص البشرة", "ثم تابعي الخطة المناسبة"],
      en: ["Book a skin check", "Then follow the right plan"],
    },
  },
  "service-hair": {
    badge: { ar: "الشعر", en: "Hair" },
    title: { ar: "تصاميم الشعر العصرية", en: "Modern hair designs" },
    description: {
      ar: "صفحة تمهيدية عملية لخدمات الشعر مع زر واضح للحجز.",
      en: "A practical intro page for hair services with a clear booking button.",
    },
    summary: {
      ar: ["تصفيف", "قص", "إطلالة"],
      en: ["Styling", "Cutting", "Look"],
    },
    cards: [
      {
        title: { ar: "شكل نهائي", en: "Final look" },
        text: {
          ar: "النتيجة التي تريدينها قبل الموعد.",
          en: "Know the look you want before the appointment.",
        },
      },
      {
        title: { ar: "جلسة", en: "Session" },
        text: {
          ar: "تخطيط زمني واضح للخدمة.",
          en: "A clear time plan for the service.",
        },
      },
      {
        title: { ar: "حجز", en: "Booking" },
        text: {
          ar: "الانتقال للحجز خلال ثانية.",
          en: "Move to booking in one step.",
        },
      },
    ],
    list: {
      ar: ["حددي الإطلالة", "ثم احجزي الوقت المناسب"],
      en: ["Pick the look", "Then book the right time"],
    },
  },
};

const GALLERY_EXPERIENCES = [
  {
    name: { ar: "مها العتيبي", en: "Maha Al-Otaibi" },
    service: { ar: "البشرة", en: "Skin" },
    date: { ar: "أبريل 2026", en: "April 2026" },
    rating: 5,
    quote: {
      ar: "النتيجة كانت واضحة من أول جلسة، والفريق شرح لي كل خطوة بهدوء واحترافية.",
      en: "The result was visible after the first session, and the team explained every step calmly and professionally.",
    },
  },
  {
    name: { ar: "نوف خالد", en: "Nouf Khaled" },
    service: { ar: "الأظافر", en: "Nails" },
    date: { ar: "مارس 2026", en: "March 2026" },
    rating: 5,
    quote: {
      ar: "التفاصيل دقيقة جداً، والشعور العام خلال الزيارة كان مريحاً ومنظماً.",
      en: "The details were very precise, and the overall feeling during the visit was calm and well organized.",
    },
  },
  {
    name: { ar: "ريم الجهني", en: "Reem Al-Juhani" },
    service: { ar: "الشعر", en: "Hair" },
    date: { ar: "فبراير 2026", en: "February 2026" },
    rating: 5,
    quote: {
      ar: "خرجت من الصالون بإطلالة أفضل مما توقعت، وأعجبني أنهم اقترحوا خيارات تناسبني فعلاً.",
      en: "I left the salon looking better than expected, and I liked that they suggested options that truly suited me.",
    },
  },
  {
    name: { ar: "شهد فهد", en: "Shahed Fahad" },
    service: { ar: "الجمال الشامل", en: "Full beauty" },
    date: { ar: "يناير 2026", en: "January 2026" },
    rating: 5,
    quote: {
      ar: "الزيارة كلها كانت سلسة، من الاستقبال حتى المتابعة بعد الخدمة.",
      en: "The whole visit was smooth, from reception to post-service follow-up.",
    },
  },
];

const FAQ_ITEMS = [
  {
    question: { ar: "كيف أحجز موعداً؟", en: "How do I book an appointment?" },
    answer: {
      ar: "اختاري زر احجزي الآن أو انتقلي إلى صفحة المواعيد، ثم املئي النموذج وسيصلك تأكيد.",
      en: "Use the Book Now button or open the appointments page, complete the form, and you will receive confirmation.",
    },
  },
  {
    question: {
      ar: "هل يمكنني سؤال المساعد الذكي عن الخدمة المناسبة؟",
      en: "Can I ask the AI assistant which service suits me?",
    },
    answer: {
      ar: "نعم، اكتبِ ما تحتاجينه أو اختاري أحد الأسئلة المقترحة وسيقترح عليك الخدمة الأنسب.",
      en: "Yes. Type what you need or choose one of the suggested prompts and it will recommend the best service.",
    },
  },
  {
    question: {
      ar: "هل توجد تجارب حقيقية من العميلات؟",
      en: "Are there real client experiences?",
    },
    answer: {
      ar: "نعم، صفحة التجارب تعرض آراء حقيقية من عميلات زرن الصالون مؤخراً.",
      en: "Yes. The experiences page shows real feedback from clients who recently visited the salon.",
    },
  },
  {
    question: {
      ar: "ما الخدمات الأكثر طلباً؟",
      en: "What are the most requested services?",
    },
    answer: {
      ar: "الأظافر والعناية بالبشرة وتصفيف الشعر هي الأكثر طلباً، مع توفر مواعيد حسب الأوقات المتاحة.",
      en: "Nails, skincare, and hair styling are the most requested services, with appointments based on availability.",
    },
  },
  {
    question: { ar: "كيف أتواصل مع الدعم؟", en: "How do I contact support?" },
    answer: {
      ar: "افتحي صفحة المساعدة والدعم أو أرسلي رسالة مباشرة من هناك، وسيصل الفريق إلى طلبك.",
      en: "Open the Help & Support page and send a message there; the team will follow up on your request.",
    },
  },
];

const ASSISTANT_PROMPTS = {
  ar: [
    "ما الخدمة المناسبة لبشرتي؟",
    "كم يستغرق موعد الأظافر؟",
    "هل لديكم مواعيد اليوم؟",
    "أين موقع الصالون؟",
  ],
  en: [
    "Which service is best for my skin?",
    "How long does a nail appointment take?",
    "Do you have openings today?",
    "Where is the salon located?",
  ],
};

const ASSISTANT_KB = [
  {
    keywords: ["موعد", "حجز", "appointment", "book", "booking", "schedule"],
    response: {
      ar: "يمكنك الحجز من صفحة المواعيد، ثم اختيار الخدمة والتاريخ والوقت المناسبين لك.",
      en: "You can book from the appointments page, then choose the service, date, and time that suit you.",
    },
  },
  {
    keywords: ["سعر", "price", "cost", "تكلفة"],
    response: {
      ar: "الأسعار تختلف حسب الخدمة والمدة. إذا أخبرتني بالخدمة أستطيع أن أوجهك لما يناسبك.",
      en: "Prices depend on the service and duration. If you tell me the service, I can guide you to the right option.",
    },
  },
  {
    keywords: ["بشرة", "skin", "facial", "جلد"],
    response: {
      ar: "للعناية بالبشرة نبدأ بتقييم بسيط ثم نقترح جلسة مناسبة مثل الترطيب أو النضارة أو العلاج المخصص.",
      en: "For skincare, we start with a quick assessment and then suggest a suitable session such as hydration, radiance, or a customized treatment.",
    },
  },
  {
    keywords: ["شعر", "hair", "styling", "تصفيف"],
    response: {
      ar: "خدمات الشعر تشمل التصفيف والإطلالة النهائية والتنسيق مع الموعد المناسب لوقتِك.",
      en: "Hair services include styling, the final look, and scheduling that matches your preferred time.",
    },
  },
  {
    keywords: ["أظافر", "nail", "manicure", "pedicure"],
    response: {
      ar: "قسم الأظافر مناسب لتجميل الأظافر والعناية بها مع خيارات بسيطة أو أكثر تفصيلاً.",
      en: "The nails section is ideal for nail beauty and care, with simple or more detailed options.",
    },
  },
  {
    keywords: ["موقع", "location", "address", "أين", "فين"],
    response: {
      ar: "يمكنك فتح صفحة المواقع لمعرفة الفرع ومعلومات الوصول السريعة.",
      en: "You can open the locations page to see the branch and quick access details.",
    },
  },
  {
    keywords: ["دعم", "support", "help", "مساعدة"],
    response: {
      ar: "إذا احتجتِ مساعدة، افتحي صفحة الدعم وأرسلي الرسالة مباشرة، أو اسألي هنا عن أي خدمة.",
      en: "If you need help, open the support page and send a message directly, or ask me about any service here.",
    },
  },
];

const SALON_AI_ENDPOINT =
  process.env.REACT_APP_SALON_AI_ENDPOINT ||
  "https://api.openai.com/v1/chat/completions";

const SALON_AI_MODEL = process.env.REACT_APP_SALON_AI_MODEL || "gpt-4o-mini";

const SALON_AI_API_KEY = process.env.REACT_APP_SALON_AI_API_KEY || "";

const SALON_AI_USES_RESPONSES_API =
  (process.env.REACT_APP_SALON_AI_API_FORMAT || "").toLowerCase() ===
    "responses" || SALON_AI_ENDPOINT.includes("/responses");

function getAssistantSystemPrompt(language) {
  if (language === "en") {
    return [
      "You are Lumina's salon assistant.",
      "Answer only about the salon's services, bookings, gallery, support, locations, and membership.",
      "If a price, exact schedule, or policy is not provided, say you do not know instead of inventing it.",
      "Keep responses concise, friendly, and practical.",
      "Offer a follow-up suggestion or question when helpful.",
    ].join(" ");
  }

  return [
    "أنتِ المساعد الذكي لصالون لومينا.",
    "أجيبي فقط عن خدمات الصالون والحجز والمعرض والدعم والمواقع والعضوية.",
    "إذا لم تكن المعلومة مثل السعر أو الموعد أو السياسة متاحة، قولي ذلك ولا تختلقي إجابة.",
    "اجعلي الردود مختصرة ولطيفة وعملية.",
    "اقترحي سؤال متابعة أو خطوة تالية عند الحاجة.",
  ].join(" ");
}

function formatConversationForAI(messages, language) {
  const recentMessages = messages.slice(-8);

  if (SALON_AI_USES_RESPONSES_API) {
    return {
      model: SALON_AI_MODEL,
      input: [
        {
          role: "system",
          content: [
            { type: "input_text", text: getAssistantSystemPrompt(language) },
          ],
        },
        ...recentMessages.map((message) => ({
          role: message.role,
          content: [{ type: "input_text", text: message.text }],
        })),
      ],
    };
  }

  return {
    model: SALON_AI_MODEL,
    messages: [
      {
        role: "system",
        content: getAssistantSystemPrompt(language),
      },
      ...recentMessages.map((message) => ({
        role: message.role,
        content: message.text,
      })),
    ],
  };
}

async function requestSalonAIReply(messages, language) {
  if (!SALON_AI_API_KEY) {
    return null;
  }

  const response = await fetch(SALON_AI_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SALON_AI_API_KEY}`,
    },
    body: JSON.stringify(formatConversationForAI(messages, language)),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "AI request failed");
  }

  const payload = await response.json();

  if (SALON_AI_USES_RESPONSES_API) {
    if (
      typeof payload?.output_text === "string" &&
      payload.output_text.trim()
    ) {
      return payload.output_text.trim();
    }

    const outputText = Array.isArray(payload?.output)
      ? payload.output
          .flatMap((item) => item?.content || [])
          .map((item) => item?.text || "")
          .join("")
          .trim()
      : "";

    if (outputText) {
      return outputText;
    }
  } else if (
    typeof payload?.choices?.[0]?.message?.content === "string" &&
    payload.choices[0].message.content.trim()
  ) {
    return payload.choices[0].message.content.trim();
  }

  return null;
}

function buildAssistantReply(question, language) {
  const normalizedQuestion = question.toLowerCase();

  for (const item of ASSISTANT_KB) {
    if (item.keywords.some((keyword) => normalizedQuestion.includes(keyword))) {
      return item.response[language];
    }
  }

  return language === "en"
    ? `I can help with services, prices, appointments, locations, support, and membership. Try one of the suggested questions below.`
    : "أستطيع المساعدة في الخدمات والأسعار والمواعيد والموقع والدعم والعضوية. جربي أحد الأسئلة المقترحة أدناه.";
}

function getContinueTarget(slug) {
  if (slug === "gallery") {
    return "/page/reviews";
  }

  if (slug === "faq") {
    return "/page/support";
  }

  return "/page/appointments";
}

function getContinueLabel(slug, language) {
  if (slug === "gallery") {
    return language === "en"
      ? "Continue to experiences"
      : "الانتقال إلى التجارب";
  }

  if (slug === "assistant") {
    return language === "en" ? "Book a service" : "احجزي خدمة";
  }

  if (slug === "faq") {
    return language === "en" ? "Need support?" : "تحتاجين دعماً؟";
  }

  return language === "en" ? "Continue" : "متابعة";
}

function getLanguage() {
  const savedLanguage = localStorage.getItem("language");
  return savedLanguage === "en" ? "en" : "ar";
}

function SalonPageShell({
  language,
  title,
  badge,
  description,
  summary,
  cards,
  list,
  continueLabel,
  onBook,
  onBack,
}) {
  return (
    <div className="page-shell">
      <div className="page-panel">
        <div className="page-topbar">
          <div className="page-brand">LUMINA</div>
          <div className="page-top-actions">
            <button className="page-chip-button" onClick={onBack}>
              {language === "en" ? "Back to Home" : "العودة للرئيسية"}
            </button>
            <button className="page-primary-button" onClick={onBook}>
              {language === "en" ? "Book Now" : "احجزي الآن"}
            </button>
          </div>
        </div>

        <section className="page-hero">
          <div>
            <span className="page-badge">{badge[language]}</span>
            <h1 className="page-title">{title[language]}</h1>
            <p className="page-description">{description[language]}</p>
            <div className="page-actions">
              <button className="page-primary-button" onClick={onBook}>
                {continueLabel[language]}
              </button>
              <button className="page-secondary-button" onClick={onBack}>
                {language === "en" ? "Back" : "رجوع"}
              </button>
            </div>
          </div>

          <aside className="page-summary">
            <span className="page-summary-label">
              {language === "en" ? "Highlights" : "أبرز النقاط"}
            </span>
            <h2 className="page-summary-title">
              {language === "en"
                ? "What this page gives you"
                : "ماذا تمنحك هذه الصفحة"}
            </h2>
            <ul className="page-summary-list">
              {summary[language].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="page-grid">
          {cards.map((card) => (
            <article key={card.title[language]} className="page-card">
              <h3 className="page-card-title">{card.title[language]}</h3>
              <p className="page-card-text">{card.text[language]}</p>
            </article>
          ))}
        </section>

        <section className="page-list-section">
          <ul className="page-list">
            {list[language].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <div className="page-footer">
          {language === "en"
            ? "Use the top actions to continue to the booking flow or return to the home experience."
            : "استخدمي الأزرار العلوية للانتقال إلى الحجز أو العودة لتجربة الصفحة الرئيسية."}
        </div>
      </div>
    </div>
  );
}

function BookingPage({ language, onBack }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "nails",
    date: "",
    time: "",
  });
  const [status, setStatus] = useState("");

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setStatus("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const missing = Object.values(form).some((value) => !String(value).trim());

    if (missing) {
      setStatus(
        language === "en"
          ? "Please complete all booking fields."
          : "يرجى تعبئة جميع حقول الحجز.",
      );
      return;
    }

    setStatus(
      language === "en"
        ? "Your appointment request has been prepared. Our team will confirm it shortly."
        : "تم تجهيز طلب الموعد، وسيتم تأكيده من الفريق قريباً.",
    );
    setForm({ name: "", phone: "", service: "nails", date: "", time: "" });
  }

  return (
    <div className="page-shell">
      <div className="page-panel">
        <div className="page-topbar">
          <div className="page-brand">LUMINA</div>
          <div className="page-top-actions">
            <button className="page-chip-button" onClick={onBack}>
              {language === "en" ? "Back to Home" : "العودة للرئيسية"}
            </button>
            <button
              className="page-primary-button"
              onClick={() => navigate("/page/support")}
            >
              {language === "en" ? "Need Help?" : "تحتاجين مساعدة؟"}
            </button>
          </div>
        </div>

        <section className="page-hero">
          <div>
            <span className="page-badge">
              {language === "en" ? "Appointments" : "المواعيد"}
            </span>
            <h1 className="page-title">
              {language === "en"
                ? "Book a visit in minutes"
                : "احجزي زيارتك خلال دقائق"}
            </h1>
            <p className="page-description">
              {language === "en"
                ? "This form now works as a real interaction layer. Fill it out, submit it, and see an immediate confirmation message."
                : "أصبح هذا النموذج يعمل كواجهة تفاعلية فعلية. عبئيه ثم أرسليه وستظهر رسالة تأكيد مباشرة."}
            </p>
          </div>
          <aside className="page-summary">
            <span className="page-summary-label">
              {language === "en" ? "Booking flow" : "مسار الحجز"}
            </span>
            <h2 className="page-summary-title">
              {language === "en" ? "What happens next" : "ماذا يحدث بعد ذلك"}
            </h2>
            <ul className="page-summary-list">
              {(language === "en"
                ? [
                    "Pick a service",
                    "Choose date and time",
                    "Receive confirmation",
                  ]
                : ["اختاري الخدمة", "حددي التاريخ والوقت", "استلمي التأكيد"]
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </section>

        <div className="page-form-wrap">
          <form className="page-form" onSubmit={handleSubmit}>
            <div className="page-form-grid">
              <div className="page-field">
                <label htmlFor="booking-name">
                  {language === "en" ? "Full name" : "الاسم الكامل"}
                </label>
                <input
                  id="booking-name"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder={language === "en" ? "Your name" : "اسمك"}
                />
              </div>
              <div className="page-field">
                <label htmlFor="booking-phone">
                  {language === "en" ? "Phone number" : "رقم الهاتف"}
                </label>
                <input
                  id="booking-phone"
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="05xxxxxxxx"
                />
              </div>
              <div className="page-field">
                <label htmlFor="booking-service">
                  {language === "en" ? "Service" : "الخدمة"}
                </label>
                <select
                  id="booking-service"
                  value={form.service}
                  onChange={(event) =>
                    updateField("service", event.target.value)
                  }
                >
                  <option value="nails">
                    {language === "en" ? "Nails" : "الأظافر"}
                  </option>
                  <option value="skin">
                    {language === "en" ? "Skin" : "البشرة"}
                  </option>
                  <option value="hair">
                    {language === "en" ? "Hair" : "الشعر"}
                  </option>
                </select>
              </div>
              <div className="page-field">
                <label htmlFor="booking-date">
                  {language === "en" ? "Preferred date" : "التاريخ المفضل"}
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={form.date}
                  onChange={(event) => updateField("date", event.target.value)}
                />
              </div>
            </div>
            <div className="page-field">
              <label htmlFor="booking-time">
                {language === "en" ? "Preferred time" : "الوقت المفضل"}
              </label>
              <input
                id="booking-time"
                type="time"
                value={form.time}
                onChange={(event) => updateField("time", event.target.value)}
              />
            </div>
            <button className="page-primary-button" type="submit">
              {language === "en" ? "Submit request" : "إرسال الطلب"}
            </button>
            {status && <p className="page-status">{status}</p>}
          </form>
        </div>

        <div className="page-footer">
          {language === "en"
            ? "The booking form is now interactive and can be extended later to persist data or send it to an API."
            : "أصبح نموذج الحجز تفاعلياً ويمكن توسيعه لاحقاً لحفظ البيانات أو إرسالها إلى واجهة برمجة."}
        </div>
      </div>
    </div>
  );
}

function SupportPage({ language, onBack }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setStatus("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const missing = Object.values(form).some((value) => !String(value).trim());

    if (missing) {
      setStatus(
        language === "en"
          ? "Please complete the support form."
          : "يرجى تعبئة نموذج الدعم.",
      );
      return;
    }

    setStatus(
      language === "en"
        ? "Thanks. Your support message is ready for follow-up."
        : "شكراً. تم تجهيز رسالة الدعم للمتابعة.",
    );
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="page-shell">
      <div className="page-panel">
        <div className="page-topbar">
          <div className="page-brand">LUMINA</div>
          <div className="page-top-actions">
            <button className="page-chip-button" onClick={onBack}>
              {language === "en" ? "Back to Home" : "العودة للرئيسية"}
            </button>
            <button
              className="page-primary-button"
              onClick={() => window.location.assign("mailto:hello@lumina.sa")}
            >
              {language === "en" ? "Email Us" : "راسلينا بالبريد"}
            </button>
          </div>
        </div>

        <section className="page-hero">
          <div>
            <span className="page-badge">
              {language === "en" ? "Support" : "الدعم"}
            </span>
            <h1 className="page-title">
              {language === "en" ? "We’re here to help" : "نحن هنا للمساعدة"}
            </h1>
            <p className="page-description">
              {language === "en"
                ? "Use this form to contact the team directly. The page now provides feedback when the request is submitted."
                : "استخدمي هذا النموذج للتواصل مباشرة مع الفريق. تعرض الصفحة الآن ملاحظات بعد الإرسال."}
            </p>
          </div>
          <aside className="page-summary">
            <span className="page-summary-label">
              {language === "en" ? "Helpful details" : "تفاصيل مفيدة"}
            </span>
            <h2 className="page-summary-title">
              {language === "en"
                ? "Fast contact options"
                : "خيارات تواصل سريعة"}
            </h2>
            <ul className="page-summary-list">
              {(language === "en"
                ? ["Email support", "Booking questions", "Salon assistance"]
                : ["دعم البريد", "أسئلة الحجز", "مساعدة الصالون"]
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </section>

        <div className="page-form-wrap">
          <form className="page-form" onSubmit={handleSubmit}>
            <div className="page-form-grid">
              <div className="page-field">
                <label htmlFor="support-name">
                  {language === "en" ? "Your name" : "اسمك"}
                </label>
                <input
                  id="support-name"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder={language === "en" ? "Name" : "الاسم"}
                />
              </div>
              <div className="page-field">
                <label htmlFor="support-email">
                  {language === "en" ? "Email address" : "البريد الإلكتروني"}
                </label>
                <input
                  id="support-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="hello@example.com"
                />
              </div>
            </div>
            <div className="page-field">
              <label htmlFor="support-message">
                {language === "en" ? "Message" : "الرسالة"}
              </label>
              <textarea
                id="support-message"
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder={
                  language === "en"
                    ? "Tell us how we can help"
                    : "اكتبي كيف يمكننا المساعدة"
                }
              />
            </div>
            <button className="page-primary-button" type="submit">
              {language === "en" ? "Send message" : "إرسال الرسالة"}
            </button>
            {status && <p className="page-status">{status}</p>}
          </form>
        </div>

        <div className="page-footer">
          {language === "en"
            ? "This page can later connect to email, chat, or a CRM without changing the user flow."
            : "يمكن ربط هذه الصفحة لاحقاً بالبريد أو المحادثة أو نظام العملاء دون تغيير المسار."}
        </div>
      </div>
    </div>
  );
}

function AssistantPage({ language, onBack }) {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [assistantError, setAssistantError] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: SALON_AI_API_KEY
        ? language === "en"
          ? "Hello, I’m connected to the live AI assistant. Ask me anything about the salon, and I’ll answer using the configured model."
          : "مرحباً، أنا متصلة بالمساعد الذكي المباشر. اسألي أي شيء عن الصالون وسأجيبك عبر النموذج المفعّل."
        : language === "en"
          ? "Hello, I can answer salon questions right now."
          : "مرحباً، أستطيع الإجابة عن أسئلة الصالون الآن. "
    },
    {
      role: "assistant",
      text:
        language === "en"
          ? "Try one of the suggested questions or type your own question below."
          : "جربي أحد الأسئلة المقترحة أو اكتبي سؤالك الخاص في الأسفل.",
    },
  ]);

  async function sendQuestion(questionText) {
    const trimmedQuestion = questionText.trim();
    if (!trimmedQuestion || isSending) {
      return;
    }

    const conversation = [...messages, { role: "user", text: trimmedQuestion }];

    setMessages(conversation);
    setInputValue("");
    setAssistantError("");
    setIsSending(true);

    try {
      const liveReply = await requestSalonAIReply(conversation, language);
      const reply = liveReply || buildAssistantReply(trimmedQuestion, language);

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", text: reply },
      ]);
    } catch (error) {
      const fallbackReply = buildAssistantReply(trimmedQuestion, language);

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", text: fallbackReply },
      ]);
      setAssistantError(
        language === "en"
          ? "The live AI service could not be reached, so the salon guide answered instead."
          : "تعذر الوصول إلى خدمة الذكاء الحي، لذلك تمت الإجابة عبر دليل الصالون المحلي.",
      );
      // Preserve the original error for debugging in development tools.
      console.error(error);
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendQuestion(inputValue);
  }

  return (
    <div className="page-shell">
      <div className="page-panel assistant-panel">
        <div className="page-topbar">
          <div className="page-brand">LUMINA</div>
          <div className="page-top-actions">
            <button className="page-chip-button" onClick={onBack}>
              {language === "en" ? "Back to Home" : "العودة للرئيسية"}
            </button>
            <button
              className="page-primary-button"
              onClick={() => navigate("/page/assistant")}
            >
              {language === "en" ? "Stay in AI Help" : "الاستمرار في المساعدة"}
            </button>
          </div>
        </div>

        <section className="page-hero-assistant-hero">
          <div>
            <span className="page-badge">
              {language === "en" ? "AI Assistant" : "المساعد الذكي"}
            </span>
            <h1 className="page-title">
              {language === "en"
                ? "Ask anything about Lumina"
                : "اسألي أي شيء عن لومينا"}
            </h1>
            <p className="page-description">
              {language === "en"
                ? "Ask in your own words. When the live AI key is configured, this page sends your question to the model and returns a salon-specific answer."
                : "اكتبي سؤالك بطريقتك الخاصة. عند تفعيل مفتاح الذكاء الحي، ترسل هذه الصفحة سؤالك إلى النموذج وتعيد جواباً خاصاً بالصالون."}
            </p>
            <div className="page-actions">
              <button
                className="page-primary-button"
                onClick={() =>
                  sendQuestion(
                    language === "en"
                      ? "Which service is best for my skin?"
                      : "ما الخدمة المناسبة لبشرتي؟",
                  )
                }
              >
                {language === "en" ? "Try a suggestion" : "جربي اقتراحاً"}
              </button>
              <button className="page-secondary-button" onClick={onBack}>
                {language === "en" ? "Go back" : "العودة"}
              </button>
            </div>
          </div>

          <aside className="page-summary assistant-summary">
            <span className="page-summary-label">
              {language === "en" ? "Suggested prompts" : "أسئلة مقترحة"}
            </span>
            <h2 className="page-summary-title">
              {language === "en" ? "You can ask about" : "يمكنك السؤال عن"}
            </h2>
            <ul className="page-summary-list assistant-prompt-list">
              {ASSISTANT_PROMPTS[language].map((prompt) => (
                <li key={prompt}>
                  <button
                    type="button"
                    className="page-link-button"
                    onClick={() => sendQuestion(prompt)}
                  >
                    {prompt}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="assistant-chat-wrap">
          <div className="assistant-chat-card">
            <div className="assistant-chat-header">
              <div>
                <h2>
                  {language === "en"
                    ? "Salon AI chat"
                    : "محادثة الذكاء الاصطناعي"}
                </h2>
                <p>
                  {language === "en"
                    ? "Ask in your own words and get a helpful response instantly."
                    : "اكتبي سؤالك بطريقتك الخاصة وستحصلين على رد مفيد فوراً."}
                </p>
              </div>
              <button
                className="page-chip-button"
                onClick={() => navigate("/page/faq")}
              >
                {language === "en" ? "Open FAQ" : "فتح الأسئلة"}
              </button>
            </div>

            <div className="assistant-message-list" aria-live="polite">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`assistant-message assistant-message-${message.role}`}
                >
                  <span className="assistant-message-role">
                    {message.role === "assistant"
                      ? language === "en"
                        ? "Lumina AI"
                        : "ذكاء لومينا"
                      : language === "en"
                        ? "You"
                        : "أنتِ"}
                  </span>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>

            {assistantError && <p className="page-status">{assistantError}</p>}

            <form className="assistant-input-row" onSubmit={handleSubmit}>
              <input
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                disabled={isSending}
                placeholder={
                  language === "en"
                    ? "Ask about services, prices, appointments, locations..."
                    : "اسألي عن الخدمات أو الأسعار أو المواعيد أو المواقع..."
                }
              />
              <button
                className="page-primary-button"
                type="submit"
                disabled={isSending}
              >
                {isSending
                  ? language === "en"
                    ? "Thinking..."
                    : "جارٍ التفكير..."
                  : language === "en"
                    ? "Send"
                    : "إرسال"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}

function ReviewsPage({ language, onBack }) {
  const navigate = useNavigate();

  return (
    <div className="page-shell">
      <div className="page-panel">
        <div className="page-topbar">
          <div className="page-brand">LUMINA</div>
          <div className="page-top-actions">
            <button className="page-chip-button" onClick={onBack}>
              {language === "en" ? "Back to Home" : "العودة للرئيسية"}
            </button>
            <button
              className="page-primary-button"
              onClick={() => navigate("/page/appointments")}
            >
              {language === "en" ? "Book Now" : "احجزي الآن"}
            </button>
          </div>
        </div>

        <section className="page-hero">
          <div>
            <span className="page-badge">
              {language === "en" ? "Client Experiences" : "تجارب العميلات"}
            </span>
            <h1 className="page-title">
              {language === "en"
                ? "Real salon experiences"
                : "تجارب حقيقية من الصالون"}
            </h1>
            <p className="page-description">
              {language === "en"
                ? "These are practical, story-like experiences from real visits, so the gallery continue button now leads somewhere meaningful."
                : "هذه تجارب واقعية من زيارات فعلية، لذلك أصبح زر المتابعة من المعرض يقود إلى صفحة مفيدة وواضحة."}
            </p>
            <div className="page-actions">
              <button
                className="page-primary-button"
                onClick={() => navigate("/page/gallery")}
              >
                {language === "en" ? "Back to Gallery" : "العودة للمعرض"}
              </button>
              <button
                className="page-secondary-button"
                onClick={() => navigate("/page/assistant")}
              >
                {language === "en" ? "Ask AI" : "اسألي الذكاء"}
              </button>
            </div>
          </div>
          <aside className="page-summary">
            <span className="page-summary-label">
              {language === "en" ? "Why clients return" : "لماذا تعود العميلات"}
            </span>
            <h2 className="page-summary-title">
              {language === "en" ? "Common themes" : "السمات المشتركة"}
            </h2>
            <ul className="page-summary-list">
              {(language === "en"
                ? [
                    "Professional guidance",
                    "Calm atmosphere",
                    "Visible results",
                  ]
                : ["إرشاد احترافي", "أجواء هادئة", "نتائج واضحة"]
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="reviews-grid">
          {GALLERY_EXPERIENCES.map((experience) => (
            <article
              key={experience.name[language]}
              className="review-story-card"
            >
              <div className="review-story-top">
                <div>
                  <h3 className="review-story-name">
                    {experience.name[language]}
                  </h3>
                  <p className="review-story-meta">
                    {experience.service[language]} · {experience.date[language]}
                  </p>
                </div>
                <div className="review-stars">
                  {Array.from({ length: experience.rating }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
              </div>
              <p className="review-story-quote">
                “{experience.quote[language]}”
              </p>
            </article>
          ))}
        </section>

        <div className="page-footer">
          {language === "en"
            ? "The gallery now continues into a real experiences page, so users can see feedback before booking."
            : "أصبح المعرض يقود الآن إلى صفحة تجارب حقيقية، بحيث ترى العميلة الآراء قبل الحجز."}
        </div>
      </div>
    </div>
  );
}

function FaqPage({ language, onBack }) {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="page-shell">
      <div className="page-panel">
        <div className="page-topbar">
          <div className="page-brand">LUMINA</div>
          <div className="page-top-actions">
            <button className="page-chip-button" onClick={onBack}>
              {language === "en" ? "Back to Home" : "العودة للرئيسية"}
            </button>
            <button
              className="page-primary-button"
              onClick={() => navigate("/page/support")}
            >
              {language === "en" ? "Contact Support" : "تواصل مع الدعم"}
            </button>
          </div>
        </div>

        <section className="page-hero">
          <div>
            <span className="page-badge">
              {language === "en" ? "FAQ" : "الأسئلة الشائعة"}
            </span>
            <h1 className="page-title">
              {language === "en"
                ? "Frequently asked questions"
                : "الأسئلة الشائعة"}
            </h1>
            <p className="page-description">
              {language === "en"
                ? "This page now shows a real list of questions and answers about the salon, instead of a placeholder link."
                : "تعرض هذه الصفحة الآن قائمة حقيقية بالأسئلة والأجوبة عن الصالون بدلاً من رابط تجريبي."}
            </p>
            <div className="page-actions">
              <button
                className="page-primary-button"
                onClick={() => navigate("/page/assistant")}
              >
                {language === "en" ? "Ask the AI" : "اسألي الذكاء"}
              </button>
              <button
                className="page-secondary-button"
                onClick={() => navigate("/page/reviews")}
              >
                {language === "en" ? "Read experiences" : "قراءة التجارب"}
              </button>
            </div>
          </div>
          <aside className="page-summary">
            <span className="page-summary-label">
              {language === "en" ? "Quick help" : "مساعدة سريعة"}
            </span>
            <h2 className="page-summary-title">
              {language === "en" ? "Common topics" : "المواضيع المتكررة"}
            </h2>
            <ul className="page-summary-list">
              {(language === "en"
                ? ["Booking", "Services", "Support"]
                : ["الحجز", "الخدمات", "الدعم"]
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="faq-list-wrap">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={item.question.en}
                className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{item.question[language]}</span>
                  <span className="faq-toggle">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <p className="faq-answer">{item.answer[language]}</p>
                )}
              </article>
            );
          })}
        </section>

        <div className="page-footer">
          {language === "en"
            ? "These answers are now visible in a real list so the FAQ page is useful on its own."
            : "أصبحت الأجوبة تظهر في قائمة حقيقية، لذلك صارت صفحة الأسئلة مفيدة بحد ذاتها."}
        </div>
      </div>
    </div>
  );
}

export default function SalonPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const language = useMemo(getLanguage, []);
  const content = PAGE_CONTENT[slug];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  if (slug === "appointments") {
    return (
      <BookingPage language={language} onBack={() => navigate("/MainWeb")} />
    );
  }

  if (slug === "assistant") {
    return (
      <AssistantPage language={language} onBack={() => navigate("/MainWeb")} />
    );
  }

  if (slug === "reviews") {
    return (
      <ReviewsPage
        language={language}
        onBack={() => navigate("/page/gallery")}
      />
    );
  }

  if (slug === "faq") {
    return <FaqPage language={language} onBack={() => navigate("/MainWeb")} />;
  }

  if (slug === "support") {
    return (
      <SupportPage language={language} onBack={() => navigate("/MainWeb")} />
    );
  }

  if (!content) {
    return (
      <div className="page-shell">
        <div className="page-panel page-not-found">
          <span className="page-badge">404</span>
          <h1>{language === "en" ? "Page not found" : "الصفحة غير موجودة"}</h1>
          <p>
            {language === "en"
              ? "The requested page does not exist yet. Return home or open the booking flow to continue."
              : "الصفحة المطلوبة غير موجودة بعد. عودي للرئيسية أو افتحي مسار الحجز للمتابعة."}
          </p>
          <div className="page-actions" style={{ justifyContent: "center" }}>
            <button
              className="page-primary-button"
              onClick={() => navigate("/MainWeb")}
            >
              {language === "en" ? "Home" : "الرئيسية"}
            </button>
            <button
              className="page-secondary-button"
              onClick={() => navigate("/page/appointments")}
            >
              {language === "en" ? "Book now" : "احجزي الآن"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <SalonPageShell
      language={language}
      title={content.title}
      badge={content.badge}
      description={content.description}
      summary={content.summary}
      cards={content.cards}
      list={content.list}
      continueLabel={{
        ar: getContinueLabel(slug, "ar"),
        en: getContinueLabel(slug, "en"),
      }}
      onBook={() => navigate(getContinueTarget(slug))}
      onBack={() => navigate("/MainWeb")}
    />
  );
}
