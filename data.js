// 1. Bilingual UI Labels (Pure Devanagari Hindi + Clean English)
const UI_TEXT = {
  hi: {
    brandName: "कागज़ रेडी",
    creatorBadge: "निर्माता: SHIVRAJ",
    subtitle: "ई-मित्र जाने से पहले अपने सभी कागज़ जाँचें",
    navHome: "होम",
    navScanner: "AI स्कैनर",
    navFormGuide: "फॉर्म गाइड",
    navWizard: "काम फाइंडर",
    navCalc: "फ़ीस कैलकुलेटर",
    navCenters: "ई-मित्र व QR",
    navGuide: "ज़रूरी नियम",
    heroTitle: "ई-मित्र या सीएससी जाने से पहले अपने सभी दस्तावेज़ तैयार करें",
    heroDesc: "किसी भी सरकारी काम को चुनें, असली डेमो फोटो देखकर दस्तावेज़ पहचानें, शुद्ध हिंदी में बोलकर सुनें और अपना सत्यापन पास डाउनलोड करें।",
    heroAudioBtn: "परिचय सुनें",
    heroWizardBtn: "🧭 सही काम खोजें",
    heroSpeech: "नमस्ते! कागज़ रेडी पोर्टल पर आपका स्वागत है। इस वेबसाइट का निर्माण शिवराज द्वारा किया गया है। नीचे किसी भी सरकारी काम को चुनें, दस्तावेज़ों की फोटो देखें और बोलकर सुनें।",
    fp1Title: "AI दस्तावेज़ स्कैनर",
    fp1Sub: "फोटो अपलोड करके दस्तावेज़ की स्पष्टता जाँचें",
    fp2Title: "फॉर्म भरने की गाइड",
    fp2Sub: "ऑफलाइन फॉर्म पर नंबर दबाकर भरना सीखें",
    fp3Title: "स्मार्ट काम फाइंडर",
    fp3Sub: "अपने लक्ष्य के अनुसार चरणबद्ध रोडमैप पाएं",
    fp4Title: "फ़ीस व फोटोकॉपी कैलकुलेटर",
    fp4Sub: "एक साथ कई कामों का कुल खर्च व प्रतियाँ गिनें",
    fp5Title: "ई-मित्र केंद्र व QR पोस्टर",
    fp5Sub: "नज़दीकी केंद्र खोजें और QR पोस्टर बनाएं",
    fp6Title: "ज़रूरी नियम व सावधानियाँ",
    fp6Sub: "आवेदन निरस्त होने से बचाने के 6 मुख्य नियम",
    searchPlaceholder: "कौन-सा काम करवाना है? (जैसे: आय, जाति, मूल निवास, पैन...)",
    popularHeading: "सरकारी सेवा चुनें (फोटो व दस्तावेज़ देखें)",
    chipAll: "सभी सेवाएँ",
    chipCert: "प्रमाण पत्र",
    chipCard: "पहचान व कार्ड",
    chipScheme: "छात्र व योजनाएँ",
    catLabels: {
      certificate: "प्रमाण पत्र",
      card: "पहचान व कार्ड",
      scheme: "छात्र व योजनाएँ"
    },
    openPageCta: "दस्तावेज़ देखें →",
    speakShort: "🔊 सुनें",
    backBtn: "← सभी सेवाएँ (होम)",
    resetBtn: "↻ रीसेट करें",
    audioPlay: "सुनिए (सभी दस्तावेज़ बोलकर बताएं)",
    audioStop: "रोकें (ऑडियो बंद करें)",
    speedNormal: "सामान्य",
    speedSlow: "धीमी गति",
    testSound: "आवाज़ जाँचें",
    instructionHint: "👇 नीचे दिए गए सभी ज़रूरी दस्तावेज़ देखें और जो तैयार हैं उन पर टिक करें:",
    zoomTip: "🔍 फोटो पर टैप करके बड़ा देखें",
    whatsappBtn: "व्हाट्सएप पर सूची भेजें",
    printBtn: "प्रिंट करें",
    modalSpeak: "इस दस्तावेज़ के बारे में सुनें",
    readySub: "सभी दस्तावेज़ों पर टिक करके जाँच करें",
    allDoneTitle: "✅ बधाई हो! सभी दस्तावेज़ तैयार हैं",
    allDoneSub: "अब आप ई-मित्र या सीएससी केंद्र जा सकते हैं",
    noResult: "कोई सेवा नहीं मिली। कृपया दूसरा नाम लिखकर खोजें।",
    docsCountLabel: "दस्तावेज़ ज़रूरी",
    voiceReady: "हिंदी वॉयस गाइड तैयार",
    voiceTip: "यदि आवाज़ कम सुनाई दे तो मोबाइल का मीडिया वॉल्यूम बढ़ाएं।",
    passTitle: "🎫 अपना 'कागज़ रेडी पास' बनाएं व डाउनलोड करें",
    passSub: "अपना नाम और गाँव/शहर लिखकर सत्यापन पर्ची बनाएं और गैलरी में सहेजें:",
    passNamePh: "आपका पूरा नाम (जैसे: राजेश कुमार)",
    passCityPh: "गाँव / शहर (जैसे: अजमेर)",
    passBtn: "📥 रेडी पास बनाएं व डाउनलोड करें",
    passGeneratedMsg: "✅ आपका पास तैयार है! नीचे दी गई फोटो को सेव या शेयर करें:",
    inspectTitle: "🔍 इस दस्तावेज़ पर ये बातें ज़रूर जाँचें:",
    footerText: "कागज़ रेडी प्रो — आम नागरिकों और विद्यार्थियों की सहायता हेतु डिजिटल पहल",
    footerCredit: "डिज़ाइन एवं निर्माण: SHIVRAJ"
  },
  en: {
    brandName: "Kagaz Ready",
    creatorBadge: "Created by SHIVRAJ",
    subtitle: "Verify required documents before visiting e-Mitra",
    navHome: "Home",
    navScanner: "AI Scanner",
    navFormGuide: "Form Guide",
    navWizard: "Service Finder",
    navCalc: "Fee Calculator",
    navCenters: "Centers & QR",
    navGuide: "Helpful Rules",
    heroTitle: "Verify all required documents before visiting e-Mitra or CSC",
    heroDesc: "Select any government service, inspect scanned demo document photos, listen to the voice guide, and download your 'Kagaz Ready Pass'.",
    heroAudioBtn: "Listen Intro",
    heroWizardBtn: "🧭 Find Right Service",
    heroSpeech: "Welcome to Kagaz Ready, created by Shivraj. Select any government service below to view sample document photos and listen to the checklist.",
    fp1Title: "AI Document Scanner",
    fp1Sub: "Check real document photo clarity & details",
    fp2Title: "Interactive Form Guide",
    fp2Sub: "Tap numbered pins to learn offline form filling",
    fp3Title: "Smart Service Finder",
    fp3Sub: "3 questions to build your step-by-step roadmap",
    fp4Title: "Fee & Photocopy Calc",
    fp4Sub: "Calculate combined copies & cost together",
    fp5Title: "e-Mitra Locator & QR Poster",
    fp5Sub: "Find nearby centers & generate QR posters",
    fp6Title: "Important Rules & Tips",
    fp6Sub: "6 essential rules to prevent form rejection",
    searchPlaceholder: "Search service (e.g., Income, Caste, Domicile, PAN...)",
    popularHeading: "Select a Government Service",
    chipAll: "All Services",
    chipCert: "Certificates",
    chipCard: "Cards & IDs",
    chipScheme: "Student & Schemes",
    catLabels: {
      certificate: "Certificate",
      card: "Card & ID",
      scheme: "Student & Scheme"
    },
    openPageCta: "View Documents →",
    speakShort: "🔊 Listen",
    backBtn: "← All Services (Home)",
    resetBtn: "↻ Reset Ticks",
    audioPlay: "Listen (Read Full Checklist)",
    audioStop: "Stop Audio",
    speedNormal: "Normal",
    speedSlow: "Slow",
    testSound: "Test Speaker",
    instructionHint: "👇 Inspect the scanned demo photos below and tick each document you have ready:",
    zoomTip: "🔍 Tap any photo to zoom & inspect",
    whatsappBtn: "Share List on WhatsApp",
    printBtn: "Print List",
    modalSpeak: "Listen Document Details",
    readySub: "Tick all documents to verify readiness",
    allDoneTitle: "✅ All Documents Ready!",
    allDoneSub: "You are ready to visit the e-Mitra / CSC center",
    noResult: "No matching service found. Try another keyword.",
    docsCountLabel: "documents needed",
    voiceReady: "Voice Guide Ready",
    voiceTip: "If voice volume is low, turn up your device's Media Volume.",
    passTitle: "🎫 Generate & Download Your 'Kagaz Ready Pass'",
    passSub: "Enter your name and village/city to generate your verification slip:",
    passNamePh: "Your Full Name (e.g., Rajesh Kumar)",
    passCityPh: "Village / City (e.g., Ajmer)",
    passBtn: "📥 Generate & Download Pass",
    passGeneratedMsg: "✅ Your Pass is ready! Save or share the card below:",
    inspectTitle: "🔍 Check these details carefully on your document:",
    footerText: "Kagaz Ready Pro — Digital Document Readiness Platform",
    footerCredit: "Designed & Developed by SHIVRAJ"
  }
};

