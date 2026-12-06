/* NEXT PHASE — site config
   كل حاجة محتاجة بيانات من عادل بتتعدل من هنا وبس. مفيش داعي نلمس أي ملف تاني.
   Anything that needs content from Adel lives here and nowhere else. */

window.NF = {
  /* ---- WhatsApp ---- */
  whatsapp: "201148315760",          // الرقم اللي بيتبعت عليه الرسايل (بدون + وبدون مسافات)

  /* ---- Payment handles (لسه فاضية = بتظهر "يتحدد" على الموقع) ---- */
  pay: {
    instapay: "",                     // لينك إنستاباي أو اليوزرنيم
    vodafone: "",                     // رقم فودافون كاش
    telda: "",                        // يوزرنيم Telda
    taptap: { number: "", name: "" }  // بره مصر: Tap Tap Send + الاسم القانوني
  },

  /* ---- Prices (فاضية = "[السعر يتحدد]") ---- */
  prices: {
    challenge: "",                    // تحدي الـ90 يوم
    plan: ""                          // خطة تدريب شخصية
  },

  /* ---- Real numbers (فاضية = البلوك بيتخفي، مفيش أرقام وهمية) ---- */
  stats: {
    clients: "",                      // عدد المتدربين
    years: ""                         // سنين الخبرة
  },

  /* ---- Links ---- */
  links: {
    instagram: "https://www.instagram.com/next_phase_agency_",
    facebook: "",
    youtube: ""
  },

  /* ---- Media (فاضية = بلوكهولدر) ---- */
  media: {
    heroVideo: "",                    // mp4 للخلفية
    videos: "",                       // فيديو الشغل
    people: [                          // كارت لكل شخص: الاسم مرة واحدة والزوايا تحته
      { name: "ديالو", note: "بلا زوج: صورة أمامية «بعد» إضافية، وصورة جانبية «قبل» مكررة", pairs: [
        { ang: "أمامي", before: "/assets/r-dialo-front-before.webp", after: "/assets/r-dialo-front-after.webp" },
        { ang: "جانبي", before: "/assets/r-dialo-side-before.webp", after: "/assets/r-dialo-side-after.webp" },
        { ang: "خلفي", before: "/assets/r-dialo-back-before.webp", after: "/assets/r-dialo-back-after.webp" }
      ]},
      { name: "علي الدسوقي", note: "بلا زوج: «قبل» أمامي بلا «بعد» أمامي، و«قبل» جانبي مكرر", pairs: [
        { ang: "خلفي", before: "/assets/r-ali-back-before.webp", after: "/assets/r-ali-back-after.webp" },
        { ang: "جانبي", before: "/assets/r-ali-side-before.webp", after: "/assets/r-ali-side-after.webp" }
      ]},
      { name: "مهند", note: "مقصوص من الصدر في الجهتين، ومن غير بلور لأن الرأس مش في الكادر", pairs: [
        { ang: "أمامي", before: "/assets/r-mohanad-front-before.webp", after: "/assets/r-mohanad-front-after.webp" },
        { ang: "جانبي", before: "/assets/r-mohanad-side-before.webp", after: "/assets/r-mohanad-side-after.webp" }
      ]},
      { name: "خالد", note: "«قبل» في الصالة و«بعد» في الحمام، فحجم الجسم مش متساوي بالظبط في الجهتين", pairs: [
        { ang: "أمامي", before: "/assets/r-khaled-front1-before.webp", after: "/assets/r-khaled-front1-after.webp" },
        { ang: "أمامي", before: "/assets/r-khaled-front2-before.webp", after: "/assets/r-khaled-front2-after.webp" }
      ]}
    ],
    results: [                       // كل زوج: before + after + اسم (اختياري)
      
    ],
    feedback: []                      // ["/assets/feedback/1.jpg", ...]
  },

  /* ---- Analytics (فاضي = مش بيتحمل أصلاً) ---- */
  analytics: {
    ga: "G-557FQ92H5L",               // Google Analytics 4 (شغال)
    clarity: "zoyywp14pm",                    // Microsoft Clarity project ID
    metaPixel: "",                    // Meta (Facebook/Instagram) Pixel ID
    tiktokPixel: ""                   // TikTok Pixel ID
  },

  /* ---- Lead capture: Google Forms → Google Sheet + email (مجاني، على حساب جوجل بتاعه) ---- */
  lead: {
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfxjN5LqSyYT4LgFa_mivNmWwJ-73NBg-HvWPUbLl-9qmslBQ/formResponse",
    sheetId: "1hYEK3-seDGO7EBqX-UBNRVW8bLGkWtFLwNvfLJ7GXVY",
    entries: {
      type: "entry.1283860940",
      name: "entry.2104389493",
      whatsapp: "entry.1962984901",
      program: "entry.1545639062",
      details: "entry.1157551262"
    }
  }
};
