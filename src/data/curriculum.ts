import type { SetBlueprint } from '../types/bseb';

export const UNITS = [
  {
    unitNumber: 6,
    name: { en: 'Unit VI: Reproduction', hi: 'इकाई VI : जनन' },
    weightage: { en: '14 Marks Weightage · 8 Sets', hi: '14 अंक भार · 8 सेट' },
  },
  {
    unitNumber: 7,
    name: { en: 'Unit VII: Genetics and Evolution', hi: 'इकाई VII : आनुवंशिकी तथा विकास' },
    weightage: { en: '18 Marks Weightage · 9 Sets', hi: '18 अंक भार · 9 सेट' },
  },
  {
    unitNumber: 8,
    name: { en: 'Unit VIII: Biology in Human Welfare', hi: 'इकाई VIII : मानव कल्याण में जीव विज्ञान' },
    weightage: { en: '14 Marks Weightage · 5 Sets', hi: '14 अंक भार · 5 सेट' },
  },
  {
    unitNumber: 9,
    name: { en: 'Unit IX: Biotechnology', hi: 'इकाई IX : जैव प्रौद्योगिकी' },
    weightage: { en: '10 Marks Weightage · 5 Sets', hi: '10 अंक भार · 5 सेट' },
  },
  {
    unitNumber: 10,
    name: { en: 'Unit X: Ecology', hi: 'इकाई X : पारिस्थितिकी' },
    weightage: { en: '14 Marks Weightage · 5 Sets', hi: '14 अंक भार · 5 सेट' },
  },
] as const;

