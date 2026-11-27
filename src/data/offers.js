export const offers = [
  {
    id: "dd-weekend",
    title: { ar: "عطلة نهاية أسبوع ببيانات مضاعفة", en: "Double Data Weekend" },
    short: { ar: "+10 جيجا", en: "+10 GB" },
    cat: { ar: "بيانات", en: "Data" },
    price: 30,
    validity: { ar: "الجمعة إلى الأحد", en: "Fri to Sun" },
    desc: { ar: "بيانات إضافية تُضاف إلى رصيدك فورًا وتظل نشطة طوال عطلة نهاية الأسبوع.", en: "Extra data that lands in your balance instantly and stays active through the weekend." },
    perks: [
      { ar: "10 جيجا تُضاف إلى باقتك", en: "10 GB added to your allowance" },
      { ar: "تعمل على كل الشبكات في مصر", en: "Works on all networks in Egypt" },
      { ar: "تتراكم مع باقتك الحالية", en: "Stacks with your current plan" }
    ],
    grant: {
      data: 10
    }
  },
  {
    id: "roam-pass",
    title: { ar: "باقة التجوال", en: "Roaming Pass" },
    short: { ar: "7 أيام في الخارج", en: "7 days abroad" },
    cat: { ar: "تجوال", en: "Roaming" },
    price: 149,
    validity: { ar: "7 أيام", en: "7 days" },
    desc: { ar: "ابقَ متصلًا في 40 دولة تجريبية بباقة واحدة بسقف يومي.", en: "Stay connected in 40 demo countries with one daily-capped pass." },
    perks: [
      { ar: "2 جيجا يوميًا في الخارج", en: "2 GB per day abroad" },
      { ar: "مكالمات إلى مصر بأسعار محلية", en: "Calls to Egypt at local rates" },
      { ar: "إيقاف واستئناف في أي وقت", en: "Pause and resume anytime" }
    ]
  },
  {
    id: "stream-bundle",
    title: { ar: "باقة البث", en: "Stream Bundle" },
    short: { ar: "3 أشهر", en: "3 months" },
    cat: { ar: "ترفيه", en: "Entertainment" },
    price: 99,
    validity: { ar: "90 يومًا", en: "90 days" },
    desc: { ar: "مسلسلات وأفلام ورياضة مباشرة على خدمة بث لا تخصم من بياناتك.", en: "Series, films and live sport on a streaming service that does not count against your data." },
    perks: [
      { ar: "بث بدون خصم من البيانات", en: "Zero-rated streaming data" },
      { ar: "شاشتان في نفس الوقت", en: "Two screens at once" },
      { ar: "إلغاء في أي وقت", en: "Cancel anytime" }
    ]
  },
  {
    id: "night-minutes",
    title: { ar: "دقائق الليل", en: "Night Owl Minutes" },
    short: { ar: "300 دقيقة", en: "300 min" },
    cat: { ar: "مكالمات", en: "Voice" },
    price: 25,
    validity: { ar: "30 يومًا، من 12 صباحًا إلى 8 صباحًا", en: "30 days, 12am to 8am" },
    desc: { ar: "مكالمات طويلة بعد منتصف الليل إلى أي شبكة محلية.", en: "Long calls after midnight to any local network." },
    perks: [
      { ar: "300 دقيقة ليلية", en: "300 night minutes" },
      { ar: "أي شبكة محلية", en: "Any local network" },
      { ar: "التجديد التلقائي متوقف افتراضيًا", en: "Auto-renew is off by default" }
    ],
    grant: {
      minutes: 300
    }
  },
  {
    id: "social-boost",
    title: { ar: "تعزيز التواصل الاجتماعي", en: "Social Boost" },
    short: { ar: "7 أيام غير محدودة", en: "7 days unlimited" },
    cat: { ar: "بيانات", en: "Data" },
    price: 20,
    validity: { ar: "7 أيام", en: "7 days" },
    desc: { ar: "تطبيقات محادثة وفيديو قصير غير محدودة لمدة أسبوع.", en: "Unlimited chat apps and short video for a week." },
    perks: [
      { ar: "تطبيقات اجتماعية غير محدودة", en: "Unlimited social apps" },
      { ar: "بدون حد للسرعة", en: "No speed cap" },
      { ar: "تبدأ فور التأكيد", en: "Starts right after confirmation" }
    ]
  },
  {
    id: "intl-calls",
    title: { ar: "مكالمات دولية 60", en: "International Calls 60" },
    short: { ar: "60 دقيقة", en: "60 min" },
    cat: { ar: "مكالمات", en: "Voice" },
    price: 80,
    validity: { ar: "30 يومًا", en: "30 days" },
    desc: { ar: "ستون دقيقة إلى الهواتف الأرضية والمحمولة في 25 دولة تجريبية.", en: "Sixty minutes to landlines and mobiles in 25 demo countries." },
    perks: [
      { ar: "60 دقيقة دولية", en: "60 international minutes" },
      { ar: "25 دولة", en: "25 countries" },
      { ar: "فوترة بالثانية بعد الباقة", en: "Per-second billing after the pack" }
    ]
  },
  {
    id: "game-pass",
    title: { ar: "باقة الألعاب المسائية", en: "Game Night Pass" },
    short: { ar: "زمن استجابة منخفض", en: "Low-latency" },
    cat: { ar: "ترفيه", en: "Entertainment" },
    price: 45,
    validity: { ar: "14 يومًا", en: "14 days" },
    desc: { ar: "أولوية في التوجيه وحصة بيانات للألعاب عبر الإنترنت.", en: "Priority routing and a data allowance for online games." },
    perks: [
      { ar: "5 جيجا بيانات ألعاب", en: "5 GB game data" },
      { ar: "أولوية في التوجيه", en: "Priority routing" },
      { ar: "تعمل مع ألعاب مشهورة", en: "Works with popular titles" }
    ],
    grant: {
      data: 5
    }
  },
  {
    id: "eu-weekend",
    title: { ar: "باقة رحلة نهاية الأسبوع", en: "Weekend Trip Pack" },
    short: { ar: "3 أيام في الخارج", en: "3 days abroad" },
    cat: { ar: "تجوال", en: "Roaming" },
    price: 69,
    validity: { ar: "3 أيام", en: "3 days" },
    desc: { ar: "باقة قصيرة للرحلات السريعة: بيانات ومكالمات ورسائل بسعر واحد.", en: "A short pack for quick trips: data, calls and texts in one price." },
    perks: [
      { ar: "3 جيجا إجمالًا", en: "3 GB total" },
      { ar: "30 دقيقة", en: "30 minutes" },
      { ar: "50 رسالة", en: "50 SMS" }
    ]
  }
];
