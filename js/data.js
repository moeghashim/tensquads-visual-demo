// Realistic Demo Dataset — Saffron & Cedar (Soho, London)
// Strictly scoped to the 4 locked MVP bots: Petra, Machu, Angkor (no ordering), Greenwich.

window.TS_INITIAL_DATA = {
  restaurant: {
    name: "Saffron & Cedar",
    cuisine: "Modern Levantine & Charcoal Grill",
    location: "42 Berwick St, Soho, London W1F 8RT",
    owner: "Layla Haddad",
    rating: 4.7,
    reviewCount: 214,
    hours: "Mon–Sat 11:30–22:30 · Sun 12:00–21:00",
    menuUrl: "saffronandcedar.angkor.menu",
    phone: "+44 20 7946 0821"
  },

  bots: {
    petra: {
      id: "petra",
      name: "Petra",
      role: "Coordinator & Owner Chat",
      avatar: "./assets/petra.webp",
      status: "waiting",
      statusLabel: "2 approvals waiting"
    },
    machu: {
      id: "machu",
      name: "Machu",
      role: "Market Positioning & Intel",
      avatar: "./assets/machu.webp",
      status: "done",
      statusLabel: "Monday pulse ready"
    },
    angkor: {
      id: "angkor",
      name: "Angkor",
      role: "Interactive Menu (No Ordering)",
      avatar: "./assets/angkor.webp",
      status: "done",
      statusLabel: "Live · 4 languages"
    },
    greenwich: {
      id: "greenwich",
      name: "Greenwich",
      role: "Google Maps & Reviews",
      avatar: "./assets/greenwich.webp",
      status: "running",
      statusLabel: "1 review escalated"
    }
  },

  // Live synced state mutated by Petra 1-tap approvals & prompts
  livePromoBanner: null, // Populated when owner approves 'app-lunch-promo'

  googlePosts: [
    {
      id: "post-1",
      title: "Charcoal-Fired Aubergine & Pomegranate Nights",
      body: "Our smoky wood-fired Mutabbal and crispy za'atar flatbreads are fresh off the clay oven every evening from 5 PM.",
      date: "5 days ago",
      status: "Published",
      views: 842
    }
  ],

  // Approval cards (interactive)
  approvals: {
    "app-lunch-promo": {
      id: "app-lunch-promo",
      sourceBot: "machu",
      title: "Launch '15-Min Express Charcoal Lunch (£14.50)'",
      taskId: "task-204",
      category: "Proactive Counter-Offer",
      status: "pending", // pending | approved | skipped
      summary:
        "27 recent reviews across 3 Soho rivals complain about 40+ min weekday lunch waits. Launch a £14.50 express grill wrap + mezze bowl guaranteed in 15 mins (Mon–Fri 11:30–15:00).",
      bannerHeadline: "15-Min Express Charcoal Lunch — £14.50",
      bannerSubtext: "Charcoal chicken or halloumi wrap + smoky hummus + mint lemonade. Mon–Fri 11:30–15:00.",
      googlePostCopy:
        "Skip the 40-minute Soho lunch queue. Our new 15-Min Express Charcoal Lunch (£14.50) pairs a hot wood-fired wrap, smoky hummus & fresh mint lemonade — Mon–Fri 11:30–15:00.",
      targets: ["Angkor Menu Hero Banner", "Greenwich Google Maps Offer Post"],
      decisionConfidence: 0.96
    },
    "app-review-2star": {
      id: "app-review-2star",
      sourceBot: "greenwich",
      title: "De-escalate Marcus T.'s 2★ Google Review",
      taskId: "task-205",
      category: "1–3★ Review Escalation",
      status: "pending",
      reviewId: "rev-marcus",
      summary:
        "Marcus T. (2★) praised the lamb & hummus but waited 35 mins on Friday night. Policy requires owner approval for all 1–3★ replies and comeback offers.",
      replyDraft:
        "Hi Marcus, thank you for the kind words about our lamb and hummus, and we're genuinely sorry for the 35-minute wait on Friday night. We've added an extra grill chef for weekend peaks. Next time you're on Berwick St, please ask for Layla — we'd love to treat you to fresh mint tea and pistachio baklava on the house.",
      targets: ["Greenwich Google Maps Reply"],
      decisionConfidence: 0.94
    }
  },

  // Initial Petra Chat Feed
  chatMessages: [
    {
      id: "msg-1",
      sender: "petra",
      time: "09:12",
      text: "Good morning Layla. Machu finished your Monday Soho Market Pulse and Greenwich triaged 14 weekend Google reviews (13 auto-replied in your brand voice, 1 escalated to you). Here is the highest-impact play for this week:",
      openui: {
        type: "machu-gap-card"
      }
    },
    {
      id: "msg-2",
      sender: "petra",
      time: "09:13",
      text: "Ready to launch Machu's counter-offer across Angkor and Greenwich? Tap Approve to push the banner to your live menu and publish the Google Maps Offer Post simultaneously.",
      openui: {
        type: "approval",
        approvalId: "app-lunch-promo"
      }
    },
    {
      id: "msg-3",
      sender: "petra",
      time: "09:14",
      text: "One review from Friday night needs your sign-off before Greenwich posts it (all 1–3★ replies are gated by your guardrail):",
      openui: {
        type: "approval",
        approvalId: "app-review-2star"
      }
    }
  ],

  // Machu — Day-1 Positioning Dossier & Weekly Market Pulse
  machu: {
    rivals: [
      {
        name: "Saffron & Cedar (You)",
        isSelf: true,
        distance: "0m · Berwick St",
        rating: 4.7,
        reviews90d: 48,
        tier: "££",
        deliveroo: "£16.50 avg main",
        uberEats: "£16.50 avg main",
        highlight: "Fastest-rising Soho rating (+0.2 in 60d)"
      },
      {
        name: "Cedar House Soho",
        distance: "140m · Wardour St",
        rating: 4.3,
        reviews90d: 62,
        tier: "££",
        deliveroo: "£18.90 avg main",
        uberEats: "£19.20 avg main",
        highlight: "Rating dropped -0.2 this month (slow lunch)"
      },
      {
        name: "Al-Qasr Grill",
        distance: "210m · Brewer St",
        rating: 4.4,
        reviews90d: 51,
        tier: "£££",
        deliveroo: "£22.00 avg main",
        uberEats: "Not listed",
        highlight: "Strong dinner lamb, pricey lunch (£21+)"
      },
      {
        name: "Mezze & Ember",
        distance: "290m · Dean St",
        rating: 4.2,
        reviews90d: 74,
        tier: "££",
        deliveroo: "£17.80 avg main",
        uberEats: "£18.40 avg main",
        highlight: "PDF menu only; allergens unclear"
      },
      {
        name: "Noura Brass",
        distance: "340m · Old Compton",
        rating: 4.5,
        reviews90d: 39,
        tier: "£££",
        deliveroo: "£21.50 avg main",
        uberEats: "£21.90 avg main",
        highlight: "Beloved brunch, weak weekday walk-in speed"
      },
      {
        name: "Levant Lane",
        distance: "410m · Carnaby",
        rating: 4.1,
        reviews90d: 43,
        tier: "££",
        deliveroo: "£16.20 avg main",
        uberEats: "£16.90 avg main",
        highlight: "High tourist footfall, inconsistent portions"
      }
    ],
    priceMatrix: [
      {
        item: "Weekday Express Lunch Combo",
        you: "Missing → £14.50 proposed",
        cedarHouse: "£18.50 (40m wait)",
        alQasr: "None (£22+ a la carte)",
        mezzeEmber: "£17.90 (wrap only)",
        verdict: "Exploitable Gap",
        verdictTone: "success"
      },
      {
        item: "Charcoal Lamb Platter",
        you: "£19.50",
        cedarHouse: "£21.50 (Deliveroo £23)",
        alQasr: "£24.00",
        mezzeEmber: "£20.90",
        verdict: "Underpriced by £1.50",
        verdictTone: "info"
      },
      {
        item: "Smoky Hummus & Flatbread",
        you: "£7.50",
        cedarHouse: "£8.20",
        alQasr: "£9.00",
        mezzeEmber: "£7.80",
        verdict: "Competitive Hit",
        verdictTone: "neutral"
      },
      {
        item: "Grilled Halloumi & Pomegranate",
        you: "£9.50",
        cedarHouse: "£10.50",
        alQasr: "£11.50",
        mezzeEmber: "£9.80",
        verdict: "High-Margin Hero",
        verdictTone: "neutral"
      },
      {
        item: "Kids Mini Chicken Skewers",
        you: "£8.00",
        cedarHouse: "None",
        alQasr: "None",
        mezzeEmber: "£9.50",
        verdict: "Family Differentiator",
        verdictTone: "discovery"
      }
    ],
    painPoints: [
      {
        theme: "40+ min weekday lunch waits",
        count: "27 reviews (90d)",
        rivals: "Cedar House, Mezze & Ember, Levant Lane",
        quote: "“Food was nice but waited 45 minutes on a Tuesday lunch break—nearly missed my 2pm meeting.” — Cedar House Soho (2★)"
      },
      {
        theme: "Unclear allergen & dietary labels",
        count: "14 reviews (90d)",
        rivals: "Mezze & Ember, Levant Lane",
        quote: "“Asked if the tahini dip had traces of pine nuts and the waiter had to guess from a blurry PDF menu.” — Mezze & Ember (3★)"
      },
      {
        theme: "Overpriced lunch delivery markups",
        count: "19 reviews (90d)",
        rivals: "Cedar House, Noura Brass",
        quote: "“£23 for a lunch wrap + drink on Deliveroo is wild for Soho.” — Noura Brass (2★)"
      }
    ],
    strengths: [
      {
        rival: "Al-Qasr Grill",
        praise: "Wood-charred aroma & dramatic open-fire theatre (31 mentions)"
      },
      {
        rival: "Noura Brass",
        praise: "Warm orange-blossom hospitality & weekend mezze sharing boards (24 mentions)"
      },
      {
        rival: "Cedar House Soho",
        praise: "Generous garlic toum sauce & crispy hand-stretched pita (18 mentions)"
      }
    ]
  },

  // Angkor — Futuristic Interactive Menu (NO ORDERING)
  languages: {
    en: {
      label: "English",
      flag: "🇬🇧",
      dir: "ltr",
      voicePrompt: "“Show me kosher-friendly and nut-free dishes for 3 adults and 1 kid.”",
      voiceReply: "Found 5 dishes matching your table! Highlighting our Charcoal Chicken Shish, Smoky Hummus, and Kids Mini Skewers — all nut-free and kosher-style.",
      showcaseNote: "Interactive Discovery Menu · Ask your server when ready to order"
    },
    ar: {
      label: "العربية",
      flag: "🇸🇦",
      dir: "rtl",
      voicePrompt: "«أرني الأطباق الخالية من المكسرات والمناسبة للعائلة مع طفل.»",
      voiceReply: "وجدنا ٥ أطباق مناسبة لطاولتكم! نرشح شيش الدجاج على الفحم والحمص المدخن وأسياخ الأطفال — جميعها حلال وخالية من المكسرات.",
      showcaseNote: "قائمة تفاعلية للاستكشاف · أخبر النادل عند جاهزيتك للطلب"
    },
    es: {
      label: "Español",
      flag: "🇪🇸",
      dir: "ltr",
      voicePrompt: "“Muéstrame platos sin frutos secos y opciones veganas con buenas reseñas.”",
      voiceReply: "¡Encontré 5 platos perfectos para tu mesa! Destacan el Hummus Ahumado y la Berenjena al Carbón — 100% sin frutos secos.",
      showcaseNote: "Menú interactivo de descubrimiento · Avisa a tu camarero para pedir"
    },
    fr: {
      label: "Français",
      flag: "🇫🇷",
      dir: "ltr",
      voicePrompt: "« Montrez-moi les plats sans noix et végétaliens les mieux notés. »",
      voiceReply: "Voici 5 plats adaptés à votre table ! Notre Houmous Fumé et notre Aubergine au Charbon sont garantis sans noix.",
      showcaseNote: "Menu interactif de découverte · Commandez auprès de votre serveur"
    }
  },

  dishes: [
    {
      id: "dish-lamb",
      category: "Charcoal Grill",
      price: "£19.50",
      soldOut: false,
      featured: true,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      fallbackGrad: "linear-gradient(135deg, #4a2206, #923b0f)",
      tags: ["halal", "nut-free", "gluten-free"],
      kosherFriendly: false, // marinated with yogurt/dairy + meat mix
      kidFriendly: false,
      names: {
        en: "Charcoal Lamb Platter",
        ar: "طبق لحم الضأن المشوي على الفحم",
        es: "Parrillada de Cordero al Carbón",
        fr: "Assiette d'Agneau au Charbon"
      },
      descs: {
        en: "24-hour marinated Welsh lamb cutlets grilled over oak charcoal with sumac onions and charred tomato.",
        ar: "ريش ضأن ويلزي متبلة ٢٤ ساعة ومشوية على فحم البلوط مع بصل بالسماق وطماطم مشوية.",
        es: "Chuletas de cordero galés marinadas 24h a la brasa de roble con cebolla al zumaque.",
        fr: "Côtelettes d'agneau gallois marinées 24h, grillées au charbon de chêne avec oignons au sumac."
      },
      ingredients: [
        { emoji: "🥩", name: "Welsh Lamb Cutlets", note: "100% Halal certified", allergen: false },
        { emoji: "🥛", name: "Strained Yogurt Marinade", note: "Dairy — not Kosher meat/dairy", allergen: true, allergenLabel: "Dairy" },
        { emoji: "🧅", name: "Sumac Red Onions", note: "Wild Lebanese sumac", allergen: false },
        { emoji: "🍅", name: "Blistered Vine Tomato", note: "Oak-charred", allergen: false },
        { emoji: "🌿", name: "Wild Oregano & Olive Oil", note: "Cold-pressed", allergen: false }
      ],
      rave: {
        author: "Priya N.",
        stars: 5,
        quote: "“Best charcoal lamb in Soho — smoky crust and melts off the bone.”",
        source: "Google Review · 2 days ago"
      }
    },
    {
      id: "dish-shish",
      category: "Charcoal Grill",
      price: "£15.50",
      soldOut: false,
      featured: true,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
      fallbackGrad: "linear-gradient(135deg, #5c2c0c, #b9480d)",
      tags: ["halal", "kosher-friendly", "nut-free", "gluten-free", "kid-friendly"],
      kosherFriendly: true,
      kidFriendly: true,
      names: {
        en: "Saffron Chicken Shish",
        ar: "شيش طاووق بالزعفران",
        es: "Brocheta de Pollo al Azafrán",
        fr: "Brochette de Poulet au Safran"
      },
      descs: {
        en: "Free-range chicken breast steeped in Iranian saffron, lemon zest, and olive oil. Dairy-free & nut-free.",
        ar: "صدور دجاج طازجة منقوعة بالزعفران وقشر الليمون وزيت الزيتون. خالية من الألبان والمكسرات.",
        es: "Pechuga de pollo campero marinada en azafrán, limón y aceite de oliva. Sin lácteos ni frutos secos.",
        fr: "Blanc de poulet fermier mariné au safran, zeste de citron et huile d'olive. Sans produits laitiers."
      },
      ingredients: [
        { emoji: "🍗", name: "Free-Range Chicken", note: "Halal & dairy-free prep", allergen: false },
        { emoji: "🌼", name: "Saffron Threads", note: "Steeped in warm citrus", allergen: false },
        { emoji: "🍋", name: "Amalfi Lemon Zest", note: "Freshly grated", allergen: false },
        { emoji: "🧄", name: "Roasted Garlic", note: "Sweet & mild", allergen: false }
      ],
      rave: {
        author: "David L.",
        stars: 5,
        quote: "“Super tender saffron chicken and zero dairy — our whole table shared it.”",
        source: "Google Review · 4 days ago"
      }
    },
    {
      id: "dish-hummus",
      category: "Cold Mezze",
      price: "£7.50",
      soldOut: false,
      featured: false,
      image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=800&q=80",
      fallbackGrad: "linear-gradient(135deg, #6e5400, #ba8e00)",
      tags: ["halal", "kosher-friendly", "nut-free", "vegan", "gluten-free", "kid-friendly"],
      kosherFriendly: true,
      kidFriendly: true,
      names: {
        en: "Smoky Charcoal Hummus",
        ar: "حمص مدخن على الفحم",
        es: "Hummus Ahumado al Carbón",
        fr: "Houmous Fumé au Charbon"
      },
      descs: {
        en: "Velvety whipped chickpeas finished with wood-smoked olive oil, whole chickpeas, and lemon.",
        ar: "حمص كريمي مخفوق مع زيت زيتون مدخن على الحطب وحبات حمص كاملة وليمون طازج.",
        es: "Crema sedosa de garbanzos con aceite de oliva ahumado, limón y pimentón.",
        fr: "Pois chiches fouettés avec huile d'olive fumée au bois, citron frais et paprika."
      },
      ingredients: [
        { emoji: "🫘", name: "Organic Chickpeas", note: "Slow-simmered 4 hours", allergen: false },
        { emoji: "🌾", name: "Artisan Sesame Tahini", note: "Contains Sesame", allergen: true, allergenLabel: "Sesame" },
        { emoji: "🫒", name: "Wood-Smoked Olive Oil", note: "First cold press", allergen: false },
        { emoji: "🍋", name: "Fresh Lemon Juice", note: "Squeezed daily", allergen: false }
      ],
      rave: {
        author: "Hannah W.",
        stars: 5,
        quote: "“The smoky hummus alone is worth crossing London for — silky and bright.”",
        source: "Google Review · 1 day ago"
      }
    },
    {
      id: "dish-aubergine",
      category: "Hot Mezze",
      price: "£11.50",
      soldOut: false,
      featured: false,
      image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=800&q=80",
      fallbackGrad: "linear-gradient(135deg, #3f226a, #6b3ab4)",
      tags: ["halal", "kosher-friendly", "nut-free", "vegan", "gluten-free"],
      kosherFriendly: true,
      kidFriendly: false,
      names: {
        en: "Fire-Roasted Aubergine & Pomegranate",
        ar: "باذنجان مشوي على النار مع دبس الرمان",
        es: "Berenjena Asada con Granada",
        fr: "Aubergine Rôtie au Feu & Grenade"
      },
      descs: {
        en: "Whole aubergine blistered over embers, glazed with pomegranate molasses, mint, and crispy shallots.",
        ar: "باذنجان كامل مشوي على الجمر مع دبس الرمان والنعناع الطازج والبصل المقرمش.",
        es: "Berenjena entera asada a las brasas con melaza de granada, menta y chalota crujiente.",
        fr: "Aubergine entière rôtie sur braises, mélasse de grenade, menthe fraîche et échalotes."
      },
      ingredients: [
        { emoji: "🍆", name: "Whole Aubergine", note: "Charred directly on embers", allergen: false },
        { emoji: "🔴", name: "Pomegranate Molasses", note: "Reduced tart juice", allergen: false },
        { emoji: "🌿", name: "Garden Mint & Parsley", note: "Hand-torn", allergen: false },
        { emoji: "🧅", name: "Crispy Shallots", note: "Fried in sunflower oil", allergen: false }
      ],
      rave: {
        author: "Sonia K.",
        stars: 5,
        quote: "“Incredible vegan centrepiece — the pomegranate glaze is addictive.”",
        source: "Google Review · 6 days ago"
      }
    },
    {
      id: "dish-halloumi",
      category: "Hot Mezze",
      price: "£9.50",
      soldOut: false,
      featured: false,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
      fallbackGrad: "linear-gradient(135deg, #916f00, #e0ac00)",
      tags: ["halal", "kosher-friendly", "nut-free", "gluten-free", "kid-friendly"],
      kosherFriendly: true,
      kidFriendly: true,
      names: {
        en: "Charred Halloumi & Fig Honey",
        ar: "حلوم مشوي مع عسل التين",
        es: "Halloumi a la Brasa con Miel de Higo",
        fr: "Halloumi Grillé au Miel de Figue"
      },
      descs: {
        en: "Cypriot sheep & goat halloumi seared golden, drizzled with blossom honey and roasted figs.",
        ar: "جبن حلوم قبرصي مشوي حتى يصبح ذهبياً مع عسل الزهر والتين المشوي.",
        es: "Queso halloumi chipriota dorado a la parrilla con miel de azahar e higos asados.",
        fr: "Halloumi chypriote doré au grill, filet de miel de fleurs et figues rôties."
      },
      ingredients: [
        { emoji: "🧀", name: "Cypriot Halloumi", note: "Sheep & goat milk", allergen: true, allergenLabel: "Dairy" },
        { emoji: "🍯", name: "Wild Blossom Honey", note: "Unfiltered", allergen: false },
        { emoji: "🟣", name: "Roasted Black Figs", note: "Seasonal", allergen: false },
        { emoji: "🌿", name: "Fresh Thyme", note: "Aromatic finish", allergen: false }
      ],
      rave: {
        author: "Tom R.",
        stars: 5,
        quote: "“Crispy outside, squeaky-soft inside — our kids devoured two plates.”",
        source: "Google Review · 5 days ago"
      }
    },
    {
      id: "dish-kids",
      category: "Family & Kids",
      price: "£8.00",
      soldOut: false,
      featured: false,
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80",
      fallbackGrad: "linear-gradient(135deg, #00692a, #00a240)",
      tags: ["halal", "kosher-friendly", "nut-free", "gluten-free", "kid-friendly"],
      kosherFriendly: true,
      kidFriendly: true,
      names: {
        en: "Kids Mini Chicken Skewers & Rice",
        ar: "أسياخ دجاج صغيرة للأطفال مع أرز",
        es: "Mini Brochetas de Pollo con Arroz",
        fr: "Mini Brochettes de Poulet Enfant"
      },
      descs: {
        en: "Mildly seasoned grilled chicken bites with fluffy saffron rice and crunchy cucumber sticks.",
        ar: "قطع دجاج مشوية بتتبيلة خفيفة مع أرز بالزعفران وشرائح خيار مقرمشة.",
        es: "Bocaditos de pollo a la parrilla suaves con arroz al azafrán y bastones de pepino.",
        fr: "Dés de poulet grillé doux, riz au safran moelleux et bâtonnets de concombre."
      },
      ingredients: [
        { emoji: "🍗", name: "Mild Chicken Bites", note: "Zero spice, Halal", allergen: false },
        { emoji: "🍚", name: "Basmati Saffron Rice", note: "Dairy-free", allergen: false },
        { emoji: "🥒", name: "Crisp Cucumber Sticks", note: "Freshly cut", allergen: false }
      ],
      rave: {
        author: "Rachel B.",
        stars: 5,
        quote: "“Finally a Soho grill with a real kid-friendly plate that isn't fried nuggets.”",
        source: "Google Review · 1 week ago"
      }
    },
    {
      id: "dish-baklava",
      category: "Sweets",
      price: "£7.00",
      soldOut: false,
      featured: false,
      image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80",
      fallbackGrad: "linear-gradient(135deg, #4d3b00, #916f00)",
      tags: ["halal", "kosher-friendly", "kid-friendly"],
      kosherFriendly: true,
      kidFriendly: true,
      names: {
        en: "Antep Pistachio Baklava",
        ar: "بقلاوة بالفستق الحلبي",
        es: "Baklava de Pistacho Antep",
        fr: "Baklava aux Pistaches d'Antep"
      },
      descs: {
        en: "40 layers of crisp filo pastry filled with roasted emerald pistachios and orange-blossom syrup.",
        ar: "٤٠ طبقة من عجينة الفيلو المقرمشة محشوة بالفستق الحلبي المحمص وقطر زهر البرتقال.",
        es: "40 capas de masa filo crujiente con pistachos tostados y sirope de azahar.",
        fr: "40 couches de pâte filo croustillante, pistaches grillées et sirop de fleur d'oranger."
      },
      ingredients: [
        { emoji: "🌰", name: "Antep Green Pistachios", note: "Contains Tree Nuts", allergen: true, allergenLabel: "Tree Nuts" },
        { emoji: "🥐", name: "Crisp Filo Pastry", note: "Contains Wheat Gluten", allergen: true, allergenLabel: "Gluten" },
        { emoji: "🍊", name: "Orange-Blossom Syrup", note: "Lightly floral", allergen: false }
      ],
      rave: {
        author: "Omar A.",
        stars: 5,
        quote: "“Not overly sweet, insanely flaky — pairs with fresh mint tea.”",
        source: "Google Review · 3 days ago"
      }
    }
  ],

  // Greenwich — Google Maps Reviews Feed
  reviews: [
    {
      id: "rev-marcus",
      author: "Marcus T.",
      stars: 2,
      time: "Friday · 21:40",
      text: "Great flavours — the charcoal lamb and smoky hummus were genuinely top-notch, but we waited 35 minutes for our mains on Friday night with no update.",
      status: "escalated", // escalated | replied_approved | auto_replied
      dishMention: "Charcoal Lamb Platter",
      raveSynced: false,
      reply: null,
      decisionNote: "1–3★ Guardrail triggered → Escalated to Petra"
    },
    {
      id: "rev-hannah",
      author: "Hannah W.",
      stars: 5,
      time: "Yesterday · 14:15",
      text: "The smoky hummus alone is worth crossing London for — silky and bright. Staff were super warm and the QR menu let my mum read everything in Arabic!",
      status: "auto_replied",
      dishMention: "Smoky Charcoal Hummus",
      raveSynced: true,
      reply: "Thank you so much Hannah! So glad you and your mum loved the smoky hummus and our Arabic menu. See you both on Berwick St again soon — Layla & the Saffron & Cedar team.",
      decisionNote: "5★ Auto-Reply approved (conf 0.98) + Dish Rave synced to Angkor"
    },
    {
      id: "rev-priya",
      author: "Priya N.",
      stars: 5,
      time: "2 days ago",
      text: "Best charcoal lamb in Soho — smoky crust and melts off the bone. Booking again for next Saturday.",
      status: "auto_replied",
      dishMention: "Charcoal Lamb Platter",
      raveSynced: true,
      reply: "Priya, you just made our grill chefs' week! Can't wait to welcome you back next Saturday.",
      decisionNote: "5★ Auto-Reply approved (conf 0.99) + Dish Rave synced to Angkor"
    },
    {
      id: "rev-david",
      author: "David L.",
      stars: 5,
      time: "4 days ago",
      text: "Super tender saffron chicken and zero dairy — our whole table shared it. Love how easy it was to check allergens on the digital menu.",
      status: "auto_replied",
      dishMention: "Saffron Chicken Shish",
      raveSynced: true,
      reply: "Thanks David! Clear allergen transparency is huge for us, so thrilled the Saffron Chicken Shish hit the mark for your whole table.",
      decisionNote: "5★ Auto-Reply approved (conf 0.97) + Dish Rave synced to Angkor"
    }
  ],

  // Gemini Decision 1 System-1 Inspector Initial Log
  decisionLogs: [
    {
      id: "d1-1",
      time: "09:14:02",
      bot: "Greenwich",
      task: "Review Triage · Marcus T. (2★)",
      latencyMs: 186,
      outputTokens: 0,
      chosen: "ESCALATE_TO_PETRA",
      scores: [
        { label: "ESCALATE_TO_PETRA", prob: 0.94 },
        { label: "AUTO_REPLY_SAFE", prob: 0.04 },
        { label: "SPAM_IGNORE", prob: 0.02 }
      ]
    },
    {
      id: "d1-2",
      time: "09:12:41",
      bot: "Machu",
      task: "Weekly Signal Delta Filter (269 rival reviews)",
      latencyMs: 224,
      outputTokens: 0,
      chosen: "PROPOSE_COUNTER_OFFER",
      scores: [
        { label: "PROPOSE_COUNTER_OFFER", prob: 0.96 },
        { label: "LOG_QUIET_TREND", prob: 0.03 },
        { label: "NOISE_DISCARD", prob: 0.01 }
      ]
    },
    {
      id: "d1-3",
      time: "09:12:10",
      bot: "Petra",
      task: "Guardrail Gate · Public Offer Publish",
      latencyMs: 179,
      outputTokens: 0,
      chosen: "REQUIRE_OWNER_1TAP",
      scores: [
        { label: "REQUIRE_OWNER_1TAP", prob: 0.98 },
        { label: "AUTO_EXECUTE", prob: 0.02 }
      ]
    },
    {
      id: "d1-4",
      time: "Yesterday",
      bot: "Greenwich",
      task: "Dish Rave Extraction · Hannah W. (5★)",
      latencyMs: 192,
      outputTokens: 0,
      chosen: "SYNC_TO_ANGKOR_RAVE",
      scores: [
        { label: "SYNC_TO_ANGKOR_RAVE", prob: 0.97 },
        { label: "ARCHIVE_ONLY", prob: 0.03 }
      ]
    }
  ]
};