const CHAPTER_SETS_DATA: Array<{
  setNumber: number;
  unitNumber: number;
  chapterNumber: number;
  chapterName: { en: string; hi: string };
  focusTheme: { en: string; hi: string };
}> = [
  // Unit VI: Reproduction (8 Sets: 1-8)
  {
    setNumber: 1,
    unitNumber: 6,
    chapterNumber: 1,
    chapterName: { en: 'Sexual Reproduction in Flowering Plants', hi: 'पुष्पी पादपों में लैंगिक जनन' },
    focusTheme: { en: 'Microsporogenesis, Megasporogenesis & Pollination', hi: 'लघुबीजाणुजनन, गुरुबीजाणुजनन एवं परागण' },
  },
  {
    setNumber: 2,
    unitNumber: 6,
    chapterNumber: 1,
    chapterName: { en: 'Sexual Reproduction in Flowering Plants', hi: 'पुष्पी पादपों में लैंगिक जनन' },
    focusTheme: { en: 'Double Fertilisation, Endosperm & Embryo Development', hi: 'द्विनिषेचन, भ्रूणपोष एवं भ्रूण विकास' },
  },
  {
    setNumber: 3,
    unitNumber: 6,
    chapterNumber: 1,
    chapterName: { en: 'Sexual Reproduction in Flowering Plants', hi: 'पुष्पी पादपों में लैंगिक जनन' },
    focusTheme: { en: 'Seed, Fruit, Apomixis & Polyembryony (Complete Chapter)', hi: 'बीज, फल, असंगजनन एवं बहुभ्रूणता (संपूर्ण अध्याय)' },
  },
  {
    setNumber: 4,
    unitNumber: 6,
    chapterNumber: 2,
    chapterName: { en: 'Human Reproduction', hi: 'मानव जनन' },
    focusTheme: { en: 'Male & Female Reproductive Systems & Gametogenesis', hi: 'नर एवं मादा जनन तंत्र तथा युग्मकजनन' },
  },
  {
    setNumber: 5,
    unitNumber: 6,
    chapterNumber: 2,
    chapterName: { en: 'Human Reproduction', hi: 'मानव जनन' },
    focusTheme: { en: 'Menstrual Cycle, Fertilisation & Implantation', hi: 'आर्तव चक्र, निषेचन एवं अंतर्रोपण' },
  },
  {
    setNumber: 6,
    unitNumber: 6,
    chapterNumber: 2,
    chapterName: { en: 'Human Reproduction', hi: 'मानव जनन' },
    focusTheme: { en: 'Pregnancy, Placenta, Parturition & Lactation', hi: 'सगर्भता, अपरा, प्रसव एवं दुग्धस्रवण' },
  },
  {
    setNumber: 7,
    unitNumber: 6,
    chapterNumber: 3,
    chapterName: { en: 'Reproductive Health', hi: 'जनन स्वास्थ्य' },
    focusTheme: { en: 'Population Stabilisation, Contraceptives & MTP', hi: 'जनसंख्या स्थिरीकरण, गर्भनिरोधक एवं एमटीपी' },
  },
  {
    setNumber: 8,
    unitNumber: 6,
    chapterNumber: 3,
    chapterName: { en: 'Reproductive Health', hi: 'जनन स्वास्थ्य' },
    focusTheme: { en: 'STIs, Infertility & Assisted Reproductive Technologies (ART)', hi: 'यौन संचारित संक्रमण, बंध्यता एवं सहायक जनन प्रौद्योगिकियाँ' },
  },

  // Unit VII: Genetics and Evolution (9 Sets: 9-17)
  {
    setNumber: 9,
    unitNumber: 7,
    chapterNumber: 4,
    chapterName: { en: 'Principles of Inheritance and Variation', hi: 'वंशागति तथा विविधता के सिद्धांत' },
    focusTheme: { en: 'Mendelian Laws, Monohybrid & Dihybrid Crosses, Co-dominance', hi: 'मेंडल के नियम, एकसंकर व द्विसंकर संकरण एवं सहप्रभाविता' },
  },
  {
    setNumber: 10,
    unitNumber: 7,
    chapterNumber: 4,
    chapterName: { en: 'Principles of Inheritance and Variation', hi: 'वंशागति तथा विविधता के सिद्धांत' },
    focusTheme: { en: 'Chromosomal Theory, Linkage, Recombination & Sex Determination', hi: 'वंशागति का क्रोमोसोम सिद्धांत, सहलग्नता, पुनर्योजन एवं लिंग निर्धारण' },
  },
  {
    setNumber: 11,
    unitNumber: 7,
    chapterNumber: 4,
    chapterName: { en: 'Principles of Inheritance and Variation', hi: 'वंशागति तथा विविधता के सिद्धांत' },
    focusTheme: { en: 'Pedigree Analysis, Mendelian & Chromosomal Disorders', hi: 'वंशावली विश्लेषण, मेंडलीय एवं क्रोमोसोमीय विकार' },
  },
  {
    setNumber: 12,
    unitNumber: 7,
    chapterNumber: 5,
    chapterName: { en: 'Molecular Basis of Inheritance', hi: 'वंशागति के आणविक आधार' },
    focusTheme: { en: 'DNA Structure, Packaging & Search for Genetic Material', hi: 'डीएनए की संरचना, पैकेजिंग एवं आनुवंशिक पदार्थ की खोज' },
  },
  {
    setNumber: 13,
    unitNumber: 7,
    chapterNumber: 5,
    chapterName: { en: 'Molecular Basis of Inheritance', hi: 'वंशागति के आणविक आधार' },
    focusTheme: { en: 'Semiconservative DNA Replication & Transcription', hi: 'अर्धसंरक्षी डीएनए प्रतिकृति एवं अनुलेखन' },
  },
  {
    setNumber: 14,
    unitNumber: 7,
    chapterNumber: 5,
    chapterName: { en: 'Molecular Basis of Inheritance', hi: 'वंशागति के आणविक आधार' },
    focusTheme: { en: 'Genetic Code, Translation & Regulation (Lac Operon)', hi: 'आनुवंशिक कूट, रूपांतरण एवं जीन अभिव्यक्ति का नियमन (लैक ओपेरॉन)' },
  },
  {
    setNumber: 15,
    unitNumber: 7,
    chapterNumber: 5,
    chapterName: { en: 'Molecular Basis of Inheritance', hi: 'वंशागति के आणविक आधार' },
    focusTheme: { en: 'Human Genome Project (HGP) & DNA Fingerprinting', hi: 'मानव जीनोम परियोजना एवं डीएनए अंगुलिछापी' },
  },
  {
    setNumber: 16,
    unitNumber: 7,
    chapterNumber: 6,
    chapterName: { en: 'Evolution', hi: 'विकास' },
    focusTheme: { en: 'Origin of Life, Evidences of Evolution & Adaptive Radiation', hi: 'जीवन की उत्पत्ति, विकास के प्रमाण एवं अनुकूली विकिरण' },
  },
  {
    setNumber: 17,
    unitNumber: 7,
    chapterNumber: 6,
    chapterName: { en: 'Evolution', hi: 'विकास' },
    focusTheme: { en: 'Natural Selection, Hardy-Weinberg Principle & Human Evolution', hi: 'प्राकृतिक वरण, हार्डी-वेनबर्ग सिद्धांत एवं मानव विकास' },
  },

  // Unit VIII: Biology in Human Welfare (5 Sets: 18-22)
  {
    setNumber: 18,
    unitNumber: 8,
    chapterNumber: 7,
    chapterName: { en: 'Human Health and Disease', hi: 'मानव स्वास्थ्य तथा रोग' },
    focusTheme: { en: 'Common Human Diseases: Malaria, Typhoid, Pneumonia & Helminths', hi: 'सामान्य मानव रोग : मलेरिया, टाइफाइड, निमोनिया एवं कृमि रोग' },
  },
  {
    setNumber: 19,
    unitNumber: 8,
    chapterNumber: 7,
    chapterName: { en: 'Human Health and Disease', hi: 'मानव स्वास्थ्य तथा रोग' },
    focusTheme: { en: 'Innate & Acquired Immunity, Antibodies, Vaccines & Allergy', hi: 'सहज व उपार्जित प्रतिरक्षा, प्रतिरक्षी, टीकाकरण एवं एलर्जी' },
  },
  {
    setNumber: 20,
    unitNumber: 8,
    chapterNumber: 7,
    chapterName: { en: 'Human Health and Disease', hi: 'मानव स्वास्थ्य तथा रोग' },
    focusTheme: { en: 'AIDS (HIV), Cancer & Drug/Alcohol Abuse', hi: 'एड्स (एचआईवी), कैंसर एवं ड्रग व ऐल्कोहॉल कुप्रयोग' },
  },
  {
    setNumber: 21,
    unitNumber: 8,
    chapterNumber: 8,
    chapterName: { en: 'Microbes in Human Welfare', hi: 'मानव कल्याण में सूक्ष्मजीव' },
    focusTheme: { en: 'Household Products, Industrial Fermenters, Antibiotics & Enzymes', hi: 'घरेलू उत्पाद, औद्योगिक किण्वक, प्रतिजैविक एवं एंजाइम' },
  },
  {
    setNumber: 22,
    unitNumber: 8,
    chapterNumber: 8,
    chapterName: { en: 'Microbes in Human Welfare', hi: 'मानव कल्याण में सूक्ष्मजीव' },
    focusTheme: { en: 'Sewage Treatment, Biogas, Biocontrol Agents & Biofertilisers', hi: 'वाहित मल उपचार, बायोगैस, जैवनियंत्रण कारक एवं जैव उर्वरक' },
  },

  // Unit IX: Biotechnology (5 Sets: 23-27)
  {
    setNumber: 23,
    unitNumber: 9,
    chapterNumber: 9,
    chapterName: { en: 'Biotechnology: Principles and Processes', hi: 'जैव प्रौद्योगिकी - सिद्धांत व प्रक्रम' },
    focusTheme: { en: 'Restriction Enzymes, Palindromic Sequences & Cloning Vectors', hi: 'प्रतिबंधन एंजाइम, पैलिंड्रोमिक अनुक्रम एवं क्लोनिंग संवाहक' },
  },
  {
    setNumber: 24,
    unitNumber: 9,
    chapterNumber: 9,
    chapterName: { en: 'Biotechnology: Principles and Processes', hi: 'जैव प्रौद्योगिकी - सिद्धांत व प्रक्रम' },
    focusTheme: { en: 'Gel Electrophoresis, PCR & Competent Host Transformation', hi: 'जेल वैद्युतकणसंचलन, पीसीआर एवं सक्षम परपोषी रूपांतरण' },
  },
  {
    setNumber: 25,
    unitNumber: 9,
    chapterNumber: 9,
    chapterName: { en: 'Biotechnology: Principles and Processes', hi: 'जैव प्रौद्योगिकी - सिद्धांत व प्रक्रम' },
    focusTheme: { en: 'Recombinant DNA Processes, Bioreactors & Downstream Processing', hi: 'पुनर्योगज डीएनए प्रक्रम, बायोरिएक्टर एवं अनुप्रवाह संसाधन' },
  },
  {
    setNumber: 26,
    unitNumber: 9,
    chapterNumber: 10,
    chapterName: { en: 'Biotechnology and its Applications', hi: 'जैव प्रौद्योगिकी एवं उसके उपयोग' },
    focusTheme: { en: 'GM Crops, Bt Cotton, RNA Interference & Pest Resistance', hi: 'जीएम फसलें, बीटी कपास, आरएनए अंतरक्षेप एवं पीड़क प्रतिरोध' },
  },
  {
    setNumber: 27,
    unitNumber: 9,
    chapterNumber: 10,
    chapterName: { en: 'Biotechnology and its Applications', hi: 'जैव प्रौद्योगिकी एवं उसके उपयोग' },
    focusTheme: { en: 'Recombinant Insulin, Gene Therapy, Transgenic Animals & Biopiracy', hi: 'पुनर्योगज इंसुलिन, जीन चिकित्सा, पारजीवी जंतु एवं बायोपायरेसी' },
  },

  // Unit X: Ecology (5 Sets: 28-32)
  {
    setNumber: 28,
    unitNumber: 10,
    chapterNumber: 11,
    chapterName: { en: 'Organisms and Populations', hi: 'जीव और समष्टियाँ' },
    focusTheme: { en: 'Population Attributes, Age Pyramids & Growth Models', hi: 'समष्टि गुण, आयु पिरामिड एवं वृद्धि मॉडल' },
  },
  {
    setNumber: 29,
    unitNumber: 10,
    chapterNumber: 11,
    chapterName: { en: 'Organisms and Populations', hi: 'जीव और समष्टियाँ' },
    focusTheme: { en: 'Population Interactions: Mutualism, Predation, Parasitism & Competition', hi: 'समष्टि पारस्परिक क्रियाएँ : सहोपकारिता, परभक्षण, परजीविता एवं स्पर्धा' },
  },
  {
    setNumber: 30,
    unitNumber: 10,
    chapterNumber: 12,
    chapterName: { en: 'Ecosystem', hi: 'पारितंत्र' },
    focusTheme: { en: 'Productivity, Decomposition, Energy Flow & Ecological Pyramids', hi: 'उत्पादकता, अपघटन, ऊर्जा प्रवाह एवं पारिस्थितिक पिरामिड' },
  },
  {
    setNumber: 31,
    unitNumber: 10,
    chapterNumber: 13,
    chapterName: { en: 'Biodiversity and Conservation', hi: 'जैव-विविधता एवं संरक्षण' },
    focusTheme: { en: 'Patterns of Biodiversity, Species-Area Relationship & Causes of Loss', hi: 'जैव-विविधता के प्रतिरूप, जाति-क्षेत्र संबंध एवं क्षति के कारण' },
  },
  {
    setNumber: 32,
    unitNumber: 10,
    chapterNumber: 13,
    chapterName: { en: 'Biodiversity and Conservation', hi: 'जैव-विविधता एवं संरक्षण' },
    focusTheme: { en: 'In-situ & Ex-situ Conservation, Hotspots, Sacred Groves & Conventions', hi: 'स्वस्थाने व बाह्यस्थाने संरक्षण, हॉटस्पॉट, पवित्र उपवन एवं सम्मेलन' },
  },
];