// 2. Document Field Check Tips
const DOC_CHECK_TIPS = {
  "images/aadhaar-demo.png": {
    hi: [
      "आधार कार्ड पर पूरी जन्म तिथि (दिन/माह/वर्ष) स्पष्ट छपी होनी चाहिए",
      "आधार से चालू मोबाइल नंबर लिंक होना अनिवार्य है ताकि ओटीपी आ सके",
      "नाम की वर्तनी 10वीं की अंकतालिका से बिल्कुल मेल खानी चाहिए"
    ],
    en: [
      "Full Date of Birth (DD/MM/YYYY) must be printed clearly",
      "An active mobile number must be linked for OTP verification",
      "Name spelling must match your 10th Marksheet"
    ]
  },
  "images/jan-aadhaar-demo.png": {
    hi: [
      "परिवार के सभी सदस्यों के नाम और आधार नंबर जुड़े होने चाहिए",
      "आवेदक की जाति वर्ग और बैंक खाता विवरण अपडेट होना चाहिए",
      "परिवार के मुखिया का मोबाइल नंबर चालू होना ज़रूरी है"
    ],
    en: [
      "All family members and Aadhaar numbers must be linked",
      "Applicant's caste category and bank account must be updated",
      "Head of family's mobile number must be active"
    ]
  },
  "images/marksheet-demo.png": {
    hi: [
      "विद्यार्थी का नाम, पिता का नाम और माता का नाम स्पष्ट दिखाई देना चाहिए",
      "रोल नंबर और उत्तीर्ण वर्ष बिल्कुल साफ़ छपा होना चाहिए",
      "फोटोकॉपी के नीचे आवेदक के स्व-हस्ताक्षर (Self-Attested) कर लें"
    ],
    en: [
      "Candidate, father, and mother names must be clearly visible",
      "Roll number and passing year must be legible",
      "Self-attest the photocopy at the bottom"
    ]
  },
  "images/ration-card-demo.png": {
    hi: [
      "मुखिया और आवेदक का नाम राशन कार्ड की सूची में दर्ज होना चाहिए",
      "राशन कार्ड संख्या और अधिकारी की मोहर स्पष्ट दिखाई देनी चाहिए",
      "10 वर्ष पुराने निवास के प्रमाण हेतु पुराना राशन कार्ड भी साथ लगाएं"
    ],
    en: [
      "Head of family and applicant names must appear in the list",
      "Ration card number and official seal must be clear",
      "Attach older ration card if proving 10-year residence"
    ]
  },
  "images/passport-photo-demo.png": {
    hi: [
      "फोटो 3 माह से अधिक पुरानी नहीं होनी चाहिए",
      "चेहरा स्पष्ट दिखे और पीछे का बैकग्राउंड हल्का (सफेद या हल्का नीला) हो",
      "कम से कम 2 ताज़ा रंगीन पासपोर्ट साइज़ फोटो साथ रखें"
    ],
    en: [
      "Photo should not be older than 3 months",
      "Face must be clear with a plain light background",
      "Carry at least 2 recent color photographs"
    ]
  },
  "images/income-form-demo.png": {
    hi: [
      "4 पेज के आय घोषणा फॉर्म के सभी कॉलम नीले या काले पेन से साफ़ भरे हों",
      "2 उत्तरदायी गवाहों (सरपंच/प्रधानाचार्य/राजपत्रित अधिकारी) के हस्ताक्षर व मोहर हों",
      "नोटरी पब्लिक की मोहर और टिकट लगा होना अनिवार्य है"
    ],
    en: [
      "All fields on the 4-page form must be neatly filled",
      "Signatures & seals of 2 responsible witnesses are required",
      "Notary Public stamp and attestation must be present"
    ]
  },
  "images/bank-passbook-demo.png": {
    hi: [
      "खाता संख्या, आईएफएससी कोड (IFSC) और शाखा का नाम स्पष्ट लिखा हो",
      "बैंक खाता आधार से (NPCI DBT) सक्रिय रूप से लिंक होना चाहिए",
      "पासबुक के प्रथम पृष्ठ पर बैंक की आधिकारिक मोहर लगी होनी चाहिए"
    ],
    en: [
      "Account Number, IFSC Code, and Branch must be clearly printed",
      "Bank account must be Aadhaar / NPCI DBT seeded",
      "First page must carry the bank branch stamp"
    ]
  },
  "images/pan-card-demo.png": {
    hi: [
      "10 अंकों का पैन नंबर और हस्ताक्षर स्पष्ट दिखाई देने चाहिए",
      "पैन कार्ड पर लिखा नाम आधार कार्ड से बिल्कुल मेल खाना चाहिए",
      "नए पैन कार्ड के लिए सक्रिय ईमेल आईडी अवश्य दें"
    ],
    en: [
      "10-character PAN number and signature must be clear",
      "Name on PAN must match your Aadhaar card",
      "Provide an active email ID for digital e-PAN"
    ]
  },
  "images/ayushman-card-demo.png": {
    hi: [
      "आभा नंबर (ABHA) और आयुष्मान आईडी स्पष्ट छपी होनी चाहिए",
      "अस्पताल में भर्ती के समय आधार ओटीपी या फिंगरप्रिंट सत्यापन होता है",
      "परिवार के प्रत्येक सदस्य का अलग आयुष्मान कार्ड बनता है"
    ],
    en: [
      "ABHA Number and PM-JAY ID must be clearly printed",
      "Aadhaar OTP or biometric is required during hospital admission",
      "Each family member gets an individual Ayushman card"
    ]
  },
  "images/bonafide-fee-demo.png": {
    hi: [
      "कॉलेज की मूल फीस रसीद पर रसीद संख्या और दिनांक अंकित होनी चाहिए",
      "बोनाफाइड प्रमाण पत्र पर प्राचार्य के मूल हस्ताक्षर और कॉलेज की मोहर हो",
      "वर्तमान शैक्षणिक सत्र (2026-27) स्पष्ट लिखा होना चाहिए"
    ],
    en: [
      "Original fee receipt must show receipt number and date",
      "Bonafide must have original Principal signature and college seal",
      "Current academic session (2026-27) must be mentioned"
    ]
  }
};

