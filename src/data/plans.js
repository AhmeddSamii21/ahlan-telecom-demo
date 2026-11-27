export const plans = [
  {
    id: "ahlan",
    name: "Ahlan per second",
    fee: 0,
    blurb: "Pay only for what you use, billed by the second.",
    perks: [
      "Per-second billing",
      "No monthly commitment",
      "Bonus 1 GB with every EGP 50 recharge"
    ],
    data: 20,
    minutes: 400,
    sms: 100
  },
  {
    id: "flex100",
    name: "Flex 100",
    fee: 100,
    blurb: "A balanced monthly bundle for calls and streaming.",
    perks: [
      "40 GB monthly data",
      "600 local minutes",
      "Free data rollover (1 month)"
    ],
    data: 40,
    minutes: 600,
    sms: 150
  },
  {
    id: "flex200",
    name: "Flex 200",
    fee: 200,
    blurb: "Heavy data and long calls without watching the meter.",
    perks: [
      "100 GB monthly data",
      "1,500 local minutes",
      "Priority support line"
    ],
    data: 100,
    minutes: 1500,
    sms: 300
  },
  {
    id: "social",
    name: "Social 70",
    fee: 70,
    blurb: "Built for chat apps and short videos.",
    perks: [
      "Unlimited social apps",
      "15 GB other data",
      "200 local minutes"
    ],
    data: 15,
    minutes: 200,
    sms: 50
  }
];
