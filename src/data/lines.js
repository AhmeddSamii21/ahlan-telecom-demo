export const lines = [
  {
    id: "a1",
    label: { ar: "خط شخصي", en: "Personal line" },
    number: "01012345678",
    planId: "ahlan",
    balance: 145.5,
    points: 1250,
    renews: { ar: "28 أكتوبر", en: "28 Oct" },
    used: {
      data: 11.4,
      minutes: 186,
      sms: 23
    },
    extra: {
      data: 0,
      minutes: 0
    },
    daily: [
      1.2,
      0.8,
      2.1,
      1.6,
      0.9,
      3,
      1.8
    ],
    autoRecharge: false,
    subs: [],
    offers: [],
    paidBills: [],
    redeemed: [],
    tx: [
      {
        id: "t1",
        title: { ar: "شحن", en: "Recharge" },
        sub: { ar: "شحن تجريبي", en: "Demo top-up" },
        amount: 50,
        points: 50,
        when: { ar: "أمس", en: "Yesterday" },
        kind: "recharge"
      },
      {
        id: "t2",
        title: { ar: "تعزيز التواصل الاجتماعي", en: "Social Boost" },
        sub: { ar: "إضافة لمدة 7 أيام", en: "7-day add-on" },
        amount: -20,
        when: { ar: "11 أكتوبر", en: "11 Oct" },
        kind: "offer"
      },
      {
        id: "t3",
        title: { ar: "فاتورة المياه", en: "Water bill" },
        sub: { ar: "القاهرة الكبرى، تجريبي", en: "Greater Cairo, demo" },
        amount: -62.5,
        when: { ar: "9 أكتوبر", en: "9 Oct" },
        kind: "bill"
      },
      {
        id: "t4",
        title: { ar: "شحن", en: "Recharge" },
        sub: { ar: "شحن تجريبي", en: "Demo top-up" },
        amount: 100,
        points: 100,
        when: { ar: "6 أكتوبر", en: "6 Oct" },
        kind: "recharge"
      },
      {
        id: "t5",
        title: { ar: "غلاف هاتف", en: "Phone case" },
        sub: { ar: "طلب رقم 4821", en: "Order #4821" },
        amount: -85,
        when: { ar: "2 أكتوبر", en: "2 Oct" },
        kind: "purchase"
      }
    ]
  },
  {
    id: "a2",
    label: { ar: "خط عمل", en: "Work line" },
    number: "01187654321",
    planId: "flex100",
    balance: 62.25,
    points: 480,
    renews: { ar: "3 نوفمبر", en: "3 Nov" },
    used: {
      data: 27.9,
      minutes: 412,
      sms: 61
    },
    extra: {
      data: 0,
      minutes: 0
    },
    daily: [
      2.4,
      2.9,
      3.3,
      1.1,
      0.4,
      0.3,
      3.6
    ],
    autoRecharge: true,
    subs: [],
    offers: [],
    paidBills: [],
    redeemed: [],
    tx: [
      {
        id: "u1",
        title: { ar: "تجديد Flex 100", en: "Flex 100 renewal" },
        sub: { ar: "رسوم الباقة الشهرية", en: "Monthly plan fee" },
        amount: -100,
        when: { ar: "3 أكتوبر", en: "3 Oct" },
        kind: "offer"
      },
      {
        id: "u2",
        title: { ar: "شحن", en: "Recharge" },
        sub: { ar: "شحن تلقائي", en: "Auto-recharge" },
        amount: 100,
        points: 100,
        when: { ar: "3 أكتوبر", en: "3 Oct" },
        kind: "recharge"
      },
      {
        id: "u3",
        title: { ar: "مكالمات دولية 60", en: "International Calls 60" },
        sub: { ar: "باقة 30 يومًا", en: "30-day pack" },
        amount: -80,
        when: { ar: "28 سبتمبر", en: "28 Sep" },
        kind: "offer"
      }
    ]
  }
];
