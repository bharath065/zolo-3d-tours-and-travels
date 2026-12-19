export const CURRENCIES = {
  INR: { symbol: '₹', rateFromUSD: 84, label: 'INR (₹)' },
  USD: { symbol: '$', rateFromUSD: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rateFromUSD: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rateFromUSD: 0.79, label: 'GBP (£)' },
  AED: { symbol: 'د.إ', rateFromUSD: 3.67, label: 'AED' },
  SGD: { symbol: 'S$', rateFromUSD: 1.34, label: 'SGD (S$)' },
};

export function formatMoney(usdAmount, currencyCode = 'USD') {
  const cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const val = Math.round(Number(usdAmount || 0) * cur.rateFromUSD);
  return `${cur.symbol}${val.toLocaleString('en-IN')}`;
}

export const LANGUAGES = {
  en: { label: 'EN', name: 'English' },
  ta: { label: 'தமிழ்', name: 'Tamil' },
  hi: { label: 'हिन्दी', name: 'Hindi' },
  ml: { label: 'മലയാളം', name: 'Malayalam' },
  te: { label: 'తెలుగు', name: 'Telugu' },
};

const DICT = {
  en: {
    'nav.globe': 'Globe',
    'nav.discover': 'Discover',
    'nav.destinations': 'Destinations',
    'nav.book': 'Book',
    'nav.packages': 'Packages',
    'nav.services': 'Services',
    'nav.more': 'Portals',
    'cta.plan': 'Plan Trip',
    'hero.eyebrow': 'ZOLO TOURS & TRAVELS · LIVE 3D ATLAS',
    'hero.subtitle': 'Spin the planet. Click any glowing beacon to travel inside.',
    'hero.allSpots': 'All 20 Spots ↗',
    'hero.discover': 'Discover Hub',
    'hero.search': 'Search & Book',
    'btn.returnEarth': 'Return to Earth',
    'btn.enquire': 'Enquire Now',
    'btn.viewDetails': 'View Details',
    'btn.bookNow': 'Book Now',
    'booking.step1': 'Travellers',
    'booking.step2': 'Review',
    'booking.step3': 'Payment (Demo)',
    'booking.step4': 'Confirmation',
  },
  ta: {
    'nav.globe': 'பூமி',
    'nav.discover': 'கண்டறிய',
    'nav.destinations': 'இடங்கள்',
    'nav.book': 'முன்பதிவு',
    'nav.packages': 'தொகுப்புகள்',
    'nav.services': 'சேவைகள்',
    'nav.more': 'போர்ட்டல்கள்',
    'cta.plan': 'பயணத் திட்டம்',
    'hero.eyebrow': 'ஜோலோ டூர்ஸ் & டிராவல்ஸ் · நேரடி 3D வரைபடம்',
    'hero.subtitle': 'உலகைச் சுழற்றுங்கள். ஒளிரும் இடத்தைக் கிளிக் செய்து உள்ளே செல்லுங்கள்.',
    'hero.allSpots': 'அனைத்து 20 இடங்கள் ↗',
    'hero.discover': 'டிஸ்கவர் ஹப்',
    'hero.search': 'தேடி முன்பதிவு செய்க',
    'btn.returnEarth': 'பூமிக்குத் திரும்புக',
    'btn.enquire': 'விசாரிக்கவும்',
    'btn.viewDetails': 'விவரங்கள்',
    'btn.bookNow': 'முன்பதிவு செய்',
    'booking.step1': 'பயணிகள்',
    'booking.step2': 'சரிபார்ப்பு',
    'booking.step3': 'கட்டணம் (டெமோ)',
    'booking.step4': 'உறுதிப்படுத்தல்',
  },
  hi: {
    'nav.globe': 'ग्लोब',
    'nav.discover': 'खोजें',
    'nav.destinations': 'गंतव्य',
    'nav.book': 'बुकिंग',
    'nav.packages': 'पैकेज',
    'nav.services': 'सेवाएँ',
    'nav.more': 'पोर्टल',
    'cta.plan': 'ट्रिप प्लान करें',
    'hero.eyebrow': 'ज़ोलो टूर्स एंड ट्रैवल्स · लाइव 3D एटलस',
    'hero.subtitle': 'पृथ्वी को घुमाएं। किसी भी चमकते स्थान पर क्लिक करके अंदर जाएं।',
    'hero.allSpots': 'सभी 20 स्थान ↗',
    'hero.discover': 'डिस्कवर हब',
    'hero.search': 'खोजें और बुक करें',
    'btn.returnEarth': 'पृथ्वी पर लौटें',
    'btn.enquire': 'पूछताछ करें',
    'btn.viewDetails': 'विवरण देखें',
    'btn.bookNow': 'अभी बुक करें',
    'booking.step1': 'यात्री',
    'booking.step2': 'समीक्षा',
    'booking.step3': 'भुगतान (डेमो)',
    'booking.step4': 'पुष्टि',
  },
  ml: {
    'nav.globe': 'ഗ്ലോബ്',
    'nav.discover': 'കണ്ടെത്തുക',
    'nav.destinations': 'സ്ഥലങ്ങൾ',
    'nav.book': 'ബുക്കിംഗ്',
    'nav.packages': 'പാക്കേജുകൾ',
    'nav.services': 'സേവനങ്ങൾ',
    'nav.more': 'പോർട്ടലുകൾ',
    'cta.plan': 'യാത്ര പ്ലാൻ',
    'hero.eyebrow': 'സോളോ ടൂർസ് & ട്രാവൽസ് · ലൈവ് 3D അറ്റ്ലസ്',
    'hero.subtitle': 'ഭൂമിയെ കറക്കൂ. ഏതെങ്കിലും സ്ഥലത്ത് ക്ലിക്ക് ചെയ്ത് ഉള്ളിലേക്ക് കടക്കൂ.',
    'hero.allSpots': '20 സ്ഥലങ്ങൾ ↗',
    'hero.discover': 'ഡിസ്കവർ ഹബ്',
    'hero.search': 'തിരയുക & ബുക്ക് ചെയ്യുക',
    'btn.returnEarth': 'ഭൂമിയിലേക്ക് മടങ്ങുക',
    'btn.enquire': 'അന്വേഷിക്കുക',
    'btn.viewDetails': 'വിശദാംശങ്ങൾ',
    'btn.bookNow': 'ബുക്ക് ചെയ്യുക',
    'booking.step1': 'യാത്രക്കാർ',
    'booking.step2': 'പരിശോധന',
    'booking.step3': 'പേയ്‌മെന്റ് (ഡെമോ)',
    'booking.step4': 'സ്ഥിരീകരണം',
  },
  te: {
    'nav.globe': 'గ్లోబ్',
    'nav.discover': 'అన్వేషించు',
    'nav.destinations': 'గమ్యస్థానాలు',
    'nav.book': 'బుకింగ్',
    'nav.packages': 'ప్యాకేజీలు',
    'nav.services': 'సేవలు',
    'nav.more': 'పోర్టల్స్',
    'cta.plan': 'ట్రిప్ ప్లాన్',
    'hero.eyebrow': 'జోలో టూర్స్ & ట్రావెల్స్ · లైవ్ 3D అట్లాస్',
    'hero.subtitle': 'భూమిని తిప్పండి. ఏదైనా వెలుగుతున్న స్థలాన్ని క్లిక్ చేసి లోపలికి వెళ్ళండి.',
    'hero.allSpots': 'అన్ని 20 స్థలాలు ↗',
    'hero.discover': 'డిస్కవర్ హబ్',
    'hero.search': 'వెతికి బుక్ చేయండి',
    'btn.returnEarth': 'భూమికి తిరిగి వెళ్ళండి',
    'btn.enquire': 'విచారించండి',
    'btn.viewDetails': 'వివరాలు',
    'btn.bookNow': 'బుక్ చేయండి',
    'booking.step1': 'ప్రయాణికులు',
    'booking.step2': 'సమీక్ష',
    'booking.step3': 'చెల్లింపు (డెమో)',
    'booking.step4': 'నిర్ధారణ',
  },
};

export function t(key, lang = 'en') {
  return DICT[lang]?.[key] ?? DICT.en[key] ?? key;
}

export function applyDomTranslations(lang = 'en') {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key, lang);
    if (val) el.textContent = val;
  });
}