const FULL_SYLLABUS_THEMES: Array<{ en: string; hi: string }> = [
  { en: 'Official BSEB Board Blueprint Series — Standard Distribution', hi: 'आधिकारिक बीएसईबी बोर्ड ब्लूप्रिंट शृंखला — मानक वितरण' },
  { en: 'High-Yield NCERT Line-by-Line Board Mock', hi: 'उच्च-महत्व एनसीईआरटी पंक्ति-दर-पंक्ति बोर्ड मॉक' },
  { en: 'Diagram & Conceptual Application Intensive Set', hi: 'आरेख एवं अवधारणात्मक अनुप्रयोग केंद्रित सेट' },
  { en: 'Genetics & Biotechnology Weighted Board Mock', hi: 'आनुवंशिकी एवं जैव प्रौद्योगिकी केंद्रित बोर्ड मॉक' },
  { en: 'Reproduction & Human Health Focused Board Mock', hi: 'जनन एवं मानव स्वास्थ्य केंद्रित बोर्ड मॉक' },
  { en: 'Ecology, Evolution & Microbes Intensive Mock', hi: 'पारिस्थितिकी, विकास एवं सूक्ष्मजीव केंद्रित मॉक' },
  { en: 'BSEB Annual Exam Pattern — Analytical Mix', hi: 'बीएसईबी वार्षिक परीक्षा पैटर्न — विश्लेषणात्मक मिश्रण' },
  { en: 'Pre-Board Revision Series — Full 5-Unit Coverage', hi: 'प्री-बोर्ड पुनरावृत्ति शृंखला — संपूर्ण 5-इकाई पाठ्यक्रम' },
];

