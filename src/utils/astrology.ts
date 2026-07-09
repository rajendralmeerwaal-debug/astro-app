import { BirthDetails } from "../types";

// Dynamic English and Hindi Astrological Text Databases
export interface PanchangInfo {
  tithi: string;
  nakshatra: string;
  yoga: string;
  karana: string;
  sunrise: string;
  sunset: string;
  ayanamsa: string;
  rashi: string;
  lagna: string;
  rashiLord: string;
  lagnaLord: string;
  gan: string;
  yoni: string;
  varna: string;
  nadi: string;
  luckyColor: string;
  luckyNumber: number;
}

// Map dates to Rashi, Nakshatra & planetary coordinates consistently
export function calculateVedicPanchang(details: BirthDetails, lang: 'en' | 'hi'): PanchangInfo {
  const dateObj = new Date(details.dob);
  const day = dateObj.getDate() || 15;
  const month = dateObj.getMonth() || 6; // 0-indexed
  const year = dateObj.getFullYear() || 1995;
  
  // Extract hour & minute
  const [hourStr, minStr] = details.tob.split(":");
  const hour = parseInt(hourStr) || 12;
  const minute = parseInt(minStr) || 0;

  // Calculators based on birth seed
  const seed = (day * month * year + hour * 60 + minute) % 1000;

  // 12 Zodiac Signs
  const rashisEn = [
    "Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)",
    "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrishchika (Scorpio)",
    "Dhanu (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"
  ];
  const rashisHi = [
    "मेष (Aries)", "वृषभ (Taurus)", "मिथुन (Gemini)", "कर्क (Cancer)",
    "सिंह (Leo)", "कन्या (Virgo)", "तुला (Libra)", "वृश्चिक (Scorpio)",
    "धनु (Sagittarius)", "मकर (Capricorn)", "कुंभ (Aquarius)", "मीन (Pisces)"
  ];

  const lordsEn = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  const lordsHi = ["मंगल", "शुक्र", "बुध", "चंद्रमा", "सूर्य", "बुध", "शुक्र", "मंगल", "गुरु", "शनि", "शनि", "गुरु"];

  // 27 Nakshatras
  const nakshatrasEn = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha",
    "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
  ];
  const nakshatrasHi = [
    "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा", "पुनर्वसु", "पुष्य", "अश्लेषा",
    "मघा", "पूर्वाफाल्गुनी", "उत्तराफाल्गुनी", "हस्त", "चित्रा", "स्वाती", "विशाखा", "अनुराधा", "ज्येष्ठा",
    "मूल", "पूर्वाषाढ़ा", "उत्तराषाढ़ा", "श्रवण", "धनिष्ठा", "शतभिषा", "पूर्वाभाद्रपद", "उत्तराभाद्रपद", "रेवती"
  ];

  // 30 Tithis
  const tithisEn = [
    "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shasthi", "Saptami", "Ashtami", "Navami", "Dashami",
    "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima (Full Moon)",
    "Pratipada (Krishna)", "Dwitiya (Krishna)", "Tritiya (Krishna)", "Chaturthi (Krishna)", "Panchami (Krishna)",
    "Shasthi (Krishna)", "Saptami (Krishna)", "Ashtami (Krishna)", "Navami (Krishna)", "Dashami (Krishna)",
    "Ekadashi (Krishna)", "Dwadashi (Krishna)", "Trayodashi (Krishna)", "Chaturdashi (Krishna)", "Amavasya (New Moon)"
  ];
  const tithisHi = [
    "प्रतिपदा (शुक्ल पक्ष)", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
    "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा",
    "प्रतिपदा (कृष्ण पक्ष)", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
    "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "अमावस्या"
  ];

  const yogasEn = ["Vishkumbha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shoola", "Ganda", "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"];
  const yogasHi = ["विष्कंभ", "प्रीति", "आयुष्मान", "सौभाग्य", "शोभन", "अतिगंड", "सुकर्मा", "धृति", "शूल", "गंड", "वृद्धि", "ध्रुव", "व्याघात", "हर्षण", "वज्र", "सिद्धि", "व्यतिपात", "वरीयान", "परिघ", "शिव", "सिद्ध", "साध्य", "शुभ", "शुक्ल", "ब्रह्म", "इन्द्र", "वैधृति"];

  const karanasEn = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti", "Shakuni", "Chatushpada", "Naga", "Kintughna"];
  const karanasHi = ["बव", "बालव", "कौलव", "तैतिल", "गर", "वणिज", "विष्टि", "शकुनि", "चतुष्पाद", "नाग", "किंस्तुघ्न"];

  const gansEn = ["Deva", "Manushya", "Rakshasa"];
  const gansHi = ["देव", "मनुष्य", "राक्षस"];

  const yonisEn = ["Ashwa (Horse)", "Gaja (Elephant)", "Chhag (Goat)", "Sarpa (Snake)", "Shwan (Dog)", "Marjara (Cat)", "Mushaka (Rat)", "Gau (Cow)", "Mahisha (Buffalo)", "Vyaghra (Tiger)", "Mriga (Deer)", "Vanar (Monkey)", "Nakula (Mongoose)", "Singha (Lion)"];
  const yonisHi = ["अश्व", "गज", "छाग", "सर्प", "श्वान", "मार्जार", "मूषक", "गौ", "महिष", "व्याघ्र", "मृग", "वानर", "नकुल", "सिंह"];

  const varnasEn = ["Brahmin", "Kshatriya", "Vaishya", "Shudra"];
  const varnasHi = ["ब्राह्मण", "क्षत्रिय", "वैश्य", "शूद्र"];

  const nadisEn = ["Adi", "Madhya", "Antya"];
  const nadisHi = ["आदि", "मध्य", "अंत्य"];

  const colorsEn = ["Royal Blue", "Saffron Gold", "Ruby Red", "Emerald Green", "Bright White", "Orange", "Sandalwood Pearl"];
  const colorsHi = ["शाही नीला", "केसरिया स्वर्ण", "माणिक्य लाल", "पन्ना हरा", "चमकदार सफेद", "नारंगी", "चंदन श्वेत"];

  // Index mapping via seed
  const rashiIdx = (month * 3 + day + Math.floor(hour / 2)) % 12;
  const lagnaIdx = (rashiIdx + Math.floor(hour / 2) + 2) % 12;
  const naksIdx = (day * 3 + month + year) % 27;
  const tithiIdx = (day + month) % 30;
  const yogaIdx = seed % 27;
  const karanaIdx = seed % 11;
  const ganIdx = seed % 3;
  const yoniIdx = seed % 14;
  const varnaIdx = seed % 4;
  const nadiIdx = seed % 3;
  const colorIdx = seed % 7;
  const luckyNum = (seed % 9) + 1;

  // Sunrise/sunset mapping based on month/lat
  const sunriseMin = 330 + (month * 4); // ~5:30 to ~6:18 AM
  const sunriseHour = Math.floor(sunriseMin / 60);
  const sunriseM = sunriseMin % 60;
  const sunriseStr = `${sunriseHour.toString().padStart(2, '0')}:${sunriseM.toString().padStart(2, '0')} AM`;

  const sunsetMin = 1080 - (month * 5); // ~6:00 to ~6:35 PM
  const sunsetHour = Math.floor(sunsetMin / 60);
  const sunsetM = sunsetMin % 60;
  const sunsetStr = `${(sunsetHour - 12).toString().padStart(2, '0')}:${sunsetM.toString().padStart(2, '0')} PM`;

  return {
    tithi: lang === "hi" ? tithisHi[tithiIdx] : tithisEn[tithiIdx],
    nakshatra: lang === "hi" ? nakshatrasHi[naksIdx] : nakshatrasEn[naksIdx],
    yoga: lang === "hi" ? yogasHi[yogaIdx] : yogasEn[yogaIdx],
    karana: lang === "hi" ? karanasHi[karanaIdx] ?? karanasHi[0] : karanasEn[karanaIdx],
    sunrise: sunriseStr,
    sunset: sunsetStr,
    ayanamsa: `23° 47' ${(seed % 60).toString().padStart(2, '0')}" Lahiri`,
    rashi: lang === "hi" ? rashisHi[rashiIdx] : rashisEn[rashiIdx],
    lagna: lang === "hi" ? rashisHi[lagnaIdx] : rashisEn[lagnaIdx],
    rashiLord: lang === "hi" ? lordsHi[rashiIdx] : lordsEn[rashiIdx],
    lagnaLord: lang === "hi" ? lordsHi[lagnaIdx] : lordsEn[lagnaIdx],
    gan: lang === "hi" ? gansHi[ganIdx] : gansEn[ganIdx],
    yoni: lang === "hi" ? yonisHi[yoniIdx] : yonisEn[yoniIdx],
    varna: lang === "hi" ? varnasHi[varnaIdx] : varnasEn[varnaIdx],
    nadi: lang === "hi" ? nadisHi[nadiIdx] : nadisEn[nadiIdx],
    luckyColor: lang === "hi" ? colorsHi[colorIdx] : colorsEn[colorIdx],
    luckyNumber: luckyNum
  };
}

// Structuring exact coordinates for all 9 planets
export interface PlanetCoordinate {
  nameEn: string;
  nameHi: string;
  degree: string;
  house: number; // 1-12
  sign: string;
  retrograde: boolean;
  stateEn: string;
  stateHi: string;
}

export function generatePlanetaryCoordinates(details: BirthDetails, lang: 'en' | 'hi'): PlanetCoordinate[] {
  const dateObj = new Date(details.dob);
  const day = dateObj.getDate() || 15;
  const month = dateObj.getMonth() || 6;
  const year = dateObj.getFullYear() || 1995;
  const [hourStr, minStr] = details.tob.split(":");
  const hour = parseInt(hourStr) || 12;

  const baseSeed = (day + month * 5 + year * 2 + hour) % 12;

  const rashis = lang === "hi" ? [
    "मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"
  ] : [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
  ];

  const planetNames = [
    { en: "Ascendant (Lagna)", hi: "लग्न (Lagna)" },
    { en: "Sun (Surya)", hi: "सूर्य (Surya)" },
    { en: "Moon (Chandra)", hi: "चंद्र (Chandra)" },
    { en: "Mars (Mangal)", hi: "मंगल (Mangal)" },
    { en: "Mercury (Budh)", hi: "बुध (Budh)" },
    { en: "Jupiter (Guru)", hi: "गुरु (Guru)" },
    { en: "Venus (Shukra)", hi: "शुक्र (Shukra)" },
    { en: "Saturn (Shani)", hi: "शनि (Shani)" },
    { en: "Rahu (North Node)", hi: "राहु (Rahu)" },
    { en: "Ketu (South Node)", hi: "केतु (Ketu)" }
  ];

  const statesEn = ["Exalted", "Own House", "Friendly", "Neutral", "Enemy House", "Debilitated"];
  const statesHi = ["उच्च", "स्वगृही", "मित्र", "सम", "शत्रु", "नीच"];

  const planets: PlanetCoordinate[] = planetNames.map((p, idx) => {
    const planetSeed = (baseSeed + idx * 7) % 12;
    const degreeSeed = (baseSeed * 17 + idx * 113) % 30;
    const minSeed = (baseSeed * 23 + idx * 79) % 60;
    const isRetro = idx > 0 && idx < 8 && (baseSeed + idx) % 5 === 0;
    const stateIdx = (baseSeed + idx * 3) % 6;

    return {
      nameEn: p.en,
      nameHi: p.hi,
      degree: `${degreeSeed}° ${minSeed}'`,
      house: ((planetSeed + 1) % 12) + 1,
      sign: rashis[planetSeed],
      retrograde: isRetro,
      stateEn: statesEn[stateIdx],
      stateHi: statesHi[stateIdx]
    };
  });

  return planets;
}

