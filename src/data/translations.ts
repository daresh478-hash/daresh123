import {
  AgeGroup,
  DocumentId,
  IncomeBand,
  Language,
  Occupation,
  RegionType,
  SchemeCategory,
} from '../types/jansahay';

export interface LanguageMeta {
  code: Language;
  nativeName: string;
  englishName: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi' },
  { code: 'en', nativeName: 'English', englishName: 'English' },
];

export interface TranslationBundle {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    eligibility: string;
    documents: string;
    status: string;
  };
  topBar: {
    listen: string;
    stopListening: string;
    changeLanguage: string;
    back: string;
    chooseLanguageTitle: string;
    chooseLanguageSubtitle: string;
    close: string;
  };
  home: {
    languageSectionTitle: string;
    textSizeLabel: string;
    textStandard: string;
    textLarge: string;
    heroTitle: string;
    heroSubtitle: string;
    primaryCta: string;
    trackTitle: string;
    trackActiveSummary: (activeCount: number, attentionCount: number) => string;
    trackActionLabel: string;
    categoriesTitle: string;
    categories: Record<Exclude<SchemeCategory, 'all'>, { title: string; desc: string }>;
    speakSummary: string;
  };
  eligibility: {
    screenTitle: string;
    stepLabel: (step: number, total: number) => string;
    backBtn: string;
    nextBtn: string;
    seeSchemesBtn: string;
    selectPrompt: string;
    questions: {
      ageGroup: {
        title: string;
        helper: string;
        options: Record<AgeGroup, { label: string; desc: string }>;
      };
      occupation: {
        title: string;
        helper: string;
        options: Record<Occupation, { label: string; desc: string }>;
      };
      incomeBand: {
        title: string;
        helper: string;
        options: Record<IncomeBand, { label: string; desc: string }>;
      };
      region: {
        title: string;
        helper: string;
        options: Record<RegionType, { label: string; desc: string }>;
      };
    };
    resultsTitle: string;
    resultsSubtitle: (count: number) => string;
    editAnswersBtn: string;
    filterTabs: Record<SchemeCategory, string>;
    whyQualifyLabel: string;
    applyNowBtn: string;
    noSchemesInCategory: string;
    reasons: Record<string, string>;
    speakStepPrefix: string;
    speakResultsSummary: (count: number) => string;
  };
  documents: {
    screenTitle: string;
    selectedSchemeLabel: string;
    switchSchemeLabel: string;
    progressLabel: (done: number, total: number) => string;
    allReadyBanner: string;
    statusLabels: {
      pending: string;
      uploaded: string;
      action_required: string;
    };
    tapToUpload: string;
    tapToReplace: string;
    removeBtn: string;
    submitBtn: string;
    submitDisabledHint: string;
    confirmTitle: string;
    confirmText: (schemeName: string, docCount: number) => string;
    confirmSubmitBtn: string;
    cancelBtn: string;
    sheetTitle: string;
    sheetSubtitle: string;
    takePhotoBtn: string;
    takePhotoDesc: string;
    chooseFileBtn: string;
    chooseFileDesc: string;
    useSampleBtn: string;
    useSampleDesc: string;
    docDefs: Record<DocumentId, { name: string; hint: string }>;
    speakSummary: (schemeName: string, done: number, total: number) => string;
  };
  status: {
    screenTitle: string;
    subtitle: string;
    refLabel: string;
    submittedOnLabel: string;
    overallLabels: {
      in_review: string;
      action_required: string;
      submitted: string;
      approved: string;
    };
    justSubmittedBanner: string;
    reuploadSuccessBanner: string;
    attentionTitle: string;
    attentionDesc: (docName: string) => string;
    reuploadBtn: string;
    timelineTitle: string;
    milestones: {
      submitted: { title: string; desc: string };
      doc_check: { title: string; descOk: string; descAttention: string };
      officer_review: { title: string; desc: string };
      disbursal: { title: string; desc: string };
    };
    pendingDate: string;
    helplineBtn: string;
    receiptBtn: string;
    receiptDownloadedMsg: string;
    helplineModalTitle: string;
    helplineNumber: string;
    helplineHours: string;
    helplineTip: string;
    allApplicationsTitle: string;
    speakSummary: (schemeName: string, statusText: string) => string;
  };
  schemes: Record<
    string,
    {
      name: string;
      shortDesc: string;
      categoryLabel: string;
    }
  >;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    appName: 'JanSahay',
    tagline: 'Government schemes in your language',
    nav: {
      home: 'Home',
      eligibility: 'Check',
      documents: 'Documents',
      status: 'Status',
    },
    topBar: {
      listen: 'Listen',
      stopListening: 'Stop',
      changeLanguage: 'Language',
      back: 'Back',
      chooseLanguageTitle: 'Choose Your Language',
      chooseLanguageSubtitle: 'All text and audio will switch immediately. Your progress stays saved.',
      close: 'Close',
    },
    home: {
      languageSectionTitle: 'Select your preferred language',
      textSizeLabel: 'Text size',
      textStandard: 'A Normal',
      textLarge: 'A+ Large',
      heroTitle: 'Find government schemes made for you',
      heroSubtitle: 'Answer 4 simple questions in your language. No long forms or English jargon.',
      primaryCta: 'Check My Eligibility',
      trackTitle: 'Your Applications',
      trackActiveSummary: (active, attention) =>
        attention > 0
          ? `${active} active · ${attention} needs attention`
          : `${active} active applications`,
      trackActionLabel: 'View Status',
      categoriesTitle: 'Browse by need',
      categories: {
        pension: { title: 'Senior Pension', desc: 'Monthly support for age 60+' },
        health: { title: 'Health Cover', desc: 'Free hospital treatment up to ₹5L' },
        farming: { title: 'Farmer Support', desc: 'Direct bank aid for crops' },
        housing: { title: 'Housing & Cooking Gas', desc: 'Home grants & free LPG connection' },
      },
      speakSummary:
        'Welcome to JanSahay. Tap Check My Eligibility to answer four simple questions and find government schemes for you, or tap View Status to track your applications.',
    },
    eligibility: {
      screenTitle: 'Eligibility Check',
      stepLabel: (step, total) => `Step ${step} of ${total}`,
      backBtn: 'Back',
      nextBtn: 'Next',
      seeSchemesBtn: 'Show My Schemes',
      selectPrompt: 'Please tap one option below to continue.',
      questions: {
        ageGroup: {
          title: '1. What is your age group?',
          helper: 'This helps find senior pensions and age-based benefits.',
          options: {
            '18_39': { label: '18 to 39 years', desc: 'Young adult or parent' },
            '40_59': { label: '40 to 59 years', desc: 'Working age adult' },
            '60_plus': { label: '60 years or older', desc: 'Senior citizen' },
          },
        },
        occupation: {
          title: '2. What is your main work?',
          helper: 'Choose the closest description of your daily livelihood.',
          options: {
            farmer: { label: 'Farmer / Farm Worker', desc: 'Cultivates own or leased land' },
            worker: { label: 'Daily Wage / Artisan', desc: 'Construction, shop, or manual work' },
            homemaker: { label: 'Homemaker / Caregiver', desc: 'Manages household & family' },
            retired: { label: 'Retired / Senior Citizen', desc: 'Not in regular paid work' },
          },
        },
        incomeBand: {
          title: '3. Total yearly family income?',
          helper: 'Approximate combined income of your household.',
          options: {
            under_1l: { label: 'Below ₹1,00,000', desc: 'Under ₹8,500 per month' },
            '1l_2_5l': { label: '₹1,00,000 – ₹2,50,000', desc: '₹8,500 to ₹20,000 per month' },
            '2_5l_5l': { label: '₹2,50,000 – ₹5,00,000', desc: 'Middle-income household' },
            above_5l: { label: 'Above ₹5,00,000', desc: 'Higher income bracket' },
          },
        },
        region: {
          title: '4. Where do you live?',
          helper: 'Some housing and farming benefits depend on your area.',
          options: {
            rural: { label: 'Village / Gram Panchayat', desc: 'Rural area' },
            urban: { label: 'Town or City', desc: 'Municipal area' },
            tribal_hill: { label: 'Hill or Tribal Region', desc: 'Special development area' },
          },
        },
      },
      resultsTitle: 'Schemes You Qualify For',
      resultsSubtitle: (count) => `${count} matching schemes found based on your answers`,
      editAnswersBtn: 'Edit Answers',
      filterTabs: {
        all: 'All',
        farming: 'Farming',
        health: 'Health',
        pension: 'Pension',
        housing: 'Housing',
      },
      whyQualifyLabel: 'Why you qualify:',
      applyNowBtn: 'Apply Now',
      noSchemesInCategory: 'No matched schemes in this category. Tap All to view every eligible scheme.',
      reasons: {
        reason_farmer: 'Matches your occupation as a farmer',
        reason_rural: 'Available in your rural or hill region',
        reason_income_eligible: 'Fits within the annual income limit',
        reason_low_income: 'Household income is within priority limit',
        reason_senior_health: 'Priority health coverage for senior citizens',
        reason_worker: 'Covers unorganized & agricultural workers',
        reason_age_60: 'Eligible for age 60+ senior citizen pension',
        reason_retired: 'Supports retired seniors without regular pension',
        reason_homemaker: 'Priority LPG support for household caregivers',
        reason_rural_housing: 'Rural housing grant for your area',
        reason_general_health: 'Open for family health security verification',
      },
      speakStepPrefix: 'Question',
      speakResultsSummary: (count) =>
        `We found ${count} government schemes you qualify for. Tap Apply Now on any scheme to upload your documents.`,
    },
    documents: {
      screenTitle: 'Document Checklist',
      selectedSchemeLabel: 'Applying for',
      switchSchemeLabel: 'Change scheme',
      progressLabel: (done, total) => `${done} of ${total} documents uploaded`,
      allReadyBanner: 'All required documents are attached. You can submit your application now.',
      statusLabels: {
        pending: 'Pending',
        uploaded: 'Uploaded',
        action_required: 'Needs Attention',
      },
      tapToUpload: 'Tap to upload photo or PDF',
      tapToReplace: 'Replace',
      removeBtn: 'Remove',
      submitBtn: 'Review & Submit Application',
      submitDisabledHint: 'Upload all required documents above to enable submission.',
      confirmTitle: 'Ready to Submit?',
      confirmText: (schemeName, docCount) =>
        `You are submitting ${docCount} verified documents for ${schemeName}. You can track progress immediately after.`,
      confirmSubmitBtn: 'Confirm & Submit',
      cancelBtn: 'Go Back',
      sheetTitle: 'Add Document',
      sheetSubtitle: 'Make sure all four corners and numbers are clearly visible.',
      takePhotoBtn: 'Take Photo (Camera)',
      takePhotoDesc: 'Simulate instant phone camera capture',
      chooseFileBtn: 'Choose File from Phone',
      chooseFileDesc: 'Select an image or PDF from your device',
      useSampleBtn: 'Use Sample ID (Demo)',
      useSampleDesc: 'Attach a clear sample document for quick testing',
      docDefs: {
        aadhaar: {
          name: 'Aadhaar Card',
          hint: 'Clear photo of front showing 12-digit number',
        },
        bank_passbook: {
          name: 'Bank Passbook (1st Page)',
          hint: 'Must show account number and IFSC code clearly',
        },
        income_cert: {
          name: 'Income / BPL Certificate',
          hint: 'Issued by Tehsil or local Gram Panchayat',
        },
        land_record: {
          name: 'Land Ownership Record',
          hint: 'Khata / 7-12 extract or patta document',
        },
        ration_card: {
          name: 'Ration Card',
          hint: 'Family member page showing applicant name',
        },
        age_proof: {
          name: 'Age Proof (Voter ID / Birth)',
          hint: 'Any government ID showing year of birth',
        },
      },
      speakSummary: (schemeName, done, total) =>
        `Document checklist for ${schemeName}. ${done} of ${total} required documents uploaded. Tap any pending document to attach a photo or file.`,
    },
    status: {
      screenTitle: 'Application Status',
      subtitle: 'Track every step and fix issues quickly',
      refLabel: 'Reference ID',
      submittedOnLabel: 'Submitted',
      overallLabels: {
        in_review: 'In Officer Review',
        action_required: 'Needs Attention',
        submitted: 'Submitted',
        approved: 'Approved',
      },
      justSubmittedBanner: 'Application submitted! Save your Reference ID below to track updates.',
      reuploadSuccessBanner: 'Document re-uploaded! Your application is back under verification.',
      attentionTitle: 'Action needed to continue',
      attentionDesc: (docName) =>
        `Your ${docName} photo was too blurry to read the account number. Please upload a clearer photo.`,
      reuploadBtn: 'Re-upload Document Now',
      timelineTitle: 'Progress Timeline',
      milestones: {
        submitted: {
          title: 'Application Received',
          desc: 'Form and documents logged in the JanSahay portal',
        },
        doc_check: {
          title: 'Document Verification',
          descOk: 'All attached IDs and certificates verified cleanly',
          descAttention: 'Waiting for clearer Bank Passbook image',
        },
        officer_review: {
          title: 'Block Officer Review',
          desc: 'Local welfare officer confirms eligibility details',
        },
        disbursal: {
          title: 'Direct Bank Transfer',
          desc: 'Benefit amount sent directly to your linked bank account',
        },
      },
      pendingDate: 'Expected in 5–7 days',
      helplineBtn: 'Helpline (1800-11-0001)',
      receiptBtn: 'Download Receipt',
      receiptDownloadedMsg: 'Summary receipt saved to your device.',
      helplineModalTitle: 'Toll-Free Citizen Helpline',
      helplineNumber: '1800-11-0001',
      helplineHours: 'Available 7 days · 8:00 AM to 8:00 PM in Hindi, Tamil, Bengali, Marathi & English',
      helplineTip: 'Keep your Reference ID ready when speaking with an operator.',
      allApplicationsTitle: 'Your Tracked Applications',
      speakSummary: (schemeName, statusText) =>
        `Viewing status for ${schemeName}. Current status is ${statusText}.`,
    },
    schemes: {
      pm_kisan: {
        name: 'PM-KISAN Samman Nidhi',
        shortDesc: '₹6,000 yearly income support deposited in 3 equal installments.',
        categoryLabel: 'Farming',
      },
      ayushman_bharat: {
        name: 'Ayushman Bharat (PM-JAY)',
        shortDesc: 'Cashless hospital treatment cover up to ₹5,00,000 per family every year.',
        categoryLabel: 'Health',
      },
      ignoaps_pension: {
        name: 'Indira Gandhi Old Age Pension',
        shortDesc: 'Monthly pension support directly to bank accounts of seniors 60+.',
        categoryLabel: 'Pension',
      },
      ujjwala_yojana: {
        name: 'PM Ujjwala Yojana',
        shortDesc: 'Deposit-free LPG gas connection with first refill support.',
        categoryLabel: 'Housing & Gas',
      },
      pm_awas: {
        name: 'PM Awas Yojana (Gramin)',
        shortDesc: 'Financial grant up to ₹1,20,000 to build a permanent pucca house.',
        categoryLabel: 'Housing',
      },
    },
  },

  hi: {
    appName: 'जनसहाय',
    tagline: 'सरकारी योजनाएं आपकी भाषा में',
    nav: {
      home: 'होम',
      eligibility: 'पात्रता',
      documents: 'दस्तावेज़',
      status: 'स्थिति',
    },
    topBar: {
      listen: 'सुनें',
      stopListening: 'रोकें',
      changeLanguage: 'भाषा',
      back: 'वापस',
      chooseLanguageTitle: 'अपनी भाषा चुनें',
      chooseLanguageSubtitle: 'सभी पाठ और आवाज़ तुरंत बदल जाएंगे। आपकी जानकारी सुरक्षित रहेगी।',
      close: 'बंद करें',
    },
    home: {
      languageSectionTitle: 'अपनी पसंदीदा भाषा चुनें',
      textSizeLabel: 'अक्षर आकार',
      textStandard: 'A सामान्य',
      textLarge: 'A+ बड़ा',
      heroTitle: 'अपने लिए सही सरकारी योजना खोजें',
      heroSubtitle: 'अपनी भाषा में 4 आसान सवालों के जवाब दें। कोई लंबा फॉर्म या कठिन अंग्रेज़ी नहीं।',
      primaryCta: 'मेरी पात्रता जांचें',
      trackTitle: 'आपके आवेदन',
      trackActiveSummary: (active, attention) =>
        attention > 0
          ? `${active} सक्रिय · ${attention} पर ध्यान ज़रूरी`
          : `${active} सक्रिय आवेदन`,
      trackActionLabel: 'स्थिति देखें',
      categoriesTitle: 'ज़रूरत के अनुसार चुनें',
      categories: {
        pension: { title: 'वृद्धावस्था पेंशन', desc: '60+ वर्ष के लिए मासिक सहायता' },
        health: { title: 'स्वास्थ्य बीमा', desc: '₹5 लाख तक मुफ़्त अस्पताल इलाज' },
        farming: { title: 'किसान सहायता', desc: 'फसल के लिए सीधे बैंक में राशि' },
        housing: { title: 'आवास और गैस', desc: 'पक्का घर और मुफ़्त गैस कनेक्शन' },
      },
      speakSummary:
        'जनसहाय में आपका स्वागत है। अपनी पात्रता जांचने के लिए मुख्य बटन दबाएं, या अपने आवेदन की स्थिति देखें।',
    },
    eligibility: {
      screenTitle: 'पात्रता जांच',
      stepLabel: (step, total) => `चरण ${step} / ${total}`,
      backBtn: 'पीछे',
      nextBtn: 'आगे बढ़ें',
      seeSchemesBtn: 'मेरी योजनाएं देखें',
      selectPrompt: 'आगे बढ़ने के लिए नीचे से एक विकल्प चुनें।',
      questions: {
        ageGroup: {
          title: '1. आपकी उम्र क्या है?',
          helper: 'इससे वरिष्ठ नागरिक पेंशन और उम्र-आधारित योजनाएं खोजने में मदद मिलती है।',
          options: {
            '18_39': { label: '18 से 39 वर्ष', desc: 'युवा या माता-पिता' },
            '40_59': { label: '40 से 59 वर्ष', desc: 'कामकाजी उम्र' },
            '60_plus': { label: '60 वर्ष या अधिक', desc: 'वरिष्ठ नागरिक' },
          },
        },
        occupation: {
          title: '2. आपका मुख्य काम क्या है?',
          helper: 'अपनी रोज़ी-रोटी से मिलता जुलता विकल्प चुनें।',
          options: {
            farmer: { label: 'किसान / कृषि श्रमिक', desc: 'अपनी या बंटाई की खेती' },
            worker: { label: 'दिहाड़ी मज़दूर / कारीगर', desc: 'निर्माण, दुकान या अन्य श्रम कार्य' },
            homemaker: { label: 'गृहिणी / परिवार की देखभाल', desc: 'घर और परिवार का प्रबंधन' },
            retired: { label: 'सेवानिवृत्त / वरिष्ठ नागरिक', desc: 'नियमित वेतन वाला काम नहीं' },
          },
        },
        incomeBand: {
          title: '3. परिवार की सालाना आय कितनी है?',
          helper: 'पूरे परिवार की अनुमानित कुल सालाना आय।',
          options: {
            under_1l: { label: '₹1,00,000 से कम', desc: '₹8,500 प्रति माह से कम' },
            '1l_2_5l': { label: '₹1,00,000 – ₹2,50,000', desc: '₹8,500 से ₹20,000 प्रति माह' },
            '2_5l_5l': { label: '₹2,50,000 – ₹5,00,000', desc: 'मध्यम आय परिवार' },
            above_5l: { label: '₹5,00,000 से अधिक', desc: 'उच्च आय वर्ग' },
          },
        },
        region: {
          title: '4. आप कहां रहते हैं?',
          helper: 'कुछ आवास और कृषि योजनाएं आपके क्षेत्र पर निर्भर करती हैं।',
          options: {
            rural: { label: 'गांव / ग्राम पंचायत', desc: 'ग्रामीण क्षेत्र' },
            urban: { label: 'कस्बा या शहर', desc: 'शहरी नगर पालिका क्षेत्र' },
            tribal_hill: { label: 'पहाड़ी या आदिवासी क्षेत्र', desc: 'विशेष विकास क्षेत्र' },
          },
        },
      },
      resultsTitle: 'आपके लिए उपयुक्त योजनाएं',
      resultsSubtitle: (count) => `आपके जवाबों के आधार पर ${count} योजनाएं मिलीं`,
      editAnswersBtn: 'जवाब बदलें',
      filterTabs: {
        all: 'सभी',
        farming: 'खेती',
        health: 'स्वास्थ्य',
        pension: 'पेंशन',
        housing: 'आवास',
      },
      whyQualifyLabel: 'आप क्यों पात्र हैं:',
      applyNowBtn: 'आवेदन करें',
      noSchemesInCategory: 'इस श्रेणी में कोई योजना नहीं है। सभी योजनाएं देखने के लिए "सभी" चुनें।',
      reasons: {
        reason_farmer: 'किसान के रूप में आपके काम से मेल खाती है',
        reason_rural: 'आपके ग्रामीण या पहाड़ी क्षेत्र में उपलब्ध',
        reason_income_eligible: 'वार्षिक आय सीमा के भीतर है',
        reason_low_income: 'परिवार की आय प्राथमिकता सीमा में है',
        reason_senior_health: 'वरिष्ठ नागरिकों के लिए प्राथमिकता स्वास्थ्य सुरक्षा',
        reason_worker: 'असंगठित और कृषि श्रमिकों के लिए उपयोगी',
        reason_age_60: '60+ वर्ष की वरिष्ठ नागरिक पेंशन के लिए पात्र',
        reason_retired: 'बिना नियमित पेंशन वाले वरिष्ठ नागरिकों के लिए',
        reason_homemaker: 'घरेलू देखभाल करने वालों के लिए प्राथमिकता गैस सहायता',
        reason_rural_housing: 'आपके क्षेत्र के लिए ग्रामीण आवास अनुदान',
        reason_general_health: 'परिवार स्वास्थ्य सुरक्षा जांच के लिए खुला',
      },
      speakStepPrefix: 'सवाल',
      speakResultsSummary: (count) =>
        `आपके लिए ${count} सरकारी योजनाएं मिली हैं। दस्तावेज़ अपलोड करने के लिए किसी भी योजना पर आवेदन करें दबाएं।`,
    },
    documents: {
      screenTitle: 'दस्तावेज़ सूची',
      selectedSchemeLabel: 'चयनित योजना',
      switchSchemeLabel: 'योजना बदलें',
      progressLabel: (done, total) => `${total} में से ${done} दस्तावेज़ अपलोड हुए`,
      allReadyBanner: 'सभी ज़रूरी दस्तावेज़ जुड़ चुके हैं। अब आप आवेदन जमा कर सकते हैं।',
      statusLabels: {
        pending: 'बाकी है',
        uploaded: 'अपलोड हो गया',
        action_required: 'ध्यान ज़रूरी',
      },
      tapToUpload: 'फ़ोटो या PDF अपलोड करने के लिए दबाएं',
      tapToReplace: 'बदलें',
      removeBtn: 'हटाएं',
      submitBtn: 'समीक्षा करें और जमा करें',
      submitDisabledHint: 'आवेदन जमा करने के लिए ऊपर दिए गए सभी दस्तावेज़ अपलोड करें।',
      confirmTitle: 'आवेदन जमा करने के लिए तैयार?',
      confirmText: (schemeName, docCount) =>
        `आप ${schemeName} के लिए ${docCount} सत्यापित दस्तावेज़ जमा कर रहे हैं। इसके तुरंत बाद स्थिति देख सकते हैं।`,
      confirmSubmitBtn: 'पक्का करें और जमा करें',
      cancelBtn: 'वापस जाएं',
      sheetTitle: 'दस्तावेज़ जोड़ें',
      sheetSubtitle: 'ध्यान रखें कि चारों कोने और नंबर साफ दिखाई दें।',
      takePhotoBtn: 'कैमरे से फ़ोटो लें',
      takePhotoDesc: 'फ़ोन कैमरे से तुरंत फ़ोटो खींचने का अनुभव',
      chooseFileBtn: 'फ़ोन से फ़ाइल चुनें',
      chooseFileDesc: 'अपने फ़ोन से फ़ोटो या PDF चुनें',
      useSampleBtn: 'नमूना दस्तावेज़ उपयोग करें (डेमो)',
      useSampleDesc: 'जल्दी जांच के लिए साफ नमूना आईडी लगाएं',
      docDefs: {
        aadhaar: {
          name: 'आधार कार्ड',
          hint: 'सामने का साफ फ़ोटो जिसमें 12 अंकों का नंबर दिखे',
        },
        bank_passbook: {
          name: 'बैंक पासबुक (पहला पन्ना)',
          hint: 'खाता संख्या और IFSC कोड साफ दिखना चाहिए',
        },
        income_cert: {
          name: 'आय / बीपीएल प्रमाण पत्र',
          hint: 'तहसील या ग्राम पंचायत द्वारा जारी',
        },
        land_record: {
          name: 'भूमि स्वामित्व रिकॉर्ड (खतौनी)',
          hint: 'खसरा / खतौनी या पट्टा दस्तावेज़',
        },
        ration_card: {
          name: 'राशन कार्ड',
          hint: 'परिवार के सदस्यों वाला पन्ना जिसमें नाम हो',
        },
        age_proof: {
          name: 'उम्र प्रमाण (मतदाता कार्ड / जन्म)',
          hint: 'कोई भी सरकारी पहचान पत्र जिसमें जन्म वर्ष हो',
        },
      },
      speakSummary: (schemeName, done, total) =>
        `${schemeName} के लिए दस्तावेज़ सूची। ${total} में से ${done} दस्तावेज़ अपलोड हो चुके हैं।`,
    },
    status: {
      screenTitle: 'आवेदन की स्थिति',
      subtitle: 'हर चरण की जानकारी देखें और समस्या तुरंत ठीक करें',
      refLabel: 'संदर्भ संख्या',
      submittedOnLabel: 'जमा तिथि',
      overallLabels: {
        in_review: 'अधिकारी समीक्षा में',
        action_required: 'सुधार ज़रूरी',
        submitted: 'जमा हो गया',
        approved: 'स्वीकृत',
      },
      justSubmittedBanner: 'आवेदन सफलतापूर्वक जमा हो गया! नीचे दी गई संदर्भ संख्या संभाल कर रखें।',
      reuploadSuccessBanner: 'दस्तावेज़ दोबारा अपलोड हो गया! आपका आवेदन फिर से जांच में है।',
      attentionTitle: 'आगे बढ़ने के लिए सुधार ज़रूरी है',
      attentionDesc: (docName) =>
        `आपके ${docName} की फ़ोटो धुंधली होने के कारण खाता नंबर नहीं दिख रहा। कृपया साफ फ़ोटो अपलोड करें।`,
      reuploadBtn: 'अभी दोबारा अपलोड करें',
      timelineTitle: 'प्रगति समयरेखा',
      milestones: {
        submitted: {
          title: 'आवेदन प्राप्त हुआ',
          desc: 'फॉर्म और दस्तावेज़ जनसहाय पोर्टल पर दर्ज हुए',
        },
        doc_check: {
          title: 'दस्तावेज़ सत्यापन',
          descOk: 'सभी संलग्न पहचान पत्र और प्रमाण पत्र सही पाए गए',
          descAttention: 'बैंक पासबुक की साफ फ़ोटो की प्रतीक्षा है',
        },
        officer_review: {
          title: 'ब्लॉक अधिकारी समीक्षा',
          desc: 'स्थानीय कल्याण अधिकारी पात्रता की पुष्टि करते हैं',
        },
        disbursal: {
          title: 'सीधे बैंक खाते में भुगतान',
          desc: 'सहायता राशि सीधे आपके बैंक खाते में भेजी जाती है',
        },
      },
      pendingDate: '5–7 दिनों में संभावित',
      helplineBtn: 'हेल्पलाइन (1800-11-0001)',
      receiptBtn: 'रसीद डाउनलोड करें',
      receiptDownloadedMsg: 'आवेदन रसीद आपके फ़ोन में सहेजी गई।',
      helplineModalTitle: 'निःशुल्क नागरिक हेल्पलाइन',
      helplineNumber: '1800-11-0001',
      helplineHours: 'सप्ताह के 7 दिन · सुबह 8 से रात 8 बजे तक हिन्दी, तमिल, बंगाली, मराठी व अंग्रेज़ी में',
      helplineTip: 'कॉल करते समय अपनी संदर्भ संख्या पास रखें।',
      allApplicationsTitle: 'आपके सभी आवेदन',
      speakSummary: (schemeName, statusText) =>
        `${schemeName} की स्थिति: ${statusText}।`,
    },
    schemes: {
      pm_kisan: {
        name: 'पीएम-किसान सम्मान निधि',
        shortDesc: 'हर साल ₹6,000 की सहायता 3 किस्तों में सीधे बैंक खाते में।',
        categoryLabel: 'खेती',
      },
      ayushman_bharat: {
        name: 'आयुष्मान भारत (PM-JAY)',
        shortDesc: 'प्रति परिवार प्रति वर्ष ₹5,00,000 तक मुफ़्त अस्पताल इलाज।',
        categoryLabel: 'स्वास्थ्य',
      },
      ignoaps_pension: {
        name: 'इंदिरा गांधी वृद्धावस्था पेंशन',
        shortDesc: '60+ वरिष्ठ नागरिकों के बैंक खाते में हर महीने सीधी पेंशन।',
        categoryLabel: 'पेंशन',
      },
      ujjwala_yojana: {
        name: 'पीएम उज्ज्वला योजना',
        shortDesc: 'बिना जमा राशि के मुफ़्त रसोई गैस कनेक्शन और पहला सिलेंडर।',
        categoryLabel: 'आवास और गैस',
      },
      pm_awas: {
        name: 'पीएम आवास योजना (ग्रामीण)',
        shortDesc: 'पक्का घर बनाने के लिए ₹1,20,000 तक की आर्थिक सहायता।',
        categoryLabel: 'आवास',
      },
    },
  },

  ta: {
    appName: 'ஜன்சஹாய்',
    tagline: 'அரசு திட்டங்கள் உங்கள் மொழியில்',
    nav: {
      home: 'முகப்பு',
      eligibility: 'தகுதி',
      documents: 'ஆவணங்கள்',
      status: 'நிலை',
    },
    topBar: {
      listen: 'கேட்க',
      stopListening: 'நிறுத்து',
      changeLanguage: 'மொழி',
      back: 'பின்',
      chooseLanguageTitle: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      chooseLanguageSubtitle: 'அனைத்து உரைகளும் உடனே மாறும். உங்கள் தகவல்கள் பாதுகாக்கப்படும்.',
      close: 'மூடு',
    },
    home: {
      languageSectionTitle: 'உங்கள் விருப்ப மொழியைத் தேர்ந்தெடுக்கவும்',
      textSizeLabel: 'எழுத்து அளவு',
      textStandard: 'A சாதாரணம்',
      textLarge: 'A+ பெரிது',
      heroTitle: 'உங்களுக்கான அரசு திட்டங்களைக் கண்டறியுங்கள்',
      heroSubtitle: 'உங்கள் மொழியில் 4 எளிய கேள்விகளுக்கு பதிலளிக்கவும். கடினமான படிவங்கள் இல்லை.',
      primaryCta: 'என் தகுதியைச் சரிபார்க்கவும்',
      trackTitle: 'உங்கள் விண்ணப்பங்கள்',
      trackActiveSummary: (active, attention) =>
        attention > 0
          ? `${active} செயலில் · ${attention} கவனம் தேவை`
          : `${active} செயலில் உள்ள விண்ணப்பங்கள்`,
      trackActionLabel: 'நிலையைப் பார்',
      categoriesTitle: 'தேவைக்கேற்ப தேர்வு செய்க',
      categories: {
        pension: { title: 'முதியோர் ஓய்வூதியம்', desc: '60+ வயதினருக்கு மாதாந்திர உதவி' },
        health: { title: 'மருத்துவ காப்பீடு', desc: '₹5 லட்சம் வரை இலவச சிகிச்சை' },
        farming: { title: 'விவசாயி உதவி', desc: 'வங்கிக் கணக்கில் நேரடி உதவி' },
        housing: { title: 'வீடு & சமையல் எரிவாயு', desc: 'வீடு மானியம் & இலவச LPG இணைப்பு' },
      },
      speakSummary:
        'ஜன்சஹாய்க்கு வரவேற்கிறோம். தகுதியைச் சரிபார்க்க முதன்மை பொத்தானை அழுத்தவும் அல்லது விண்ணப்ப நிலையைப் பார்க்கவும்.',
    },
    eligibility: {
      screenTitle: 'தகுதி சரிபார்ப்பு',
      stepLabel: (step, total) => `படி ${step} / ${total}`,
      backBtn: 'பின்',
      nextBtn: 'அடுத்து',
      seeSchemesBtn: 'திட்டங்களைக் காட்டு',
      selectPrompt: 'தொடர கீழே உள்ள ஒரு விருப்பத்தைத் தட்டவும்.',
      questions: {
        ageGroup: {
          title: '1. உங்கள் வயது என்ன?',
          helper: 'மூத்த குடிமக்கள் ஓய்வூதியம் மற்றும் வயது சார்ந்த திட்டங்களைக் கண்டறிய உதவும்.',
          options: {
            '18_39': { label: '18 முதல் 39 வயது', desc: 'இளைஞர் அல்லது பெற்றோர்' },
            '40_59': { label: '40 முதல் 59 வயது', desc: 'பணிபுரியும் வயது' },
            '60_plus': { label: '60 வயது மற்றும் அதற்கு மேல்', desc: 'மூத்த குடிமகன்' },
          },
        },
        occupation: {
          title: '2. உங்கள் முக்கிய தொழில் என்ன?',
          helper: 'உங்கள் அன்றாட வாழ்வாதாரத்திற்குப் பொருத்தமானதைத் தேர்ந்தெடுக்கவும்.',
          options: {
            farmer: { label: 'விவசாயி / வேளாண் தொழிலாளர்', desc: 'சொந்த அல்லது குத்தகை நிலம்' },
            worker: { label: 'தினக்கூலி / கைவினைஞர்', desc: 'கட்டுமானம், கடை அல்லது கூலி வேலை' },
            homemaker: { label: 'இல்லத்தரசி / குடும்ப பராமரிப்பு', desc: 'வீடு மற்றும் குடும்பப் பராமரிப்பு' },
            retired: { label: 'ஓய்வு பெற்றவர் / மூத்தவர்', desc: 'நிரந்தர ஊதியப் பணியில் இல்லை' },
          },
        },
        incomeBand: {
          title: '3. குடும்ப ஆண்டு வருமானம்?',
          helper: 'உங்கள் குடும்பத்தின் தோராயமான மொத்த ஆண்டு வருமானம்.',
          options: {
            under_1l: { label: '₹1,00,000-க்கு கீழ்', desc: 'மாதம் ₹8,500-க்கு கீழ்' },
            '1l_2_5l': { label: '₹1,00,000 – ₹2,50,000', desc: 'மாதம் ₹8,500 – ₹20,000' },
            '2_5l_5l': { label: '₹2,50,000 – ₹5,00,000', desc: 'நடுத்தர வருமான குடும்பம்' },
            above_5l: { label: '₹5,00,000-க்கு மேல்', desc: 'உயர் வருமான பிரிவு' },
          },
        },
        region: {
          title: '4. நீங்கள் எங்கு வசிக்கிறீர்கள்?',
          helper: 'சில வீடு மற்றும் விவசாயத் திட்டங்கள் உங்கள் பகுதியைப் பொறுத்தது.',
          options: {
            rural: { label: 'கிராமம் / கிராம ஊராட்சி', desc: 'கிராமப்புற பகுதி' },
            urban: { label: 'நகரம் / மாநகரம்', desc: 'நகராட்சி பகுதி' },
            tribal_hill: { label: 'மலை அல்லது பழங்குடியினர் பகுதி', desc: 'சிறப்பு வளர்ச்சிப் பகுதி' },
          },
        },
      },
      resultsTitle: 'உங்களுக்குத் தகுதியான திட்டங்கள்',
      resultsSubtitle: (count) => `உங்கள் பதில்களின் அடிப்படையில் ${count} திட்டங்கள் கிடைத்தன`,
      editAnswersBtn: 'பதில்களை மாற்று',
      filterTabs: {
        all: 'அனைத்தும்',
        farming: 'விவசாயம்',
        health: 'மருத்துவம்',
        pension: 'ஓய்வூதியம்',
        housing: 'வீடு',
      },
      whyQualifyLabel: 'ஏன் தகுதி பெறுகிறீர்கள்:',
      applyNowBtn: 'விண்ணப்பிக்கவும்',
      noSchemesInCategory: 'இந்தப் பிரிவில் திட்டம் இல்லை. அனைத்தையும் பார்க்க "அனைத்தும்" தட்டவும்.',
      reasons: {
        reason_farmer: 'விவசாயி என்ற உங்கள் தொழிலுடன் பொருந்துகிறது',
        reason_rural: 'உங்கள் கிராம அல்லது மலைப் பகுதியில் கிடைக்கிறது',
        reason_income_eligible: 'ஆண்டு வருமான வரம்பிற்குள் உள்ளது',
        reason_low_income: 'குடும்ப வருமானம் முன்னுரிமை வரம்பில் உள்ளது',
        reason_senior_health: 'மூத்த குடிமக்களுக்கு முன்னுரிமை மருத்துவக் காப்பீடு',
        reason_worker: 'அமைப்புசாரா மற்றும் விவசாயத் தொழிலாளர்களுக்கு உதவும்',
        reason_age_60: '60+ வயது மூத்த குடிமக்கள் ஓய்வூதியத்திற்குத் தகுதி',
        reason_retired: 'நிரந்தர ஓய்வூதியம் இல்லாத மூத்தவர்களுக்கு ஆதரவு',
        reason_homemaker: 'குடும்பப் பராமரிப்பாளர்களுக்கு முன்னுரிமை எரிவாயு உதவி',
        reason_rural_housing: 'உங்கள் பகுதிக்கான கிராமப்புற வீட்டு மானியம்',
        reason_general_health: 'குடும்ப நல காப்பீட்டு சரிபார்ப்புக்குத் திறந்துள்ளது',
      },
      speakStepPrefix: 'கேள்வி',
      speakResultsSummary: (count) =>
        `உங்களுக்குத் தகுதியான ${count} அரசு திட்டங்கள் உள்ளன. ஆவணங்களைப் பதிவேற்ற விண்ணப்பிக்கவும் பொத்தானை அழுத்தவும்.`,
    },
    documents: {
      screenTitle: 'ஆவணப் பட்டியல்',
      selectedSchemeLabel: 'விண்ணப்பிக்கும் திட்டம்',
      switchSchemeLabel: 'திட்டத்தை மாற்று',
      progressLabel: (done, total) => `${total} இல் ${done} ஆவணங்கள் பதிவேற்றப்பட்டன`,
      allReadyBanner: 'தேவையான அனைத்து ஆவணங்களும் இணைக்கப்பட்டுள்ளன. இப்போது சமர்ப்பிக்கலாம்.',
      statusLabels: {
        pending: 'நிலுவையில்',
        uploaded: 'பதிவேற்றப்பட்டது',
        action_required: 'கவனம் தேவை',
      },
      tapToUpload: 'புகைப்படம் அல்லது PDF பதிவேற்ற தட்டவும்',
      tapToReplace: 'மாற்று',
      removeBtn: 'நீக்கு',
      submitBtn: 'சரிபார்த்து சமர்ப்பிக்கவும்',
      submitDisabledHint: 'சமர்ப்பிக்க மேலே உள்ள அனைத்து ஆவணங்களையும் பதிவேற்றவும்.',
      confirmTitle: 'சமர்ப்பிக்கத் தயாரா?',
      confirmText: (schemeName, docCount) =>
        `${schemeName} திட்டத்திற்கு ${docCount} ஆவணங்களைச் சமர்ப்பிக்கிறீர்கள். உடனே நிலையைப் பார்க்கலாம்.`,
      confirmSubmitBtn: 'உறுதிசெய்து சமர்ப்பி',
      cancelBtn: 'பின் செல்',
      sheetTitle: 'ஆவணம் சேர்க்கவும்',
      sheetSubtitle: 'நான்கு மூலைகளும் எண்களும் தெளிவாகத் தெரிவதை உறுதிசெய்யவும்.',
      takePhotoBtn: 'புகைப்படம் எடு (கேமரா)',
      takePhotoDesc: 'போன் கேமரா மூலம் உடனடிப் படம்',
      chooseFileBtn: 'போனிலிருந்து கோப்பைத் தேர்வு செய்',
      chooseFileDesc: 'படம் அல்லது PDF கோப்பைத் தேர்ந்தெடுக்கவும்',
      useSampleBtn: 'மாதிரி ஆவணத்தைப் பயன்படுத்து',
      useSampleDesc: 'சோதனைக்காகத் தெளிவான மாதிரி ஆவணத்தை இணைக்கவும்',
      docDefs: {
        aadhaar: {
          name: 'ஆதார் அட்டை',
          hint: '12 இலக்க எண் தெளிவாகத் தெரியும் முன்பக்கப் படம்',
        },
        bank_passbook: {
          name: 'வங்கி பாஸ்புக் (முதல் பக்கம்)',
          hint: 'கணக்கு எண் மற்றும் IFSC குறியீடு தெளிவாக இருக்க வேண்டும்',
        },
        income_cert: {
          name: 'வருமான / BPL சான்றிதழ்',
          hint: 'வட்டாட்சியர் அல்லது ஊராட்சியால் வழங்கப்பட்டது',
        },
        land_record: {
          name: 'நில உரிமை ஆவணம் (பட்டா)',
          hint: 'பட்டா / சிட்டா ஆவணம்',
        },
        ration_card: {
          name: 'குடும்ப அட்டை (ரேஷன் கார்டு)',
          hint: 'விண்ணப்பதாரர் பெயர் உள்ள பக்கம்',
        },
        age_proof: {
          name: 'வயதுச் சான்று (வாக்காளர் அட்டை)',
          hint: 'பிறந்த ஆண்டு உள்ள அரசு அடையாள அட்டை',
        },
      },
      speakSummary: (schemeName, done, total) =>
        `${schemeName} ஆவணப் பட்டியல். ${total} இல் ${done} ஆவணங்கள் பதிவேற்றப்பட்டுள்ளன.`,
    },
    status: {
      screenTitle: 'விண்ணப்ப நிலை',
      subtitle: 'ஒவ்வொரு நிலையையும் உடனுக்குடன் கண்காணிக்கவும்',
      refLabel: 'குறிப்பு எண்',
      submittedOnLabel: 'சமர்ப்பித்த தேதி',
      overallLabels: {
        in_review: 'அதிகாரி ஆய்வில்',
        action_required: 'திருத்தம் தேவை',
        submitted: 'சமர்ப்பிக்கப்பட்டது',
        approved: 'அங்கீகரிக்கப்பட்டது',
      },
      justSubmittedBanner: 'விண்ணப்பம் சமர்ப்பிக்கப்பட்டது! கீழே உள்ள குறிப்பு எண்ணைச் சேமிக்கவும்.',
      reuploadSuccessBanner: 'ஆவணம் மீண்டும் பதிவேற்றப்பட்டது! சரிபார்ப்பு தொடர்கிறது.',
      attentionTitle: 'தொடர நடவடிக்கை தேவை',
      attentionDesc: (docName) =>
        `உங்கள் ${docName} படம் மங்கலாக உள்ளதால் கணக்கு எண்ணைப் படிக்க முடியவில்லை. தெளிவான படத்தைப் பதிவேற்றவும்.`,
      reuploadBtn: 'இப்போதே மீண்டும் பதிவேற்று',
      timelineTitle: 'முன்னேற்ற நிலை',
      milestones: {
        submitted: {
          title: 'விண்ணப்பம் பெறப்பட்டது',
          desc: 'படிவம் மற்றும் ஆவணங்கள் ஜன்சஹாய் தளத்தில் பதிவாகின',
        },
        doc_check: {
          title: 'ஆவண சரிபார்ப்பு',
          descOk: 'இணைக்கப்பட்ட அனைத்து ஆவணங்களும் சரியாக உள்ளன',
          descAttention: 'தெளிவான வங்கி பாஸ்புக் படத்திற்காகக் காத்திருக்கிறது',
        },
        officer_review: {
          title: 'வட்டார அதிகாரி ஆய்வு',
          desc: 'நலத்துறை அதிகாரி தகுதி விவரங்களை உறுதிப்படுத்துகிறார்',
        },
        disbursal: {
          title: 'நேரடி வங்கிப் பரிமாற்றம்',
          desc: 'உதவித் தொகை உங்கள் வங்கிக் கணக்கில் நேரடியாகச் சேரும்',
        },
      },
      pendingDate: '5–7 நாட்களில் எதிர்பார்க்கப்படுகிறது',
      helplineBtn: 'உதவி எண் (1800-11-0001)',
      receiptBtn: 'ரசீதைப் பதிவிறக்கு',
      receiptDownloadedMsg: 'சுருக்க ரசீது உங்கள் சாதனத்தில் சேமிக்கப்பட்டது.',
      helplineModalTitle: 'இலவச குடிமக்கள் உதவி எண்',
      helplineNumber: '1800-11-0001',
      helplineHours: 'வாரத்தின் 7 நாட்களும் · காலை 8 முதல் இரவு 8 மணி வரை தமிழ் மற்றும் பிற மொழிகளில்',
      helplineTip: 'அழைக்கும்போது உங்கள் குறிப்பு எண்ணை அருகில் வைத்திருக்கவும்.',
      allApplicationsTitle: 'உங்கள் விண்ணப்பங்கள்',
      speakSummary: (schemeName, statusText) =>
        `${schemeName} நிலை: ${statusText}.`,
    },
    schemes: {
      pm_kisan: {
        name: 'பிஎம்-கிசான் சம்மான் நிதி',
        shortDesc: 'ஆண்டுக்கு ₹6,000 உதவித் தொகை 3 தவணைகளில் வங்கியில் நேரடியாக.',
        categoryLabel: 'விவசாயம்',
      },
      ayushman_bharat: {
        name: 'ஆயுஷ்மான் பாரத் (PM-JAY)',
        shortDesc: 'குடும்பத்திற்கு ஆண்டுக்கு ₹5,00,000 வரை இலவச மருத்துவமனை சிகிச்சை.',
        categoryLabel: 'மருத்துவம்',
      },
      ignoaps_pension: {
        name: 'இந்திரா காந்தி முதியோர் ஓய்வூதியம்',
        shortDesc: '60+ மூத்த குடிமக்களின் வங்கிக் கணக்கில் மாதாந்திர ஓய்வூதியம்.',
        categoryLabel: 'ஓய்வூதியம்',
      },
      ujjwala_yojana: {
        name: 'பிஎம் உஜ்வாலா திட்டம்',
        shortDesc: 'வைப்புத்தொகை இல்லாத இலவச சமையல் எரிவாயு இணைப்பு.',
        categoryLabel: 'வீடு & எரிவாயு',
      },
      pm_awas: {
        name: 'பிஎம் ஆவாஸ் யோஜனா (கிராமின்)',
        shortDesc: 'நிரந்தர வீடு கட்ட ₹1,20,000 வரை நிதி உதவி.',
        categoryLabel: 'வீடு',
      },
    },
  },

  bn: {
    appName: 'জনসহায়',
    tagline: 'সরকারি প্রকল্প আপনার নিজের ভাষায়',
    nav: {
      home: 'হোম',
      eligibility: 'যোগ্যতা',
      documents: 'নথিপত্র',
      status: 'অবস্থা',
    },
    topBar: {
      listen: 'শুনুন',
      stopListening: 'থামান',
      changeLanguage: 'ভাষা',
      back: 'পিছনে',
      chooseLanguageTitle: 'আপনার ভাষা বেছে নিন',
      chooseLanguageSubtitle: 'সব লেখা ও অডিও সাথে সাথে বদলে যাবে। আপনার তথ্য সুরক্ষিত থাকবে।',
      close: 'বন্ধ করুন',
    },
    home: {
      languageSectionTitle: 'আপনার পছন্দের ভাষা নির্বাচন করুন',
      textSizeLabel: 'লেখার আকার',
      textStandard: 'A সাধারণ',
      textLarge: 'A+ বড়',
      heroTitle: 'আপনার জন্য উপযুক্ত সরকারি প্রকল্প খুঁজুন',
      heroSubtitle: 'আপনার ভাষায় ৪টি সহজ প্রশ্নের উত্তর দিন। কঠিন ফর্ম বা ইংরেজির ঝামেলা নেই।',
      primaryCta: 'আমার যোগ্যতা যাচাই করুন',
      trackTitle: 'আপনার আবেদনসমূহ',
      trackActiveSummary: (active, attention) =>
        attention > 0
          ? `${active}টি সক্রিয় · ${attention}টিতে মনোযোগ প্রয়োজন`
          : `${active}টি সক্রিয় আবেদন`,
      trackActionLabel: 'অবস্থা দেখুন',
      categoriesTitle: 'প্রয়োজন অনুযায়ী খুঁজুন',
      categories: {
        pension: { title: 'বার্ধক্য পেনশন', desc: '৬০+ বয়সী নাগরিকদের মাসিক সহায়তা' },
        health: { title: 'স্বাস্থ্য সুরক্ষা', desc: '৫ লক্ষ টাকা পর্যন্ত বিনামূল্যে চিকিৎসা' },
        farming: { title: 'কৃষক সহায়তা', desc: 'সরাসরি ব্যাংক অ্যাকাউন্টে অনুদান' },
        housing: { title: 'আবাস ও গ্যাস', desc: 'পাকা ঘর ও বিনামূল্যে এলপিজি সংযোগ' },
      },
      speakSummary:
        'জনসহায়ে স্বাগতম। আপনার যোগ্যতা যাচাই করতে মূল বোতামে ট্যাপ করুন, অথবা আপনার আবেদনের অবস্থা দেখুন।',
    },
    eligibility: {
      screenTitle: 'যোগ্যতা যাচাই',
      stepLabel: (step, total) => `ধাপ ${step} / ${total}`,
      backBtn: 'পিছনে',
      nextBtn: 'পরবর্তী',
      seeSchemesBtn: 'আমার প্রকল্পগুলো দেখুন',
      selectPrompt: 'এগিয়ে যেতে নিচে থেকে একটি বিকল্প বেছে নিন।',
      questions: {
        ageGroup: {
          title: '১. আপনার বয়স কত?',
          helper: 'এটি প্রবীণ নাগরিক পেনশন এবং বয়স-ভিত্তিক প্রকল্প খুঁজতে সাহায্য করে।',
          options: {
            '18_39': { label: '১৮ থেকে ৩৯ বছর', desc: 'তরুণ বা অভিভাবক' },
            '40_59': { label: '৪০ থেকে ৫৯ বছর', desc: 'কর্মক্ষম বয়স' },
            '60_plus': { label: '৬০ বছর বা তার বেশি', desc: 'প্রবীণ নাগরিক' },
          },
        },
        occupation: {
          title: '২. আপনার প্রধান পেশা কী?',
          helper: 'আপনার দৈনন্দিন জীবিকার সবচেয়ে কাছাকাছি বিকল্পটি चुनুন।',
          options: {
            farmer: { label: 'কৃষক / কৃষি শ্রমিক', desc: 'নিজস্ব বা বর্গা জমিতে চাষ' },
            worker: { label: 'দিনমজুর / কারিগর', desc: 'নির্মাণ, দোকান বা কায়িক শ্রম' },
            homemaker: { label: 'গৃহিণী / পরিবারের যত্নশীল', desc: 'ঘর ও সংসার পরিচালনা' },
            retired: { label: 'অবসরপ্রাপ্ত / প্রবীণ নাগরিক', desc: 'নিয়মিত বেতনের কাজে নেই' },
          },
        },
        incomeBand: {
          title: '৩. পরিবারের বার্ষিক আয় কত?',
          helper: 'পুরো পরিবারের আনুমানিক মোট বার্ষিক আয়।',
          options: {
            under_1l: { label: '₹১,০০,০০০-এর নিচে', desc: 'মাসে ₹৮,৫০০-এর কম' },
            '1l_2_5l': { label: '₹১,০০,০০০ – ₹২,৫০,০০০', desc: 'মাসে ₹৮,৫০০ থেকে ₹২০,০০০' },
            '2_5l_5l': { label: '₹২,৫০,০০০ – ₹৫,০০,০০০', desc: 'মধ্যবিত্ত পরিবার' },
            above_5l: { label: '₹৫,০০,০০০-এর উপরে', desc: 'উচ্চ আয় স্তর' },
          },
        },
        region: {
          title: '৪. আপনি কোথায় বসবাস করেন?',
          helper: 'কিছু আবাসন ও কৃষি সুবিধা আপনার এলাকার ওপর নির্ভর করে।',
          options: {
            rural: { label: 'গ্রাম / গ্রাম পঞ্চায়েত', desc: 'গ্রামীণ এলাকা' },
            urban: { label: 'শহর বা মফস্বল', desc: 'পৌরসভা এলাকা' },
            tribal_hill: { label: 'পাহাড়ি বা আদিবাসী অঞ্চল', desc: 'বিশেষ উন্নয়ন এলাকা' },
          },
        },
      },
      resultsTitle: 'আপনার উপযুক্ত প্রকল্পসমূহ',
      resultsSubtitle: (count) => `আপনার উত্তরের ভিত্তিতে ${count}টি প্রকল্প পাওয়া গেছে`,
      editAnswersBtn: 'উত্তর বদলান',
      filterTabs: {
        all: 'সব',
        farming: 'কৃষি',
        health: 'স্বাস্থ্য',
        pension: 'পেনশন',
        housing: 'আবাস',
      },
      whyQualifyLabel: 'কেন আপনি যোগ্য:',
      applyNowBtn: 'আবেদন করুন',
      noSchemesInCategory: 'এই বিভাগে কোনো প্রকল্প নেই। সব দেখতে "সব" ট্যাপ করুন।',
      reasons: {
        reason_farmer: 'কৃষক হিসেবে আপনার পেশার সাথে মানানসই',
        reason_rural: 'আপনার গ্রামীণ বা পাহাড়ি এলাকায় উপলব্ধ',
        reason_income_eligible: 'বার্ষিক আয়ের সীমার মধ্যে রয়েছে',
        reason_low_income: 'পারিবারিক আয় অগ্রাধিকার সীমার মধ্যে',
        reason_senior_health: 'প্রবীণ নাগরিকদের জন্য অগ্রাধিকার স্বাস্থ্য সুরক্ষা',
        reason_worker: 'অসংগঠিত ও কৃষি শ্রমিকদের জন্য প্রযোজ্য',
        reason_age_60: '৬০+ বছরের প্রবীণ পেনশনের জন্য যোগ্য',
        reason_retired: 'নিয়মিত পেনশনহীন প্রবীণদের জন্য সহায়তা',
        reason_homemaker: 'গৃহস্থালি পরিচালনাকারীদের জন্য অগ্রাধিকার গ্যাস সহায়তা',
        reason_rural_housing: 'আপনার এলাকার জন্য গ্রামীণ আবাসন অনুদান',
        reason_general_health: 'পারিবারিক স্বাস্থ্য সুরক্ষা যাচাইয়ের জন্য উন্মুক্ত',
      },
      speakStepPrefix: 'প্রশ্ন',
      speakResultsSummary: (count) =>
        `আপনার জন্য ${count}টি সরকারি প্রকল্প পাওয়া গেছে। নথিপত্র আপলোড করতে আবেদন করুন বোতামে ট্যাপ করুন।`,
    },
    documents: {
      screenTitle: 'নথিপত্রের তালিকা',
      selectedSchemeLabel: 'নির্বাচিত প্রকল্প',
      switchSchemeLabel: 'প্রকল্প বদলান',
      progressLabel: (done, total) => `${total}টির মধ্যে ${done}টি নথি আপলোড হয়েছে`,
      allReadyBanner: 'সব প্রয়োজনীয় নথি যুক্ত হয়েছে। এখনই আবেদন জমা দিতে পারেন।',
      statusLabels: {
        pending: 'বাকি আছে',
        uploaded: 'আপলোড সম্পন্ন',
        action_required: 'সংশোধন প্রয়োজন',
      },
      tapToUpload: 'ছবি বা PDF আপলোড করতে ট্যাপ করুন',
      tapToReplace: 'বদলান',
      removeBtn: 'মুছুন',
      submitBtn: 'পর্যালোচনা ও আবেদন জমা দিন',
      submitDisabledHint: 'জমা দিতে উপরের সব প্রয়োজনীয় নথি আপলোড করুন।',
      confirmTitle: 'জমা দিতে প্রস্তুত?',
      confirmText: (schemeName, docCount) =>
        `আপনি ${schemeName}-এর জন্য ${docCount}টি যাচাইকৃত নথি জমা দিচ্ছেন। এরপরই অগ্রগতি দেখতে পারবেন।`,
      confirmSubmitBtn: 'নিশ্চিত করে জমা দিন',
      cancelBtn: 'ফিরে যান',
      sheetTitle: 'নথি যুক্ত করুন',
      sheetSubtitle: 'খেয়াল রাখুন যেন চারটি কোণা এবং নম্বর স্পষ্ট দেখা যায়।',
      takePhotoBtn: 'ছবি তুলুন (ক্যামেরা)',
      takePhotoDesc: 'ফোন ক্যামেরা দিয়ে তাৎক্ষণিক ছবি তোলা',
      chooseFileBtn: 'ফোন থেকে ফাইল বাছুন',
      chooseFileDesc: 'আপনার ডিভাইস থেকে ছবি বা PDF নিন',
      useSampleBtn: 'নমুনা নথি ব্যবহার করুন (ডেমো)',
      useSampleDesc: 'দ্রুত পরীক্ষার জন্য পরিষ্কার নমুনা আইডি যুক্ত করুন',
      docDefs: {
        aadhaar: {
          name: 'আধার কার্ড',
          hint: '১২ সংখ্যার নম্বর স্পষ্ট দেখা যায় এমন সামনের ছবি',
        },
        bank_passbook: {
          name: 'ব্যাংক পাসবুক (প্রথম পাতা)',
          hint: 'অ্যাকাউন্ট নম্বর ও IFSC কোড পরিষ্কার থাকতে হবে',
        },
        income_cert: {
          name: 'আয়ের / বিপিএল শংসাপত্র',
          hint: 'তহশিল বা গ্রাম পঞ্চায়েত কর্তৃক প্রদত্ত',
        },
        land_record: {
          name: 'জমির মালিকানা নথি (খতিয়ান)',
          hint: 'পর্চা / খতিয়ান বা পাট্টা নথি',
        },
        ration_card: {
          name: 'রেশন কার্ড',
          hint: 'আবেদনকারীর নাম থাকা পরিবারের পাতা',
        },
        age_proof: {
          name: 'বয়সের প্রমাণ (ভোটার কার্ড)',
          hint: 'জন্মসাল উল্লেখ আছে এমন সরকারি পরিচয়পত্র',
        },
      },
      speakSummary: (schemeName, done, total) =>
        `${schemeName} নথিপত্রের তালিকা। ${total}টির মধ্যে ${done}টি নথি আপলোড হয়েছে।`,
    },
    status: {
      screenTitle: 'আবেদনের অবস্থা',
      subtitle: 'প্রতিটি ধাপ দেখুন এবং দ্রুত সমস্যা সমাধান করুন',
      refLabel: 'রেফারেন্স নম্বর',
      submittedOnLabel: 'জমার তারিখ',
      overallLabels: {
        in_review: 'কর্মকর্তার পর্যালোচনায়',
        action_required: 'সংশোধন প্রয়োজন',
        submitted: 'জমা হয়েছে',
        approved: 'অনুমোদিত',
      },
      justSubmittedBanner: 'আবেদন জমা হয়েছে! নিচের রেফারেন্স নম্বরটি সংরক্ষণ করুন।',
      reuploadSuccessBanner: 'নথি পুনরায় আপলোড হয়েছে! আপনার আবেদন আবার যাচাই করা হচ্ছে।',
      attentionTitle: 'এগিয়ে যেতে সংশোধন প্রয়োজন',
      attentionDesc: (docName) =>
        `আপনার ${docName} ছবিটি ঝাপসা হওয়ায় অ্যাকাউন্ট নম্বর পড়া যাচ্ছে না। দয়া করে একটি স্পষ্ট ছবি আপলোড করুন।`,
      reuploadBtn: 'এখনই আবার আপলোড করুন',
      timelineTitle: 'অগ্রগতির ধাপ',
      milestones: {
        submitted: {
          title: 'আবেদন গৃহীত হয়েছে',
          desc: 'ফর্ম ও নথি জনসহায় পোর্টালে নথিভুক্ত হয়েছে',
        },
        doc_check: {
          title: 'নথিপত্র যাচাই',
          descOk: 'সংযুক্ত সব পরিচয়পত্র ও শংসাপত্র সঠিক পাওয়া গেছে',
          descAttention: 'ব্যাংক পাসবুকের স্পষ্ট ছবির জন্য অপেক্ষমাণ',
        },
        officer_review: {
          title: 'ব্লক কর্মকর্তার পর্যালোচনা',
          desc: 'স্থানীয় কল্যাণ কর্মকর্তা যোগ্যতা যাচাই করছেন',
        },
        disbursal: {
          title: 'সরাসরি ব্যাংক ট্রান্সফার',
          desc: 'সহায়তার অর্থ সরাসরি আপনার ব্যাংক অ্যাকাউন্টে পাঠানো হবে',
        },
      },
      pendingDate: '৫–৭ দিনের মধ্যে প্রত্যাশিত',
      helplineBtn: 'হেল্পলাইন (1800-11-0001)',
      receiptBtn: 'রসিদ ডাউনলোড করুন',
      receiptDownloadedMsg: 'সারাংশ রসিদ আপনার ডিভাইসে সংরক্ষিত হয়েছে।',
      helplineModalTitle: 'বিনামূল্যে নাগরিক হেল্পলাইন',
      helplineNumber: '1800-11-0001',
      helplineHours: 'সপ্তাহের ৭ দিন · সকাল ৮টা থেকে রাত ৮টা বাংলা ও অন্যান্য ভাষায়',
      helplineTip: 'কথা বলার সময় আপনার রেফারেন্স নম্বরটি সাথে রাখুন।',
      allApplicationsTitle: 'আপনার ট্র্যাক করা আবেদন',
      speakSummary: (schemeName, statusText) =>
        `${schemeName}-এর বর্তমান অবস্থা: ${statusText}।`,
    },
    schemes: {
      pm_kisan: {
        name: 'পিএম-কিষাণ সম্মান নিধি',
        shortDesc: 'বছরে ₹৬,০০০ আয় সহায়তা ৩টি কিস্তিতে সরাসরি ব্যাংকে।',
        categoryLabel: 'কৃষি',
      },
      ayushman_bharat: {
        name: 'আয়ুষ্মান ভারত (PM-JAY)',
        shortDesc: 'প্রতি পরিবার বছরে ₹৫,০০,০০০ পর্যন্ত নগদবিহীন হাসপাতালের চিকিৎসা।',
        categoryLabel: 'স্বাস্থ্য',
      },
      ignoaps_pension: {
        name: 'ইন্দিরা গান্ধী বার্ধক্য পেনশন',
        shortDesc: '৬০+ প্রবীণদের ব্যাংক অ্যাকাউন্টে সরাসরি মাসিক পেনশন।',
        categoryLabel: 'পেনশন',
      },
      ujjwala_yojana: {
        name: 'পিএম উজ্জ্বলা যোজনা',
        shortDesc: 'জামানত ছাড়াই বিনামূল্যে এলপিজি গ্যাস সংযোগ ও প্রথম রিফিল।',
        categoryLabel: 'আবাস ও গ্যাস',
      },
      pm_awas: {
        name: 'পিএম আবাস যোজনা (গ্রামীণ)',
        shortDesc: 'পাকা বাড়ি তৈরির জন্য ₹১,২০,০০০ পর্যন্ত আর্থিক অনুদান।',
        categoryLabel: 'আবাস',
      },
    },
  },

  mr: {
    appName: 'जनसहाय',
    tagline: 'सरकारी योजना तुमच्या भाषेत',
    nav: {
      home: 'मुख्यपृष्ठ',
      eligibility: 'पात्रता',
      documents: 'कागदपत्रे',
      status: 'स्थिती',
    },
    topBar: {
      listen: 'ऐका',
      stopListening: 'थांबवा',
      changeLanguage: 'भाषा',
      back: 'मागे',
      chooseLanguageTitle: 'तुमची भाषा निवडा',
      chooseLanguageSubtitle: 'सर्व मजकूर आणि आवाज लगेच बदलतील. तुमची माहिती सुरक्षित राहील.',
      close: 'बंद करा',
    },
    home: {
      languageSectionTitle: 'तुमची पसंतीची भाषा निवडा',
      textSizeLabel: 'अक्षर आकार',
      textStandard: 'A सामान्य',
      textLarge: 'A+ मोठा',
      heroTitle: 'तुमच्यासाठी योग्य सरकारी योजना शोधा',
      heroSubtitle: 'तुमच्या भाषेत ४ सोप्या प्रश्नांची उत्तरे द्या. अवघड फॉर्म किंवा इंग्रजीची गरज नाही.',
      primaryCta: 'माझी पात्रता तपासा',
      trackTitle: 'तुमचे अर्ज',
      trackActiveSummary: (active, attention) =>
        attention > 0
          ? `${active} सक्रिय · ${attention} वर लक्ष देणे आवश्यक`
          : `${active} सक्रिय अर्ज`,
      trackActionLabel: 'स्थिती पहा',
      categoriesTitle: 'गरजेनुसार निवडा',
      categories: {
        pension: { title: 'वृद्धापकाळ निवृत्तीवेतन', desc: '६०+ वयासाठी मासिक मदत' },
        health: { title: 'आरोग्य विमा', desc: '₹५ लाखांपर्यंत मोफत उपचार' },
        farming: { title: 'शेतकरी मदत', desc: 'पिकांसाठी थेट बँकेत मदत' },
        housing: { title: 'घरकुल व गॅस', desc: 'पक्के घर व मोफत गॅस जोडणी' },
      },
      speakSummary:
        'जनसहाय मध्ये आपले स्वागत आहे. पात्रता तपासण्यासाठी मुख्य बटण दाबा किंवा अर्जाची स्थिती पहा.',
    },
    eligibility: {
      screenTitle: 'पात्रता तपासणी',
      stepLabel: (step, total) => `टप्पा ${step} / ${total}`,
      backBtn: 'मागे',
      nextBtn: 'पुढे',
      seeSchemesBtn: 'माझ्या योजना पहा',
      selectPrompt: 'पुढे जाण्यासाठी खालीलपैकी एक पर्याय निवडा.',
      questions: {
        ageGroup: {
          title: '१. तुमचा वयोगट कोणता?',
          helper: 'यामुळे ज्येष्ठ नागरिक निवृत्तीवेतन आणि वयानुसार योजना शोधता येतात.',
          options: {
            '18_39': { label: '१८ ते ३९ वर्षे', desc: 'तरुण किंवा पालक' },
            '40_59': { label: '४० ते ५९ वर्षे', desc: 'कार्यरत वयोगट' },
            '60_plus': { label: '६० वर्षे किंवा अधिक', desc: 'ज्येष्ठ नागरिक' },
          },
        },
        occupation: {
          title: '२. तुमचा मुख्य व्यवसाय काय आहे?',
          helper: 'तुमच्या दैनंदिन कामाशी जुळणारा पर्याय निवडा.',
          options: {
            farmer: { label: 'शेतकरी / शेतमजूर', desc: 'स्वतःची किंवा वाट्याची शेती' },
            worker: { label: 'रोजंदारी कामगार / कारागीर', desc: 'बांधकाम, दुकान किंवा इतर श्रम' },
            homemaker: { label: 'गृहिणी / कुटुंब सांभाळणारे', desc: 'घर व कुटुंबाची जबाबदारी' },
            retired: { label: 'निवृत्त / ज्येष्ठ नागरिक', desc: 'नियमित पगाराचे काम नाही' },
          },
        },
        incomeBand: {
          title: '३. कुटुंबाचे वार्षिक उत्पन्न किती?',
          helper: 'संपूर्ण कुटुंबाचे अंदाजे एकूण वार्षिक उत्पन्न.',
          options: {
            under_1l: { label: '₹१,००,००० पेक्षा कमी', desc: 'दरमहा ₹८,५०० पेक्षा कमी' },
            '1l_2_5l': { label: '₹१,००,००० – ₹२,५०,०००', desc: 'दरमहा ₹८,५०० ते ₹२०,०००' },
            '2_5l_5l': { label: '₹२,५०,००० – ₹५,००,०००', desc: 'मध्यम उत्पन्न कुटुंब' },
            above_5l: { label: '₹५,००,००० पेक्षा जास्त', desc: 'उच्च उत्पन्न गट' },
          },
        },
        region: {
          title: '४. तुम्ही कुठे राहता?',
          helper: 'काही घरकुल आणि शेती योजना तुमच्या भागावर अवलंबून असतात.',
          options: {
            rural: { label: 'गाव / ग्रामपंचायत', desc: 'ग्रामीण भाग' },
            urban: { label: 'शहर किंवा नगर', desc: 'नगरपालिका क्षेत्र' },
            tribal_hill: { label: 'डोंगराळ किंवा आदिवासी भाग', desc: 'विशेष विकास क्षेत्र' },
          },
        },
      },
      resultsTitle: 'तुमच्यासाठी पात्र योजना',
      resultsSubtitle: (count) => `तुमच्या उत्तरांवर आधारित ${count} योजना सापडल्या`,
      editAnswersBtn: 'उत्तरे बदला',
      filterTabs: {
        all: 'सर्व',
        farming: 'शेती',
        health: 'आरोग्य',
        pension: 'पेन्शन',
        housing: 'घरकुल',
      },
      whyQualifyLabel: 'तुम्ही पात्र का आहात:',
      applyNowBtn: 'अर्ज करा',
      noSchemesInCategory: 'या विभागात योजना नाही. सर्व पाहण्यासाठी "सर्व" दाबा.',
      reasons: {
        reason_farmer: 'शेतकरी म्हणून तुमच्या व्यवसायाशी जुळते',
        reason_rural: 'तुमच्या ग्रामीण किंवा डोंगराळ भागात उपलब्ध',
        reason_income_eligible: 'वार्षिक उत्पन्न मर्यादेत बसते',
        reason_low_income: 'कुटुंब उत्पन्न प्राधान्य मर्यादेत आहे',
        reason_senior_health: 'ज्येष्ठ नागरिकांसाठी प्राधान्य आरोग्य विमा',
        reason_worker: 'असंघटित व शेतमजुरांसाठी उपयुक्त',
        reason_age_60: '६०+ ज्येष्ठ नागरिक निवृत्तीवेतनासाठी पात्र',
        reason_retired: 'नियमित पेन्शन नसलेल्या ज्येष्ठांसाठी मदत',
        reason_homemaker: 'घर सांभाळणाऱ्यांसाठी प्राधान्य गॅस मदत',
        reason_rural_housing: 'तुमच्या भागासाठी ग्रामीण घरकुल अनुदान',
        reason_general_health: 'कुटुंब आरोग्य विमा तपासणीसाठी खुले',
      },
      speakStepPrefix: 'प्रश्न',
      speakResultsSummary: (count) =>
        `तुमच्यासाठी ${count} सरकारी योजना सापडल्या आहेत. कागदपत्रे अपलोड करण्यासाठी अर्ज करा बटण दाबा.`,
    },
    documents: {
      screenTitle: 'कागदपत्रांची यादी',
      selectedSchemeLabel: 'निवडलेली योजना',
      switchSchemeLabel: 'योजना बदला',
      progressLabel: (done, total) => `${total} पैकी ${done} कागदपत्रे अपलोड झाली`,
      allReadyBanner: 'सर्व आवश्यक कागदपत्रे जोडली आहेत. तुम्ही आता अर्ज सबमिट करू शकता.',
      statusLabels: {
        pending: 'बाकी आहे',
        uploaded: 'अपलोड झाले',
        action_required: 'लक्ष आवश्यक',
      },
      tapToUpload: 'फोटो किंवा PDF अपलोड करण्यासाठी टॅप करा',
      tapToReplace: 'बदला',
      removeBtn: 'काढा',
      submitBtn: 'तपासा आणि अर्ज सबमिट करा',
      submitDisabledHint: 'सबमिट करण्यासाठी वरील सर्व आवश्यक कागदपत्रे अपलोड करा.',
      confirmTitle: 'अर्ज सबमिट करायचा का?',
      confirmText: (schemeName, docCount) =>
        `तुम्ही ${schemeName} साठी ${docCount} तपासलेली कागदपत्रे सबमिट करत आहात. यानंतर लगेच स्थिती पाहता येईल.`,
      confirmSubmitBtn: 'निश्चित करा आणि पाठवा',
      cancelBtn: 'मागे जा',
      sheetTitle: 'कागदपत्र जोडा',
      sheetSubtitle: 'चारही कोपरे आणि क्रमांक स्पष्ट दिसतील याची खात्री करा.',
      takePhotoBtn: 'फोटो काढा (कॅमेरा)',
      takePhotoDesc: 'फोन कॅमेऱ्याने त्वरित फोटो काढा',
      chooseFileBtn: 'फोनमधून फाइल निवडा',
      chooseFileDesc: 'तुमच्या डिव्हाइसवरून फोटो किंवा PDF निवडा',
      useSampleBtn: 'नमुना कागदपत्र वापरा (डेमो)',
      useSampleDesc: 'जलद तपासणीसाठी स्पष्ट नमुना आयडी जोडा',
      docDefs: {
        aadhaar: {
          name: 'आधार कार्ड',
          hint: '१२ अंकी क्रमांक स्पष्ट दिसणारा पुढील बाजूचा फोटो',
        },
        bank_passbook: {
          name: 'बँक पासबुक (पहिले पान)',
          hint: 'खाते क्रमांक आणि IFSC कोड स्पष्ट दिसावा',
        },
        income_cert: {
          name: 'उत्पन्न / बीपीएल दाखला',
          hint: 'तहसीलदार किंवा ग्रामपंचायतीने दिलेला',
        },
        land_record: {
          name: 'जमीन मालकी कागदपत्र (७/१२)',
          hint: '७/१२ उतारा किंवा पट्टा कागदपत्र',
        },
        ration_card: {
          name: 'रेशन कार्ड',
          hint: 'अर्जदाराचे नाव असलेले कुटुंब पान',
        },
        age_proof: {
          name: 'वयाचा पुरावा (मतदार कार्ड)',
          hint: 'जन्म वर्ष असलेले कोणतेही सरकारी ओळखपत्र',
        },
      },
      speakSummary: (schemeName, done, total) =>
        `${schemeName} साठी कागदपत्रे. ${total} पैकी ${done} कागदपत्रे अपलोड झाली आहेत.`,
    },
    status: {
      screenTitle: 'अर्जाची स्थिती',
      subtitle: 'प्रत्येक टप्पा पहा आणि अडचण त्वरित सोडवा',
      refLabel: 'संदर्भ क्रमांक',
      submittedOnLabel: 'सबमिट दिनांक',
      overallLabels: {
        in_review: 'अधिकारी तपासणीत',
        action_required: 'सुधारणा आवश्यक',
        submitted: 'सबमिट झाले',
        approved: 'मंजूर',
      },
      justSubmittedBanner: 'अर्ज सबमिट झाला! खालील संदर्भ क्रमांक जतन करून ठेवा.',
      reuploadSuccessBanner: 'कागदपत्र पुन्हा अपलोड झाले! तुमचा अर्ज पुन्हा तपासणीत आहे.',
      attentionTitle: 'पुढे जाण्यासाठी सुधारणा आवश्यक',
      attentionDesc: (docName) =>
        `तुमच्या ${docName} चा फोटो अस्पष्ट असल्याने खाते क्रमांक वाचता आला नाही. कृपया स्पष्ट फोटो अपलोड करा.`,
      reuploadBtn: 'आत्ता पुन्हा अपलोड करा',
      timelineTitle: 'प्रगती टप्पे',
      milestones: {
        submitted: {
          title: 'अर्ज प्राप्त झाला',
          desc: 'फॉर्म आणि कागदपत्रे जनसहाय पोर्टलवर नोंदवली गेली',
        },
        doc_check: {
          title: 'कागदपत्र पडताळणी',
          descOk: 'जोडलेली सर्व ओळखपत्रे व दाखले बरोबर आढळले',
          descAttention: 'बँक पासबुकच्या स्पष्ट फोटोची प्रतीक्षा आहे',
        },
        officer_review: {
          title: 'गट अधिकारी तपासणी',
          desc: 'स्थानिक कल्याण अधिकारी पात्रतेची खात्री करतात',
        },
        disbursal: {
          title: 'थेट बँक हस्तांतरण',
          desc: 'लाभाची रक्कम थेट तुमच्या बँक खात्यात जमा होईल',
        },
      },
      pendingDate: '५–७ दिवसांत अपेक्षित',
      helplineBtn: 'मदत क्रमांक (1800-11-0001)',
      receiptBtn: 'पावती डाउनलोड करा',
      receiptDownloadedMsg: 'अर्जाची पावती तुमच्या डिव्हाइसवर जतन झाली.',
      helplineModalTitle: 'मोफत नागरिक हेल्पलाइन',
      helplineNumber: '1800-11-0001',
      helplineHours: 'आठवड्याचे ७ दिवस · सकाळी ८ ते रात्री ८ मराठी व इतर भाषांमध्ये',
      helplineTip: 'फोन करताना तुमचा संदर्भ क्रमांक जवळ ठेवा.',
      allApplicationsTitle: 'तुमचे सर्व अर्ज',
      speakSummary: (schemeName, statusText) =>
        `${schemeName} ची सद्यस्थिती: ${statusText}.`,
    },
    schemes: {
      pm_kisan: {
        name: 'पीएम-किसान सन्मान निधी',
        shortDesc: 'दरवर्षी ₹६,००० मदत ३ हप्त्यांमध्ये थेट बँक खात्यात.',
        categoryLabel: 'शेती',
      },
      ayushman_bharat: {
        name: 'आयुष्मान भारत (PM-JAY)',
        shortDesc: 'प्रत्येक कुटुंबाला दरवर्षी ₹५,००,००० पर्यंत मोफत रुग्णालय उपचार.',
        categoryLabel: 'आरोग्य',
      },
      ignoaps_pension: {
        name: 'इंदिरा गांधी वृद्धापकाळ पेन्शन',
        shortDesc: '६०+ ज्येष्ठ नागरिकांच्या खात्यात दरमहा थेट पेन्शन.',
        categoryLabel: 'पेन्शन',
      },
      ujjwala_yojana: {
        name: 'पीएम उज्ज्वला योजना',
        shortDesc: 'अनामत रकमेविना मोफत एलपीजी गॅस जोडणी आणि पहिला सिलेंडर.',
        categoryLabel: 'घरकुल व गॅस',
      },
      pm_awas: {
        name: 'पीएम आवास योजना (ग्रामीण)',
        shortDesc: 'पक्के घर बांधण्यासाठी ₹१,२०,००० पर्यंत आर्थिक अनुदान.',
        categoryLabel: 'घरकुल',
      },
    },
  },
};