export const ALL_64_SETS: SetBlueprint[] = [
  ...CHAPTER_SETS_DATA.map((item) => {
    const unitObj = UNITS.find((u) => u.unitNumber === item.unitNumber)!;
    return {
      setNumber: item.setNumber,
      setCode: `BSEB-BIO-C${String(item.setNumber).padStart(2, '0')}`,
      mode: 'chapter' as const,
      unitNumber: item.unitNumber,
      unitName: unitObj.name,
      chapterNumber: item.chapterNumber,
      chapterName: item.chapterName,
      focusTheme: item.focusTheme,
      weightageNote: {
        en: `Chapter ${item.chapterNumber} · 70 Marks Pattern`,
        hi: `अध्याय ${item.chapterNumber} · 70 अंक पैटर्न`,
      },
    };
  }),
  ...Array.from({ length: 32 }, (_, idx) => {
    const setNumber = 33 + idx;
    const mockNum = idx + 1;
    const theme = FULL_SYLLABUS_THEMES[idx % FULL_SYLLABUS_THEMES.length];
    return {
      setNumber,
      setCode: `BSEB-BIO-F${String(mockNum).padStart(2, '0')}`,
      mode: 'full' as const,
      unitNumber: 0,
      unitName: {
        en: 'Full Syllabus (Units VI to X)',
        hi: 'संपूर्ण पाठ्यक्रम (इकाई VI से X)',
      },
      chapterName: {
        en: `Full Syllabus Board Mock Paper ${mockNum}`,
        hi: `संपूर्ण पाठ्यक्रम बोर्ड मॉडल पेपर ${mockNum}`,
      },
      focusTheme: theme,
      weightageNote: {
        en: 'All 13 Chapters · Official 70 Marks BSEB Ratio',
        hi: 'सभी 13 अध्याय · आधिकारिक 70 अंक बीएसईबी अनुपात',
      },
    };
  }),
];

export function getSetBlueprint(setNumber: number): SetBlueprint {
  return ALL_64_SETS.find((s) => s.setNumber === setNumber) ?? ALL_64_SETS[0];
}
