export const lines = [
  {
    id: "a1",
    label: "Personal line",
    number: "01012345678",
    planId: "ahlan",
    balance: 145.5,
    points: 1250,
    renews: "28 Oct",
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
        title: "Recharge",
        sub: "Demo top-up",
        amount: 50,
        points: 50,
        when: "Yesterday",
        kind: "recharge"
      },
      {
        id: "t2",
        title: "Social Boost",
        sub: "7-day add-on",
        amount: -20,
        when: "11 Oct",
        kind: "offer"
      },
      {
        id: "t3",
        title: "Water bill",
        sub: "Greater Cairo, demo",
        amount: -62.5,
        when: "9 Oct",
        kind: "bill"
      },
      {
        id: "t4",
        title: "Recharge",
        sub: "Demo top-up",
        amount: 100,
        points: 100,
        when: "6 Oct",
        kind: "recharge"
      },
      {
        id: "t5",
        title: "Phone case",
        sub: "Order #4821",
        amount: -85,
        when: "2 Oct",
        kind: "purchase"
      }
    ]
  },
  {
    id: "a2",
    label: "Work line",
    number: "01187654321",
    planId: "flex100",
    balance: 62.25,
    points: 480,
    renews: "3 Nov",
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
        title: "Flex 100 renewal",
        sub: "Monthly plan fee",
        amount: -100,
        when: "3 Oct",
        kind: "offer"
      },
      {
        id: "u2",
        title: "Recharge",
        sub: "Auto-recharge",
        amount: 100,
        points: 100,
        when: "3 Oct",
        kind: "recharge"
      },
      {
        id: "u3",
        title: "International Calls 60",
        sub: "30-day pack",
        amount: -80,
        when: "28 Sep",
        kind: "offer"
      }
    ]
  }
];
