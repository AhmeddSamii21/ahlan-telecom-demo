export const plans = [
  {
    id: "ahlan",
    name: "Ahlan per second",
    fee: 0,
    blurb: { ar: "ادفع فقط مقابل ما تستخدمه، محسوبًا بالثانية.", en: "Pay only for what you use, billed by the second." },
    perks: [
      { ar: "فوترة بالثانية", en: "Per-second billing" },
      { ar: "لا التزام شهري", en: "No monthly commitment" },
      { ar: "1 جيجا إضافية مع كل شحن بقيمة 50 ج.م", en: "Bonus 1 GB with every EGP 50 recharge" }
    ],
    data: 20,
    minutes: 400,
    sms: 100
  },
  {
    id: "flex100",
    name: "Flex 100",
    fee: 100,
    blurb: { ar: "باقة شهرية متوازنة للمكالمات والبث.", en: "A balanced monthly bundle for calls and streaming." },
    perks: [
      { ar: "40 جيجا بيانات شهريًا", en: "40 GB monthly data" },
      { ar: "600 دقيقة محلية", en: "600 local minutes" },
      { ar: "ترحيل بيانات مجاني (شهر واحد)", en: "Free data rollover (1 month)" }
    ],
    data: 40,
    minutes: 600,
    sms: 150
  },
  {
    id: "flex200",
    name: "Flex 200",
    fee: 200,
    blurb: { ar: "بيانات كبيرة ومكالمات طويلة بدون قلق من العدّاد.", en: "Heavy data and long calls without watching the meter." },
    perks: [
      { ar: "100 جيجا بيانات شهريًا", en: "100 GB monthly data" },
      { ar: "1,500 دقيقة محلية", en: "1,500 local minutes" },
      { ar: "خط دعم ذو أولوية", en: "Priority support line" }
    ],
    data: 100,
    minutes: 1500,
    sms: 300
  },
  {
    id: "social",
    name: "Social 70",
    fee: 70,
    blurb: { ar: "مصممة لتطبيقات المحادثة والفيديو القصير.", en: "Built for chat apps and short videos." },
    perks: [
      { ar: "تطبيقات اجتماعية غير محدودة", en: "Unlimited social apps" },
      { ar: "15 جيجا بيانات أخرى", en: "15 GB other data" },
      { ar: "200 دقيقة محلية", en: "200 local minutes" }
    ],
    data: 15,
    minutes: 200,
    sms: 50
  }
];
