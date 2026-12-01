/* ==========================================================================
   CAMPUS ONE — Prototype I Interactive Controller
   HCI Academic Prototype (Simulated Demonstration Data Only)
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. University Majors Catalog & Sample Demonstration Records
  // ------------------------------------------------------------------------
  const MAJOR_GROUPS = [
    {
      group: { en: "Information Technology (IT)", ar: "تكنولوجيا المعلومات (IT)" },
      items: [
        { key: "cs", en: "B.Sc. Computer Science", ar: "علم الحاسوب" },
        { key: "se", en: "B.Sc. Software Engineering", ar: "هندسة البرمجيات" },
        { key: "cis", en: "B.Sc. Computer Information Systems", ar: "نظم المعلومات الحاسوبية" },
        { key: "cyber", en: "B.Sc. Cybersecurity", ar: "الأمن السيبراني" },
        { key: "ai", en: "B.Sc. Artificial Intelligence", ar: "الذكاء الاصطناعي" },
        { key: "ds", en: "B.Sc. Data Science", ar: "علم البيانات" },
        { key: "net", en: "B.Sc. Computer Networks & Cloud", ar: "شبكات الحاسوب والحوسبة السحابية" }
      ]
    },
    {
      group: { en: "Sciences & Mathematics", ar: "العلوم والرياضيات" },
      items: [
        { key: "math", en: "B.Sc. Mathematics", ar: "الرياضيات" },
        { key: "phys", en: "B.Sc. Physics", ar: "الفيزياء" },
        { key: "chem", en: "B.Sc. Chemistry", ar: "الكيمياء" },
        { key: "bio", en: "B.Sc. Biological Sciences", ar: "العلوم الحياتية" }
      ]
    },
    {
      group: { en: "Law, Business & Humanities", ar: "القانون والأعمال والعلوم الإنسانية" },
      items: [
        { key: "law", en: "LL.B. Law", ar: "القانون" },
        { key: "bus", en: "B.A. Business Administration", ar: "إدارة الأعمال" },
        { key: "acc", en: "B.A. Accounting", ar: "المحاسبة" },
        { key: "fin", en: "B.A. Finance & Banking", ar: "العلوم المالية والمصرفية" },
        { key: "eng_lit", en: "B.A. English Language & Literature", ar: "اللغة الإنجليزية وآدابها" },
        { key: "edu", en: "B.A. Educational Sciences", ar: "العلوم التربوية" }
      ]
    },
    {
      group: { en: "Engineering & Health Sciences", ar: "الهندسة والعلوم الصحية" },
      items: [
        { key: "eng_mgmt", en: "M.Sc. Engineering Management", ar: "الإدارة الهندسية" },
        { key: "civil", en: "B.Sc. Civil Engineering", ar: "الهندسة المدنية" },
        { key: "elec", en: "B.Sc. Electrical Engineering", ar: "الهندسة الكهربائية" },
        { key: "med", en: "M.D. Medicine", ar: "الطب البشري" },
        { key: "pharm", en: "B.Sc. Pharmacy", ar: "الصيدلة" },
        { key: "nursing", en: "B.Sc. Nursing", ar: "التمريض" }
      ]
    }
  ];

  const MAJORS_BY_KEY = {};
  MAJOR_GROUPS.forEach((g) => {
    g.items.forEach((m) => {
      MAJORS_BY_KEY[m.key] = { en: m.en, ar: m.ar };
    });
  });

  const DEMO_STUDENTS = {
    "202401581": {
      id: "202401581",
      programKey: "cis",
      name: { en: "Layla Mansour", ar: "ليلى منصور" },
      program: MAJORS_BY_KEY.cis,
      term: { en: "First Semester 2026/2027", ar: "الفصل الدراسي الأول 2026/2027" },
      status: { en: "Active — Enrolled", ar: "نشط — مسجل" }
    },
    "202304192": {
      id: "202304192",
      programKey: "eng_mgmt",
      name: { en: "Omar Al-Khatib", ar: "عمر الخطيب" },
      program: MAJORS_BY_KEY.eng_mgmt,
      term: { en: "First Semester 2026/2027", ar: "الفصل الدراسي الأول 2026/2027" },
      status: { en: "Active — Enrolled", ar: "نشط — مسجل" }
    }
  };

  // ------------------------------------------------------------------------
  // 2. Bilingual Copy Dictionary (English LTR / Arabic RTL)
  // ------------------------------------------------------------------------
  const I18N = {
    en: {
      brandSubtitle: "Smart Student Services Kiosk",
      brandTagline: "One Place. All Your University Services.",
      protoBadge: "HCI Prototype I · Demo Data",
      simTimeout: "Simulate Timeout",
      homeBtn: "Home",
      endSession: "End Session",
      welcomeReady: "Self-Service Kiosk Ready · Prototype I",
      welcomeMessage:
        "Welcome! Request official enrollment certificates, review tuition fee summaries, and track your submitted university requests in under two minutes.",
      startBtn: "Start",
      welcomePrivacyNote:
        "No personal data is displayed on this screen. Sessions reset automatically after inactivity.",
      servicesHeading: "Select a Student Service",
      servicesSubheading: "Choose the service you need today. Routine tasks require no waiting in line.",
      primaryFlowBadge: "Primary Flow",
      previewBadge: "Demo Preview",
      svc1Title: "Student Enrollment Certificate",
      svc1Desc: "Request an official enrollment verification certificate for sponsors, banks, or embassies.",
      svc2Title: "Tuition Fees Information",
      svc2Desc: "View current balance due, payment deadlines, itemized fee breakdown, and payment channels.",
      svc3Title: "Request Tracking",
      svc3Desc: "Check real-time review milestones and pickup readiness for your submitted requests.",
      selectService: "Select Service",
      viewPreview: "View Scope Preview",
      backToWelcome: "Back to Welcome",
      servicesDockHint: "Tip: Select \"Student Enrollment Certificate\" to begin the full guided flow.",
      step1: "1. Student Verification",
      step2: "2. Request Review",
      step3: "3. Confirmation",
      stepCounter: (n) => `Step ${n} of 3`,
      verifyServiceTag: "Enrollment Certificate Request",
      verifyHeading: "Student Sign In & Verification",
      verifyInstructions:
        "Enter your full name and university Student ID using the keypad or keyboard to continue.",
      studentNameLabel: "Student Name",
      namePlaceholder: "Enter your full name",
      studentProgramLabel: "Academic Major",
      programPlaceholder: "Select your major...",
      studentIdLabel: "Student ID Number",
      demoDataTitle: "Demonstration Student Records (Prototype Only)",
      demoDataSub: "Enter any Student ID or tap a sample ID below to test verification:",
      demoStudent1Short: "Layla Mansour (B.Sc. CIS)",
      demoStudent2Short: "Omar Al-Khatib (M.Sc. Eng.)",
      keypadTitle: "Touchscreen Keypad",
      keypadHint: "Large touch targets for quick entry",
      keyClear: "Clear",
      backBtn: "Back",
      cancelBtn: "Cancel",
      continueBtn: "Continue",
      sampleDataBadge: "Sample Demonstration Data",
      studentSummaryTitle: "Student Information",
      studentSummaryNote: "Pre-filled automatically to avoid manual typing.",
      lblFullName: "Full Name",
      lblStudentId: "Student ID",
      lblProgram: "Academic Program",
      lblTerm: "Semester",
      lblStatus: "Enrollment Status",
      changeStudentId: "Change Student ID",
      reviewHeading: "Review Request Details",
      reviewSubheading: "Verify your certificate options below or tap Edit to modify before confirming.",
      editBtn: "Edit Details",
      doneEditBtn: "Done Editing",
      lblCertType: "Certificate Type",
      certTypeName: "Student Enrollment Certificate",
      lblPurpose: "Purpose",
      lblDocLang: "Certificate Language",
      lblDelivery: "Delivery Method",
      clearSelection: "Clear",
      optPurposeGeneral: "General Verification",
      optPurposeScholarship: "Scholarship / Sponsor",
      optPurposeBank: "Bank / Embassy",
      optLangEn: "English",
      optLangAr: "Arabic",
      optLangBi: "Bilingual (EN / AR)",
      optDelPrint: "Print at Kiosk (Demo)",
      optDelDesk: "Registrar Desk Pickup",
      optDelEmail: "University Email PDF",
      notSelected: "Not selected",
      reviewSafeguardNote:
        "Please verify all details carefully. No document will be generated until you tap Confirm Request.",
      confirmBtn: "Confirm Request",
      successHeading: "Request Submitted Successfully",
      successSubtitle: "Your Student Enrollment Certificate request has been recorded for demonstration.",
      refLabel: "Demonstration Reference Number",
      refNote: "Save this demonstration code for Request Tracking or counter pickup reference.",
      summaryTitle: "Request Summary",
      lblNextStep: "Estimated Next Step",
      lblTimestamp: "Demo Timestamp",
      endSessionClear: "End Session & Clear Screen",
      returnHome: "Return to Home",
      nextPrint: "Simulated print output ready at kiosk tray.",
      nextDesk: "Ready for stamped pickup at Registrar Window 2 (1 business day).",
      nextEmail: "Simulated PDF copy queued for university email.",
      errEmptyName: "Please enter your full name to continue.",
      errEmptyProgram: "Please select your academic major from the list.",
      errEmptyId: "Please enter your Student ID to continue.",
      errLengthId: "Please enter a valid complete Student ID.",
      validIdMsg: "Student record verified. Ready to continue.",
      errIncompleteReview: "Please complete all certificate options (Purpose, Language, and Delivery) before confirming.",
      maskedPreview: (v) => `Privacy mask active: ${v}`,
      cancelModalTitle: "Cancel Certificate Request?",
      cancelModalBody: "Your current certificate selections will be discarded and you will return to the Services Menu.",
      keepEditing: "Keep Reviewing",
      confirmCancel: "Yes, Cancel Request",
      timeoutModalTitle: "Are You Still There?",
      timeoutModalBody: (s) =>
        `For your privacy, this kiosk session will end automatically and clear all screen data in ${s} seconds.`,
      extendSession: "Continue Session",
      endNow: "End Session Now",
      tuitionModalTitle: "Tuition Fees Information (Scope Preview)",
      tuitionModalBody:
        "Prototype I demonstrates the full end-to-end Enrollment Certificate workflow. Below is a clearly labeled sample preview of Tuition Fees Information:",
      trackingModalTitle: "Request Tracking (Scope Preview)",
      trackingModalBody:
        "Prototype I demonstrates the full end-to-end Enrollment Certificate workflow. Below is a clearly labeled sample preview of Submitted Request Tracking:",
      closeModal: "Close",
      tryCertFlow: "Open Certificate Request"
    },
    ar: {
      brandSubtitle: "كشك الخدمات الطلابية الذكي",
      brandTagline: "مكان واحد. جميع خدماتك الجامعية.",
      protoBadge: "نموذج أولي HCI · بيانات تجريبية",
      simTimeout: "محاكاة انتهاء المهلة",
      homeBtn: "الرئيسية",
      endSession: "إنهاء الجلسة",
      welcomeReady: "كشك الخدمة الذاتية جاهز · النموذج الأولي",
      welcomeMessage:
        "أهلاً بك! قدّم طلب شهادة قيد طالب، واستعرض ملخص الرسوم الدراسية، وتابع حالة طلباتك الجامعية خلال أقل من دقيقتين.",
      startBtn: "ابدأ",
      welcomePrivacyNote:
        "لا يتم عرض أي بيانات شخصية على هذه الشاشة. تنتهي الجلسة تلقائياً بعد فترة من عدم النشاط.",
      servicesHeading: "اختر الخدمة الطلابية",
      servicesSubheading: "حدد الخدمة المطلوبة اليوم دون الحاجة للانتظار في الطوابير.",
      primaryFlowBadge: "المسار الرئيسي",
      previewBadge: "معاينة تجريبية",
      svc1Title: "شهادة قيد طالب",
      svc1Desc: "تقديم طلب للحصول على إثبات قيد رسمي للجهات المانحة أو البنوك أو السفارات.",
      svc2Title: "معلومات الرسوم الدراسية",
      svc2Desc: "عرض الرصيد المستحق ومواعيد السداد وتفاصيل الرسوم وقنوات الدفع المعتمدة.",
      svc3Title: "متابعة الطلبات",
      svc3Desc: "التحقق من مراحل مراجعة الطلبات المقدمة وجاهزيتها للاستلام.",
      selectService: "اختيار الخدمة",
      viewPreview: "عرض معاينة النطاق",
      backToWelcome: "العودة لشاشة الترحيب",
      servicesDockHint: "تلميح: اختر \"شهادة قيد طالب\" لتجربة المسار التفاعلي الكامل.",
      step1: "1. التحقق من الطالب",
      step2: "2. مراجعة الطلب",
      step3: "3. تأكيد الطلب",
      stepCounter: (n) => `الخطوة ${n} من 3`,
      verifyServiceTag: "طلب شهادة قيد طالب",
      verifyHeading: "تسجيل الدخول والتحقق من الطالب",
      verifyInstructions:
        "أدخل اسمك الكامل ورقمك الجامعي باستخدام لوحة المفاتيح للمتابعة.",
      studentNameLabel: "اسم الطالب",
      namePlaceholder: "أدخل اسمك الكامل",
      studentProgramLabel: "التخصص الجامعي",
      programPlaceholder: "اختر التخصص...",
      studentIdLabel: "الرقم الجامعي",
      demoDataTitle: "بيانات طلاب تجريبية (لأغراض النموذج فقط)",
      demoDataSub: "أدخل أي رقم جامعي أو اضغط على أحد الأمثلة أدناه للاختبار:",
      demoStudent1Short: "ليلى منصور (نظم معلومات)",
      demoStudent2Short: "عمر الخطيب (إدارة هندسية)",
      keypadTitle: "لوحة الأرقام اللمسية",
      keypadHint: "أزرار كبيرة لسهولة الإدخال باللمس",
      keyClear: "مسح",
      backBtn: "رجوع",
      cancelBtn: "إلغاء",
      continueBtn: "متابعة",
      sampleDataBadge: "بيانات عرض تجريبية",
      studentSummaryTitle: "بيانات الطالب",
      studentSummaryNote: "تُعبأ تلقائياً لتقليل الإدخال اليدوي.",
      lblFullName: "الاسم الكامل",
      lblStudentId: "الرقم الجامعي",
      lblProgram: "التخصص الأكاديمي",
      lblTerm: "الفصل الدراسي",
      lblStatus: "حالة القيد",
      changeStudentId: "تغيير الرقم الجامعي",
      reviewHeading: "مراجعة تفاصيل الطلب",
      reviewSubheading: "راجع خيارات الشهادة أدناه أو اضغط على تعديل قبل تأكيد الإرسال.",
      editBtn: "تعديل التفاصيل",
      doneEditBtn: "إنهاء التعديل",
      lblCertType: "نوع الشهادة",
      certTypeName: "شهادة قيد طالب",
      lblPurpose: "الغرض من الشهادة",
      lblDocLang: "لغة الشهادة",
      lblDelivery: "طريقة الاستلام",
      clearSelection: "إلغاء التحديد",
      optPurposeGeneral: "إثبات قيد عام",
      optPurposeScholarship: "منحة / جهة كافلة",
      optPurposeBank: "بنك / سفارة",
      optLangEn: "الإنجليزية",
      optLangAr: "العربية",
      optLangBi: "ثنائية اللغة (عربي/إنجليزي)",
      optDelPrint: "طباعة فورية من الكشك (تجريبي)",
      optDelDesk: "استلام من مكتب القبول والتسجيل",
      optDelEmail: "إرسال PDF للبريد الجامعي",
      notSelected: "غير محدد",
      reviewSafeguardNote:
        "يرجى التحقق من جميع التفاصيل بعناية. لن يتم إنشاء أي طلب قبل الضغط على تأكيد الطلب.",
      confirmBtn: "تأكيد الطلب",
      successHeading: "تم تقديم الطلب بنجاح",
      successSubtitle: "تم تسجيل طلب شهادة القيد بنجاح ضمن العرض التجريبي.",
      refLabel: "الرقم المرجعي التجريبي للطلب",
      refNote: "احتفظ بهذا الرقم التجريبي لمتابعة الطلب أو عند الاستلام من المكتب.",
      summaryTitle: "ملخص الطلب",
      lblNextStep: "الخطوة التالية المتوقعة",
      lblTimestamp: "وقت التسجيل (تجريبي)",
      endSessionClear: "إنهاء الجلسة ومسح الشاشة",
      returnHome: "العودة للرئيسية",
      nextPrint: "مخرجات الطباعة التجريبية جاهزة في منفذ الكشك.",
      nextDesk: "جاهز للاستلام المختوم من نافذة القبول رقم 2 (خلال يوم عمل).",
      nextEmail: "تمت جدولة إرسال نسخة PDF تجريبية للبريد الجامعي.",
      errEmptyName: "يرجى إدخال اسم الطالب للمتابعة.",
      errEmptyProgram: "يرجى اختيار التخصص الجامعي من القائمة.",
      errEmptyId: "يرجى إدخال الرقم الجامعي للمتابعة.",
      errLengthId: "يرجى إدخال رقم جامعي صحيح ومكتمل.",
      validIdMsg: "تم التحقق من السجل بنجاح. يمكنك المتابعة.",
      errIncompleteReview: "يرجى استكمال جميع خيارات الشهادة (الغرض واللغة وطريقة الاستلام) قبل التأكيد.",
      maskedPreview: (v) => `وضع الخصوصية مفعل: ${v}`,
      cancelModalTitle: "هل تريد إلغاء طلب الشهادة؟",
      cancelModalBody: "سيتم تجاهل اختياراتك الحالية والعودة إلى قائمة الخدمات.",
      keepEditing: "متابعة المراجعة",
      confirmCancel: "نعم، إلغاء الطلب",
      timeoutModalTitle: "هل ما زلت تستخدم الكشك؟",
      timeoutModalBody: (s) =>
        `حمايةً لخصوصيتك، ستنتهي هذه الجلسة تلقائياً وتُمسح البيانات خلال ${s} ثانية.`,
      extendSession: "تمديد الجلسة",
      endNow: "إنهاء الجلسة الآن",
      tuitionModalTitle: "معلومات الرسوم الدراسية (معاينة النطاق)",
      tuitionModalBody:
        "يركز النموذج الأولي على المسار الكامل لطلب شهادة القيد. فيما يلي معاينة تجريبية واضحة لمعلومات الرسوم الدراسية:",
      trackingModalTitle: "متابعة الطلبات (معاينة النطاق)",
      trackingModalBody:
        "يركز النموذج الأولي على المسار الكامل لطلب شهادة القيد. فيما يلي معاينة تجريبية واضحة لحالة الطلبات المقدمة:",
      closeModal: "إغلاق",
      tryCertFlow: "فتح طلب شهادة قيد"
    }
  };

  // ------------------------------------------------------------------------
  // 3. Prototype State
  // ------------------------------------------------------------------------
  const state = {
    lang: "en",
    screen: 1,
    studentNameInput: "",
    studentProgramKey: "",
    studentIdInput: "",
    idMasked: false,
    verifiedStudent: null,
    isEditingReview: false,
    isSubmitting: false,
    draft: {
      purpose: "scholarship",
      docLang: "en",
      delivery: "print"
    },
    lastReference: "",
    lastTimestamp: "",
    idleTimerId: null,
    countdownTimerId: null,
    countdownSec: 15
  };

  // ------------------------------------------------------------------------
  // 4. DOM References
  // ------------------------------------------------------------------------
  const el = {
    topBar: document.getElementById("top-bar"),
    stepper: document.getElementById("progress-stepper"),
    stepCounter: document.getElementById("stepper-status-text"),
    screens: {
      1: document.getElementById("screen-1"),
      2: document.getElementById("screen-2"),
      3: document.getElementById("screen-3"),
      4: document.getElementById("screen-4"),
      5: document.getElementById("screen-5")
    },
    nameInputWrap: document.getElementById("student-name-wrap"),
    nameInput: document.getElementById("student-name-input"),
    programSelectWrap: document.getElementById("student-program-wrap"),
    programSelect: document.getElementById("student-program-select"),
    idInputWrap: document.getElementById("student-id-wrap"),
    idInput: document.getElementById("student-id-input"),
    headerUserPill: document.getElementById("header-user-pill"),
    headerUserName: document.getElementById("header-user-name"),
    headerUserId: document.getElementById("header-user-id"),
    idValidationBox: document.getElementById("id-validation-box"),
    maskedPreview: document.getElementById("masked-id-preview"),
    s4ValidationBox: document.getElementById("s4-validation-box"),
    s4SummaryView: document.getElementById("s4-summary-view"),
    s4EditView: document.getElementById("s4-edit-view"),
    btnS4EditLabel: document.getElementById("btn-s4-edit-label"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalIcon: document.getElementById("modal-icon"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalActions: document.getElementById("modal-actions")
  };

  // ------------------------------------------------------------------------
  // 5. Localization & Screen Rendering
  // ------------------------------------------------------------------------
  function t(key) {
    return I18N[state.lang][key];
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === lang));
    });

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      const val = I18N[lang][key];
      if (typeof val === "string") {
        node.textContent = val;
      }
    });

    el.nameInput.placeholder = t("namePlaceholder");
    renderProgramOptions();
    updateStepper();
    updateHeaderUserPill();
    renderVerificationInput();
    if (state.verifiedStudent) {
      renderReviewScreen();
      renderSuccessScreen();
    }
  }

  function renderProgramOptions() {
    const prev = state.studentProgramKey;
    el.programSelect.innerHTML = "";

    const placeholderOpt = document.createElement("option");
    placeholderOpt.value = "";
    placeholderOpt.textContent = t("programPlaceholder");
    el.programSelect.appendChild(placeholderOpt);

    MAJOR_GROUPS.forEach((grp) => {
      const og = document.createElement("optgroup");
      og.label = grp.group[state.lang];
      grp.items.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.key;
        opt.textContent = item[state.lang];
        og.appendChild(opt);
      });
      el.programSelect.appendChild(og);
    });

    el.programSelect.value = prev;
  }

  function updateHeaderUserPill() {
    if (state.verifiedStudent && state.screen > 1) {
      el.headerUserName.textContent = state.verifiedStudent.name[state.lang];
      el.headerUserId.textContent = state.verifiedStudent.id;
      el.headerUserPill.classList.remove("is-hidden");
    } else {
      el.headerUserPill.classList.add("is-hidden");
    }
  }

  function goToScreen(num) {
    state.screen = num;
    Object.keys(el.screens).forEach((k) => {
      const active = Number(k) === num;
      el.screens[k].classList.toggle("is-active", active);
      el.screens[k].classList.toggle("is-hidden", !active);
    });

    el.topBar.classList.toggle("is-hidden", num === 1);
    el.stepper.classList.toggle("is-hidden", num < 3);

    updateStepper();
    updateHeaderUserPill();
    resetIdleTimer();

    if (num === 3) {
      renderVerificationInput();
    } else if (num === 4) {
      renderReviewScreen();
    } else if (num === 5) {
      renderSuccessScreen();
    }
  }

  function updateStepper() {
    if (state.screen < 3) return;
    const stepNum = state.screen - 2; // Screen 3->1, 4->2, 5->3
    el.stepCounter.textContent = t("stepCounter")(stepNum);

    document.querySelectorAll(".c1-step").forEach((stepEl) => {
      const idx = Number(stepEl.dataset.step);
      stepEl.classList.remove("c1-step--active", "c1-step--completed");
      const circle = stepEl.querySelector(".c1-step__circle");

      if (idx < stepNum || (stepNum === 3 && idx === 3)) {
        stepEl.classList.add("c1-step--completed");
        circle.textContent = "✓";
      } else if (idx === stepNum) {
        stepEl.classList.add("c1-step--active");
        circle.textContent = String(idx);
      } else {
        circle.textContent = String(idx);
      }
    });

    document.querySelectorAll(".c1-stepper__line").forEach((lineEl) => {
      const idx = Number(lineEl.dataset.line);
      lineEl.classList.toggle("c1-stepper__line--done", idx < stepNum || stepNum === 3);
    });
  }

  // ------------------------------------------------------------------------
  // 6. Screen 3: Verification & Validation
  // ------------------------------------------------------------------------
  function setValidationMessage(box, type, text) {
    if (!text) {
      box.innerHTML = "";
      return;
    }
    const cls = type === "success" ? "c1-alert--success" : "c1-alert--error";
    const icon =
      type === "success"
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v5M12 16h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

    box.innerHTML = `<div class="c1-alert ${cls}" role="alert">${icon}<span>${text}</span></div>`;
  }

  function renderVerificationInput() {
    el.nameInput.value = state.studentNameInput;
    el.programSelect.value = state.studentProgramKey;
    el.idInput.value = state.studentIdInput;
    el.idInput.type = state.idMasked ? "password" : "text";
    if (state.idMasked && state.studentIdInput.length > 0) {
      const masked = "•".repeat(Math.max(0, state.studentIdInput.length - 2)) + state.studentIdInput.slice(-2);
      el.maskedPreview.textContent = t("maskedPreview")(masked);
      el.maskedPreview.classList.remove("is-hidden");
    } else {
      el.maskedPreview.classList.add("is-hidden");
    }
  }

  function clearIdValidation() {
    el.nameInputWrap.classList.remove("c1-text-wrap--error", "c1-text-wrap--valid");
    el.programSelectWrap.classList.remove("c1-select-wrap--error", "c1-select-wrap--valid");
    el.idInput.classList.remove("c1-input--error", "c1-input--valid");
    el.idInputWrap.classList.remove("c1-input-wrap--error", "c1-input-wrap--valid");
    setValidationMessage(el.idValidationBox, "", "");
  }

  function validateAndProceedFromScreen3() {
    const nameVal = state.studentNameInput.trim();
    const programKey = state.studentProgramKey;
    const val = state.studentIdInput.trim();
    clearIdValidation();

    if (!nameVal) {
      el.nameInputWrap.classList.add("c1-text-wrap--error");
      setValidationMessage(el.idValidationBox, "error", t("errEmptyName"));
      el.nameInput.focus();
      return;
    }

    if (!programKey || !MAJORS_BY_KEY[programKey]) {
      el.programSelectWrap.classList.add("c1-select-wrap--error");
      setValidationMessage(el.idValidationBox, "error", t("errEmptyProgram"));
      el.programSelect.focus();
      return;
    }

    if (!val) {
      el.idInput.classList.add("c1-input--error");
      el.idInputWrap.classList.add("c1-input-wrap--error");
      setValidationMessage(el.idValidationBox, "error", t("errEmptyId"));
      return;
    }

    if (!/^\d{9}$/.test(val)) {
      el.idInput.classList.add("c1-input--error");
      el.idInputWrap.classList.add("c1-input-wrap--error");
      setValidationMessage(el.idValidationBox, "error", t("errLengthId"));
      return;
    }

    const demoMatch = DEMO_STUDENTS[val];
    const usesDemoName =
      demoMatch && (nameVal === demoMatch.name.en || nameVal === demoMatch.name.ar);
    const selectedProgram = MAJORS_BY_KEY[programKey];

    const found = {
      id: val,
      name: usesDemoName ? demoMatch.name : { en: nameVal, ar: nameVal },
      program: selectedProgram,
      term: { en: "First Semester 2026/2027", ar: "الفصل الدراسي الأول 2026/2027" },
      status: { en: "Active — Enrolled", ar: "نشط — مسجل" }
    };

    el.nameInputWrap.classList.add("c1-text-wrap--valid");
    el.programSelectWrap.classList.add("c1-select-wrap--valid");
    el.idInput.classList.add("c1-input--valid");
    el.idInputWrap.classList.add("c1-input-wrap--valid");
    setValidationMessage(el.idValidationBox, "success", t("validIdMsg"));
    state.verifiedStudent = found;
    state.isEditingReview = false;
    setValidationMessage(el.s4ValidationBox, "", "");
    goToScreen(4);
  }

  // ------------------------------------------------------------------------
  // 7. Screen 4: Request Review & Edit
  // ------------------------------------------------------------------------
  function optionText(field, val) {
    if (!val) return t("notSelected");
    const map = {
      purpose: {
        general: "optPurposeGeneral",
        scholarship: "optPurposeScholarship",
        bank: "optPurposeBank"
      },
      docLang: {
        en: "optLangEn",
        ar: "optLangAr",
        bi: "optLangBi"
      },
      delivery: {
        print: "optDelPrint",
        desk: "optDelDesk",
        email: "optDelEmail"
      }
    };
    return t(map[field][val]);
  }

  function renderReviewScreen() {
    if (!state.verifiedStudent) return;
    const s = state.verifiedStudent;

    document.getElementById("rev-student-name").textContent = s.name[state.lang];
    document.getElementById("rev-student-id").textContent = s.id;
    document.getElementById("rev-student-program").textContent = s.program[state.lang];
    document.getElementById("rev-student-term").textContent = s.term[state.lang];
    document.getElementById("rev-student-status").textContent = s.status[state.lang];

    document.getElementById("sum-cert-type").textContent = t("certTypeName");
    document.getElementById("sum-purpose").textContent = optionText("purpose", state.draft.purpose);
    document.getElementById("sum-doc-lang").textContent = optionText("docLang", state.draft.docLang);
    document.getElementById("sum-delivery").textContent = optionText("delivery", state.draft.delivery);

    el.s4SummaryView.classList.toggle("is-hidden", state.isEditingReview);
    el.s4EditView.classList.toggle("is-hidden", !state.isEditingReview);
    el.btnS4EditLabel.textContent = state.isEditingReview ? t("doneEditBtn") : t("editBtn");

    document.querySelectorAll(".c1-option-tile").forEach((tile) => {
      const f = tile.dataset.field;
      const v = tile.dataset.val;
      tile.setAttribute("aria-checked", String(state.draft[f] === v));
    });
  }

  function handleConfirmRequest() {
    if (state.isSubmitting) return;
    setValidationMessage(el.s4ValidationBox, "", "");

    if (!state.draft.purpose || !state.draft.docLang || !state.draft.delivery) {
      state.isEditingReview = true;
      renderReviewScreen();
      setValidationMessage(el.s4ValidationBox, "error", t("errIncompleteReview"));
      return;
    }

    state.isSubmitting = true;
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    state.lastReference = `DEMO-C1-2026-${randomNum}`;
    const now = new Date();
    state.lastTimestamp = now.toISOString().slice(0, 16).replace("T", " ");

    goToScreen(5);
    setTimeout(() => {
      state.isSubmitting = false;
    }, 300);
  }

  // ------------------------------------------------------------------------
  // 8. Screen 5: Success Screen
  // ------------------------------------------------------------------------
  function renderSuccessScreen() {
    if (!state.verifiedStudent || !state.lastReference) return;
    const s = state.verifiedStudent;

    document.getElementById("suc-ref-number").textContent = state.lastReference;
    document.getElementById("suc-name").textContent = s.name[state.lang];
    document.getElementById("suc-id").textContent = s.id;
    document.getElementById("suc-program").textContent = s.program[state.lang];
    document.getElementById("suc-cert").textContent = t("certTypeName");
    document.getElementById("suc-purpose").textContent = optionText("purpose", state.draft.purpose);
    document.getElementById("suc-lang").textContent = optionText("docLang", state.draft.docLang);
    document.getElementById("suc-delivery").textContent = optionText("delivery", state.draft.delivery);

    const nextMap = {
      print: t("nextPrint"),
      desk: t("nextDesk"),
      email: t("nextEmail")
    };
    document.getElementById("suc-next").textContent = nextMap[state.draft.delivery];
    document.getElementById("suc-time").textContent = state.lastTimestamp;
  }

  // ------------------------------------------------------------------------
  // 9. Modals, Session Reset & Inactivity Timeout
  // ------------------------------------------------------------------------
  function openModal({ tone, title, bodyHtml, actions }) {
    el.modalIcon.className = `c1-modal__icon ${tone === "warn" ? "c1-modal__icon--warn" : "c1-modal__icon--info"}`;
    el.modalIcon.innerHTML =
      tone === "warn"
        ? '<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
        : '<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

    el.modalTitle.textContent = title;
    el.modalBody.innerHTML = bodyHtml;
    el.modalActions.innerHTML = "";

    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `c1-btn ${act.primary ? "c1-btn--primary" : act.danger ? "c1-btn--danger-outline" : "c1-btn--secondary"}`;
      btn.textContent = act.label;
      btn.addEventListener("click", act.onClick);
      el.modalActions.appendChild(btn);
    });

    el.modalBackdrop.classList.remove("is-hidden");
  }

  function closeModal() {
    el.modalBackdrop.classList.add("is-hidden");
    if (state.countdownTimerId) {
      clearInterval(state.countdownTimerId);
      state.countdownTimerId = null;
    }
  }

  function wipeSessionAndGoWelcome() {
    closeModal();
    state.studentNameInput = "";
    state.studentProgramKey = "";
    state.studentIdInput = "";
    state.idMasked = false;
    state.verifiedStudent = null;
    state.isEditingReview = false;
    state.draft = { purpose: "scholarship", docLang: "en", delivery: "print" };
    state.lastReference = "";
    state.lastTimestamp = "";
    clearIdValidation();
    setValidationMessage(el.s4ValidationBox, "", "");
    goToScreen(1);
  }

  function resetDraftAndGoHome() {
    closeModal();
    state.isEditingReview = false;
    state.draft = { purpose: "scholarship", docLang: "en", delivery: "print" };
    setValidationMessage(el.s4ValidationBox, "", "");
    goToScreen(2);
  }

  function triggerTimeoutModal() {
    if (state.screen === 1) return;
    if (state.countdownTimerId) clearInterval(state.countdownTimerId);
    state.countdownSec = 15;

    function renderCountdown() {
      openModal({
        tone: "warn",
        title: t("timeoutModalTitle"),
        bodyHtml: `<p>${t("timeoutModalBody")(state.countdownSec)}</p>`,
        actions: [
          { label: t("endNow"), danger: true, onClick: wipeSessionAndGoWelcome },
          {
            label: t("extendSession"),
            primary: true,
            onClick: () => {
              closeModal();
              resetIdleTimer();
            }
          }
        ]
      });
    }

    renderCountdown();
    state.countdownTimerId = setInterval(() => {
      state.countdownSec -= 1;
      if (state.countdownSec <= 0) {
        wipeSessionAndGoWelcome();
      } else {
        const p = el.modalBody.querySelector("p");
        if (p) p.textContent = t("timeoutModalBody")(state.countdownSec);
      }
    }, 1000);
  }

  function resetIdleTimer() {
    if (state.idleTimerId) clearTimeout(state.idleTimerId);
    if (state.screen > 1) {
      // 60 seconds automatic inactivity timer
      state.idleTimerId = setTimeout(triggerTimeoutModal, 60000);
    }
  }

  // ------------------------------------------------------------------------
  // 10. Event Bindings
  // ------------------------------------------------------------------------
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
  });

  // Global activity listener resets inactivity timer
  ["pointerdown", "keydown"].forEach((evt) => {
    document.addEventListener(evt, () => {
      if (el.modalBackdrop.classList.contains("is-hidden")) {
        resetIdleTimer();
      }
    });
  });

  // Screen 1 -> Screen 2
  document.getElementById("btn-start").addEventListener("click", () => goToScreen(2));

  // Header controls
  document.getElementById("btn-sim-timeout").addEventListener("click", triggerTimeoutModal);
  document.getElementById("btn-header-exit").addEventListener("click", wipeSessionAndGoWelcome);
  document.getElementById("btn-header-home").addEventListener("click", () => {
    if (state.screen === 4) {
      openModal({
        tone: "warn",
        title: t("cancelModalTitle"),
        bodyHtml: `<p>${t("cancelModalBody")}</p>`,
        actions: [
          { label: t("keepEditing"), onClick: closeModal },
          { label: t("confirmCancel"), danger: true, onClick: resetDraftAndGoHome }
        ]
      });
    } else {
      resetDraftAndGoHome();
    }
  });

  // Screen 2 controls
  document.getElementById("svc-certificate").addEventListener("click", () => {
    clearIdValidation();
    goToScreen(3);
  });

  document.getElementById("svc-tuition").addEventListener("click", () => {
    openModal({
      tone: "info",
      title: t("tuitionModalTitle"),
      bodyHtml: `
        <p>${t("tuitionModalBody")}</p>
        <div class="c1-preview-table">
          <div class="c1-preview-row"><span>${state.lang === "ar" ? "الرصيد المستحق (تجريبي)" : "Balance Due (Sample)"}</span><strong>$450.00</strong></div>
          <div class="c1-preview-row"><span>${state.lang === "ar" ? "تاريخ الاستحقاق" : "Payment Due Date"}</span><strong>2026-10-15</strong></div>
          <div class="c1-preview-row"><span>${state.lang === "ar" ? "حالة التسجيل" : "Hold Status"}</span><strong>${state.lang === "ar" ? "لا يوجد حظر" : "No Holds"}</strong></div>
        </div>
      `,
      actions: [
        { label: t("closeModal"), onClick: closeModal },
        {
          label: t("tryCertFlow"),
          primary: true,
          onClick: () => {
            closeModal();
            goToScreen(3);
          }
        }
      ]
    });
  });

  document.getElementById("svc-tracking").addEventListener("click", () => {
    openModal({
      tone: "info",
      title: t("trackingModalTitle"),
      bodyHtml: `
        <p>${t("trackingModalBody")}</p>
        <div class="c1-preview-table">
          <div class="c1-preview-row"><span class="c1-mono">DEMO-C1-2026-0118</span><strong>${state.lang === "ar" ? "جاهز للاستلام" : "Ready for Pickup"}</strong></div>
          <div class="c1-preview-row"><span class="c1-mono">DEMO-C1-2026-0094</span><strong>${state.lang === "ar" ? "مكتمل" : "Completed"}</strong></div>
        </div>
      `,
      actions: [
        { label: t("closeModal"), onClick: closeModal },
        {
          label: t("tryCertFlow"),
          primary: true,
          onClick: () => {
            closeModal();
            goToScreen(3);
          }
        }
      ]
    });
  });

  document.getElementById("btn-s2-back").addEventListener("click", wipeSessionAndGoWelcome);

  // Screen 3 controls
  el.nameInput.addEventListener("input", (e) => {
    state.studentNameInput = e.target.value;
    clearIdValidation();
  });

  el.nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      validateAndProceedFromScreen3();
    }
  });

  document.getElementById("btn-clear-name").addEventListener("click", () => {
    state.studentNameInput = "";
    clearIdValidation();
    renderVerificationInput();
  });

  el.programSelect.addEventListener("change", (e) => {
    state.studentProgramKey = e.target.value;
    clearIdValidation();
  });

  el.idInput.addEventListener("input", (e) => {
    state.studentIdInput = e.target.value.replace(/\D/g, "").slice(0, 9);
    el.idInput.value = state.studentIdInput;
    clearIdValidation();
    renderVerificationInput();
  });

  el.idInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      validateAndProceedFromScreen3();
    }
  });

  document.querySelectorAll(".c1-keypad-key").forEach((keyBtn) => {
    keyBtn.addEventListener("click", () => {
      const k = keyBtn.dataset.key;
      clearIdValidation();
      if (k === "clear") {
        state.studentIdInput = "";
      } else if (k === "backspace") {
        state.studentIdInput = state.studentIdInput.slice(0, -1);
      } else if (state.studentIdInput.length < 9) {
        state.studentIdInput += k;
      }
      renderVerificationInput();
    });
  });

  document.querySelectorAll(".c1-demo-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const id = chip.dataset.demoId;
      state.studentIdInput = id;
      state.studentNameInput = DEMO_STUDENTS[id].name[state.lang];
      state.studentProgramKey = DEMO_STUDENTS[id].programKey;
      clearIdValidation();
      renderVerificationInput();
    });
  });

  document.getElementById("btn-toggle-mask").addEventListener("click", () => {
    state.idMasked = !state.idMasked;
    renderVerificationInput();
  });

  document.getElementById("btn-clear-input").addEventListener("click", () => {
    state.studentIdInput = "";
    clearIdValidation();
    renderVerificationInput();
  });

  document.getElementById("btn-s3-back").addEventListener("click", () => {
    state.studentNameInput = "";
    state.studentProgramKey = "";
    state.studentIdInput = "";
    clearIdValidation();
    goToScreen(2);
  });

  document.getElementById("btn-s3-cancel").addEventListener("click", () => {
    state.studentNameInput = "";
    state.studentProgramKey = "";
    state.studentIdInput = "";
    clearIdValidation();
    goToScreen(2);
  });

  document.getElementById("btn-s3-continue").addEventListener("click", validateAndProceedFromScreen3);

  // Screen 4 controls
  document.getElementById("btn-change-id").addEventListener("click", () => goToScreen(3));
  document.getElementById("btn-s4-back").addEventListener("click", () => goToScreen(3));

  document.getElementById("btn-s4-edit").addEventListener("click", () => {
    state.isEditingReview = !state.isEditingReview;
    setValidationMessage(el.s4ValidationBox, "", "");
    renderReviewScreen();
  });

  document.getElementById("btn-clear-purpose").addEventListener("click", () => {
    state.draft.purpose = "";
    renderReviewScreen();
  });

  document.querySelectorAll(".c1-option-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      state.draft[tile.dataset.field] = tile.dataset.val;
      setValidationMessage(el.s4ValidationBox, "", "");
      renderReviewScreen();
    });
  });

  document.getElementById("btn-s4-cancel").addEventListener("click", () => {
    openModal({
      tone: "warn",
      title: t("cancelModalTitle"),
      bodyHtml: `<p>${t("cancelModalBody")}</p>`,
      actions: [
        { label: t("keepEditing"), onClick: closeModal },
        { label: t("confirmCancel"), danger: true, onClick: resetDraftAndGoHome }
      ]
    });
  });

  document.getElementById("btn-s4-confirm").addEventListener("click", handleConfirmRequest);

  // Screen 5 controls
  document.getElementById("btn-s5-home").addEventListener("click", resetDraftAndGoHome);
  document.getElementById("btn-s5-end").addEventListener("click", wipeSessionAndGoWelcome);

  // Initialize
  applyLanguage("en");
  goToScreen(1);
})();
