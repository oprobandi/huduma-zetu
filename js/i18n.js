/* ═══════════════════════════════════════════
   HUDUMA ZETU v1.1 — i18n TRANSLATIONS
   Languages: Kiswahili (sw) + English (en)
═══════════════════════════════════════════ */
'use strict';

const TRANSLATIONS = {

  /* ── META / NAV ── */
  sw: {
    langCode: 'sw',
    langName: 'Kiswahili',
    htmlLang: 'sw',
    metaTitle: 'Huduma Zetu — Serikali Yako, Simu Yako',
    metaDesc: 'Huduma zote za serikali ya Kenya kwa simu yako ya Android.',

    /* Nav */
    navJaribu: 'Jaribu',
    navIngia: 'Ingia / Jiandikishe',
    navMsaada: 'Msaada',
    navHuduma: 'Huduma',
    navJinsiFanyavyo: 'Jinsi Inavyofanya Kazi',
    navKuhusuSisi: 'Kuhusu Sisi',

    /* Offline */
    skip: 'Ruka',
    offlineBanner: 'Uko nje ya mtandao. Fomu zitahifadhiwa na kutumwa baadaye.',
    backOnline: 'Umepata mtandao! Fomu zilizohifadhiwa zinatumwa...',
    offlineMode: 'Hali ya nje ya mtandao. Fomu zitahifadhiwa.',
    offlineTip: 'Inafanya kazi 2G/3G/Bila intaneti',

    /* Assisted */
    assistedLabel: 'Msaada',
    assistedOn: '🤝 Hali ya Msaada imewashwa — vitufe vikubwa, maelezo zaidi.',
    assistedToast: '🤝 Hali ya Msaada imewashwa!',

    /* Onboarding */
    ob0Title: 'Karibu Huduma Zetu',
    ob0Desc: 'Mfumo wa kwanza wa Kenya unaokusaidia kupata huduma <strong>zote</strong> za serikali kwa simu yako ya Android — popote ulipo, wakati wowote.',
    ob0Btn: 'Endelea →',
    ob1Title: 'Msaidizi wa AI Anazungumza Kiswahili',
    ob1Desc: 'Uliza swali lolote kwa Kiswahili au Kiingereza — msaidizi wetu atajibu haraka na kukuongoza hatua kwa hatua. Andika au sema kwa sauti.',
    ob2Title: 'Inafanya Kazi Bila Intaneti Nzuri',
    ob2Desc: 'Tumia Huduma Zetu kwenye 2G, 3G, au bila intaneti kabisa. Fomu zinaweza kujazwa offline na kutumwa mara mtandao unapopatikana.',
    ob3Title: 'Data Yako Iko Salama',
    ob3Desc: 'Taarifa zako zinasimbwa kikamilifu. Hatushirikiani na mtu yeyote bila idhini yako. Unaweza kuanza <strong>bila kusajiliwa</strong> kabla ya kuamua.',
    obBack: '← Rudi',
    obFungua: '🚀 Fungua Akaunti Bure',
    obJaribu: '💬 Jaribu Kwanza',

    /* Hero */
    heroBadge: '🇰🇪 Imeundwa kwa Wakenya, na Wakenya',
    heroTitle1: 'Serikali Yako.',
    heroTitle2: 'Simu Yako.',
    heroTitle3: 'Sasa Hivi.',
    heroSub: '<strong>Hakuna cyber café. Hakuna foleni.</strong> Pata passport, lipa KRA, fanya leseni ya NTSA, angalia matokeo ya CBC — yote kwa simu yako ya Android kwa Kiswahili.',
    heroAnzaBure: '🚀 Anza Bure',
    heroJaribu: '💬 Jaribu Bila Kusajiliwa',
    heroProofText: 'wamesajiliwa kutoka kaunti 47',
    heroProofNum: 'Wakenya 50,000+',
    phoneGreet: 'Habari, Grace! 👋',
    phoneGreetSub: 'Unataka msaada na nini?',
    phonePlaceholder: 'Andika au sema...',

    /* Problem */
    probLabel: 'Tatizo Tulilolishughulikia',
    probTitle: 'Kwa nini Wakenya wanahangaika?',
    prob1Title: 'Foleni Ndefu',
    prob1Desc: 'Kutumia siku nzima ofisini kupata huduma moja — kibali cha biashara, leseni, au usajili wa gari.',
    prob2Title: 'Cyber Café — Gharama na Hatari',
    prob2Desc: 'Kulazimika kwenda cyber kukusaidia kujaza fomu za eCitizen — ukitoa nywila zako kwa mgeni kabisa.',
    prob3Title: 'Mifumo Ngumu',
    prob3Desc: 'Tovuti za serikali zinazchanganya — lugha ngumu ya Kiingereza, hatua nyingi, bila msaada wa Kiswahili.',
    arrowDown: '↓',

    /* Features */
    featLabel: 'Suluhisho',
    featTitle: 'Kila kitu unachohitaji',
    featSub: 'Zana za kisasa zilitengenezwa mahususi kwa mtumiaji wa Android nchini Kenya.',
    f1Title: 'Msaidizi wa AI — Kwa Kiswahili',
    f1Desc: 'Ongea na msaidizi wetu wa akili bandia kwa Kiswahili au Kiingereza. Atakuongoza hatua kwa hatua kupitia huduma yoyote ya serikali. Andika au sema kwa sauti.',
    f2Title: 'Inafanya Kazi Offline',
    f2Desc: 'Jaza fomu bila intaneti. Data inasync mara mtandao utakapowasha. Inafanya kazi vizuri kwenye 2G.',
    f3Title: 'Lipa kwa M-Pesa',
    f3Desc: 'Ada zote za serikali zinapokelewa moja kwa moja ndani ya app kupitia M-Pesa. Hakuna benki. Hakuna ATM.',
    f4Title: 'Hali ya Msaada',
    f4Desc: 'Vitufe vikubwa, maelekezo mazuri, na msaada wa sauti kwa watu wanaohitaji usaidizi zaidi.',
    f5Title: 'Skana Hati',
    f5Desc: 'Piga picha ya hati yako — kitambulisho, cheti cha kuzaliwa — na app itaipakia moja kwa moja.',
    f6Title: 'Usalama wa Serikali',
    f6Desc: 'Data yako inasimbwa kwa mfumo wa kiwango cha benki. Inaunganika moja kwa moja na API za rasmi za serikali.',

    /* Steps */
    stepsLabel: 'Jinsi Inavyofanya Kazi',
    stepsTitle: 'Rahisi kama 1, 2, 3',
    s1Title: 'Chagua Huduma',
    s1Desc: 'Tafuta au chagua huduma unayotaka — passport, leseni, kodi, au matokeo ya mtoto wako.',
    s2Title: 'AI Inakusaidia',
    s2Desc: 'Msaidizi wetu wa Kiswahili anakuuliza maswali machache na kukujaza fomu. Sema tu, yeye ataandika.',
    s3Title: 'Lipa & Maliza',
    s3Desc: 'Lipa kwa M-Pesa moja kwa moja. Pata uthibitisho wa SMS papo hapo. Imekwisha!',

    /* Services */
    srvLabel: 'Huduma Zetu',
    srvTitle: 'Huduma 120+ za Serikali',
    srvSub: 'Tunaendelea kuongeza huduma mpya kila wiki.',
    filterAll: 'Zote',
    filterId: 'Vitambulisho',
    filterTax: 'Kodi',
    filterTransport: 'Usafiri',
    filterHealth: 'Afya',
    filterEdu: 'Elimu',
    filterBiz: 'Biashara',
    filterLand: 'Ardhi',

    /* Stats */
    stat1Label: 'Watumiaji',
    stat2Label: 'Kaunti',
    stat3Label: 'Huduma',
    stat4Label: 'Kuridhika',

    /* Testimonials */
    testLabel: 'Wanachosema',
    testTitle: 'Wakenya Wanasema Nini?',
    t1Text: '"Niliweza kupata leseni yangu ya NTSA bila kwenda cyber! Huduma Zetu iliniongoza hatua kwa hatua kwa Kiswahili. Hata nilikuwa sijui kutumia internet vizuri!"',
    t1Name: 'Grace Mutua',
    t1Role: 'Mkulima, Machakos County',
    t2Text: '"KRA ilikuwa ndoto mbaya. Nilikwenda cyber kulipa Sh.200 kujaza returns kila mwaka. Sasa ninafanya peke yangu kwa dakika 5 tu kwenye Nokia yangu. Asante!"',
    t2Name: 'James Ochieng',
    t2Role: 'Mfanyabiashara, Kisumu',
    t3Text: '"Mtoto wangu alipata matokeo ya CBC. Niliomba HELB loan — yote kwa simu yangu bila kwenda popote. Hii ndiyo teknolojia halisi kwa mwananchi wa kawaida!"',
    t3Name: 'Faith Wanjiku',
    t3Role: 'Mwalimu, Nyeri County',

    /* CTA */
    ctaLabel: 'Jiunge Nasi Leo',
    ctaTitle1: 'Anza Sasa.',
    ctaTitle2: 'Bila Laptop.',
    ctaTitle3: 'Bila Cyber.',
    ctaSub: 'Jiandikishe bure leo. Hakuna ada ya kila mwezi. Jaribu kwanza bila kusajiliwa.',
    ctaBtn1: '🚀 Jiandikishe Bure',
    ctaBtn2: '💬 Jaribu AI Demo',
    ctaNote: '📱 Inafanya kazi vizuri Android 8+ · Progressive Web App · Hivi karibuni Google Play',

    /* Footer */
    footDesc: 'Huduma zote za serikali Kenya — simu yako tu. Imeundwa kwa Wakenya, na Wakenya.',
    footHuduma: 'Huduma',
    footKampuni: 'Kampuni',
    footMsaada: 'Msaada',
    footKuhusu: 'Kuhusu Sisi',
    footKazi: 'Kazi',
    footBlog: 'Blog',
    footCyber: 'Tafuta Cyber',
    footFaq: 'Maswali (FAQ)',
    footPrivacy: 'Sera ya Faragha',
    footTerms: 'Masharti ya Matumizi',
    footSecurity: 'Usalama',
    footCopy: '© 2025 Huduma Zetu Technologies Ltd. Haki zote zimehifadhiwa.',
    footMade: '🇰🇪 Imetengenezwa Nairobi, Kenya',

    /* Bottom Nav */
    bnHome: 'Nyumbani',
    bnChat: 'AI Msaada',
    bnCyber: 'Cyber',
    bnAccount: 'Akaunti',

    /* Sandbox */
    sandboxTag: 'Hali ya Maonyesho',
    sandboxDefaultName: 'Msaidizi wa AI',
    sandboxInfo: 'Uko katika hali ya maonyesho. Hakuna akaunti inayohitajika. Jaribu huduma yoyote hapa chini.',
    sandboxUpsell: '💡 <strong>Jiandikishe bure</strong> kwa historia kamili, arifa za SMS, na huduma zisizo na kikomo.',
    sandboxUpsellBtn: 'Jiandikishe',
    chatPlaceholder: 'Andika swali lako hapa...',
    chatMicTip: 'Kipengele cha sauti kitapatikana hivi karibuni! 🎙️',
    aiName: 'Huduma Zetu AI 🤖',
    welcomeMsg: 'Habari! Mimi ni msaidizi wako wa Huduma Zetu. Ninaweza kukusaidia na huduma yoyote ya serikali ya Kenya. Chagua huduma hapo juu au andika swali lako. 🇰🇪',

    /* Auth Modal */
    authTitle: 'Fungua Akaunti',
    authSub: 'Bure · Bila ada ya kila mwezi',
    authLoginTitle: 'Ingia Akaunti',
    authGoogle: 'Google',
    authMpesa: 'M-Pesa',
    authOr: 'au jaza fomu',
    authFirstName: 'Jina la Kwanza',
    authLastName: 'Jina la Mwisho',
    authNationalId: 'Nambari ya Kitambulisho (National ID)',
    authPhone: 'Nambari ya Simu (M-Pesa)',
    authCounty: 'Kaunti',
    authCountyPh: 'Chagua kaunti yako...',
    authPassword: 'Nywila',
    authPasswordPh: 'Angalau herufi 8',
    authSecNote: 'Data yako inasimbwa kikamilifu. Inashirikishwa tu na mifumo rasmi ya serikali ukitoa idhini yako.',
    authSubmit: '🚀 Fungua Akaunti Bure',
    authHaveAccount: 'Una akaunti tayari?',
    authLoginLink: 'Ingia hapa',
    authTermsNote: 'Kwa kusajiliwa, unakubali',
    authTerms: 'Masharti',
    authAnd: 'na',
    authPrivacy: 'Sera ya Faragha',
    authSuccessTitle: 'Umefanikiwa! 🎉',
    authSuccessDesc: 'Akaunti yako ya Huduma Zetu imefunguliwa kikamilifu. Karibu kwenye familia ya Wakenya wanaosonga mbele!',
    authSuccessBtn: '🚀 Anza Kutumia Huduma Zetu',
    authSuccessSms: 'SMS ya uthibitisho imetumwa kwa nambari yako',

    /* Cyber Finder */
    cyberTitle: '📍 Tafuta Cyber Café',
    cyberSub: 'Cyber zilizoidhinishwa karibu nawe',
    cyberPlaceholder: 'Weka mji au mtaa wako...',
    cyberSearchBtn: '🔍 Tafuta',
    cyberSearching: '🔍 Inatafuta...',
    cyberFound: 'Cyber zimpatikana!',
    cyberHours: 'Masaa',

    /* Service Modals */
    svcTryBtn: '💬 Omba Msaada wa AI',
    svcCost: 'Ada',

    /* Toasts */
    toastOffMode: '📵 Hali ya nje ya mtandao. Fomu zitahifadhiwa.',
    toastOnMode: '🌐 Umepata mtandao! Fomu zinatumwa...',
    toastSignup: '🎉 Akaunti imefunguliwa!',
  },

  en: {
    langCode: 'en',
    langName: 'English',
    htmlLang: 'en',
    metaTitle: 'Huduma Zetu — Your Government, Your Phone',
    metaDesc: 'All Kenyan government services on your Android phone. No cyber café. No queues.',

    /* Nav */
    navJaribu: 'Try It',
    navIngia: 'Sign In / Register',
    navMsaada: 'Assisted',
    navHuduma: 'Services',
    navJinsiFanyavyo: 'How It Works',
    navKuhusuSisi: 'About Us',

    /* Offline */
    skip: 'Skip',
    offlineBanner: 'You are offline. Forms will be saved and sent when you reconnect.',
    backOnline: 'Back online! Syncing saved forms...',
    offlineMode: 'Offline mode active. Forms will be saved locally.',
    offlineTip: 'Works on 2G / 3G / Offline',

    /* Assisted */
    assistedLabel: 'Assisted',
    assistedOn: '🤝 Assisted Mode enabled — larger buttons, more guidance.',
    assistedToast: '🤝 Assisted Mode enabled!',

    /* Onboarding */
    ob0Title: 'Welcome to Huduma Zetu',
    ob0Desc: "Kenya's first platform that helps you access <strong>all</strong> government services from your Android phone — anywhere, anytime.",
    ob0Btn: 'Continue →',
    ob1Title: 'AI Assistant That Speaks Swahili',
    ob1Desc: 'Ask anything in Swahili or English — our assistant will respond instantly and guide you step by step. Type or speak out loud.',
    ob2Title: 'Works Without Good Internet',
    ob2Desc: 'Use Huduma Zetu on 2G, 3G, or completely offline. Forms can be filled offline and submitted once you reconnect.',
    ob3Title: 'Your Data Is Secure',
    ob3Desc: 'Your information is fully encrypted. We never share it without your consent. You can start <strong>without registering</strong> before deciding.',
    obBack: '← Back',
    obFungua: '🚀 Create Free Account',
    obJaribu: '💬 Try First',

    /* Hero */
    heroBadge: '🇰🇪 Built for Kenyans, by Kenyans',
    heroTitle1: 'Your Government.',
    heroTitle2: 'Your Phone.',
    heroTitle3: 'Right Now.',
    heroSub: '<strong>No cyber café. No long queues.</strong> Get your passport, pay KRA taxes, renew your NTSA licence, check CBC results — all from your Android phone.',
    heroAnzaBure: '🚀 Start Free',
    heroJaribu: '💬 Try Without Signing Up',
    heroProofText: 'registered from all 47 counties',
    heroProofNum: '50,000+ Kenyans',
    phoneGreet: 'Hello, Grace! 👋',
    phoneGreetSub: 'What do you need help with?',
    phonePlaceholder: 'Type or speak...',

    /* Problem */
    probLabel: 'The Problem We Solved',
    probTitle: 'Why do Kenyans struggle?',
    prob1Title: 'Long Queues',
    prob1Desc: 'Spending an entire day at a government office for a single service — a business permit, licence, or vehicle registration.',
    prob2Title: 'Cyber Cafés — Cost & Risk',
    prob2Desc: 'Being forced to visit a cyber café for help filling eCitizen forms — handing your password to a complete stranger.',
    prob3Title: 'Complex Systems',
    prob3Desc: 'Confusing government websites — difficult English language, too many steps, no Swahili support whatsoever.',
    arrowDown: '↓',

    /* Features */
    featLabel: 'The Solution',
    featTitle: 'Everything you need',
    featSub: 'Modern tools built specifically for the Android user in Kenya.',
    f1Title: 'AI Assistant — In Swahili',
    f1Desc: 'Chat with our AI assistant in Swahili or English. It guides you step by step through any government service. Type or use voice.',
    f2Title: 'Works Offline',
    f2Desc: 'Fill forms without internet. Data syncs when you reconnect. Works perfectly on 2G networks.',
    f3Title: 'Pay via M-Pesa',
    f3Desc: 'All government fees are paid directly inside the app via M-Pesa. No bank. No ATM needed.',
    f4Title: 'Assisted Mode',
    f4Desc: 'Larger buttons, clearer guidance, and voice support for users who need extra help.',
    f5Title: 'Scan Documents',
    f5Desc: 'Take a photo of your document — ID, birth certificate — and the app uploads it automatically.',
    f6Title: 'Government-Grade Security',
    f6Desc: 'Your data is encrypted to banking standards. Connects directly to official government APIs.',

    /* Steps */
    stepsLabel: 'How It Works',
    stepsTitle: 'Simple as 1, 2, 3',
    s1Title: 'Choose a Service',
    s1Desc: 'Search or select the service you need — passport, licence, taxes, or your child\'s results.',
    s2Title: 'AI Guides You',
    s2Desc: 'Our Swahili AI asks a few questions and fills the form for you. Just speak and it handles the rest.',
    s3Title: 'Pay & Done',
    s3Desc: 'Pay via M-Pesa directly. Receive SMS confirmation instantly. That\'s it!',

    /* Services */
    srvLabel: 'Our Services',
    srvTitle: '120+ Government Services',
    srvSub: 'We keep adding new services every week.',
    filterAll: 'All',
    filterId: 'Identity',
    filterTax: 'Tax',
    filterTransport: 'Transport',
    filterHealth: 'Health',
    filterEdu: 'Education',
    filterBiz: 'Business',
    filterLand: 'Land',

    /* Stats */
    stat1Label: 'Users',
    stat2Label: 'Counties',
    stat3Label: 'Services',
    stat4Label: 'Satisfied',

    /* Testimonials */
    testLabel: 'What They Say',
    testTitle: 'What Kenyans Are Saying',
    t1Text: '"I renewed my NTSA licence without visiting a cyber café! Huduma Zetu guided me step by step in Swahili. I barely knew how to use the internet before this!"',
    t1Name: 'Grace Mutua',
    t1Role: 'Farmer, Machakos County',
    t2Text: '"KRA was a nightmare. I used to pay Sh.200 at a cyber café to file my returns every year. Now I do it myself in 5 minutes on my Nokia. Thank you!"',
    t2Name: 'James Ochieng',
    t2Role: 'Businessman, Kisumu',
    t3Text: '"My child got CBC results. I applied for a HELB loan — all from my phone without going anywhere. This is real technology for the ordinary Kenyan!"',
    t3Name: 'Faith Wanjiku',
    t3Role: 'Teacher, Nyeri County',

    /* CTA */
    ctaLabel: 'Join Us Today',
    ctaTitle1: 'Start Now.',
    ctaTitle2: 'No Laptop.',
    ctaTitle3: 'No Cyber Café.',
    ctaSub: 'Register for free today. No monthly fees. Try first without signing up.',
    ctaBtn1: '🚀 Register Free',
    ctaBtn2: '💬 Try AI Demo',
    ctaNote: '📱 Works on Android 8+ · Progressive Web App · Coming soon on Google Play',

    /* Footer */
    footDesc: 'All Kenyan government services — just your phone. Built for Kenyans, by Kenyans.',
    footHuduma: 'Services',
    footKampuni: 'Company',
    footMsaada: 'Support',
    footKuhusu: 'About Us',
    footKazi: 'Careers',
    footBlog: 'Blog',
    footCyber: 'Find a Cyber Café',
    footFaq: 'FAQ',
    footPrivacy: 'Privacy Policy',
    footTerms: 'Terms of Use',
    footSecurity: 'Security',
    footCopy: '© 2025 Huduma Zetu Technologies Ltd. All rights reserved.',
    footMade: '🇰🇪 Made in Nairobi, Kenya',

    /* Bottom Nav */
    bnHome: 'Home',
    bnChat: 'AI Help',
    bnCyber: 'Cyber',
    bnAccount: 'Account',

    /* Sandbox */
    sandboxTag: 'Demo Mode',
    sandboxDefaultName: 'AI Assistant',
    sandboxInfo: 'You are in demo mode. No account required. Try any service below.',
    sandboxUpsell: '💡 <strong>Sign up free</strong> for full history, SMS alerts, and unlimited services.',
    sandboxUpsellBtn: 'Sign Up',
    chatPlaceholder: 'Type your question here...',
    chatMicTip: 'Voice feature coming soon! 🎙️',
    aiName: 'Huduma Zetu AI 🤖',
    welcomeMsg: 'Hello! I\'m your Huduma Zetu assistant. I can help with any Kenyan government service. Choose a service above or type your question. 🇰🇪',

    /* Auth Modal */
    authTitle: 'Create Account',
    authSub: 'Free · No monthly fees',
    authLoginTitle: 'Sign In',
    authGoogle: 'Google',
    authMpesa: 'M-Pesa',
    authOr: 'or fill the form',
    authFirstName: 'First Name',
    authLastName: 'Last Name',
    authNationalId: 'National ID Number',
    authPhone: 'Phone Number (M-Pesa)',
    authCounty: 'County',
    authCountyPh: 'Select your county...',
    authPassword: 'Password',
    authPasswordPh: 'At least 8 characters',
    authSecNote: 'Your data is fully encrypted and only shared with official government systems with your authorisation.',
    authSubmit: '🚀 Create Free Account',
    authHaveAccount: 'Already have an account?',
    authLoginLink: 'Sign in here',
    authTermsNote: 'By signing up you agree to our',
    authTerms: 'Terms',
    authAnd: 'and',
    authPrivacy: 'Privacy Policy',
    authSuccessTitle: 'Success! 🎉',
    authSuccessDesc: 'Your Huduma Zetu account has been fully created. Welcome to the future of Kenyan government services!',
    authSuccessBtn: '🚀 Start Using Huduma Zetu',
    authSuccessSms: 'A verification SMS has been sent to your number',

    /* Cyber Finder */
    cyberTitle: '📍 Find a Cyber Café',
    cyberSub: 'Verified cyber cafés near you',
    cyberPlaceholder: 'Enter your town or neighbourhood...',
    cyberSearchBtn: '🔍 Search',
    cyberSearching: '🔍 Searching...',
    cyberFound: 'Cyber cafés found!',
    cyberHours: 'Hours',

    /* Service Modals */
    svcTryBtn: '💬 Get AI Assistance',
    svcCost: 'Cost',

    /* Toasts */
    toastOffMode: '📵 Offline mode active. Forms will be saved.',
    toastOnMode: '🌐 Back online! Syncing forms...',
    toastSignup: '🎉 Account created!',
  },
};

