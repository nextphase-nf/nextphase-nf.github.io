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
    fawry: "",                        // كود فوري (اختياري)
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
    results: [],                      // ["/assets/results/1.jpg", ...]
    feedback: []                      // ["/assets/feedback/1.jpg", ...]
  },

  /* ---- Lead capture: FormSubmit (مجاني، من غير حساب) ---- */
  formEndpoint: "https://formsubmit.co/ajax/e1a7405fbdfca784a0388027642604f9"
};
