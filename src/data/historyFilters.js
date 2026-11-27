export const historyFilters = [
  {
    id: "all",
    label: { ar: "الكل", en: "All" },
    kinds: [
      "recharge",
      "bill",
      "purchase",
      "offer",
      "sub",
      "reward"
    ]
  },
  {
    id: "recharge",
    label: { ar: "عمليات الشحن", en: "Recharges" },
    kinds: [
      "recharge"
    ]
  },
  {
    id: "bill",
    label: { ar: "الفواتير", en: "Bills" },
    kinds: [
      "bill"
    ]
  },
  {
    id: "buy",
    label: { ar: "المشتريات", en: "Purchases" },
    kinds: [
      "purchase",
      "offer",
      "sub"
    ]
  },
  {
    id: "reward",
    label: { ar: "المكافآت", en: "Rewards" },
    kinds: [
      "reward"
    ]
  }
];
