export const notifications = [
  {
    id: "n1",
    title: { ar: "تم استخدام 62% من بياناتك", en: "Your data is 62% used" },
    body: { ar: "تم استخدام 11.4 جيجا من 20 جيجا. يتجدد في 28 أكتوبر.", en: "11.4 GB of 20 GB used. Renews on 28 Oct." },
    when: { ar: "منذ 10 دقائق", en: "10 min ago" },
    read: false,
    icon: "chart",
    go: "usage"
  },
  {
    id: "n2",
    title: { ar: "عرض نهاية الأسبوع: +10 جيجا مقابل 30 ج.م", en: "Weekend offer: +10 GB for EGP 30" },
    body: { ar: "عرض تجريبي، صالح من الجمعة إلى الأحد.", en: "Demo offer, valid Friday to Sunday." },
    when: { ar: "منذ ساعة", en: "1 h ago" },
    read: false,
    icon: "tag",
    go: "offers"
  },
  {
    id: "n3",
    title: { ar: "فاتورة الكهرباء تستحق خلال 3 أيام", en: "Electricity bill due in 3 days" },
    body: { ar: "312.00 ج.م للحساب المنتهي بـ 7710.", en: "EGP 312.00 for account ending 7710." },
    when: { ar: "اليوم", en: "Today" },
    read: false,
    icon: "bolt",
    go: "payments"
  },
  {
    id: "n4",
    title: { ar: "حصلت على 50 نقطة", en: "You earned 50 points" },
    body: { ar: "شكرًا لشحنك أمس.", en: "Thanks for recharging yesterday." },
    when: { ar: "أمس", en: "Yesterday" },
    read: true,
    icon: "star",
    go: "rewards"
  },
  {
    id: "n5",
    title: { ar: "مرحبًا بك في تطبيق أهلن الجديد", en: "Welcome to the new Ahlan app" },
    body: { ar: "هذا عرض تجريبي ببيانات عيّنة. لا شيء هنا حقيقي.", en: "This is a demo with sample data. Nothing here is real." },
    when: { ar: "منذ يومين", en: "2 d ago" },
    read: true,
    icon: "sparkle"
  }
];