/* ── AI RESPONSES ── */
const AI_RESPONSES = {
  sw: {
    passport: `Sawa! Hivi ndivyo unavyoomba passport mpya:\n\n1️⃣ Nenda ecitizen.go.ke\n2️⃣ Ingia au fungua akaunti\n3️⃣ Chagua "Immigration" → "Passport Application"\n4️⃣ Jaza fomu kwa makini\n5️⃣ Pakia picha yako (background nyeupe, 35×45mm)\n6️⃣ Lipa Ksh 4,550 kwa M-Pesa Paybill 222222\n\n⏱️ Muda wa kusubiri: Wiki 3–4.\n💡 Fuatilia hali ya ombi lako kwenye eCitizen.\n\nUna swali lingine kuhusu passport?`,
    kra: `KRA Returns ni rahisi sana! Hapa hatua:\n\n1️⃣ Nenda itax.kra.go.ke\n2️⃣ Ingia na PIN na nywila yako\n3️⃣ Bonyeza "Returns" → "File Return"\n4️⃣ Chagua aina ya kodi na mwaka husika\n5️⃣ Jaza mapato yako (au '0' kama huna)\n6️⃣ Submit na pakua receipt ya PDF\n\n🚨 Deadline: Juni 30 kila mwaka!\n💳 Lipa kwa M-Pesa Paybill 572572`,
    ntsa: `Leseni ya Gari kwa NTSA!\n\n1️⃣ Nenda tims.ntsa.go.ke\n2️⃣ Ingia akaunti yako (au fungua mpya)\n3️⃣ Chagua "Driving Licence" → "Renew"\n4️⃣ Thibitisha maelezo yako ya kibinafsi\n5️⃣ Lipa Ksh 1,050 kwa M-Pesa Paybill 300034\n6️⃣ Nenda NTSA kupiga picha rasmi\n\n✅ Smartcard ya leseni itawasilishwa nyumbani!`,
    helb: `HELB Mkopo — msaada wa elimu ya juu!\n\n1️⃣ Nenda helb.co.ke → "New Application"\n2️⃣ Fungua akaunti kama mwanafunzi\n3️⃣ Jaza taarifa za mzazi/mlezi\n4️⃣ Pakia: Cheti cha kuzaliwa, Admission letter, ID ya mzazi\n5️⃣ Wasilisha na subiri SMS ya idhini\n\n💰 Kiasi: Ksh 20,000–60,000/mwaka\n📞 Maswali: 0711 052 000`,
    nhif: `NHIF / SHA — Bima ya Afya ya Kenya!\n\n1️⃣ Nenda portal.nhif.or.ke\n2️⃣ Jisajili na ID yako ya Kenya\n3️⃣ Jaza taarifa zako za kibinafsi\n4️⃣ Lipa mchango kwa M-Pesa Paybill 200222\n5️⃣ Pata kadi ya NHIF ndani ya wiki 2\n\n🏥 NHIF inabadilishwa kuwa SHA (2025)!\n⚠️ Sajili kabla ya kwenda hospitali`,
    cbc: `Matokeo ya CBC na KNEC!\n\n📊 Matokeo ya Grade 6 (KPSEA):\n1️⃣ Nenda knec.ac.ke\n2️⃣ Bonyeza "Results"\n3️⃣ Ingiza NEMIS number ya mtoto\n\n📊 Matokeo ya KCSE:\n1️⃣ Nenda knec.ac.ke/kcse\n2️⃣ Ingiza Index number\n\n📞 KNEC: 0710 673 000`,
    biz: `Usajili wa Biashara Kenya!\n\n🏢 Kibali cha Kaunti:\n1️⃣ Tumia portal ya kaunti yako\n2️⃣ Jaza fomu ya kibali\n3️⃣ Lipa ada (Ksh 1,000–5,000)\n\n🏢 Kampuni (BRS):\n1️⃣ Nenda ecitizen.go.ke → Business Registration\n2️⃣ Chagua aina ya biashara\n3️⃣ Lipa Ksh 950`,
    nid: `Kitambulisho cha Taifa!\n\n🆕 Mpya (miaka 18+):\n1️⃣ Nenda Huduma Centre au ofisi ya DC\n2️⃣ Lete: Cheti cha kuzaliwa + Birth notification\n3️⃣ Fingerprints na picha zitachukuliwa\n4️⃣ Subiri wiki 2–3\n\n🔄 Kupotezwa:\n1️⃣ Toa OB kituo cha polisi\n2️⃣ Nenda Huduma Centre na OB\n3️⃣ Lipa Ksh 300`,
    default: `Asante kwa swali! 😊 Ninaweza kukusaidia na:\n\n🛂 Passport na Visa\n🪪 Kitambulisho cha Taifa\n💰 KRA iTax na PIN\n🚗 NTSA — Leseni na Gari\n🎓 HELB — Mkopo wa Elimu\n🏥 NHIF/SHA — Bima ya Afya\n📋 CBC/KCSE — Matokeo\n🏢 Biashara na Kibali\n🏘️ Ardhi na Hati\n🔍 Tabia Nzuri (DCI)\n\nChagua huduma moja ili nianze kukusaidia! 🇰🇪`,
  },
  en: {
    passport: `Here's how to apply for a new Kenyan passport:\n\n1️⃣ Go to ecitizen.go.ke\n2️⃣ Log in or create an account\n3️⃣ Select "Immigration" → "Passport Application"\n4️⃣ Fill in the form carefully\n5️⃣ Upload your photo (white background, 35×45mm)\n6️⃣ Pay Ksh 4,550 via M-Pesa Paybill 222222\n\n⏱️ Processing time: 3–4 weeks.\n💡 Track your application on eCitizen.\n\nAny other passport questions?`,
    kra: `Filing KRA Returns is straightforward!\n\n1️⃣ Go to itax.kra.go.ke\n2️⃣ Log in with your KRA PIN and password\n3️⃣ Click "Returns" → "File Return"\n4️⃣ Select the return type and year\n5️⃣ Enter your income (or '0' if none)\n6️⃣ Submit and download your PDF receipt\n\n🚨 Deadline: June 30 every year!\n💳 Pay via M-Pesa Paybill 572572`,
    ntsa: `NTSA Driving Licence Renewal:\n\n1️⃣ Go to tims.ntsa.go.ke\n2️⃣ Log in or create an account\n3️⃣ Select "Driving Licence" → "Renew"\n4️⃣ Verify your personal details\n5️⃣ Pay Ksh 1,050 via M-Pesa Paybill 300034\n6️⃣ Visit an NTSA centre for your official photo\n\n✅ Smartcard licence delivered to your address!`,
    helb: `HELB Student Loan Application:\n\n1️⃣ Go to helb.co.ke → "New Application"\n2️⃣ Register as a student\n3️⃣ Fill in parent/guardian details\n4️⃣ Upload: Birth cert, admission letter, parent ID\n5️⃣ Submit and wait for SMS approval\n\n💰 Amount: Ksh 20,000–60,000/year\n📞 Help Line: 0711 052 000`,
    nhif: `NHIF / SHA — Kenya National Health Insurance!\n\n1️⃣ Go to portal.nhif.or.ke\n2️⃣ Register with your Kenyan ID\n3️⃣ Fill in your personal details\n4️⃣ Pay contribution via M-Pesa Paybill 200222\n5️⃣ Receive your NHIF card within 2 weeks\n\n🏥 NHIF is transitioning to SHA in 2025!\n⚠️ Register before your next hospital visit`,
    cbc: `CBC / KNEC Results Check!\n\n📊 Grade 6 Results (KPSEA):\n1️⃣ Go to knec.ac.ke\n2️⃣ Click "Results"\n3️⃣ Enter your child's NEMIS number\n\n📊 KCSE Results:\n1️⃣ Go to knec.ac.ke/kcse\n2️⃣ Enter the student's Index number\n\n📞 KNEC Help: 0710 673 000`,
    biz: `Kenya Business Registration!\n\n🏢 County Permit (Small Business):\n1️⃣ Use your county's online portal\n2️⃣ Fill in the permit application\n3️⃣ Pay the fee (Ksh 1,000–5,000)\n\n🏢 Company Registration (BRS):\n1️⃣ Go to ecitizen.go.ke → Business Registration\n2️⃣ Select business type (Sole Proprietor, Ltd, etc.)\n3️⃣ Pay Ksh 950`,
    nid: `Kenya National ID Card!\n\n🆕 New (Age 18+):\n1️⃣ Visit a Huduma Centre or DC's office\n2️⃣ Bring: Birth certificate + birth notification\n3️⃣ Fingerprints and photo will be taken\n4️⃣ Wait 2–3 weeks\n\n🔄 Lost/Replacement:\n1️⃣ Get a Police Abstract (OB)\n2️⃣ Visit Huduma Centre with OB\n3️⃣ Pay Ksh 300`,
    default: `Hello! I can help you with:\n\n🛂 Passport & Visa\n🪪 National ID Card\n💰 KRA iTax & PIN\n🚗 NTSA — Licence & Vehicle\n🎓 HELB — Student Loan\n🏥 NHIF/SHA — Health Insurance\n📋 CBC/KCSE — Results\n🏢 Business Registration\n🏘️ Land & Title Deeds\n🔍 Certificate of Good Conduct (DCI)\n\nChoose a service and I'll guide you! 🇰🇪`,
  },
};