// 3. Complete Services Dataset
const DEFAULT_SERVICES_DATA = [
  {
    id: "mool-niwas",
    category: "certificate",
    avgFee: 70,
    avgDays: 10,
    thumb: "images/aadhaar-demo.png",
    keywords: "mool niwas domicile residence rajasthan ghar मूल निवास",
    hi: {
      title: "मूल निवास प्रमाण पत्र",
      desc: "स्थायी निवास प्रमाण पत्र बनवाने के लिए ज़रूरी दस्तावेज़",
      fee: "अनुमानित खर्च: ~₹50 - ₹100",
      time: "अनुमानित समय: ~7 - 15 दिन",
      speechIntro: "मूल निवास प्रमाण पत्र बनवाने के लिए आपको ये पाँच दस्तावेज़ साथ ले जाने होंगे।"
    },
    en: {
      title: "Domicile Certificate (Mool Niwas)",
      desc: "Documents required for residence proof certificate",
      fee: "Approx Fee: ~₹50 - ₹100",
      time: "Est. Time: ~7 - 15 days",
      speechIntro: "To apply for a Domicile Certificate, please carry these five documents."
    },
    docs: [
      {
        docKey: "aadhaar",
        copies: 1,
        photoUrl: "images/aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "आधार कार्ड", note: "आवेदक और पिता का आधार कार्ड", tag: "1 फोटोकॉपी", speech: "नंबर एक: आधार कार्ड। आवेदक और पिता के आधार कार्ड की एक फोटोकॉपी।" },
        en: { name: "Aadhaar Card", note: "Applicant and father's Aadhaar Card", tag: "1 Photocopy", speech: "Number one: Aadhaar Card. One photocopy of applicant and father's Aadhaar card." }
      },
      {
        docKey: "janaadhaar",
        copies: 1,
        photoUrl: "images/jan-aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "जन आधार कार्ड", note: "परिवार का अपडेटेड जन आधार कार्ड", tag: "1 फोटोकॉपी", speech: "नंबर दो: जन आधार कार्ड। परिवार के अपडेटेड जन आधार कार्ड की एक फोटोकॉपी।" },
        en: { name: "Jan Aadhaar Card", note: "Updated family Jan Aadhaar Card", tag: "1 Photocopy", speech: "Number two: Jan Aadhaar Card. One photocopy of your updated family Jan Aadhaar card." }
      },
      {
        docKey: "marksheet",
        copies: 1,
        photoUrl: "images/marksheet-demo.png",
        tagType: "copy",
        hi: { name: "10वीं की अंकतालिका या टीसी", note: "शिक्षा और जन्म तिथि के प्रमाण हेतु", tag: "1 फोटोकॉपी", speech: "नंबर तीन: दसवीं की अंकतालिका या स्कूल टीसी की एक फोटोकॉपी।" },
        en: { name: "10th Marksheet or School TC", note: "For education and date of birth proof", tag: "1 Photocopy", speech: "Number three: Tenth marksheet or school transfer certificate photocopy." }
      },
      {
        docKey: "ration",
        copies: 1,
        photoUrl: "images/ration-card-demo.png",
        tagType: "copy",
        hi: { name: "राशन कार्ड या बिजली बिल", note: "10 वर्ष पुराने निवास के प्रमाण के लिए", tag: "1 फोटोकॉपी", speech: "नंबर चार: राशन कार्ड या बिजली बिल की एक फोटोकॉपी।" },
        en: { name: "Ration Card / Electricity Bill", note: "Proof of 10-year residence", tag: "1 Photocopy", speech: "Number four: Ration card or electricity bill photocopy as residence proof." }
      },
      {
        docKey: "photo",
        copies: 2,
        photoUrl: "images/passport-photo-demo.png",
        tagType: "photo",
        hi: { name: "पासपोर्ट साइज़ फोटो", note: "2 ताज़ा रंगीन फोटो", tag: "2 फोटो", speech: "नंबर पाँच: दो ताज़ा पासपोर्ट साइज़ रंगीन फोटो।" },
        en: { name: "Passport Size Photo", note: "2 recent color photographs", tag: "2 Photos", speech: "Number five: Two recent passport size color photographs." }
      }
    ]
  },
  {
    id: "jati-praman",
    category: "certificate",
    avgFee: 70,
    avgDays: 10,
    thumb: "images/jan-aadhaar-demo.png",
    keywords: "jati caste obc sc st ews praman patra जाति प्रमाण पत्र",
    hi: {
      title: "जाति प्रमाण पत्र (OBC / SC / ST / EWS)",
      desc: "आरक्षण और छात्रवृत्ति हेतु जाति प्रमाण पत्र के दस्तावेज़",
      fee: "अनुमानित खर्च: ~₹50 - ₹100",
      time: "अनुमानित समय: ~7 - 15 दिन",
      speechIntro: "जाति प्रमाण पत्र बनवाने के लिए आपको ये पाँच दस्तावेज़ तैयार रखने हैं।"
    },
    en: {
      title: "Caste Certificate (Jati Praman)",
      desc: "Required for OBC, SC, ST or EWS certificate",
      fee: "Approx Fee: ~₹50 - ₹100",
      time: "Est. Time: ~7 - 15 days",
      speechIntro: "To apply for a Caste Certificate, please keep these five documents ready."
    },
    docs: [
      {
        docKey: "aadhaar",
        copies: 1,
        photoUrl: "images/aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "आधार कार्ड", note: "आवेदक का आधार कार्ड", tag: "1 फोटोकॉपी", speech: "नंबर एक: आवेदक के आधार कार्ड की एक फोटोकॉपी।" },
        en: { name: "Aadhaar Card", note: "Applicant's Aadhaar Card", tag: "1 Photocopy", speech: "Number one: One photocopy of the applicant's Aadhaar card." }
      },
      {
        docKey: "janaadhaar",
        copies: 1,
        photoUrl: "images/jan-aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "जन आधार कार्ड", note: "जिसमें जाति वर्ग दर्ज हो", tag: "1 फोटोकॉपी", speech: "नंबर दो: जन आधार कार्ड की एक फोटोकॉपी, जिसमें जाति दर्ज हो।" },
        en: { name: "Jan Aadhaar Card", note: "With caste category updated", tag: "1 Photocopy", speech: "Number two: Jan Aadhaar card photocopy with caste category updated." }
      },
      {
        docKey: "caste_proof",
        copies: 1,
        photoUrl: "images/income-form-demo.png",
        tagType: "original",
        hi: { name: "पिता का जाति प्रमाण / ज़मीन की नकल", note: "जाति की पुष्टि और पटवारी रिपोर्ट के लिए", tag: "मूल + फोटोकॉपी", speech: "नंबर तीन: पिता का जाति प्रमाण पत्र या ज़मीन की नकल, मूल और फोटोकॉपी।" },
        en: { name: "Father's Caste Proof / Land Record", note: "To verify caste category", tag: "Original + Copy", speech: "Number three: Father's caste certificate or land record, original and photocopy." }
      },
      {
        docKey: "marksheet",
        copies: 1,
        photoUrl: "images/marksheet-demo.png",
        tagType: "copy",
        hi: { name: "10वीं की अंकतालिका", note: "नाम और पिता के नाम के मिलान हेतु", tag: "1 फोटोकॉपी", speech: "नंबर चार: दसवीं की अंकतालिका की एक फोटोकॉपी।" },
        en: { name: "10th Marksheet", note: "To verify applicant and father's name", tag: "1 Photocopy", speech: "Number four: One photocopy of the tenth marksheet." }
      },
      {
        docKey: "photo",
        copies: 2,
        photoUrl: "images/passport-photo-demo.png",
        tagType: "photo",
        hi: { name: "पासपोर्ट साइज़ फोटो", note: "2 ताज़ा रंगीन फोटो", tag: "2 फोटो", speech: "नंबर पाँच: दो ताज़ा पासपोर्ट साइज़ रंगीन फोटो।" },
        en: { name: "Passport Size Photo", note: "2 recent color photographs", tag: "2 Photos", speech: "Number five: Two recent passport size color photographs." }
      }
    ]
  },
  {
    id: "aay-praman",
    category: "certificate",
    avgFee: 90,
    avgDays: 2,
    thumb: "images/income-form-demo.png",
    keywords: "aay income parivar ghosna notary आय प्रमाण पत्र",
    hi: {
      title: "आय प्रमाण पत्र (4-पेज घोषणा फॉर्म)",
      desc: "छात्रवृत्ति और सरकारी योजनाओं के लिए परिवार की वार्षिक आय का प्रमाण",
      fee: "अनुमानित खर्च: ~₹60 - ₹120",
      time: "अनुमानित समय: ~1 - 2 दिन (नोटरी)",
      speechIntro: "आय प्रमाण पत्र बनवाने के लिए आपको ये चार दस्तावेज़ साथ ले जाने होंगे।"
    },
    en: {
      title: "Income Certificate (Aay Praman)",
      desc: "4-page family income declaration for scholarships",
      fee: "Approx Fee: ~₹60 - ₹120",
      time: "Est. Time: ~1 - 2 days (Notary)",
      speechIntro: "For an Income Certificate, please carry these four documents."
    },
    docs: [
      {
        docKey: "income_form",
        copies: 1,
        photoUrl: "images/income-form-demo.png",
        tagType: "original",
        hi: { name: "4-पेज आय घोषणा फॉर्म", note: "2 गवाहों के हस्ताक्षर और नोटरी सत्यापन सहित", tag: "मूल फॉर्म", speech: "नंबर एक: चार पेज का मूल आय घोषणा फॉर्म, दो गवाहों के हस्ताक्षर और नोटरी के साथ।" },
        en: { name: "4-Page Income Form", note: "Signed by 2 witnesses and Notary", tag: "Original Form", speech: "Number one: Original four-page income form signed by two witnesses and a notary." }
      },
      {
        docKey: "janaadhaar",
        copies: 1,
        photoUrl: "images/jan-aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "जन आधार कार्ड", note: "सभी पारिवारिक सदस्यों के नाम सहित", tag: "1 फोटोकॉपी", speech: "नंबर दो: परिवार के जन आधार कार्ड की एक फोटोकॉपी।" },
        en: { name: "Jan Aadhaar Card", note: "With all family members listed", tag: "1 Photocopy", speech: "Number two: One photocopy of the family Jan Aadhaar card." }
      },
      {
        docKey: "aadhaar",
        copies: 1,
        photoUrl: "images/aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "पिता और आवेदक का आधार कार्ड", note: "दोनों के आधार की फोटोकॉपी", tag: "1 फोटोकॉपी", speech: "नंबर तीन: पिता और आवेदक के आधार कार्ड की एक फोटोकॉपी।" },
        en: { name: "Father and Applicant Aadhaar", note: "Photocopy of both cards", tag: "1 Photocopy", speech: "Number three: One photocopy of both father and applicant Aadhaar cards." }
      },
      {
        docKey: "photo",
        copies: 1,
        photoUrl: "images/passport-photo-demo.png",
        tagType: "photo",
        hi: { name: "मुखिया की पासपोर्ट फोटो", note: "आय फॉर्म पर चिपकाने के लिए", tag: "1 फोटो", speech: "नंबर चार: परिवार के मुखिया की एक पासपोर्ट साइज़ फोटो।" },
        en: { name: "Head of Family Photo", note: "To paste on the income form", tag: "1 Photo", speech: "Number four: One passport size photo of the head of family." }
      }
    ]
  },
  {
    id: "jan-aadhaar",
    category: "card",
    avgFee: 50,
    avgDays: 7,
    thumb: "images/jan-aadhaar-demo.png",
    keywords: "jan aadhaar update naam mobile bank जन आधार कार्ड",
    hi: {
      title: "जन आधार कार्ड अपडेट",
      desc: "नाम, मोबाइल नंबर, जाति या बैंक खाता जोड़ने के लिए",
      fee: "अनुमानित खर्च: ~₹50",
      time: "अनुमानित समय: ~3 - 10 दिन",
      speechIntro: "जन आधार कार्ड में नाम, मोबाइल या बैंक खाता अपडेट करवाने के लिए ये तीन चीज़ें साथ ले जाएं।"
    },
    en: {
      title: "Jan Aadhaar Card Update",
      desc: "Update name, mobile number or bank account",
      fee: "Approx Fee: ~₹50",
      time: "Est. Time: ~3 - 10 days",
      speechIntro: "To update your Jan Aadhaar card, please carry these three items."
    },
    docs: [
      {
        docKey: "janaadhaar",
        copies: 1,
        photoUrl: "images/jan-aadhaar-demo.png",
        tagType: "original",
        hi: { name: "पुराना जन आधार कार्ड या रसीद", note: "जन आधार संख्या के लिए", tag: "मूल / संख्या", speech: "नंबर एक: पुराना जन आधार कार्ड या उसकी रसीद।" },
        en: { name: "Existing Jan Aadhaar Card", note: "Jan Aadhaar number or receipt", tag: "Original / Number", speech: "Number one: Existing Jan Aadhaar card or receipt number." }
      },
      {
        docKey: "aadhaar",
        copies: 1,
        photoUrl: "images/aadhaar-demo.png",
        tagType: "original",
        hi: { name: "आधार कार्ड (मोबाइल लिंक)", note: "ओटीपी के लिए आधार से जुड़ा मोबाइल साथ रखें", tag: "मूल + ओटीपी", speech: "नंबर दो: आधार कार्ड और ओटीपी के लिए आधार से जुड़ा मोबाइल फोन।" },
        en: { name: "Aadhaar Card (Mobile Linked)", note: "Carry linked mobile for OTP", tag: "Original + OTP", speech: "Number two: Original Aadhaar card and linked mobile phone for OTP." }
      },
      {
        docKey: "passbook",
        copies: 1,
        photoUrl: "images/bank-passbook-demo.png",
        tagType: "copy",
        hi: { name: "बैंक पासबुक", note: "नया बैंक खाता जोड़ने के लिए", tag: "1 फोटोकॉपी", speech: "नंबर तीन: बैंक पासबुक के पहले पेज की एक फोटोकॉपी।" },
        en: { name: "Bank Passbook", note: "To link new bank account", tag: "1 Photocopy", speech: "Number three: One photocopy of the bank passbook front page." }
      }
    ]
  },
  {
    id: "pan-card",
    category: "card",
    avgFee: 120,
    avgDays: 12,
    thumb: "images/pan-card-demo.png",
    keywords: "pan card new nsdl uti bank पैन कार्ड",
    hi: {
      title: "नया पैन कार्ड (PAN Card)",
      desc: "बैंक खाते और आयकर संबंधी कार्यों के लिए नया पैन कार्ड",
      fee: "अनुमानित खर्च: ~₹107 - ₹150",
      time: "अनुमानित समय: ~10 - 15 दिन",
      speechIntro: "नया पैन कार्ड बनवाने के लिए आपको ये तीन चीज़ें साथ ले जानी होंगी।"
    },
    en: {
      title: "New PAN Card Application",
      desc: "Apply for a new Permanent Account Number card",
      fee: "Approx Fee: ~₹107 - ₹150",
      time: "Est. Time: ~10 - 15 days",
      speechIntro: "To apply for a new PAN card, please carry these three items."
    },
    docs: [
      {
        docKey: "aadhaar",
        copies: 1,
        photoUrl: "images/aadhaar-demo.png",
        tagType: "original",
        hi: { name: "आधार कार्ड (पूरी जन्म तिथि सहित)", note: "आधार पर पूरी जन्म तिथि लिखी होनी चाहिए", tag: "मूल + फोटोकॉपी", speech: "नंबर एक: मूल आधार कार्ड और उसकी फोटोकॉपी, जिसमें पूरी जन्म तिथि लिखी हो।" },
        en: { name: "Aadhaar Card (With Full DOB)", note: "Full date of birth must be printed", tag: "Original + Copy", speech: "Number one: Original Aadhaar card with full date of birth and one photocopy." }
      },
      {
        docKey: "photo",
        copies: 2,
        photoUrl: "images/passport-photo-demo.png",
        tagType: "photo",
        hi: { name: "पासपोर्ट साइज़ फोटो", note: "2 स्पष्ट रंगीन फोटो", tag: "2 फोटो", speech: "नंबर दो: दो स्पष्ट पासपोर्ट साइज़ रंगीन फोटो।" },
        en: { name: "Passport Size Photo", note: "2 clear color photographs", tag: "2 Photos", speech: "Number two: Two clear passport size color photographs." }
      },
      {
        docKey: "pan_info",
        copies: 0,
        photoUrl: "images/pan-card-demo.png",
        tagType: "original",
        hi: { name: "चालू मोबाइल नंबर और ईमेल आईडी", note: "डिजिटल ई-पैन पीडीएफ ईमेल पर प्राप्त होगी", tag: "मोबाइल + ईमेल", speech: "नंबर तीन: चालू मोबाइल नंबर और ईमेल आईडी, जिस पर डिजिटल ई-पैन आएगा।" },
        en: { name: "Active Mobile and Email ID", note: "Digital e-PAN PDF is sent to email", tag: "Mobile + Email", speech: "Number three: Active mobile number and email address to receive digital e-PAN." }
      }
    ]
  },
  {
    id: "ayushman-card",
    category: "scheme",
    avgFee: 40,
    avgDays: 2,
    thumb: "images/ayushman-card-demo.png",
    keywords: "ayushman bharat chiranjeevi health hospital ilaj आयुष्मान कार्ड",
    hi: {
      title: "आयुष्मान भारत हेल्थ कार्ड",
      desc: "अस्पताल में निःशुल्क उपचार हेतु स्वास्थ्य बीमा कार्ड",
      fee: "अनुमानित खर्च: ~₹30 - ₹50",
      time: "अनुमानित समय: ~1 - 3 दिन",
      speechIntro: "आयुष्मान हेल्थ कार्ड बनवाने के लिए आपको ये तीन दस्तावेज़ साथ ले जाने होंगे।"
    },
    en: {
      title: "Ayushman Health Card",
      desc: "Health insurance card for free hospital treatment",
      fee: "Approx Fee: ~₹30 - ₹50",
      time: "Est. Time: ~1 - 3 days",
      speechIntro: "To make your Ayushman Health Card, please carry these three documents."
    },
    docs: [
      {
        docKey: "janaadhaar",
        copies: 1,
        photoUrl: "images/jan-aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "जन आधार कार्ड", note: "परिवार के सभी सदस्यों के लिए", tag: "1 फोटोकॉपी", speech: "नंबर एक: परिवार के जन आधार कार्ड की एक फोटोकॉपी।" },
        en: { name: "Jan Aadhaar Card", note: "Required for all family members", tag: "1 Photocopy", speech: "Number one: One photocopy of the family Jan Aadhaar card." }
      },
      {
        docKey: "aadhaar",
        copies: 1,
        photoUrl: "images/aadhaar-demo.png",
        tagType: "original",
        hi: { name: "आधार कार्ड (ई-केवाईसी हेतु)", note: "बायोमेट्रिक या मोबाइल ओटीपी आवश्यक", tag: "मूल + ओटीपी", speech: "नंबर दो: मूल आधार कार्ड और मोबाइल ओटीपी ई-केवाईसी के लिए।" },
        en: { name: "Aadhaar Card (For e-KYC)", note: "Biometric or mobile OTP required", tag: "Original + OTP", speech: "Number two: Original Aadhaar card and linked mobile for OTP verification." }
      },
      {
        docKey: "ration",
        copies: 1,
        photoUrl: "images/ration-card-demo.png",
        tagType: "copy",
        hi: { name: "राशन कार्ड", note: "खाद्य सुरक्षा पात्रता की पुष्टि के लिए", tag: "1 फोटोकॉपी", speech: "नंबर तीन: राशन कार्ड की एक फोटोकॉपी।" },
        en: { name: "Ration Card", note: "For NFSA eligibility verification", tag: "1 Photocopy", speech: "Number three: One photocopy of your ration card." }
      }
    ]
  },
  {
    id: "scholarship-form",
    category: "scheme",
    avgFee: 90,
    avgDays: 1,
    thumb: "images/bonafide-fee-demo.png",
    keywords: "scholarship chhatravritti college samaj kalyan sje छात्रवृत्ति",
    hi: {
      title: "समाज कल्याण छात्रवृत्ति आवेदन",
      desc: "महाविद्यालय विद्यार्थियों की उत्तर मैट्रिक छात्रवृत्ति हेतु",
      fee: "अनुमानित खर्च: ~₹70 - ₹120",
      time: "अनुमानित समय: ~1 दिन (ऑनलाइन आवेदन)",
      speechIntro: "समाज कल्याण छात्रवृत्ति फॉर्म भरने के लिए विद्यार्थी को ये चार दस्तावेज़ तैयार रखने हैं।"
    },
    en: {
      title: "College Scholarship Form (SJE)",
      desc: "Post-matric scholarship application for students",
      fee: "Approx Fee: ~₹70 - ₹120",
      time: "Est. Time: ~1 day (Online Apply)",
      speechIntro: "To fill out the College Scholarship form, students must keep these four documents ready."
    },
    docs: [
      {
        docKey: "janaadhaar",
        copies: 1,
        photoUrl: "images/jan-aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "अपडेटेड जन आधार कार्ड", note: "विद्यार्थी की जाति, आय और बैंक खाता जुड़ा हो", tag: "1 फोटोकॉपी", speech: "नंबर एक: अपडेटेड जन आधार कार्ड की एक फोटोकॉपी, जिसमें जाति, आय और बैंक खाता जुड़ा हो।" },
        en: { name: "Updated Jan Aadhaar Card", note: "Caste, income and bank must be linked", tag: "1 Photocopy", speech: "Number one: Updated Jan Aadhaar photocopy with caste, income, and bank linked." }
      },
      {
        docKey: "bonafide",
        copies: 1,
        photoUrl: "images/bonafide-fee-demo.png",
        tagType: "original",
        hi: { name: "कॉलेज फीस रसीद व बोनाफाइड", note: "महाविद्यालय के हस्ताक्षर और मोहर सहित", tag: "मूल प्रति", speech: "नंबर दो: कॉलेज की मूल फीस रसीद और बोनाफाइड प्रमाण पत्र, प्राचार्य के हस्ताक्षर और मोहर के साथ।" },
        en: { name: "College Fee Receipt & Bonafide", note: "Signed and stamped by college", tag: "Original", speech: "Number two: Original college fee receipt and bonafide certificate signed and stamped by the college." }
      },
      {
        docKey: "marksheet",
        copies: 1,
        photoUrl: "images/marksheet-demo.png",
        tagType: "copy",
        hi: { name: "10वीं, 12वीं व पिछली कक्षा की अंकतालिका", note: "सभी उत्तीर्ण परीक्षाओं की अंकतालिका की प्रति", tag: "1 फोटोकॉपी", speech: "नंबर तीन: दसवीं, बारहवीं और पिछली उत्तीर्ण कक्षा की अंकतालिका की फोटोकॉपी।" },
        en: { name: "10th, 12th and Last Marksheet", note: "Copies of all passed marksheets", tag: "1 Photocopy", speech: "Number three: Photocopies of tenth, twelfth, and last passed exam marksheets." }
      },
      {
        docKey: "passbook",
        copies: 1,
        photoUrl: "images/bank-passbook-demo.png",
        tagType: "copy",
        hi: { name: "विद्यार्थी की बैंक पासबुक", note: "खाता आधार से एनपीसीआई (NPCI) लिंक होना चाहिए", tag: "1 फोटोकॉपी", speech: "नंबर चार: विद्यार्थी की बैंक पासबुक की फोटोकॉपी, जिसमें खाता आधार से लिंक हो।" },
        en: { name: "Student Bank Passbook", note: "Account must be NPCI/Aadhaar seeded", tag: "1 Photocopy", speech: "Number four: Student bank passbook photocopy with Aadhaar seeding active." }
      }
    ]
  },
  {
    id: "ration-card",
    category: "card",
    avgFee: 70,
    avgDays: 10,
    thumb: "images/ration-card-demo.png",
    keywords: "ration card naam jodna naya parivar राशन कार्ड",
    hi: {
      title: "राशन कार्ड (नया बनवाना / नाम जोड़ना)",
      desc: "नया राशन कार्ड बनवाने या परिवार के नए सदस्य का नाम जोड़ने हेतु",
      fee: "अनुमानित खर्च: ~₹50 - ₹100",
      time: "अनुमानित समय: ~7 - 15 दिन",
      speechIntro: "राशन कार्ड में नाम जोड़ने या नया बनवाने के लिए आपको ये चार दस्तावेज़ साथ ले जाने होंगे।"
    },
    en: {
      title: "Ration Card (New / Add Member)",
      desc: "Apply for new ration card or add family member",
      fee: "Approx Fee: ~₹50 - ₹100",
      time: "Est. Time: ~7 - 15 days",
      speechIntro: "For a new Ration Card or adding a family member, please carry these four documents."
    },
    docs: [
      {
        docKey: "ration",
        copies: 1,
        photoUrl: "images/ration-card-demo.png",
        tagType: "original",
        hi: { name: "पुराना राशन कार्ड", note: "नाम जोड़ने या संशोधित करने के लिए", tag: "मूल प्रति", speech: "नंबर एक: पुराना मूल राशन कार्ड।" },
        en: { name: "Existing Ration Card", note: "Required for adding/removing names", tag: "Original", speech: "Number one: Existing original ration card." }
      },
      {
        docKey: "aadhaar",
        copies: 1,
        photoUrl: "images/aadhaar-demo.png",
        tagType: "copy",
        hi: { name: "सभी सदस्यों के आधार कार्ड", note: "नए सदस्य का आधार कार्ड भी साथ लाएं", tag: "1 फोटोकॉपी", speech: "नंबर दो: परिवार के सभी सदस्यों के आधार कार्ड की एक फोटोकॉपी।" },
        en: { name: "Aadhaar of All Members", note: "Include new member's Aadhaar copy", tag: "1 Photocopy", speech: "Number two: One photocopy of Aadhaar cards for all family members." }
      },
      {
        docKey: "birth_marriage",
        copies: 1,
        photoUrl: "images/income-form-demo.png",
        tagType: "copy",
        hi: { name: "जन्म या विवाह प्रमाण पत्र", note: "बच्चे के लिए जन्म व नववधू के लिए विवाह प्रमाण पत्र", tag: "1 फोटोकॉपी", speech: "नंबर तीन: बच्चे के लिए जन्म प्रमाण पत्र या नववधू के लिए विवाह प्रमाण पत्र की फोटोकॉपी।" },
        en: { name: "Birth / Marriage Certificate", note: "Birth cert for child, marriage for spouse", tag: "1 Photocopy", speech: "Number three: Birth certificate for a child or marriage certificate for a spouse." }
      },
      {
        docKey: "photo",
        copies: 2,
        photoUrl: "images/passport-photo-demo.png",
        tagType: "photo",
        hi: { name: "मुखिया की पासपोर्ट फोटो", note: "महिला मुखिया की 2 ताज़ा फोटो", tag: "2 फोटो", speech: "नंबर चार: महिला मुखिया की दो पासपोर्ट साइज़ फोटो।" },
        en: { name: "Head of Family Photo", note: "2 photos of female head of household", tag: "2 Photos", speech: "Number four: Two passport size photos of the female head of household." }
      }
    ]
  }
];

function getAllServices() {
  let custom = [];
  try {
    const raw = localStorage.getItem("kagaz_custom_services");
    if (raw) custom = JSON.parse(raw);
  } catch (e) {}
  return [...DEFAULT_SERVICES_DATA, ...custom];
}

const SERVICES_DATA = getAllServices();