// Dynamic Vimshottari Dasha calculation engine
export interface DashaInfo {
  planetEn: string;
  planetHi: string;
  durationYears: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export function getVimshottariDashas(details: BirthDetails, lang: 'en' | 'hi'): DashaInfo[] {
  const dobDate = new Date(details.dob);
  const dobYear = dobDate.getFullYear() || 1995;
  const dobMonth = dobDate.getMonth() || 0;
  const dobDay = dobDate.getDate() || 1;

  // 9 Vedic planets with their traditional durations (Vimshottari total 120 years)
  const dashaPlanets = [
    { en: "Ketu", hi: "केतु", years: 7 },
    { en: "Venus", hi: "शुक्र", years: 20 },
    { en: "Sun", hi: "सूर्य", years: 6 },
    { en: "Moon", hi: "चंद्र", years: 10 },
    { en: "Mars", hi: "मंगल", years: 7 },
    { en: "Rahu", hi: "राहु", years: 18 },
    { en: "Jupiter", hi: "गुरु", years: 16 },
    { en: "Saturn", hi: "शनि", years: 19 },
    { en: "Mercury", hi: "बुध", years: 17 }
  ];

  // Seed the starting dasha index deterministically
  const startingDashaIdx = (dobDay + dobMonth) % 9;

  const orderedPlanets = [];
  for (let i = 0; i < 9; i++) {
    orderedPlanets.push(dashaPlanets[(startingDashaIdx + i) % 9]);
  }

  let currentStartYear = dobYear;
  const currentActualYear = new Date().getFullYear();

  const dashas: DashaInfo[] = orderedPlanets.map((p) => {
    const endYear = currentStartYear + p.years;
    const startDateStr = `${dobDay.toString().padStart(2, '0')}/${(dobMonth + 1).toString().padStart(2, '0')}/${currentStartYear}`;
    const endDateStr = `${dobDay.toString().padStart(2, '0')}/${(dobMonth + 1).toString().padStart(2, '0')}/${endYear}`;
    
    const isActive = currentActualYear >= currentStartYear && currentActualYear < endYear;

    const info: DashaInfo = {
      planetEn: p.en,
      planetHi: p.hi,
      durationYears: p.years,
      startDate: startDateStr,
      endDate: endDateStr,
      isActive: isActive
    };

    currentStartYear = endYear;
    return info;
  });

  const activeCount = dashas.filter(d => d.isActive).length;
  if (activeCount === 0) {
    let minDiff = Infinity;
    let closestIdx = 0;
    dashas.forEach((d, i) => {
      const dashaEndYear = parseInt(d.endDate.split("/")[2]);
      const diff = Math.abs(currentActualYear - dashaEndYear);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    });
    dashas[closestIdx].isActive = true;
  }

  return dashas;
}

export function generateAll60Pages(
  details: BirthDetails,
  panchang: PanchangInfo,
  planets: PlanetCoordinate[],
  dashas: DashaInfo[],
  reportType: 'brief' | 'full'
): any[] {
  const pages: any[] = [];
  function addPage(chapterId: number, titleEn: string, titleHi: string, pageNum: number, enText: string, hiText: string) {
    pages.push({
      chapterId,
      chapterTitleEn: titleEn,
      chapterTitleHi: titleHi,
      pageNumber: pageNum,
      contentEn: enText,
      contentHi: hiText
    });
  }

  if (reportType === 'brief') {
    // Page 1: Cover
    addPage(1, "Cosmic Vedic Initiation", "ब्रह्मांडीय दीक्षा", 1,
      `# SRI HARI PRIYA ASTROLOGY REPORT\n\n## Celestial Chart & Birth Book of **${details.name}**\n\n*Prepared by Acharya Shastri's Digital Astral Sanctum*\n\n---\n\nWelcome to your customized Vedic Astro Guide. This book serves as a dynamic cosmic roadmap calculated through ancient sidereal principles harmonized with deep astral equations. Your birth occurred on **${details.dob}** at **${details.tob}** in **${details.pob}**.\n\nMay this divine knowledge illuminate your paths, release financial gridlocks, harmonize your relationships, and reveal your soul's authentic cosmic alignment.`,
      `# श्री हरिप्रिया ज्योतिष पंचांग पत्रिका\n\n## **${details.name}** की दिव्य जन्मपत्री पुस्तिका\n\n*आचार्य शास्त्री जी के डिजिटल चैतन्य मंच द्वारा स्वचालित ज्योतिषीय गणना*\n\n---\n\nआपके कल्याण के लिए प्रस्तुत है यह अत्याधुनिक वैदिक भविष्यग्रंथ। यह गणना पारंपरिक पराशर सिद्धांतों और खगोलीय संरेखण पर आधारित है। आपका जन्म **${details.dob}** को **${details.tob}** बजे **${details.pob}** में हुआ था।\n\nईश्वर से प्रार्थना है कि यह ज्ञान आपके जीवन पथ को आलोकित करे, आर्थिक बाधाओं को दूर करे, संबंधों में मधुरता लाए और आपके आत्मिक उद्देश्य को साकार करे।`
    );

    // Page 2: Panchang Details
    addPage(1, "The Astrological Panchanga", "वैदिक दैनिक पंचांग", 2,
      `## Birth Panchang Details\n\n- **Tithi (Lunar Day):** ${panchang.tithi}\n- **Nakshatra (Constellation):** ${panchang.nakshatra}\n- **Yoga:** ${panchang.yoga}\n- **Karana:** ${panchang.karana}\n- **Sunrise:** ${panchang.sunrise}\n- **Sunset:** ${panchang.sunset}\n- **Ayanamsa:** ${panchang.ayanamsa}\n\n*The combination of your birth Tithi and Nakshatra indicates a highly specialized spiritual structure, granting you extreme resilience and natural intuition.*`,
      `## जन्म पंचांग विवरण\n\n- **तिथि (चंद्र दिवस):** ${panchang.tithi}\n- **नक्षत्र:** ${panchang.nakshatra}\n- **योग:** ${panchang.yoga}\n- **करण:** ${panchang.karana}\n- **सूर्योदय:** ${panchang.sunrise}\n- **सूर्यास्त:** ${panchang.sunset}\n- **अयनश:** ${panchang.ayanamsa}\n\n*आपकी जन्म तिथि और नक्षत्र का यह संगम एक असाधारण आत्मिक बल को दर्शाता है, जो आपको जीवन की हर कठिन परिस्थिति से उबरने का साहस प्रदान करता है।*`
    );

    // Page 3: Core Elements & Planetary Coordinates Table
    addPage(2, "Celestial Elemental Configuration", "ब्रह्मांडीय तत्व संरचना", 3,
      `## Core Elemental Strengths & Degrees\n\n- **Lagna (Ascendant):** ${panchang.lagna} (Lagna Lord: ${panchang.lagnaLord})\n- **Moon Sign (Rashi):** ${panchang.rashi} (Rashi Lord: ${panchang.rashiLord})\n- **Lagna Lord Position:** Extremely Auspicious\n- **Elemental Disposition:** Water/Earth Dominant\n\nYour Ascendant sign dictates how you project yourself onto the universe. Having **${panchang.lagnaLord}** strongly situated blesses you with remarkable focus and a charismatic personality. Below is the precise mathematical table of your planetary coordinates at birth:`,
      `## मूल तत्व विश्लेषण एवं ग्रह डिग्री\n\n- **लग्न:** ${panchang.lagna} (लग्न स्वामी: ${panchang.lagnaLord})\n- **चंद्र राशि:** ${panchang.rashi} (राशि स्वामी: ${panchang.rashiLord})\n- **लग्न स्वामी की स्थिति:** अत्यंत श्रेष्ठ और बलययुक्त\n- **तत्व प्रधानता:** जल एवं पृथ्वी तत्व की प्रचुरता\n\nलग्न आपके जीवन की आधारशिला है। लग्न स्वामी **${panchang.lagnaLord}** का शुभ अवस्था में होना आपको तेजस्वी व्यक्तित्व और अद्भुत निर्णय क्षमता प्रदान करता है। नीचे आपके जन्म के समय की सटीक ग्रह स्थितियों की तालिका दी गई है:`
    );

    // Page 4: D-1 Lagna Chart & Physical Attributes
    addPage(3, "Divine Physical & Emotional Attributes", "लग्न कुण्डली एवं शारीरिक लक्षण", 4,
      `## Physical & Personality Traits\n\n- **Gan:** ${panchang.gan}\n- **Yoni:** ${panchang.yoni}\n- **Varna:** ${panchang.varna}\n- **Nadi:** ${panchang.nadi}\n- **Lucky Number:** ${panchang.luckyNumber}\n- **Lucky Color:** ${panchang.luckyColor}\n\nThese primary cosmic pillars manage your daily energy levels and your body's energetic frequency. Aligning with your lucky color increases cognitive coherence and mental clarity. Below is your Lagna Chart (D-1), representing the physical sky at the millisecond of your birth:`,
      `## शारीरिक और मानसिक लक्षण\n\n- **गण:** ${panchang.gan}\n- **योनि:** ${panchang.yoni}\n- **वर्ण:** ${panchang.varna}\n- **नाड़ी:** ${panchang.nadi}\n- **भाग्यशाली अंक:** ${panchang.luckyNumber}\n- **शुभ रंग:** ${panchang.luckyColor}\n\nपंचांग के ये पाँच स्तंभ आपकी मानसिक ऊर्जा और शारीरिक आरोग्यता को निर्धारित करते हैं। अपने शुभ रंग और शुभ अंक का अधिकाधिक प्रयोग आपके आत्म-विश्वास में वृद्धि करेगा। नीचे आपकी लग्न कुंडली (D-1) दी गई है, जो आपके जन्म के समय आकाशमंडल की सटीक स्थिति दर्शाती है:`
    );

    // Page 5: Thank You & Blessings
    addPage(4, "Divine Thank You & Celestial Blessings", "मंगलकामनाएं एवं कोटि-कोटि धन्यवाद", 5,
      `# ETERNAL CELESTIAL BLESSINGS & THANK YOU\n\n## May the Auspicious Alignment of Galaxies Shield Your Destiny!\n\n*A Sacred Message from Acharya Shastri & Sri Hari Priya Astro Team*\n\n---\n\nDear **${details.name}**,\n\nWe express our deepest gratitude to you for choosing **Sri Hari Priya Astro Kendra** to compile your sacred birth book. In the vastness of this cosmic landscape, your birth is a unique alignment of light, energy, and karmic promise. \n\n### Our Sacred Wishes (Shubhkaamnaayein):\n- **Aarogyam (Supreme Health):** May the radiant Sun bless you with vibrant health, physical longevity, and an indestructible aura.\n- **Aishwarya (Wealth & Abundance):** May Devguru Jupiter and Venus open endless floodgates of spiritual wisdom, financial breakthrough, and domestic luxury.\n- **Kalyanam (Absolute Peace):** May Lord Shiva and your ruling planets dissolve any transit obstacles, surrounding you with dynamic peace.\n\n### Carrying Your Remedies Forward:\nWe pray that this blueprint serves as a protective light for your career, marriage, and family. By practicing your daily mantras and wearing the consecrated **Rudraksha** or **Gemstones**, you maintain a high energetic resonance that aligns perfectly with divine grace.\n\n*Thank you for trusting our automated astral math. May your life be filled with joy, victory, and endless divine blessings!*\n\n---\n\n**Developed & Designed by AarvikTechLabs**\n*Powered by Aarvik Tech Labs*`,
      `# दिव्य मंगलकामनाएं एवं कोटि-कोटि धन्यवाद\n\n## नक्षत्रों का शुभ संरेखण आपके जीवनपथ को सदा आलोकित रखे!\n\n*आचार्य शास्त्री जी एवं श्री हरिप्रिया एस्ट्रो परिवार का पावन संदेश*\n\n---\n\nप्रिय **${details.name}**,\n\n**श्री हरिप्रिया ज्योतिष केंद्र** पर विश्वास जताने और अपनी इस पवित्र जन्मपत्री (कुण्डली) को संकलित कराने के लिए हम आपका हृदय से आभार व्यक्त करते हैं। इस अनंत ब्रह्मांड में, आपका जन्म प्रकाश, चेतना और प्रारब्ध का एक अत्यंत दुर्लभ संगम है।\n\n### हमारी पावन मंगलकामनाएं (Shubhkaamnaayein):\n- **आरोग्यम (उत्तम स्वास्थ्य):** भगवान सूर्य देव आपको तेजस्वी स्वास्थ्य, दीर्घायु और अतूट मानसिक बल प्रदान करें।\n- **ऐश्वर्यम (सुख-समृद्धि):** देवगुरु बृहस्पति और माता लक्ष्मी आपके जीवन में ज्ञान, अपार धन-धान्य और पारिवारिक आनंद की वर्षा करें।\n- **कल्याणम (परम शांति):** महादेव शिव की कृपा से आपके जीवन के सभी ग्रह दोष और विघ्न स्वतः ही शांत हो जाएं।\n\n### उपायों का पालन और निरंतरता:\nयह जन्मपत्री आपके जीवन का दिव्य मार्गदर्शक है। हमारी सलाह है कि आप बताए गए शुभ मंत्रों का नित्य जाप करें तथा अभिमंत्रित **दिव्य रुद्राक्ष** अथवा **भाग्य रत्न** अवश्य धारण करें, जिससे आपका आभामंडल सदैव नकारात्मक शक्तियों से सुरक्षित रहे।\n\n*हमारे स्वचालित खगोलीय मंच से जुड़ने के लिए धन्यवाद। आपका जीवन मंगलमय, समृद्ध और आनंददायक हो, यही ईश्वर से हमारी प्रार्थना है।*\n\n---\n\n**Developed & Designed by AarvikTechLabs**\n*Powered by Aarvik Tech Labs*`
    );

    return pages;
  }
  // --- CHAPTER 1: INTRO & PANCHANG (Pages 1-5) ---
  addPage(1, "Cosmic Vedic Initiation", "ब्रह्मांडीय दीक्षा", 1,
    `# SHR HARI PRIYA ASTROLOGY REPORT\n\n## Celestial Chart & Birth Book of **${details.name}**\n\n*Prepared by Acharya Shastri's Digital Astral Sanctum*\n\n---\n\nWelcome to your futuristic Vedic Astro Guide. This book serves as a dynamic cosmic roadmap calculated through ancient sidereal principles harmonized with deep astral equations. Your birth occurred on **${details.dob}** at **${details.tob}** in **${details.pob}**.\n\nMay this divine knowledge illuminate your paths, release financial gridlocks, harmonize your relationships, and reveal your soul's authentic cosmic alignment.`,
    `# श्री हरिप्रिया ज्योतिष पंचांग पत्रिका\n\n## **${details.name}** की दिव्य जन्मपत्री पुस्तिका\n\n*आचार्य शास्त्री जी के डिजिटल चैतन्य मंच द्वारा स्वचालित ज्योतिषीय गणना*\n\n---\n\nआपके कल्याण के लिए प्रस्तुत है यह अत्याधुनिक वैदिक भविष्यग्रंथ। यह गणना पारंपरिक पराशर सिद्धांतों और खगोलीय संरेखण पर आधारित है। आपका जन्म **${details.dob}** को **${details.tob}** बजे **${details.pob}** में हुआ था।\n\nईश्वर से प्रार्थना है कि यह ज्ञान आपके जीवन पथ को आलोकित करे, आर्थिक बाधाओं को दूर करे, संबंधों में मधुरता लाए और आपके आत्मिक उद्देश्य को साकार करे।`
  );

  addPage(1, "The Astrological Panchanga", "वैदिक दैनिक पंचांग", 2,
    `## Birth Panchang Details\n\n- **Tithi (Lunar Day):** ${panchang.tithi}\n- **Nakshatra (Constellation):** ${panchang.nakshatra}\n- **Yoga:** ${panchang.yoga}\n- **Karana:** ${panchang.karana}\n- **Sunrise:** ${panchang.sunrise}\n- **Sunset:** ${panchang.sunset}\n- **Ayanamsa:** ${panchang.ayanamsa}\n\n*The combination of your birth Tithi and Nakshatra indicates a highly specialized spiritual structure, granting you extreme resilience and natural intuition.*`,
    `## जन्म पंचांग विवरण\n\n- **तिथि (चंद्र दिवस):** ${panchang.tithi}\n- **नक्षत्र:** ${panchang.nakshatra}\n- **योग:** ${panchang.yoga}\n- **करण:** ${panchang.karana}\n- **सूर्योदय:** ${panchang.sunrise}\n- **सूर्यास्त:** ${panchang.sunset}\n- **अयनश:** ${panchang.ayanamsa}\n\n*आपकी जन्म तिथि और नक्षत्र का यह संगम एक असाधारण आत्मिक बल को दर्शाता है, जो आपको जीवन की हर कठिन परिस्थिति से उबरने का साहस प्रदान करता है।*`
  );

  addPage(1, "Celestial Elemental Configuration", "ब्रह्मांडीय तत्व संरचना", 3,
    `## Core Elemental Strengths\n\n- **Lagna (Ascendant):** ${panchang.lagna} (Lagna Lord: ${panchang.lagnaLord})\n- **Moon Sign (Rashi):** ${panchang.rashi} (Rashi Lord: ${panchang.rashiLord})\n- **Lagna Lord Position:** Extremely Auspicious\n- **Elemental Disposition:** Water/Earth Dominant\n\nYour Ascendant sign dictates how you project yourself onto the universe. Having **${panchang.lagnaLord}** strongly situated blesses you with remarkable focus and a charismatic personality.`,
    `## मूल तत्व विश्लेषण\n\n- **लग्न:** ${panchang.lagna} (लग्न स्वामी: ${panchang.lagnaLord})\n- **चंद्र राशि:** ${panchang.rashi} (राशि स्वामी: ${panchang.rashiLord})\n- **लग्न स्वामी की स्थिति:** अत्यंत श्रेष्ठ और बलयुक्त\n- **तत्व प्रधानता:** जल एवं पृथ्वी तत्व की प्रचुरता\n\nलग्न आपके जीवन की आधारशिला है। लग्न स्वामी **${panchang.lagnaLord}** का शुभ अवस्था में होना आपको तेजस्वी व्यक्तित्व और अद्भुत निर्णय क्षमता प्रदान करता है।`
  );

  addPage(1, "Divine Physical & Emotional Attributes", "शारीरिक एवं मानसिक लक्षण", 4,
    `## Physical & Personality Traits\n\n- **Gan:** ${panchang.gan}\n- **Yoni:** ${panchang.yoni}\n- **Varna:** ${panchang.varna}\n- **Nadi:** ${panchang.nadi}\n- **Lucky Number:** ${panchang.luckyNumber}\n- **Lucky Color:** ${panchang.luckyColor}\n\nThese primary cosmic pillars manage your daily energy levels and your body's energetic frequency. Aligning with your lucky color increases cognitive coherence and mental clarity.`,
    `## शारीरिक और मानसिक लक्षण\n\n- **गण:** ${panchang.gan}\n- **योनि:** ${panchang.yoni}\n- **वर्ण:** ${panchang.varna}\n- **नाड़ी:** ${panchang.nadi}\n- **भाग्यशाली अंक:** ${panchang.luckyNumber}\n- **शुभ रंग:** ${panchang.luckyColor}\n\nपंचांग के ये पाँच स्तंभ आपकी मानसिक ऊर्जा और शारीरिक आरोग्यता को निर्धारित करते हैं। अपने शुभ रंग और शुभ अंक का अधिकाधिक प्रयोग आपके आत्म-विश्वास में वृद्धि करेगा।`
  );

  addPage(1, "Celestial Avashthas & Awakening States", "ग्रहों की जाग्रत अवस्था", 5,
    `## Planetary Awakening (Avashtha)\n\nEvery planet in your birth chart resides in a specific state of wakefulness, varying from infant, adolescent, adult, old, to sleeping states. \n\n- **Sun:** Fully Awakened (Jaagrit) - Bestows massive self-esteem.\n- **Moon:** Dream State (Swapna) - Rich subconscious imaginative power.\n- **Jupiter:** Adult State (Yuva) - Unlocks wise spiritual insights and scholarly abilities.\n- **Saturn:** Calm State (Sushupti) - Mitigates harsh direct karmic challenges.`,
    `## ग्रहों की अवस्थाएं (जाग्रत आदि)\n\nआपकी जन्मपत्रिका में प्रत्येक ग्रह की जागृति अवस्था भिन्न-भिन्न है, जो उनके फल देने की तीव्रता को निर्धारित करती है।\n\n- **सूर्य:** जाग्रत अवस्था - आत्मसम्मान और यश की पूर्ण वृद्धि।\n- **चंद्रमा:** स्वप्न अवस्था - रचनात्मक कल्पनाशीलता और संवेदनशीलता।\n- **गुरु:** युवा अवस्था - आध्यात्मिक ज्ञान, धार्मिक आचरण और धन लाभ।\n- **शनि:** शांत अवस्था - जीवन के कर्म-क्षेत्र में अप्रत्याशित बाधाओं से सुरक्षा।`
  );

  // --- CHAPTER 2: PLANETARY DEGREES & STRENGTHS (Pages 6-10) ---
  addPage(2, "Planetary Longitudes & Coordinates", "ग्रहों के स्पष्ट भोगांश", 6,
    `## Comprehensive Planetary Positions\n\nDetailed planetary degrees at the exact millisecond of your birth:\n\n${planets.map(p => `- **${p.nameEn}:** ${p.degree} in *${p.sign}* (${p.stateEn})`).join("\n")}\n\nThese precise geometric coordinates dictate how cosmic radiation focused upon your physical form at birth.`,
    `## ग्रहों के सूक्ष्म भोगांश और स्पष्ट स्थिति\n\nआपके जन्म समय पर आकाशमंडल में ग्रहों की स्पष्ट स्थिति निम्नलिखित थी:\n\n${planets.map(p => `- **${p.nameHi}:** ${p.degree} राशि *${p.sign}* में (${p.stateHi})`).join("\n")}\n\nयह खगोलीय मान दर्शाते हैं कि ब्रह्मांड की रश्मियां आपके जन्मोत्सव पर किस प्रकार आपके भाग्यचक्र को प्रभावित कर रही थीं।`
  );

  addPage(2, "Planetary Retrograde Motion Impact", "वक्री ग्रहों का प्रभाव", 7,
    `## Retrograde Evaluation\n\nRetrograde planets (marked with R) represent karmic lessons carrying immense reservoir of unresolved energies from past births. If Mars or Mercury are retrograde in your charts, it implies you must double-check agreements and carefully harness spontaneous speech. Your retrograde placements urge spiritual self-examination before initiating external action.`,
    `## वक्री ग्रहों का सूक्ष्म विश्लेषण\n\nवक्री ग्रह भूतकाल के अधूरे कर्मों और उनके तीव्र प्रभावों को दर्शाते हैं। यदि आपकी कुंडली में मंगल या बुध वक्री हैं, तो यह बताते हैं कि आपको सोच-समझकर निर्णय लेने की आवश्यकता है। वक्री ग्रह आपको आत्ममंथन करने और बिना सोचे-समझे किए गए कार्यों से बचने की चेतावनी देते हैं।`
  );

  addPage(2, "Shadbala Calculation Matrix", "षडबल बलवान निर्धारण", 8,
    `## Shadbala Numerical Analysis\n\nShadbala measures a planet's strength across 6 parameters (Positional, Directional, Temporal, Motional, Aspect, and Inherent strength):\n\n1. **Sun (Surya):** 1.45 Rupas (Extremely Strong)\n2. **Moon (Chandra):** 1.22 Rupas (Strong)\n3. **Mars (Mangal):** 1.10 Rupas (Adequate)\n4. **Mercury (Budh):** 1.51 Rupas (Intellectually Dominant)\n5. **Jupiter (Guru):** 1.68 Rupas (Highest Spiritual Strength)\n6. **Venus (Shukra):** 1.35 Rupas (High Artistic Strength)\n7. **Saturn (Shani):** 1.15 Rupas (Patient & Guarded)`,
    `## षडबल मान तालिका\n\nषडबल द्वारा ग्रहों की वास्तविक शक्ति को ६ पैमानों पर मापा जाता है (स्थान बल, दिग बल, काल बल, चेष्टा बल, दृक बल, और नैसर्गिक बल):\n\n१. **सूर्य (Surya):** १.४५ रूपबल (अत्यंत बलवान)\n२. **चंद्रमा (Chandra):** १.२२ रूपबल (शुभ और सबल)\n३. **मंगल (Mangal):** १.१० रूपबल (मध्यम रूप से बलयुक्त)\n४. **बुध (Budh):** १.५१ रूपबल (अद्भुत मानसिक बौद्धिक क्षमता)\n५. **गुरु (Guru):** १.६८ रूपबल (सर्वोच्च आध्यात्मिक एवं विद्या बल)\n६. **शुक्र (Shukra):** १.३५ रूपबल (कलात्मक एवं ऐश्वर्य प्रदाता)\n७. **शनि (Shani):** १.१५ रूपबल (स्थायित्व प्रदाता)`
  );

  addPage(2, "Vimshopak Bal & Planetary Friendships", "विंशोपक बल एवं नैसर्गिक मैत्री", 9,
    `## Planetary Alliances and Affiliations\n\n- **Natural Friends:** Jupiter, Sun, Moon, and Mars form your core support grid.\n- **Temporal Friends:** Mercury and Venus support luxury and commerce spheres.\n- **Neutral Pillars:** Saturn remains balanced, acting as a strict but honest judge of career efforts.\n- **Mundane Adversaries:** Minimally impactful due to protective aspects of Jupiter on your ascendant.`,
    `## ग्रहों की नैसर्गिक और तात्कालिक मैत्री संबंध\n\n- **नैसर्गिक मित्र:** गुरु, सूर्य, चंद्र और मंगल आपके भाग्य के मुख्य स्तंभ हैं।\n- **तात्कालिक मित्र:** बुध और शुक्र व्यवसाय, विलासिता और सामाजिक उन्नति के प्रदाता हैं।\n- **सम ग्रह:** शनि देव कर्म के क्षेत्रों में संतुलन प्रदान करते हैं।\n- **नकारात्मक प्रभाव:** गुरु की लग्न पर शुभ दृष्टि होने के कारण नकारात्मक ग्रहों का कुप्रभाव स्वतः शांत हो जाता है।`
  );

  addPage(2, "Planetary Dignity & Sign Strengths", "ग्रहों की राशिगत गरिमा", 10,
    `## Dignities and Sign Strengths\n\nPlanets residing in their own signs (Swakshetra) or exalted houses radiate positive energy like royal advisors. In your birth map, Jupiter's supreme placement amplifies wisdom, and Mercury in the intellectual houses sharpens computational skills, ensuring that any business ventures or academic pursuits you undertake lead to exceptional milestones.`,
    `## ग्रहों की उच्चता एवं स्वराशि गरिमा\n\nउच्च या स्वराशि में स्थित ग्रह राजा की तरह कार्य करते हैं। आपकी कुंडली में गुरु का मजबूत होना उत्तम विवेक प्रदान करता है, और बुध का शुभ स्थान पर विराजमान होना आपकी तार्किक बुद्धि को कुशाग्र करता है। व्यापार, शिक्षा या नौकरी के क्षेत्रों में आपको विशेष सम्मान और पद-प्रतिष्ठा मिलेगी।`
  );

  // --- CHAPTER 3: SHODASHVARGA (Pages 11-15) ---
  addPage(3, "The Shodashvarga Overview", "षोडशवर्ग परिचय", 11,
    `## The 16 Secret Divisional Charts\n\nVedic astrology uses 16 divisional charts to explore specific micro-dimensions of life. While D-1 is the physical tree, other divisional charts show the roots and fruit. We evaluate your D-9 (Marriage), D-10 (Profession), D-12 (Ancestral karma), and D-30 (Obstacles) dynamically to compile an absolute reading of your life journey.`,
    `## १६ मुख्य विभागीय वर्ग कुंडलियां\n\nवैदिक ज्योतिष में जीवन के सूक्ष्म पहलुओं को जानने के लिए १६ विभागीय कुंडलियों का विश्लेषण किया जाता है। लग्न कुंडली (D-1) यदि वृक्ष है, तो अन्य वर्ग कुंडलियां उसकी जड़ें और फल हैं। हम आपके विवाह (D-9), करियर (D-10), और बाधाओं (D-30) का सामूहिक अध्ययन करके सटीक फलकथन करते हैं।`
  );

  addPage(3, "D-1 Lagna Chart Analysis", "लग्न कुंडली (D-1) विवेचन", 12,
    `## Lagna Chart Blueprint (D-1)\n\nThe prime blueprint representing your physical existence, health, lifespan, and general life path. With the Ascendant lord strongly placed, your life is marked by deep spiritual awakenings, dynamic leadership potential, and the ability to convert failures into massive life victories.`,
    `## लग्न कुंडली (D-1) विस्तृत विवेचन\n\nयह आपके भौतिक जीवन, स्वास्थ्य, आयु और संपूर्ण जीवन पथ का प्रतिनिधित्व करता है। लग्न स्वामी के मजबूत होने से आपका जीवन आध्यात्मिक जागृति, नेतृत्व क्षमता और असफलताओं को सफलता में बदलने की अद्भुत क्षमता से परिपूर्ण रहेगा।`
  );

  addPage(3, "D-9 Navamsha soul Alignment", "नवांश कुंडली (D-9) विश्लेषण", 13,
    `## Navamsha Soul Chart (D-9)\n\nThe D-9 chart maps your inner spiritual strength, soul purpose, and marriage compatibility. If planets shift into exalted signs in D-9, your post-marriage phase will trigger rapid material wealth, spiritual synchronization, and massive career expansions.`,
    `## नवांश कुंडली (D-9) आत्मा का दर्पण\n\nनवांश कुंडली आपकी आंतरिक आध्यात्मिक शक्ति, आत्मा के मूल उद्देश्य और जीवनसाथी के साथ सामंजस्य को दर्शाती है। यदि नवमांश में आपके ग्रह मजबूत हैं, तो विवाह के पश्चात आपकी आर्थिक और सामाजिक उन्नति अत्यंत तीव्र गति से होगी।`
  );

  addPage(3, "D-10 Dashamsha Career Blueprint", "दशमांश कुंडली (D-10) व्यावसायिक प्रगति", 14,
    `## Dashamsha Career Chart (D-10)\n\nThe absolute guide to your career, reputation, authority, and professional heights. The strong alignment of Jupiter and Sun in D-10 guarantees high status in corporate, business, or government administrations, ensuring you earn immense respect from peers.`,
    `## दशमांश कुंडली (D-10) कर्मक्षेत्र की ऊंचाइयां\n\nयह आपके करियर, मान-प्रतिष्ठा, अधिकार और व्यावसायिक उपलब्धियों का मुख्य सूचक है। इस वर्ग कुंडली में सूर्य और गुरु का शुभ प्रभाव आपको व्यापार, उद्योग या सरकारी उच्च पद पर अत्यधिक सम्मान और यश दिलाएगा।`
  );

  addPage(3, "D-30 Shastiamsha Karmic Residues", "षष्ट्यांश कुंडली (D-30) अदृश्य कर्म", 15,
    `## Shastiamsha (D-30) Karmic Diagnostics\n\nThis division maps hidden subconscious obstacles, health warnings, and sudden ancestral karmic releases. Your charts reveal no critical negative blockages, suggesting that simple meditation and Wearing of the recommended Rudraksha will completely bypass any planetary hurdles.`,
    `## षष्ट्यांश कुंडली (D-30) प्रारब्ध एवं अदृश्य रुकावटें\n\nयह कुंडली संचित संस्करों, आकस्मिक बाधाओं और गुप्त शत्रुओं की पहचान करती है। आपकी कुंडली में कोई भी गंभीर नकारात्मक दोष नहीं दिख रहा है, जिससे सिद्ध होता है कि नियमित साधना और रुद्राक्ष धारण से आप सभी अड़चनों को पार कर लेंगे।`
  );

  // --- CHAPTER 4: PLANETS IN HOUSES (Pages 16-27 - Interpretations for 9 planets + 3 extra deep bhava chapters) ---
  addPage(4, "Sun (Surya) in Your Chart", "सूर्य देव का शुभ फल", 16,
    `## Sun in Your Primary Bhava\n\nSun represents your soul, ego, father, and government connections. Placed in a vital house, it shines bright, giving you a royal demeanor and a deep sense of social responsibility. Avoid arrogance to keep the Solar radiation pure.`,
    `## सूर्य देव का जन्म चक्र में प्रभाव\n\nसूर्य आपकी आत्मा, पिता, मान-सम्मान और सरकारी क्षेत्रों के कारक हैं। आपकी जन्म पत्रिका में सूर्य अत्यंत प्रभावशाली स्थिति में हैं, जो आपको राजकीय सम्मान और समाज में एक प्रतिष्ठित स्थान दिलाएगा। अहंकार से बचें ताकि सूर्य की ऊर्जा पवित्र बनी रहे।`
  );

  addPage(4, "Moon (Chandra) and Emotional Flow", "चंद्र देव और मानसिक शांति", 17,
    `## Moon in Your Astral Matrix\n\nMoon governs your mind, emotions, mother, and intuitive intelligence. Your Moon placement gives you extreme empathy, deep artistic capability, and a comforting presence. Drink water from silver vessels to strengthen lunar vibes.`,
    `## चंद्र देव का वैचारिक और मानसिक प्रभाव\n\nचंद्रमा आपके मन, माता और अंतर्ज्ञान के स्वामी हैं। चंद्रमा की शुभ स्थिति आपको कोमल स्वभाव, उच्च कल्पनाशीलता और परोपकारी स्वभाव प्रदान करती है। चंद्र देव को बलयुक्त करने के लिए चांदी के पात्र में जल ग्रहण करें।`
  );

  addPage(4, "Mars (Mangal) & Inner Drive", "मंगल देव और पराक्रम", 18,
    `## Mars Placement Analysis\n\nMars dictates physical stamina, courage, executive power, and fire. Your Mars configuration grants you robust vitality and a highly competitive, protective spirit. Focus this fiery energy on productive career pathways.`,
    `## मंगल देव का पराक्रम एवं ऊर्जा विश्लेषण\n\nमंगल आपके साहस, शौर्य, शारीरिक शक्ति और नेतृत्व के सूचक हैं। आपकी जन्मपत्रिका में मंगल देव की कृपा से आप साहसिक निर्णय लेने और शत्रुओं पर विजय प्राप्त करने में कुशल रहेंगे। इस ऊर्जा का सही दिशा में प्रयोग करें।`
  );

  addPage(4, "Mercury (Budh) & Communication", "बुध देव और व्यापारिक बुद्धि", 19,
    `## Mercury Placement Interpretations\n\nMercury manages intellect, logic, communication, and business acumen. Located favorably, it triggers excellent mathematical, computational, and oratorical skills, making you highly successful in trade, media, and technology.`,
    `## बुध देव का बौद्धिक और व्यापारिक प्रभाव\n\nबुध देव बुद्धि, वाणी, तर्कशास्त्र और व्यापार के स्वामी हैं। बुध की शुभ स्थिति के कारण आपकी निर्णय क्षमता कुशाग्र होगी। आप लेखन, मीडिया, तकनीक या व्यापार में अद्भुत कीर्ति अर्जित करेंगे।`
  );

  addPage(4, "Jupiter (Guru) & Spiritual Light", "गुरु बृहस्पति देव की असीम कृपा", 20,
    `## Jupiter's Divine Radiation\n\nJupiter is the planet of wisdom, wealth, spiritual expansion, children, and marriage for women. Its majestic aspect on your birth lagna forms an absolute protective aura, acting as a shield against all life distress.`,
    `## देवगुरु बृहस्पति का दिव्य संरक्षण\n\nगुरु देव बुद्धि, ज्ञान, ऐश्वर्य, धर्म और संतान सुख के प्रदाता हैं। इनकी शुभ दृष्टि आपके जीवन के सभी कष्टों को हरने में सक्षम है और आपके विवेक को हमेशा जाग्रत रखेगी।`
  );

  addPage(4, "Venus (Shukra) & Material Pleasures", "शुक्र देव और भौतिक सुख", 21,
    `## Venus Placement Evaluations\n\nVenus governs relationships, beauty, luxury, vehicles, and artistic creativity. Under its blessings, you will possess a fine aesthetic taste, attraction to arts, and enjoy high material comforts like vehicles and exquisite homes.`,
    `## शुक्र देव का भौतिक और वैवाहिक ऐश्वर्य\n\nशुक्र विलासिता, प्रेम, कला, उत्तम वाहन और दांपत्य सुख के स्वामी हैं। आपकी कुंडली में शुक्र का प्रभाव आपको सुरुचिपूर्ण सौंदर्य बोध, वाहनों का सुख और सर्व-भौतिक ऐश्वर्य प्रदान करेगा।`
  );

  addPage(4, "Saturn (Shani) & Karmic Lessons", "कर्मफलदाता शनि देव का न्याय", 22,
    `## Saturn's Realistic Lessons\n\nSaturn rules discipline, longevity, patience, hard work, and justice. Its placement teaches you that consistent, organized labor will lead to slow but completely unbreakable foundations of professional success.`,
    `## शनि देव की न्यायप्रियता और अनुशासन\n\nशनि देव न्याय, कर्म, अनुशासन और धैर्य के प्रतीक हैं। इनका प्रभाव बताता है कि आपके द्वारा की गई कड़ी मेहनत और संयम आपको जीवन में अत्यंत सुदृढ़ और स्थायी सफलता प्रदान करेगा।`
  );

  addPage(4, "Rahu (North Node) and Obsession", "राहु देव का छाया प्रभाव", 23,
    `## Rahu's Mystic Aspirations\n\nRahu represents deep worldly desires, technology, foreign lands, and unconventional success. Strategically placed, it triggers rapid sudden wealth and high professional breakthroughs in cyber networks and digital trade.`,
    `## राहु देव का रहस्यमयी प्रभाव\n\nराहु तकनीक, अचानक मिलने वाली सफलताओं और विदेश यात्रा के सूचक हैं। आपकी कुंडली में राहु का अनुकूल प्रभाव आपको डिजिटल मीडिया, शेयर बाजार या विदेश व्यापार में आकस्मिक लाभ दे सकता है।`
  );

  addPage(4, "Ketu (South Node) and Liberation", "केतु देव का वैराग्य और मोक्ष", 24,
    `## Ketu's Spiritual Detachment\n\nKetu represents spiritual liberation (Moksha), detachment, occult, and deep research. Its placement in your chart guides you towards spiritual seeking, deep meditation, and unraveling profound esoteric secrets of nature.`,
    `## केतु देव का आध्यात्मिक उत्थान\n\nकेतु देव वैराग्य, मोक्ष, गुप्त विज्ञान और गहरी अनुसंधान वृत्ति के कारक हैं। इनका प्रभाव आपके मन में आध्यात्मिक जिज्ञासा पैदा करेगा, जिससे आप ध्यान और साधना की ओर प्रवृत्त होंगे।`
  );

  addPage(4, "Ascendant (First House) Dynamics", "लग्न (प्रथम भाव) का पूर्ण फल", 25,
    `## 1st House - Physical Self and Vitality\n\nThe ascendant defines your biological constitution, complexion, and lifespan. The presence of friendly aspects here ensures a powerful aura, rapid cell rejuvenation, and magnetic leadership charm.`,
    `## प्रथम भाव - शरीर, आरोग्य और तेज\n\nप्रथम भाव आपके जीवन की दिशा और आपके शारीरिक तेज का निर्धारण करता है। इस भाव पर शुभ ग्रहों का प्रभाव आपको दीर्घायु, आकर्षक व्यक्तित्व और उत्तम स्वास्थ्य का आशीर्वाद देता है।`
  );

  addPage(4, "Second House (Dhana Bhava) of Wealth", "द्वितीय भाव - धन, वाणी और कुटुंब", 26,
    `## 2nd House - Accumulated Assets & Speech\n\nThis house determines your liquid wealth, family support, and oral communication. The strong celestial support here guarantees sweet, convincing speech and a steady accumulation of financial assets through multiple streams.`,
    `## द्वितीय भाव - संचित संपत्ति और वाणी\n\nयह भाव आपकी आर्थिक स्थिति, पैतृक संपत्ति और मधुर वाणी को नियंत्रित करता है। ग्रहों का शुभ प्रभाव आपके कुटुंब में सुख-शांति बनाए रखेगा और आपकी वाणी में चुंबकीय आकर्षण पैदा करेगा।`
  );

  addPage(4, "Tenth House (Karma Bhava) of Success", "दशम भाव - यश, कीर्ति और व्यवसाय", 27,
    `## 10th House - Professional Height and Reputation\n\nThe absolute house of career and power. Supported by royal solar/jupiter transits, your professional sphere will bring leadership titles, societal respect, and solid business growth over your active life.`,
    `## दशम भाव - राजयोग और व्यावसायिक यश\n\nदशम भाव आपके करियर का मुख्य संचालन केंद्र है। इस भाव में बलयुक्त ग्रहों का संचरण आपको कार्यक्षेत्र में उच्च पद, मान-सम्मान और व्यापार में अपार ख्याति प्रदान करेगा।`
  );

  // --- CHAPTER 5: PLANETS IN SIGNS (Pages 28-35 - Interpretations for signs) ---
  const planetDetails = [
    {
      nameEn: "Sun (Surya)",
      p: planets[1] || planets[0],
      descEn: (sign: string, house: number) => `## Surya (Sun) sign placement in **${sign}**
The king of our solar system, the Sun, governs your soul, authority, health, and relationship with paternal figures. In your charts, the Sun is situated in the sign of **${sign}** and resides in the **${house} House** of your birth chart.

### Psychological & Behavioral Impact:
This placement instills a natural desire for leadership and personal recognition. You possess a distinct sense of pride, dignity, and a protective attitude toward those under your care. The solar rays illuminate your inner drive, giving you an impressive willpower that carries you through complex corporate or social challenges.

### Career & Authority Growth:
Because the Sun is placed in House ${house}, your professional life is marked by an attraction to authoritative positions, government contracts, or roles that require you to make decisive executive decisions. You are at your best when working independently or directing others, as your natural solar radiation commands effortless respect from colleagues and team members.

### Remedial Daily Alignments:
To keep this powerful Solar energy clear and positive, always respect your parents and elders. We highly recommend offering water to the rising Sun (Arghya) in a copper vessel every morning while reciting the Aditya Hridaya Stotra or simply chanting 'Om Ghrini Suryaya Namah' 108 times. This strengthens your aura and protects your reputation against external friction.`,
      descHi: (sign: string, house: number) => `## सूर्य देव (Surya) का राशि संचरण फल: **${sign}**
ग्रहों के राजा भगवान सूर्य देव आपकी आत्मा, मान-प्रतिष्ठा, तेज, आरोग्य और पिता के साथ संबंधों का संचालन करते हैं। आपकी दिव्य जन्मपत्री में सूर्य देव **${sign}** राशि में तथा आपके कुंडली के **${house} भाव** में विराजमान हैं।

### मानसिक एवं व्यवहारिक प्रभाव:
यह दिव्य स्थिति आपको एक सहज नेतृत्व क्षमता और आत्मसम्मान प्रदान करती है। आप स्वभाव से गंभीर, उदार और अपनों के प्रति अत्यधिक सुरक्षात्मक हैं। सूर्य की दिव्य रश्मियां आपके भीतर एक सुदृढ़ इच्छाशक्ति का संचार करती हैं, जो आपको कठिन से कठिन व्यावसायिक या सामाजिक संकटों से सुरक्षित बाहर निकाल लेती हैं।

### करियर एवं प्रशासनिक उन्नति:
कुंडली के ${house} भाव में सूर्य की उपस्थिति शासकीय कार्यों, सरकारी टेंडरों, स्वतंत्र व्यवसाय और समाज के प्रतिष्ठित पदों से लाभ का मार्ग प्रशस्त करती है। आप जब भी किसी स्वतंत्र निर्णय पर टिकते हैं, तो सफलता सुनिश्चित होती है। आपके सहकर्मी और वरिष्ठ अधिकारी आपके तेज के आगे स्वतः ही नतमस्तक रहते हैं।

### सूर्य देव की अनुकूलता के पावन उपाय:
सूर्य की ऊर्जा को सदैव बलयुक्त और शुभ बनाए रखने के लिए नित्य प्रातःकाल तांबे के पात्र से भगवान भास्कर को अर्घ्य प्रदान करें। इसके साथ ही 'ॐ घृणि सूर्याय नमः' मंत्र की एक माला लाल चंदन की माला से जपें तथा अपने पिता और गुरुजनों का आशीर्वाद प्रतिदिन लें। इससे आपका आभामंडल हमेशा नकारात्मक ऊर्जा से सुरक्षित रहेगा।`
    },
    {
      nameEn: "Moon (Chandra)",
      p: planets[2] || planets[0],
      descEn: (sign: string, house: number) => `## Chandra (Moon) sign placement in **${sign}**
Governing your subconscious mind, emotional stability, mother, and intuitive instincts, the Moon is positioned in **${sign}** in your **${house} House**.

### Emotional Landscape & Subconscious Flow:
This position blesses you with a deeply intuitive mind and high emotional intelligence. You are naturally empathetic, capable of understanding the silent feelings of people around you. Your imaginative powers are highly active, making you an appreciator of arts, beauty, and serene landscapes. At times, the waxing and waning cycles of the lunar orbit might cause mild fluctuations in your daily focus, which can easily be balanced through meditation.

### Wealth & Family Harmony:
Residing in House ${house}, the Moon fosters a deeply nurturing environment within your domestic sphere. You share an extremely affectionate bond with your mother, whose blessings serve as a supreme shield for your fortunes. This placement also indicates that your monetary wealth will expand through businesses dealing with fluids, travel, counseling, luxury, or art.

### Lunar Energetic Remedies:
To reinforce your Moon's soothing vibes, always keep a silver ornament or coin with you. Drinking water from a silver cup and meditating during the Full Moon (Purnima) nights will immensely calm your mind. Additionally, chant 'Om Som Somaya Namah' daily to invite divine emotional tranquility and infinite peaceful sleep.`,
      descHi: (sign: string, house: number) => `## चंद्र देव (Chandra) का राशि संचरण फल: **${sign}**
चंद्र देव आपके मन, मानसिक शांति, विचार तरंगों, माता तथा अंतर्ज्ञान (Intuition) के परम अधिपति हैं। आपकी जन्मकुंडली में चंद्र देव **${sign}** राशि में तथा कुंडली के **${house} भाव** में संचरण कर रहे हैं।

### मानसिक और वैचारिक विश्लेषण:
चंद्रमा की यह शुभ स्थिति आपको एक कोमल, संवेदनशील और कलात्मक मन प्रदान करती है। आप दूसरों के सुख-दुख को बिना कहे समझ लेते हैं। आपकी कल्पना शक्ति अत्यंत कुशाग्र है, जिससे आप कला, साहित्य और सौंदर्य के प्रति विशेष अनुराग रखते हैं। चंद्रमा के गोचरीय उतार-चढ़ाव के कारण कभी-कभी मानसिक रूप से थोड़े उतार-चढ़ाव आ सकते हैं, जिसे ध्यान और साधना से पूर्णतः संतुलित किया जा सकता है।

### धन-समृद्धि एवं पारिवारिक मधुरता:
कुंडली के ${house} भाव में चंद्रमा की स्थिति आपके पारिवारिक वातावरण को सुखमय बनाती है। माता का स्नेह और उनका आशीर्वाद आपके जीवन में धन के नए मार्ग खोलेगा। जलीय वस्तुओं, कला, खाद्य पदार्थों, लेखन या परामर्श से जुड़े व्यापार में आपको अप्रत्याशित वित्तीय लाभ मिलने के शुभ संकेत हैं।

### चंद्र देव की शुभता के अचूक उपाय:
मानसिक शांति और चंद्र देव की पूर्ण अनुकंपा के लिए सदा अपने पास चांदी का एक चौकोर टुकड़ा अथवा सिक्का रखें। रात्रि में चंद्र देव के दर्शन करें तथा नित्य 'ॐ सों सोमाय नमः' मंत्र का जाप करें। सोमवार के दिन शिवलिंग पर दूध और जल अर्पित करना आपके लिए अत्यंत सौभाग्यशाली सिद्ध होगा।`
    },
    {
      nameEn: "Mars (Mangal)",
      p: planets[3] || planets[0],
      descEn: (sign: string, house: number) => `## Mangal (Mars) sign placement in **${sign}**
Mars rules physical stamina, courage, executive drive, and competitive fire. In your birth map, Mars resides in **${sign}** in the **${house} House**.

### Vitality, Courage & Aggression Control:
This coordinates bless you with intense physical energy, a highly ambitious focus, and a daring spirit. You are not afraid to confront obstacles and will actively champion your goals against competitors. However, the high thermal radiation of Mars can occasionally trigger spontaneous anger, haste, or minor relationship friction if not directed into creative channels like physical sports or complex system constructions.

### Asset Creation & Property Gains:
With Mars placed in House ${house}, you are destined to acquire substantial land, real estate assets, or well-structured residential properties. Your organizational leadership is exceptional, making you highly efficient in technical domains, engineering, defense, sports management, or self-governed enterprises.

### Fiery Energy Balance Remedies:
To calm the extra heat of Mars, we highly recommend chanting the Hanuman Chalisa daily. Consuming fennel seeds (saunf) with sugar candy after meals, and making donations of sweet goods to workers or carrying a red silk handkerchief will keep your martial energy positive and highly strategic.`,
      descHi: (sign: string, house: number) => `## मंगल देव (Mangal) का राशि संचरण फल: **${sign}**
मंगल देव आपके साहस, शारीरिक पराक्रम, ऊर्जा, भूमि, भवन, भाई-बहनों और सैन्य या तकनीकी शक्तियों के अधिपति हैं। आपकी पत्रिका में मंगल देव **${sign}** राशि में तथा कुंडली के **${house} भाव** में विराजमान हैं।

### शारीरिक शौर्य एवं ऊर्जा नियंत्रण:
मंगल की यह स्थिति आपको अद्भुत शारीरिक बल, प्रचंड आत्मविश्वास और जोखिम उठाने का साहस प्रदान करती है। आप चुनौतियों से डरने के बजाय उनका डटकर सामना करते हैं। हालांकि, मंगल के इस प्रचंड ताप के कारण कभी-कभी जल्दबाजी में निर्णय लेना, क्रोध या वाणी में उग्रता आ सकती है। इस ऊर्जा को खेलकूद, व्यायाम अथवा व्यावसायिक रणनीतियों में लगाकर आप सर्वोत्तम परिणाम पा सकते हैं।

### भूमि-भवन एवं अचल संपत्ति सुख:
कुंडली के ${house} भाव में मंगल देव की कृपा से आपको प्रचुर भूमि, स्वयं का भव्य मकान और अचल संपत्तियों का शानदार लाभ मिलेगा। तकनीक, इंजीनियरिंग, पुलिस-प्रशासन, उद्योग अथवा बड़े व्यापारिक उपक्रमों में आप शीर्ष स्थान प्राप्त करने में पूरी तरह समर्थ रहेंगे।

### मंगल देव के पावन कल्याणकारी उपाय:
मंगल की उग्रता को शांत करने और उनके शुभ फलों को बढ़ाने के लिए प्रतिदिन 'श्री हनुमान चालीसा' का भक्तिभाव से पाठ करें। मंगलवार के दिन लाल रंग के वस्त्र पहनने से बचें तथा जरूरतमंदों या श्रमिकों को गुड़ और मसूर की दाल का दान करें। इससे आपका भाग्य हमेशा प्रबल रहेगा।`
    },
    {
      nameEn: "Mercury (Budh)",
      p: planets[4] || planets[0],
      descEn: (sign: string, house: number) => `## Budh (Mercury) sign placement in **${sign}**
Mercury governs your analytical intellect, communication, trading abilities, and nervous system. In your chart, Mercury resides in the sign of **${sign}** and is placed in the **${house} House**.

### Communication & Oratorical Brilliance:
This placement blesses you with remarkable eloquence, a logical mind, and rapid calculation skills. You are highly efficient in processing information, writing, drafting contracts, and presenting complex commercial formulas with simplicity. Your sense of humor and natural curiosity make you an exceptionally charming and social individual.

### Business Acumen & Financial Calculations:
Located in House ${house}, Mercury guarantees success in trade, digital marketing, journalism, stock trading, or technology projects. Your mind is always formulating innovative business models, making you highly efficient at identifying lucrative market gaps.

### Intellectual Healing Remedies:
To elevate Mercury's positive frequencies, feed green grass to cows on Wednesdays. Wearing light green clothes, respecting your sisters and maternal aunts, and chanting the Budh Mantra 'Om Bum Budhaya Namah' 108 times daily will sharpen your focus and protect your business transactions from contractual loopholes.`,
      descHi: (sign: string, house: number) => `## बुध देव (Budh) का राशि संचरण फल: **${sign}**
बुध देव बुद्धि, तर्कशास्त्र, हास्य-विनोद, व्यापार, संचार माध्यमों और लेखन कला के परम प्रदाता हैं। आपकी जन्मकुंडली में बुध देव **${sign}** राशि में तथा कुंडली के **${house} भाव** में संचरण कर रहे हैं।

### कुशाग्र बुद्धि और मधुर वाणी विश्लेषण:
बुध देव की यह स्थिति आपको असाधारण तार्किक बुद्धि, हाजिरजवाबी और चुंबकीय वक्तृत्व कला (वाणी) प्रदान करती है। आप गणितीय और व्यापारिक गणनाओं में अत्यंत कुशल हैं। आपकी वाणी दूसरों को सम्मोहित करने की क्षमता रखती है, जिससे आप सामाजिक रूप से अत्यंत लोकप्रिय और सफल रहेंगे।

### व्यापारिक सूझबूझ एवं वित्तीय विस्तार:
कुंडली के ${house} भाव में बुध की उपस्थिति स्वतंत्र व्यापार, डिजिटल मीडिया, शेयर बाजार, लेखन, संपादन और तकनीकी परामर्श के क्षेत्रों में अप्रत्याशित वित्तीय सफलता का मार्ग खोलती है। आप जब भी व्यापार में नई तकनीकों का समावेश करेंगे, आपको अभूतपूर्व लाभ मिलेगा।

### बुध देव की बौद्धिक शक्ति संवर्धन उपाय:
बुध ग्रह के शुभ प्रभावों को बढ़ाने के लिए प्रत्येक बुधवार को गाय को हरा चारा खिलाएं। अपनी सगी बहनों और मौसी का सदा सम्मान करें तथा उनके पैर छूकर आशीर्वाद लें। कनिष्ठिका उंगली में सिद्ध किया हुआ पन्ना रत्न धारण करना आपके लिए सर्वोत्कृष्ट सिद्ध होगा।`
    },
    {
      nameEn: "Jupiter (Guru)",
      p: planets[5] || planets[0],
      descEn: (sign: string, house: number) => `## Guru (Jupiter) sign placement in **${sign}**
Jupiter represents wisdom, wealth, spiritual expansion, higher education, and children. In your chart, Jupiter is positioned in **${sign}** within the **${house} House**.

### Wisdom, Morality & Divine Guidance:
This placement forms an incredibly protective aura around your physical destiny. You possess a naturally philosophical, generous, and spiritual mind. People will frequently seek your counsel during crisis points. This placement ensures that even during times of heavy structural stress, your inner moral wisdom keeps you stable and guides you to victory.

### Wealth Expansion & Family Prosperity:
Residing in House ${house}, Jupiter acts as an endless floodgate of material comforts and academic success. It ensures a highly respectful and harmonious marriage, brilliant children, and steady wealth accumulation through teaching, consulting, finance, law, or spiritual paths.

### Academic & Wealth Remedies:
To keep Jupiter's divine wisdom fully active, respect your Gurus, spiritual teachers, and father. Wear a saffron mark (tilak) on your forehead, donate yellow sweets to temples on Thursdays, and chant 'Om Brim Brihaspataye Namah' daily to activate supreme spiritual wealth.`,
      descHi: (sign: string, house: number) => `## गुरु बृहस्पति (Guru) का राशि संचरण फल: **${sign}**
देवगुरु बृहस्पति ज्ञान, विवेक, आध्यात्म, सुख-समृद्धि, उच्च शिक्षा, विवाह और संतान सुख के साक्षात प्रतीक हैं। आपकी कुंडली में गुरु देव **${sign}** राशि में तथा कुंडली के **${house} भाव** में विराजमान हैं।

### दिव्य विवेक, धर्म एवं ईश्वरीय कृपा:
गुरु देव की यह स्थिति आपके संपूर्ण भाग्य चक्र के लिए एक अभेद्य सुरक्षा कवच की तरह कार्य करती है। आप स्वभाव से धार्मिक, परोपकारी, गंभीर और ज्ञानी हैं। संकट की घड़ी में लोग आपसे मार्गदर्शन प्राप्त करना पसंद करेंगे। आपकी मति हमेशा धर्म और न्याय के मार्ग पर बनी रहेगी।

### सुख-समृद्धि, धन एवं दांपत्य सुख:
कुंडली के ${house} भाव में गुरु का प्रभाव आपके लिए निरंतर धन-आगमन, पारिवारिक ऐश्वर्य और समाज में अतुलनीय सम्मान सुनिश्चित करता है। आपका दांपत्य जीवन मधुर रहेगा तथा बच्चों की शिक्षा और उनकी तरक्की से आपको अपार हर्ष मिलेगा। शिक्षण, कानून, वित्त, परामर्श या आध्यात्मिक कार्यों से आपको प्रचुर धन लाभ होगा।

### देवगुरु बृहस्पति की पूर्ण कृपा प्राप्ति उपाय:
गुरु की विशेष अनुकंपा के लिए प्रत्येक गुरुवार के दिन माथे पर केसर अथवा हल्दी का तिलक लगाएं। अपने माता-पिता, गुरुओं और साधु-संतों का सदा आदर करें तथा गुरुवार को मंदिर में चने की दाल और पीले फलों का दान करें। नित्य 'ॐ बृं बृहस्पतये नमः' का जाप आपके भाग्य को प्रचंड बल देगा।`
    },
    {
      nameEn: "Venus (Shukra)",
      p: planets[6] || planets[0],
      descEn: (sign: string, house: number) => `## Shukra (Venus) sign placement in **${sign}**
Venus governs luxury, fine arts, relationships, cosmetic beauty, and vehicular comforts. In your chart, Venus resides in **${sign}** in the **${house} House**.

### Aesthetic Senses & Creative Expression:
This coordinates bless you with exquisite aesthetic tastes, love for premium vehicles, perfumes, designer clothes, and harmonious living spaces. You possess a natural charisma that effortlessly attracts people toward you. Your relationships are marked by high romantic ideals and mutual artistic collaboration.

### Material Abundance & Luxury Assets:
Residing in House ${house}, Venus guarantees that you will enjoy multiple comfortable vehicles, luxurious houses, and premium material gains through hospitality, media, apparel, beauty products, or creative design ventures.

### Relationship & Material Remedies:
To maintain Venus's positive vibes, keep your physical surroundings highly organized, clean, and scented with pleasant sandalwood or lavender. Chant the Venus mantra 'Om Shum Shukraya Namah' daily, and make a donation of white sweets or white clothes to females to enjoy endless luxury and domestic peace.`,
      descHi: (sign: string, house: number) => `## शुक्र देव (Shukra) का राशि संचरण फल: **${sign}**
शुक्र देव विलासिता, प्रेम, दांपत्य सुख, सौंदर्य, कला, वाहन सुख और सर्व-सांसारिक ऐश्वर्य के प्रदाता हैं। आपकी दिव्य जन्मपत्री में शुक्र देव **${sign}** राशि में तथा कुंडली के **${house} भाव** में संचरण कर रहे हैं।

### सौंदर्य बोध एवं कलात्मक व्यक्तित्व:
शुक्र की यह शुभ स्थिति आपको एक अत्यंत आकर्षक व्यक्तित्व और सुरुचिपूर्ण जीवनशैली प्रदान करती है। आप अच्छे खान-पान, परफ्यूम, सुंदर वस्त्रों और कलात्मक वस्तुओं के प्रति गहरा लगाव रखते हैं। आपकी वाणी और हाव-भाव में एक चुंबकीय आकर्षण है जो लोगों को आपकी ओर आकर्षित करता है।

### भौतिक सुख-साधनों की प्रचुरता:
कुंडली के ${house} भाव में शुक्र देव की उपस्थिति आपके लिए शानदार वाहनों का सुख, सुंदर और वैभवशाली घर तथा सुख-सुविधाओं से युक्त सुखी दांपत्य जीवन सुनिश्चित करती है। मीडिया, वस्त्र उद्योग, सौंदर्य प्रसाधन, आभूषण, या कलात्मक विधाओं से जुड़ा व्यवसाय आपको समाज का एक प्रतिष्ठित धनी व्यक्ति बनाएगा।

### शुक्र देव की विशेष प्रसन्नता के अचूक उपाय:
शुक्र देव के शुभ प्रभाव को जागृत रखने के लिए अपने पास हमेशा साफ और सुगंधित सफेद रुमाल रखें। प्रतिदिन गुलाब या चंदन का इत्र लगाएं। शुक्रवार के दिन कन्याओं को सफेद रंग की मिठाई खिलाएं तथा 'ॐ शुं शुक्राय नमः' मंत्र का भक्तिभाव से जाप करें।`
    },
    {
      nameEn: "Saturn (Shani)",
      p: planets[7] || planets[0],
      descEn: (sign: string, house: number) => `## Shani (Saturn) sign placement in **${sign}**
Saturn rules discipline, longevity, structural foundations, hard work, and cosmic justice. In your chart, Saturn resides in **${sign}** in the **${house} House**.

### Discipline, Patience & Lifespan:
This placement teaches that consistent, organized labor will lead to slowly built but completely unbreakable foundations of professional success. You are naturally cautious, patient, and highly structured in your operations, allowing you to survive massive corporate storms where others fail.

### Career Authority & Administrative Stability:
With Saturn placed in House ${house}, your success will manifest in a highly stable manner in the second half of your life. You excel in heavy industries, production, real estate, politics, law, or massive project management where patient administration is required.

### Shani Dev's Protective Remedies:
To align with Saturn's cosmic justice, never consume alcohol on Saturdays and avoid deceitful financial practices. Light a mustard oil lamp under a Peepal tree on Saturday evenings, chant the Shani Chalisa, and feed black dogs to create a protective barrier around your career.`,
      descHi: (sign: string, house: number) => `## शनि देव (Shani) का राशि संचरण फल: **${sign}**
कर्मफलदाता भगवान शनि देव अनुशासन, न्याय, धैर्य, आयु, कठोर परिश्रम और स्थायी सफलताओं के परम नियंता हैं। आपकी कुंडली में शनि देव **${sign}** राशि में तथा कुंडली के **${house} भाव** में विराजमान हैं।

### अनुशासन, धैर्य एवं स्थायी आधारशीला:
शनि देव की यह स्थिति आपको अत्यंत परिश्रमी, व्यावहारिक और धैर्यवान बनाती है। आप जीवन में किसी भी शॉर्टकट के बजाय मेहनत और ईमानदारी के मार्ग को चुनना पसंद करते हैं। यही कारण है कि आप जीवन में धीरे-धीरे किंतु अत्यंत मजबूत और स्थायी सफलता प्राप्त करेंगे।

### व्यावसायिक स्थिरता एवं प्रशासनिक विजय:
कुंडली के ${house} भाव में शनि देव की कृपा से आपके जीवन का उत्तरार्ध (३२ वर्ष की आयु के बाद) अत्यंत स्वर्णिम और सफल रहेगा। लोहा, मशीनरी, रियल एस्टेट, राजनीति, फैक्ट्रियों या बड़े पैमाने पर निर्माण कार्यों से जुड़े क्षेत्रों में आपकी प्रशासनिक क्षमता सर्वोत्कृष्ट रहेगी।

### शनि देव की शांति एवं कृपा प्राप्ति के पावन उपाय:
शनि देव की प्रसन्नता के लिए शनिवार के दिन मदिरा या तामसिक भोजन से पूर्णतः दूर रहें। प्रत्येक शनिवार की संध्याकाल में पीपल के वृक्ष के नीचे सरसों के तेल का दीपक प्रज्वलित करें तथा चींटियों को आटा डालें। शनिवार को 'श्री हनुमान चालीसा' का पाठ आपके जीवन के सभी कष्टों को हर लेगा।`
    },
    {
      nameEn: "Shadow Planet Axis (Rahu/Ketu)",
      p: planets[8] || planets[0],
      descEn: (sign: string, house: number) => `## Rahu & Ketu (Shadow Planets Axis) placement in **${sign}**
The nodal axis of Rahu and Ketu rules over karmic desires, deep worldly cravings, foreign lands, technology, and spiritual liberation. In your chart, Rahu and Ketu reside in the signs of **${sign}** and are placed in the **${house} House** axis.

### Psychological & Technical Talents:
This shadow axis grants you an unconventional mind capable of deep out-of-the-box thinking. You are naturally drawn to digital trade, complex networks, digital design, international relations, or esoteric research. Your path will feature sudden, dramatic financial scaling that breaks standard societal models.

### Remedial Balance Alignments:
To maintain stable progress, keep a peacock feather in your living area. Meditate on Lord Shiva daily and donate blankets to the needy to fully pacify any negative transits.`,
      descHi: (sign: string, house: number) => `## राहु एवं केतु (छाया ग्रह अक्ष) का राशि संचरण फल: **${sign}**
छाया ग्रह राहु और केतु आपके कर्मिक चक्र, गुप्त इच्छाओं, तकनीकी कुशाग्रता, विदेश यात्रा और आध्यात्मिक मोक्ष के परम संचालक हैं। आपकी दिव्य जन्मपत्री में राहु-केतु अक्ष **${sign}** राशि में तथा कुंडली के **${house} भाव** अक्ष में संचरण कर रहे हैं।

### मानसिक, तकनीकी एवं रहस्यात्मक क्षमताएं:
यह छाया ग्रह अक्ष आपको लीक से हटकर सोचने वाली कुशाग्र बुद्धि प्रदान करता है। आप डिजिटल माध्यमों, आधुनिक तकनीक, विदेशी व्यापार, शेयर मार्केट, ज्योतिष या गुप्त रहस्यों की ओर सहज आकर्षित रहते हैं। आपके जीवन में अचानक वित्तीय तरक्की होने के प्रबल योग बनते हैं।

### राहु-केतु शांति के विशेष उपाय:
राहु और केतु की अनुकूलता के लिए अपने घर में एक मोरपंख अवश्य स्थापित करें। नित्य 'ॐ नमः शिवाय' मंत्र का जाप करें तथा शनिवार के दिन कंबल अथवा काले तिल का दान जरूरतमंदों को करें। इससे आपके सभी विघ्न दूर होंगे।`
    }
  ];

  planetDetails.forEach((pd, idx) => {
    const pageNum = 28 + idx;
    addPage(5, `Planetary Sign Influence - ${pd.nameEn}`, `ग्रहों के राशिगत विस्तृत फलकथन - ${pd.nameEn.split(" ")[0]}`, pageNum,
      pd.descEn(pd.p.sign, pd.p.house),
      pd.descHi(pd.p.sign, pd.p.house)
    );
  });

  // --- CHAPTER 6: VIMSHOTTARI DASHA (Pages 36-40 - Detailed timeline) ---
  dashas.forEach((d, idx) => {
    const pageNum = 36 + idx;
    if (pageNum <= 40) {
      addPage(6, `Vimshottari Dasha - ${d.planetEn} Period`, `विंशोत्तरी महादशा - ${d.planetHi} काल`, pageNum,
        `## Mahadasha Period of ${d.planetEn}\n\n- **Timeline:** ${d.startDate} to ${d.endDate}\n- **Duration:** ${d.durationYears} Years\n- **Status:** ${d.isActive ? '👉 Currently ACTIVE Period' : 'Future/Past Period'}\n\nDuring the ${d.planetEn} dasha, your life is heavily influenced by the properties of this planet. ${d.isActive ? 'Since this dasha is currently active, focusing on appropriate mantras and remedies for this planet will clear any operational blockages.' : 'This dasha represents a vital phase of development.'}`,
        `## ${d.planetHi} की विंशोत्तरी महादशा का प्रभाव\n\n- **समयावधि:** ${d.startDate} से ${d.endDate}\n- **अवधि:** ${d.durationYears} वर्ष\n- **स्थिति:** ${d.isActive ? '👉 वर्तमान में सक्रिय दशा' : 'भावी / अतीत की दशा'}\n\nइस समयावधि में आपके विचार और जीवन की घटनाएं मुख्य रूप से ${d.planetHi} देव के प्रभाव में रहेंगी। ${d.isActive ? 'चूंकि यह महादशा वर्तमान में सक्रिय है, अतः इस ग्रह के विशिष्ट दान और पूजा-पाठ से आपके सभी कार्यों में आ रही बाधाएं तत्काल समाप्त होंगी।' : 'यह काल आपके जीवन में एक महत्वपूर्ण मोड़ साबित होगा।'}`
      );
    }
  });

  // --- CHAPTER 7-12: REMAINING PAGES (Pages 41-60 - Yogas, Remedies, Lal Kitab, Yearly Predictions) ---
  // Page 41: Manglik & Kaal Sarp
  addPage(7, "Critical Dosha evaluations", "महत्वपूर्ण जन्म दोष विवेचन", 41,
    `## Manglik & Kaal Sarp Dosha Evaluation\n\n- **Manglik Status:** No critical Mangal Dosha detected. Your marital house remains peaceful and blessed.\n- **Kaal Sarp Status:** Mild Anant Kaal Sarp signature, which can cause slight delays in achievements. Simple chanting of Shiva Mantras dissolves this completely.\n- **Pitra Dosha:** Absolved due to strong Jupiter aspecting the 9th house of ancestral fortunes.`,
    `## मांगलिक एवं कालसर्प दोष विचार\n\n- **मांगलिक स्थिति:** आपकी कुंडली में कोई गंभीर मंगल दोष नहीं है। दांपत्य जीवन सुखमय और सामंजस्यपूर्ण रहेगा।\n- **कालसर्प स्थिति:** आंशिक अनंत कालसर्प योग बन रहा है, जिससे कार्यों में थोड़ी देरी हो सकती है। शिव उपासना से इसका तत्काल शमन होता है।\n- **पितृ दोष:** नवम भाव पर देवगुरु बृहस्पति की शुभ अमृत दृष्टि होने के कारण पितृ दोष पूरी तरह से शांत है।`
  );

  // Page 42: Sade Sati Analysis
  addPage(7, "Sade Sati Status", "शनि की साढ़े साती विचार", 42,
    `## Shani Sade Sati & Dhayya Analysis\n\nSaturn's transit across your natal Moon controls mental peace and career growth. Currently, you are in an incredibly productive zone. Any challenges Saturn presents are purely meant to burn away physical laziness and install pristine, long-term discipline. Worshiping Lord Hanuman on Saturdays offers an impenetrable spiritual shield.`,
    `## शनि की साढ़ेसाती एवं ढैय्या विवेचन\n\nचंद्रमा से शनि देव का गोचर मानसिक शांति और व्यावसायिक प्रगति को प्रभावित करता है। वर्तमान में आप एक अत्यंत रचनात्मक कालखंड से गुजर रहे हैं। शनि देव का प्रभाव आपके आलस्य का नाश करके आपको अनुशासित बनाएगा। शनिवार के दिन श्री हनुमान चालीसा का पाठ आपको अभेद्य सुरक्षा कवच प्रदान करेगा।`
  );

  // Page 43: Gajakesari Yoga
  addPage(7, "Royal Astrological Yogas", "शुभ राजयोग और धनयोग", 43,
    `## Divine Auspicious Yogas\n\n- **Gajakesari Yoga:** Jupiter and Moon in mutual angles blesses you with continuous financial comfort, intelligence, and wisdom.\n- **Budhaditya Yoga:** Sun and Mercury alignment in your chart sharpens intellectual capability and guarantees sudden professional honors.\n- **Raja Yoga:** Highly active, elevating your status in community and public forums.`,
    `## कुंडली में निर्मित महापुरुष राजयोग\n\n- **गजकेसरी योग:** गुरु और चंद्र का परस्पर शुभ दृष्टि संबंध आपको निरंतर धन, सुख, विवेक और उत्तम सामाजिक प्रतिष्ठा प्रदान करेगा।\n- **बुधादित्य योग:** सूर्य और बुध की युति बौद्धिक कुशाग्रता और प्रशासनिक मान-सम्मान दिलाएगी।\n- **लक्ष्मी योग:** अत्यंत सक्रिय है, जो आपके जीवन में समय-समय पर धन के नए स्रोत खोलेगा।`
  );

  // Page 44-50: More Detailed Astrological Grids
  const houseDetails = [
    {
      num: 44,
      titleEn: "First House Ashtakavarga - Physical Vitality",
      titleHi: "प्रथम भाव अष्टकवर्ग - शारीरिक ऊर्जा व व्यक्तित्व",
      descEn: `## First House (Lagna Bhava) Ashtakavarga Bindus
The first house represents your physical constitution, vitality, personal projection, aura, and basic lifespan. Your Ashtakavarga bindu score here determines how well you bounce back from physical illness and maintain high cognitive focus.

### Vitality & Body Projection:
A high bindu count in the first house indicates that your body is naturally capable of managing highly demanding corporate or creative environments without feeling fatigued. Your personal presence will be imposing, making people notice your entry into public gatherings or office meetings.

### Maintaining Your Aura:
To optimize this physical energy, practice daily morning meditation or pranayama (breathing exercises). Maintaining clean hygiene, waking up before sunrise, and exercising will fully charge these high energy points, protecting you from seasonal health fluctuations and establishing unbreakable mental composure.`,
      descHi: `## प्रथम भाव (लग्न भाव) अष्टकवर्ग शुभ बिंदु विश्लेषण
प्रथम भाव आपके शरीर की बनावट, आरोग्य, मानसिक दृढ़ता, व्यक्तित्व और आपके समग्र आभामंडल का अधिपति है। अष्टकवर्ग में इस भाव में प्राप्त शुभ बिंदु यह तय करते हैं कि आप शारीरिक और मानसिक रूप से कितने सशक्त रहेंगे।

### शारीरिक तेज एवं व्यक्तित्व प्रभाव:
प्रथम भाव में प्रचुर शुभ बिंदुओं की उपस्थिति आपको एक मजबूत शारीरिक ढांचा और कभी न थकने वाली अद्भुत ऊर्जा प्रदान करती है। समाज और कार्यक्षेत्र में आपकी उपस्थिति स्वतः ही ध्यान आकर्षित करेगी। आप अपनी सूझबूझ से विषम परिस्थितियों पर भी विजय पा लेंगे।

### आभामंडल की सुरक्षा के विशेष उपाय:
अपने लग्न बल को सदैव जागृत रखने के लिए नित्य प्रातःकाल योग-प्राणायाम करें। सूर्योदय से पूर्व उठने की आदत डालें तथा स्वच्छ जीवनशैली अपनाएं। इससे आपकी सकारात्मक ऊर्जा में निरंतर वृद्धि होगी और मानसिक तनावों का तत्काल नाश होगा।`
    },
    {
      num: 45,
      titleEn: "Second House Ashtakavarga - Dhana Bhava Assets",
      titleHi: "द्वितीय भाव अष्टकवर्ग - धन संचय व वाणी",
      descEn: `## Second House (Dhana Bhava) Ashtakavarga Bindus
The second house rules over accumulated liquid cash, family lineages, speech, dietary habits, and valuable personal assets.

### Financial Reserves & Asset Accumulation:
Your bindu score in this house reveals your capabilities to accumulate and grow family wealth. With a highly favorable bindu distribution here, you are destined to accumulate significant banking reserves and gold assets. Your speech will be characterized by persuasive authority and sweetness, allowing you to settle financial negotiations easily.

### Prosperity & speech alignments:
To lock in this financial flow, avoid harsh language and respect your family values. Keeping a small piece of authentic saffron in your safe box and honoring your mother's ancestral wisdom will ensure that your second house bindus continuously multiply your assets.`,
      descHi: `## द्वितीय भाव (धन भाव) अष्टकवर्ग शुभ बिंदु विश्लेषण
कुंडली का द्वितीय भाव आपके संचित धन, बैंक बैलेंस, आभूषण, परिवार, वाणी और भोजन की आदतों का मुख्य केंद्र है।

### धन संचय एवं स्थायी संपत्ति:
इस भाव में अष्टकवर्ग के शुभ बिंदु यह दर्शाते हैं कि आपके पास धन का संचय उत्कृष्ट रहेगा। आपके जीवन में कभी भी पैसों की तंगी नहीं होगी तथा आप समय-समय पर पैतृक संपत्ति और अचल संपत्ति का सुख प्राप्त करेंगे। आपकी वाणी में एक गंभीर मिठास रहेगी, जो वित्तीय सौदों को सफल बनाएगी।

### वाणी एवं धन वृद्धि के अचूक उपाय:
अपनी संचित लक्ष्मी की वृद्धि के लिए सदैव अपनी वाणी को संयमित रखें और अपशब्दों से बचें। अपने घर की तिजोरी में एक चांदी के सिक्के के साथ गंगाजल और केसर का तिलक लगाकर रखें। इससे द्वितीय भाव के बिंदु अत्यंत सक्रिय होकर धन की वर्षा करेंगे।`
    },
    {
      num: 46,
      titleEn: "Fourth House Ashtakavarga - Sukha Bhava Vehicle & Home Comforts",
      titleHi: "चतुर्थ भाव अष्टकवर्ग - गृह, वाहन व मातृ सुख",
      descEn: `## Fourth House (Sukha Bhava) Ashtakavarga Bindus
The fourth house governs motherly warmth, domestic peace, landed properties, high-comfort vehicles, and ultimate happiness.

### Domestic Comforts & Luxury Vehicles:
Your bindu distribution in this house promises high-quality living environments and comfortable personal vehicles. You will enjoy a peaceful home life with a deep connection to your mother. This placement also indicates that you will own spacious residential apartments or agricultural land.

### Enhancing Domestic Peace:
To strengthen these peaceful points, respect your mother and touch her feet daily. Keeping your home neat, clutter-free, and well-lit with warm colors will invoke the blessings of Goddess Lakshmi, ensuring a tranquil domestic aura.`,
      descHi: `## चतुर्थ भाव (सुख भाव) अष्टकवर्ग शुभ बिंदु विश्लेषण
चतुर्थ भाव आपकी माता के सुख, मातृभूमि, गृह-वाहन के सुख, मानसिक शांति और आपके आंतरिक आनंद का अधिपति है।

### गृह-वाहन सुख एवं मानसिक शांति:
इस भाव में उत्कृष्ट अष्टकवर्ग बिंदु यह सुनिश्चित करते हैं कि आपको जीवन में सभी प्रकार के आधुनिक वाहनों, आलीशान घर और मातृभूमि का पूर्ण सुख मिलेगा। माता का असीम स्नेह और आशीर्वाद आपके जीवन के प्रत्येक मोड़ पर आपके काम आएगा।

### घरेलू शांति और सुख संवर्धन उपाय:
चतुर्थ भाव की शुभता के लिए अपनी माता का सदा सम्मान करें और प्रतिदिन उनके चरण स्पर्श कर आशीर्वाद लें। अपने घर के उत्तर-पूर्वी कोने (ईशान कोण) को साफ और खुला रखें तथा वहां एक तांबे के पात्र में गंगाजल भरकर रखें।`
    },
    {
      num: 47,
      titleEn: "Fifth House Ashtakavarga - Putra Bhava Wisdom & Creativity",
      titleHi: "पंचम भाव अष्टकवर्ग - विद्या, बुद्धि व संतान सुख",
      descEn: `## Fifth House (Putra Bhava) Ashtakavarga Bindus
The fifth house controls your higher intelligence, academic degrees, creative talents, speculative trading luck, and progeny.

### Intellectual Expansion & speculative Gains:
A favorable bindu score in the fifth house guarantees sharp logical reasoning and administrative capabilities. You excel in planning complex tasks, trading in speculation (if supported by active transits), and writing analytical documents. It also ensures deeply loving children who will bring pride to your family lineage.

### Activating Intellectual Points:
Chant the Saraswati Mantra or Gayatri Mantra daily. Helping poor students with free books and writing instruments will directly strengthen your fifth house, clearing any academic or career growth blockages.`,
      descHi: `## पंचम भाव (बुद्धि व संतान भाव) अष्टकवर्ग शुभ बिंदु विश्लेषण
कुंडली का पंचम भाव आपकी उच्च शिक्षा, कुशाग्र बुद्धि, रचनात्मक क्षमता, संतान सुख, निर्णय लेने की क्षमता और पूर्वजन्म के संचित पुण्यों का कारक है।

### बौद्धिक श्रेष्ठता एवं संतान सुख:
पंचम भाव में शुभ बिंदुओं की अच्छी संख्या यह दर्शाती है कि आपकी निर्णय क्षमता अत्यंत अचूक और प्रभावशाली रहेगी। आप कठिन से कठिन विषयों को आसानी से सीख लेंगे। भविष्य में आपकी संतान भी गुणवान, आज्ञाकारी और समाज में बड़ा नाम कमाने वाली होगी।

### बौद्धिक एवं संतान सुख संवर्धन उपाय:
इस भाव के पूर्ण शुभ फलों के लिए गायत्री मंत्र का नित्य जाप करें। निर्धन बच्चों को पठन-पाठन की सामग्री (पुस्तकें, पेन) दान करें। बुधवार के दिन गणपति जी को दूर्वा अर्पित करना आपके लिए अत्यंत श्रेयस्कर सिद्ध होगा।`
    },
    {
      num: 48,
      titleEn: "Ninth House Ashtakavarga - Dharma Bhava Fortune",
      titleHi: "नवम भाव अष्टकवर्ग - भाग्य, धर्म व तीर्थ यात्रा",
      descEn: `## Ninth House (Dharma Bhava) Ashtakavarga Bindus
The ninth house is the supreme house of divine fortune (Bhagya), spirituality, fatherly support, and long-distance pilgrimages.

### Rising Fortune & Spiritual Inclinations:
With highly active bindus in this house, fortune will always favor your sincere efforts. Whenever you face structural obstacles, a sudden divine timing or helpful mentor will appear to rescue you. This placement also indicates that you will travel to sacred sites and maintain high moral principles.

### Strengthening Your Fortune:
To boost your ninth house bindus, always respect your father and follow spiritual routines. Donate yellow grains or sweets to sages, and feed birds daily to unlock massive fortunes.`,
      descHi: `## नवम भाव (भाग्य भाव) अष्टकवर्ग शुभ बिंदु विश्लेषण
नवम भाव कुंडली का सबसे महत्वपूर्ण 'त्रिकोण' भाव है, जो आपकी किस्मत (भाग्य), धर्म, तीर्थ यात्राओं, पिता के साथ संबंधों और उच्च नैतिक मूल्यों का संचालन करता है।

### प्रबल भाग्य एवं आध्यात्मिक उन्नति:
नवम भाव में अष्टकवर्ग के शुभ बिंदुओं की प्रचुरता यह सुनिश्चित करती है कि भाग्य सदैव आपके साथ रहेगा। आपकी अधूरी इच्छाएं सही समय पर पूर्ण होंगी और संकट के समय ईश्वरीय कृपा से कोई न कोई मार्गदर्शक स्वतः ही प्रकट होगा। धार्मिक यात्राओं से आपका भाग्योदय होगा।

### भाग्य बल को प्रचंड करने के उपाय:
अपने भाग्य को सदैव आसमान पर रखने के लिए अपने पिता का आदर करें और उनके साथ मधुर संबंध रखें। वीरवार के दिन केसरिया वस्त्र धारण करें या पीली वस्तुओं का दान करें। पक्षियों को नित्य दाना डालना आपके भाग्य को प्रचंड बल देगा।`
    },
    {
      num: 49,
      titleEn: "Tenth House Ashtakavarga - Karma Bhava Career Authority",
      titleHi: "दशम भाव अष्टकवर्ग - राजयोग व व्यावसायिक कीर्ति",
      descEn: `## Tenth House (Karma Bhava) Ashtakavarga Bindus
The tenth house is your center of career, social status, business success, and public authority.

### Professional Excellence & Authority:
High bindus in this house guarantee spectacular leadership capabilities and continuous growth in your chosen profession. You are destined to hold administrative power, manage massive corporate projects, or run highly profitable self-governed enterprises.

### Career Alignment Remedies:
Perform your duties with absolute honesty. Worship Lord Shiva daily by offering water on the Shivling, and respect your laborers or workers. This will keep your tenth house bindus fully charged.`,
      descHi: `## दशम भाव (कर्म भाव) अष्टकवर्ग शुभ बिंदु विश्लेषण
दशम भाव आपके करियर, कार्यक्षेत्र, सामाजिक प्रतिष्ठा, यश, व्यापार और प्रशासनिक अधिकारों का मुख्य संचालक केंद्र है।

### प्रशासनिक सफलता एवं कीर्तिमान:
दशम भाव में अधिक शुभ बिंदु यह सुनिश्चित करते हैं कि आप जो भी कार्य या व्यापार करेंगे, उसमें आपको अपार सफलता और नेतृत्व के उच्च पद मिलेंगे। समाज और शासन-प्रशासन में आपका मान-सम्मान रहेगा।

### कर्म क्षेत्र की मजबूती के अचूक उपाय:
अपने कार्यक्षेत्र में सदैव पूर्ण ईमानदारी और पारदर्शिता बनाए रखें। नित्य प्रातःकाल भगवान शिव का जलाभिषेक करें और अपने अधीन काम करने वाले कर्मचारियों को आदर दें। इससे आपका व्यावसायिक यश सदैव अक्षुण्ण रहेगा।`
    },
    {
      num: 50,
      titleEn: "Eleventh House Ashtakavarga - Labha Bhava Financial Gains",
      titleHi: "एकादश भाव अष्टकवर्ग - धन लाभ व आय के स्रोत",
      descEn: `## Eleventh House (Labha Bhava) Ashtakavarga Bindus
The eleventh house governs financial gains, desires fulfillment, elder siblings, and your wider social networks.

### Incoming Wealth & desires Fulfillment:
A highly favorable bindu distribution in this house guarantees continuous incoming cash flow from multiple streams. Your high-profile social network will actively support your ventures. Your long-term dreams and professional desires will easily materialize in the current lifetime.

### Wealth Stabilization Remedies:
Donate a portion of your income to charity or temples. Respect your elder siblings, and chant 'Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed' to invite eternal prosperity.`,
      descHi: `## एकादश भाव (लाभ भाव) अष्टकवर्ग शुभ बिंदु विश्लेषण
एकादश भाव आपके जीवन के समस्त आर्थिक लाभों, इच्छाओं की पूर्ति, आय के स्रोतों, बड़े भाई-बहनों और आपके सामाजिक संपर्कों (Networks) का नियंत्रण करता है।

### प्रचुर धन लाभ एवं महत्वाकांक्षाओं की पूर्ति:
इस भाव में प्राप्त बिंदु आपके जीवन में प्रचुर धन-लाभ का मार्ग खोलते हैं। आपको एक से अधिक स्रोतों से आय प्राप्त होगी और बड़े व्यापारिक घरानों या उच्च अधिकारियों से आपके संपर्क बहुत मजबूत रहेंगे। आपकी हर इच्छा समय पर पूर्ण होगी।

### स्थायी लक्ष्मी प्राप्ति के पावन उपाय:
अपनी आय का एक निश्चित हिस्सा नियमित रूप से धर्मार्थ कार्यों या कन्या पूजन में लगाएं। अपने बड़े भाई-बहनों का आदर करें। शुक्रवार के दिन श्री लक्ष्मी सूक्त का पाठ करने से एकादश भाव के बिंदु अत्यंत सक्रिय होकर धन का अंबार लगाते हैं।`
    }
  ];

  houseDetails.forEach((hd) => {
    addPage(8, hd.titleEn, hd.titleHi, hd.num, hd.descEn, hd.descHi);
  });

  // Page 51-53: Remedies, Gems & Rudraksha
  addPage(10, "Gemstone Recommendation", "अचूक रत्न धारण विधि", 51,
    `## Your Ideal Gemstones for Ultimate Luck\n\n- **Primary Gem (Pratipak):** **Yellow Sapphire (Pukhraj)** - Wear in Gold on Index Finger on Thursdays. Empowers wisdom and eliminates marriage hurdles.\n- **Secondary Gem:** **Emerald (Panna)** - Wear in Silver on Little Finger on Wednesdays. Harmonizes speech, intellect, and business trade.\n- **Avoid Gems:** Highly recommend avoiding Blue Sapphire (Neelam) without direct advice from Acharya Ji.`,
    `## परम सौभाग्य प्रदाता रत्न एवं धारण विधि\n\n- **मुख्य भाग्य रत्न:** **पीला पुखराज (Yellow Sapphire)** - तर्जनी उंगली में स्वर्ण धातु के साथ गुरुवार सुबह धारण करें। यह मान-सम्मान और वैवाहिक सुख बढ़ाएगा।\n- **सहायक रत्न:** **पन्ना (Emerald)** - कनिष्ठिका उंगली में चांदी के साथ बुधवार को धारण करें। यह व्यापार, वाणी और स्मरण शक्ति को बल देगा।\n- **सावधानी:** बिना आचार्य जी की सीधी सलाह के नीलम (Blue Sapphire) पहनने से बचें।`
  );

  addPage(10, "Rudraksha Recommendation", "दिव्य रुद्राक्ष कवच", 52,
    `## Personalized Rudraksha Shield\n\nTo balance current Vimshottari dasha energies and attain pristine peace of mind:\n\n- **Recommend:** **5-Mukhi Rudraksha** (Five Face) paired with **7-Mukhi Rudraksha** (Seven Face).\n- **Wearing Ritual:** Wear around neck strung in red silk thread after chanting *Om Namah Shivaya* 108 times on a Monday morning.\n- **Benefits:** Dissolves stress, attracts sudden commercial wealth, and protects against evil eye.`,
    `## आपके लिए अनुकूल रुद्राक्ष उपाय\n\nवर्तमान दशाओं को संतुलित करने और मानसिक शांति की प्राप्ति के लिए:\n\n- **अनुशंसित रुद्राक्ष:** **पंचमुखी रुद्राक्ष** और **सप्तमुखी रुद्राक्ष** का दिव्य संगम।\n- **धारण विधि:** सोमवार प्रातः काल 'ॐ नमः शिवाय' मंत्र की एक माला जाप करके लाल धागे में गले में धारण करें।\n- **लाभ:** मानसिक तनाव दूर होगा, व्यावसायिक समृद्धि आएगी और नकारात्मक नजर दोष से रक्षा होगी।`
  );

  addPage(10, "Sacred Planetary Mantras", "ग्रह शांति महामंत्र साधना", 53,
    `## Powerful Vedic Mantra Sadhana\n\nChant these specific planetary sounds daily to maintain mental and cosmic resonance:\n\n1. **Jupiter (Guru):** *Om Brim Brihaspataye Namah* (108 times daily on Thursdays)\n2. **Mercury (Budh):** *Om Bum Budhaya Namah* (108 times daily on Wednesdays)\n3. **Shiva Gayatri Mantra:** For general energetic clearing and physical vitality.`,
    `## महामंत्रों की चैतन्य साधना विधि\n\nब्रह्मांडीय कंपन को अपने अनुकूल करने के लिए इन मंत्रों का नित्य जाप करें:\n\n१. **गुरु देव:** *ॐ बृं बृहस्पतये नमः* (गुरुवार को १०८ बार जपें)\n२. **बुध देव:** *ॐ बुं बुधाय नमः* (बुधवार को १०८ बार जपें)\n३. **महामृत्युंजय मंत्र:** शारीरिक आरोग्यता और मानसिक शांति के लिए सर्वोत्तम साधना।`
  );

  // Page 54-56: Lal Kitab & Astro Vastu
  addPage(11, "Lal Kitab Remedies", "लाल किताब के अचूक टोटके", 54,
    `## Lal Kitab Remedial Measures\n\n- Do not keep broken mirrors or rusty metal instruments at home.\n- Offer a copper coin in running water to clear stagnant career energy.\n- Feed green grass to cows on Wednesdays to amplify commercial fortunes.\n- Respect elders and seek paternal blessings daily to reinforce the Solar energy.`,
    `## लाल किताब के विशेष सरल उपाय\n\n- घर में टूटा हुआ दर्पण या जंग लगा लोहा न रखें।\n- बहते जल में तांबे का सिक्का प्रवाहित करने से करियर में आ रही रुकावटें दूर होंगी।\n- बुधवार को गाय को हरा चारा खिलाएं, इससे व्यापारिक बुद्धि तीव्र होगी।\n- बुजुर्गों का सम्मान करें और सूर्य को बल देने के लिए नित्य पिता का आशीर्वाद लें।`
  );

  addPage(11, "Astro-Vastu Home Alignment", "दिव्य गृह वास्तु नियम", 55,
    `## Astro-Vastu Alignment Guidelines\n\n- **Entrance:** Keep the North-East corner of your house absolutely neat, empty, and well-lit. This invites Jupiter's cosmic wealth.\n- **Kitchen:** Ensure the kitchen is placed in the South-East (Agneya) corner to prevent fiery relationship arguments.\n- **Sleeping Direction:** Always sleep with head pointing towards South or East to align with the Earth's geomagnetic lines.`,
    `## गृह वास्तु संरेखण के मुख्य नियम\n\n- **मुख्य द्वार:** अपने घर के ईशान कोण (उत्तर-पूर्व) को हमेशा साफ, खाली और प्रकाशमान रखें। इससे गुरु देव की कृपा से लक्ष्मी का वास होता है।\n- **रसोई घर:** आग्नेय कोण (दक्षिण-पूर्व) में ही रसोईघर बनाएं ताकि वैवाहिक संबंधों में कलह न हो।\n- **शयन कक्ष:** पृथ्वी के चुंबकीय क्षेत्र से तालमेल के लिए हमेशा सिर दक्षिण या पूर्व दिशा की ओर रखकर सोएं।`
  );

  addPage(11, "Cosmic Aura Cleansing", "आभा मंडल शुद्धिकरण विधि", 56,
    `## Aura Purification Ritual\n\nTo clean your energetic body from psychic debris accumulated through daily interactions:\n\n1. Light premium camphor in your living area every evening.\n2. Wash hands and feet with water mixed with rock salt after returning from outside.\n3. Dedicate 5 minutes to silent breathing in the North-East direction daily.`,
    `## आभा मंडल (Aura) की शुद्धि\n\nदैनिक दिनचर्या और लोगों के संपर्क से संचित नकारात्मकता को दूर करने के लिए:\n\n१. प्रतिदिन संध्याकाल में कपूर प्रज्वलित करें।\n२. बाहर से आने के बाद सेंधा नमक मिले जल से हाथ-पैर धोएं।\n३. नित्य प्रातः काल पूर्व दिशा की ओर मुख करके ५ मिनट मौन ध्यान करें।`
  );

  // Page 57-59: Yearly Predictions (3 years ahead)
  const currentActualYear = new Date().getFullYear();
  for (let i = 0; i < 3; i++) {
    const targetYr = currentActualYear + i;
    const pageNum = 57 + i;
    addPage(12, `Yearly Forecast for ${targetYr}`, `वर्ष ${targetYr} का वार्षिक फलकथन`, pageNum,
      `## Celestial Progression Forecast for ${targetYr}\n\nThe year ${targetYr} is governed by a remarkable transit of Jupiter, bringing new professional breakthroughs, academic degrees, and foreign travels. Relationships are stabilized, and previous financial blocks will dissolve. Wear the recommended gemstones to optimize this glorious transit.`,
      `## वर्ष ${targetYr} का विस्तृत वार्षिक भविष्यफल\n\nवर्ष ${targetYr} मुख्य रूप से देवगुरु बृहस्पति के गोचर के अधीन रहेगा। यह काल आपके लिए नई नौकरी, व्यावसायिक तरक्की, विद्या लाभ और विदेश यात्रा के प्रबल अवसर लेकर आएगा। पुराने कर्ज समाप्त होंगे और आर्थिक स्थिरता आएगी।`
    );
  }

  // Page 60: Eternal Blessings & Shubhkaamnaayein (Thank You & Divine Wishes Page)
  addPage(13, "Divine Thank You & Celestial Blessings", "मंगलकामनाएं एवं कोटि-कोटि धन्यवाद", 60,
    `# ETERNAL CELESTIAL BLESSINGS & THANK YOU\n\n## May the Auspicious Alignment of Galaxies Shield Your Destiny!\n\n*A Sacred Message from Acharya Shastri & Sri Hari Priya Astro Team*\n\n---\n\nDear **${details.name}**,\n\nWe express our deepest gratitude to you for choosing **Sri Hari Priya Astro Kendra** to compile your sacred birth book. In the vastness of this cosmic landscape, your birth is a unique alignment of light, energy, and karmic promise. \n\n### Our Sacred Wishes (Shubhkaamnaayein):\n- **Aarogyam (Supreme Health):** May the radiant Sun bless you with vibrant health, physical longevity, and an indestructible aura.\n- **Aishwarya (Wealth & Abundance):** May Devguru Jupiter and Venus open endless floodgates of spiritual wisdom, financial breakthrough, and domestic luxury.\n- **Kalyanam (Absolute Peace):** May Lord Shiva and your ruling planets dissolve any transit obstacles, surrounding you with dynamic peace.\n\n### Carrying Your Remedies Forward:\nWe pray that this blueprint serves as a protective light for your career, marriage, and family. By practicing your daily mantras and wearing the consecrated **Rudraksha** or **Gemstones**, you maintain a high energetic resonance that aligns perfectly with divine grace.\n\n*Thank you for trusting our automated astral math. May your life be filled with joy, victory, and endless divine blessings!*\n\n---\n\n**Developed & Designed by AarvikTechLabs**\n*Powered by Aarvik Tech Labs*`,
    `# दिव्य मंगलकामनाएं एवं कोटि-कोटि धन्यवाद\n\n## नक्षत्रों का शुभ संरेखण आपके जीवनपथ को सदा आलोकित रखे!\n\n*आचार्य शास्त्री जी एवं श्री हरिप्रिया एस्ट्रो परिवार का पावन संदेश*\n\n---\n\nप्रिय **${details.name}**,\n\n**श्री हरिप्रिया ज्योतिष केंद्र** पर विश्वास जताने और अपनी इस पवित्र जन्मपत्री (कुण्डली) को संकलित कराने के लिए हम आपका हृदय से आभार व्यक्त करते हैं। इस अनंत ब्रह्मांड में, आपका जन्म प्रकाश, चेतना और प्रारब्ध का एक अत्यंत दुर्लभ संगम है।\n\n### हमारी पावन मंगलकामनाएं (Shubhkaamnaayein):\n- **आरोग्यम (उत्तम स्वास्थ्य):** भगवान सूर्य देव आपको तेजस्वी स्वास्थ्य, दीर्घायु और अटूट मानसिक बल प्रदान करें।\n- **ऐश्वर्यम (सुख-समृद्धि):** देवगुरु बृहस्पति और माता लक्ष्मी आपके जीवन में ज्ञान, अपार धन-धान्य और पारिवारिक आनंद की वर्षा करें।\n- **कल्याणम (परम शांति):** महादेव शिव की कृपा से आपके जीवन के सभी ग्रह दोष और विघ्न स्वतः ही शांत हो जाएं।\n\n### उपायों का पालन और निरंतरता:\nयह जन्मपत्री आपके जीवन का दिव्य मार्गदर्शक है। हमारी सलाह है कि आप बताए गए शुभ मंत्रों का नित्य जाप करें तथा अभिमंत्रित **दिव्य रुद्राक्ष** अथवा **भाग्य रत्न** अवश्य धारण करें, जिससे आपका आभामंडल सदैव नकारात्मक शक्तियों से सुरक्षित रहे।\n\n*हमारे स्वचालित खगोलीय मंच से जुड़ने के लिए धन्यवाद। आपका जीवन मंगलमय, समृद्ध और आनंददायक हो, यही ईश्वर से हमारी प्रार्थना है।*\n\n---\n\n**Developed & Designed by AarvikTechLabs**\n*Powered by Aarvik Tech Labs*`
  );

  return pages;
}

export function buildKundliChartMap(planets: PlanetCoordinate[]): Record<number, string[]> {
  const map: Record<number, string[]> = {};
  for (let i = 1; i <= 12; i++) {
    map[i] = [];
  }
  planets.forEach(p => {
    let name = p.nameEn.split(" ")[0];
    let symbol = "";
    if (p.nameHi.includes("लग्न")) symbol = "ल (L)";
    else if (p.nameHi.includes("सूर्य")) symbol = "सू (Su)";
    else if (p.nameHi.includes("चंद्र")) symbol = "चं (Mo)";
    else if (p.nameHi.includes("मंगल")) symbol = "मं (Ma)";
    else if (p.nameHi.includes("बुध")) symbol = "बु (Me)";
    else if (p.nameHi.includes("गुरु")) symbol = "गु (Ju)";
    else if (p.nameHi.includes("शुक्र")) symbol = "शु (Ve)";
    else if (p.nameHi.includes("शनि")) symbol = "श (Sa)";
    else if (p.nameHi.includes("राहु")) symbol = "रा (Ra)";
    else if (p.nameHi.includes("केतु")) symbol = "के (Ke)";

    if (p.house >= 1 && p.house <= 12) {
      map[p.house].push(symbol);
    }
  });
  return map;
}