/* ── SERVICE MODAL CONTENT ── */
const SERVICE_MODAL_CONTENT = {
  ecitizen: {
    title: { sw: 'eCitizen Kenya', en: 'eCitizen Kenya' },
    icon: '🛂',
    intro: {
      sw: 'eCitizen ni lango kuu la huduma za serikali ya Kenya. Unaweza kupata huduma 200+ bila kwenda ofisi.',
      en: 'eCitizen is Kenya\'s main gateway for government services. Access 200+ services without visiting an office.',
    },
    steps: {
      sw: [
        { n:'1', text: 'Nenda <strong>ecitizen.go.ke</strong> kwa simu yako' },
        { n:'2', text: 'Bonyeza "Register" ukisajili mara ya kwanza, au "Login"' },
        { n:'3', text: 'Ingiza Nambari ya Kitambulisho na nywila yako' },
        { n:'4', text: 'Chagua huduma unayotaka kutoka menyu' },
        { n:'5', text: 'Jaza fomu na pakia hati zinazohitajika' },
        { n:'6', text: 'Lipa kwa M-Pesa na upokee uthibitisho' },
      ],
      en: [
        { n:'1', text: 'Go to <strong>ecitizen.go.ke</strong> on your phone' },
        { n:'2', text: 'Click "Register" for first time, or "Login" if you have an account' },
        { n:'3', text: 'Enter your National ID number and password' },
        { n:'4', text: 'Choose the service you need from the menu' },
        { n:'5', text: 'Fill in the form and upload required documents' },
        { n:'6', text: 'Pay via M-Pesa and receive your confirmation' },
      ],
    },
    cost: { sw: '💳 Ada zinatofautiana kwa kila huduma. Lipa kupitia M-Pesa.', en: '💳 Fees vary per service. Pay via M-Pesa inside the platform.' },
  },
  kra: {
    title: { sw: 'KRA iTax', en: 'KRA iTax' },
    icon: '🧾',
    intro: {
      sw: 'Kodi ya mapato, VAT, na malipo mengine ya serikali. Deadline ya kujaza returns ni Juni 30 kila mwaka.',
      en: 'Income tax, VAT, and other government levies. The returns filing deadline is June 30 every year.',
    },
    steps: {
      sw: [
        { n:'1', text: 'Nenda <strong>itax.kra.go.ke</strong>' },
        { n:'2', text: 'Ingia na PIN ya KRA na nywila' },
        { n:'3', text: 'Chagua "Returns" kwenye menyu ya juu' },
        { n:'4', text: 'Chagua "Individual Income Tax Return (IT1)"' },
        { n:'5', text: 'Jaza mapato yako yote (weka 0 kama huna)' },
        { n:'6', text: 'Submit, pakua PDF ya uthibitisho na hifadhi' },
      ],
      en: [
        { n:'1', text: 'Go to <strong>itax.kra.go.ke</strong>' },
        { n:'2', text: 'Log in with your KRA PIN and password' },
        { n:'3', text: 'Select "Returns" from the top menu' },
        { n:'4', text: 'Choose "Individual Income Tax Return (IT1)"' },
        { n:'5', text: 'Fill in all income sources (enter 0 if none)' },
        { n:'6', text: 'Submit and download the PDF acknowledgement' },
      ],
    },
    cost: { sw: '💳 Kujaza returns hakuna ada. Kodi inayodaiwa: M-Pesa Paybill 572572.', en: '💳 Filing returns is free. Pay any tax owed via M-Pesa Paybill 572572.' },
  },
  ntsa: {
    title: { sw: 'NTSA — Usafiri', en: 'NTSA — Transport' },
    icon: '🚗',
    intro: {
      sw: 'Leseni za gari, usajili wa magari, na huduma zote za usalama barabarani.',
      en: 'Driving licences, vehicle registration, and all road safety services.',
    },
    steps: {
      sw: [
        { n:'1', text: 'Nenda <strong>tims.ntsa.go.ke</strong>' },
        { n:'2', text: 'Fungua akaunti au ingia kwa Nambari ya Kitambulisho' },
        { n:'3', text: 'Chagua: Leseni Mpya, Renewal, Usajili wa Gari, n.k.' },
        { n:'4', text: 'Jaza maelezo yako kwa usahihi' },
        { n:'5', text: 'Piga picha yako (kwa leseni) kupitia kamera ya simu' },
        { n:'6', text: 'Lipa kwa M-Pesa Paybill 300034' },
      ],
      en: [
        { n:'1', text: 'Go to <strong>tims.ntsa.go.ke</strong>' },
        { n:'2', text: 'Create account or log in with your National ID' },
        { n:'3', text: 'Choose: New Licence, Renewal, Vehicle Registration, etc.' },
        { n:'4', text: 'Fill in your details accurately' },
        { n:'5', text: 'Take your photo (for licence) using phone camera' },
        { n:'6', text: 'Pay via M-Pesa Paybill 300034' },
      ],
    },
    cost: { sw: '💳 Leseni mpya: Ksh 3,050 | Renewal: Ksh 1,050 | Usajili: Ksh 3,000', en: '💳 New licence: Ksh 3,050 | Renewal: Ksh 1,050 | Registration: Ksh 3,000' },
  },
  nhif: {
    title: { sw: 'NHIF / SHA — Bima ya Afya', en: 'NHIF / SHA — Health Insurance' },
    icon: '🏥',
    intro: {
      sw: 'Bima ya afya ya taifa inayokusaidia kulipa gharama za hospitali.',
      en: 'National health insurance that helps cover your hospital costs.',
    },
    steps: {
      sw: [
        { n:'1', text: 'Nenda <strong>portal.nhif.or.ke</strong>' },
        { n:'2', text: 'Bonyeza "Self Registration"' },
        { n:'3', text: 'Jaza taarifa zako za kibinafsi' },
        { n:'4', text: 'Lipa mchango wa kwanza kwa M-Pesa Paybill 200222' },
        { n:'5', text: 'Pata SMS ya uthibitisho na nambari ya uanachama' },
        { n:'6', text: 'Kadi ya NHIF itawasilishwa ndani ya wiki 2' },
      ],
      en: [
        { n:'1', text: 'Go to <strong>portal.nhif.or.ke</strong>' },
        { n:'2', text: 'Click "Self Registration"' },
        { n:'3', text: 'Fill in your personal details' },
        { n:'4', text: 'Pay your first contribution via M-Pesa Paybill 200222' },
        { n:'5', text: 'Receive SMS confirmation and membership number' },
        { n:'6', text: 'Your NHIF card will be delivered within 2 weeks' },
      ],
    },
    cost: { sw: '💳 Wafanyikazi: Ksh 500/mwezi | Wajitegemea: Ksh 300–1,700/mwezi', en: '💳 Employed: Ksh 500/month | Self-employed: Ksh 300–1,700/month' },
  },
  helb: {
    title: { sw: 'HELB — Mkopo wa Elimu', en: 'HELB — Student Loan' },
    icon: '🎓',
    intro: {
      sw: 'Higher Education Loans Board inasaidia wanafunzi wa vyuo vikuu kupata mkopo wa elimu.',
      en: 'The Higher Education Loans Board helps university students access education financing.',
    },
    steps: {
      sw: [
        { n:'1', text: 'Nenda <strong>helb.co.ke</strong> → "Loan Application"' },
        { n:'2', text: 'Fungua akaunti kama mwanafunzi mpya' },
        { n:'3', text: 'Jaza fomu: taarifa zako, za mzazi/mlezi, na za chuo' },
        { n:'4', text: 'Pakia: Cheti cha kuzaliwa, Admission letter, ID ya mzazi' },
        { n:'5', text: 'Wasilisha fomu na subiri tathmini (wiki 2–4)' },
        { n:'6', text: 'Pata SMS ya idhini; pesa inatumwa moja kwa moja' },
      ],
      en: [
        { n:'1', text: 'Go to <strong>helb.co.ke</strong> → "Loan Application"' },
        { n:'2', text: 'Create an account as a new student' },
        { n:'3', text: 'Fill in: your details, parent/guardian info, and institution' },
        { n:'4', text: 'Upload: Birth cert, admission letter, parent\'s ID' },
        { n:'5', text: 'Submit and wait for assessment (2–4 weeks)' },
        { n:'6', text: 'Receive SMS approval; funds disbursed directly' },
      ],
    },
    cost: { sw: '💰 Mkopo: Ksh 20,000–60,000/mwaka | Ruzuku ya bursary pia inapatikana', en: '💰 Loan: Ksh 20,000–60,000/year | Bursary grants also available' },
  },
  cbc: {
    title: { sw: 'CBC / KNEC — Mfumo wa Elimu', en: 'CBC / KNEC — Education System' },
    icon: '📚',
    intro: {
      sw: 'Competency Based Curriculum (CBC) ni mfumo mpya wa elimu Kenya. Tazama matokeo, usajili, na rasilimali.',
      en: 'The Competency Based Curriculum (CBC) is Kenya\'s new education system. Check results, registration, and resources.',
    },
    steps: {
      sw: [
        { n:'1', text: 'Matokeo ya KPSEA (Grade 6): nenda <strong>knec.ac.ke</strong>' },
        { n:'2', text: 'Chagua "Results" na ingiza NEMIS number ya mtoto' },
        { n:'3', text: 'Matokeo ya KCSE: nenda <strong>knec.ac.ke/kcse</strong>' },
        { n:'4', text: 'Ingiza Index number ya mwanafunzi' },
        { n:'5', text: 'Usajili wa shule: wasiliana na ofisi ya DEO ya kaunti' },
        { n:'6', text: 'Rasilimali za CBC: kicd.ac.ke' },
      ],
      en: [
        { n:'1', text: 'KPSEA Results (Grade 6): go to <strong>knec.ac.ke</strong>' },
        { n:'2', text: 'Select "Results" and enter your child\'s NEMIS number' },
        { n:'3', text: 'KCSE Results: go to <strong>knec.ac.ke/kcse</strong>' },
        { n:'4', text: 'Enter the student\'s Index number' },
        { n:'5', text: 'School registration: contact your county DEO office' },
        { n:'6', text: 'CBC resources: kicd.ac.ke' },
      ],
    },
    cost: { sw: '💳 Matokeo ni bure kuangalia. Usajili wa shule: ada inategemea shule', en: '💳 Results are free to check. School registration: fees depend on school' },
  },
};
