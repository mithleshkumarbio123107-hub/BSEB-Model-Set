import type { ModelPaper, McqQuestion, ShortQuestion, LongQuestion } from '../types/bseb';

const SECTION_A: McqQuestion[] = [
  // UNIT VI: REPRODUCTION (Q.1 – Q.14)
  {
    id: 1,
    question: {
      en: 'Which innermost wall layer of the microsporangium nourishes the developing pollen grains?',
      hi: 'लघुबीजाणुधानी की कौन-सी सबसे भीतरी भित्ति परत विकासशील परागकणों को पोषण प्रदान करती है?',
    },
    options: [
      { en: 'Epidermis', hi: 'बाह्यत्वचा' },
      { en: 'Endothecium', hi: 'अंतस्थीसियम' },
      { en: 'Middle layers', hi: 'मध्य परतें' },
      { en: 'Tapetum', hi: 'टेपीटम' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Tapetum is the innermost wall layer of the microsporangium with dense cytoplasm and generally more than one nucleus; it nourishes developing pollen grains.',
      hi: 'टेपीटम लघुबीजाणुधानी की सबसे भीतरी परत है, जिसमें सघन जीवद्रव्य तथा प्रायः एक से अधिक केंद्रक होते हैं; यह विकासशील परागकणों को पोषण देती है।',
    },
    topicRef: { en: 'Ch. 1 · Microsporangium', hi: 'अध्याय 1 · लघुबीजाणुधानी' },
  },
  {
    id: 2,
    question: {
      en: 'A typical angiosperm embryo sac at maturity is:',
      hi: 'एक प्रारूपिक आवृतबीजी भ्रूणकोष परिपक्वता पर होता है:',
    },
    options: [
      { en: '7-celled, 8-nucleate', hi: '7-कोशिकीय, 8-केंद्रकीय' },
      { en: '8-celled, 7-nucleate', hi: '8-कोशिकीय, 7-केंद्रकीय' },
      { en: '7-celled, 7-nucleate', hi: '7-कोशिकीय, 7-केंद्रकीय' },
      { en: '8-celled, 8-nucleate', hi: '8-कोशिकीय, 8-केंद्रकीय' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A mature angiosperm embryo sac contains 3 cells in the egg apparatus, 3 antipodals, and 1 large central cell with 2 polar nuclei (7 cells, 8 nuclei).',
      hi: 'परिपक्व आवृतबीजी भ्रूणकोष में अंड समुच्चय की 3 कोशिकाएँ, 3 प्रतिव्यासांत कोशिकाएँ तथा 2 ध्रुवीय केंद्रकों वाली 1 केंद्रीय कोशिका होती है (7-कोशिकीय, 8-केंद्रकीय)।',
    },
    topicRef: { en: 'Ch. 1 · Embryo Sac', hi: 'अध्याय 1 · भ्रूणकोष' },
  },
  {
    id: 3,
    question: {
      en: 'Double fertilisation in flowering plants involves syngamy and:',
      hi: 'पुष्पी पादपों में द्विनिषेचन में युग्मक संलयन के साथ सम्मिलित होता है:',
    },
    options: [
      { en: 'Apomixis', hi: 'असंगजनन' },
      { en: 'Triple fusion', hi: 'त्रिसंलयन' },
      { en: 'Parthenocarpy', hi: 'अनिषेकफलन' },
      { en: 'Polyembryony', hi: 'बहुभ्रूणता' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'One male gamete fuses with the egg cell (syngamy) and the second fuses with two polar nuclei to form the triploid primary endosperm nucleus (triple fusion).',
      hi: 'एक नर युग्मक अंड कोशिका से संलयित होता है (युग्मक संलयन) और दूसरा दो ध्रुवीय केंद्रकों से जुड़कर त्रिगुणित प्राथमिक भ्रूणपोष केंद्रक बनाता है (त्रिसंलयन)।',
    },
    topicRef: { en: 'Ch. 1 · Double Fertilisation', hi: 'अध्याय 1 · द्विनिषेचन' },
  },
  {
    id: 4,
    question: {
      en: 'The hard outer layer of a pollen grain (exine) is composed of which most resistant organic material?',
      hi: 'परागकण की कठोर बाह्य परत (बाह्यचोल) किस सर्वाधिक प्रतिरोधी कार्बनिक पदार्थ से बनी होती है?',
    },
    options: [
      { en: 'Cellulose', hi: 'सेलुलोस' },
      { en: 'Pectin', hi: 'पेक्टिन' },
      { en: 'Sporopollenin', hi: 'स्पोरोपोलेनिन' },
      { en: 'Lignin', hi: 'लिग्निन' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Sporopollenin can withstand high temperatures, strong acids, and alkalis; no known enzyme degrades it.',
      hi: 'स्पोरोपोलेनिन उच्च ताप, सुदृढ़ अम्लों तथा क्षारों का सामना कर सकता है; अब तक कोई भी एंजाइम इसे निम्नीकृत नहीं कर पाया है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Grain', hi: 'अध्याय 1 · परागकण' },
  },
  {
    id: 5,
    question: {
      en: 'Which of the following is an example of a false fruit in NCERT Class 12 Biology?',
      hi: 'एनसीईआरटी कक्षा 12 जीव विज्ञान के अनुसार निम्नलिखित में से कौन-सा आभासी फल का उदाहरण है?',
    },
    options: [
      { en: 'Mango', hi: 'आम' },
      { en: 'Apple', hi: 'सेब' },
      { en: 'Banana', hi: 'केला' },
      { en: 'Pea', hi: 'मटर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In apple, strawberry, and cashew, the thalamus also contributes to fruit formation; hence they are called false fruits.',
      hi: 'सेब, स्ट्रॉबेरी और काजू में फल की रचना में पुष्पासन की भी महत्वपूर्ण भागीदारी होती है, अतः इन्हें आभासी फल कहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Fruit', hi: 'अध्याय 1 · फल' },
  },
  {
    id: 6,
    question: {
      en: 'In human males, Leydig cells synthesise and secrete testicular hormones called:',
      hi: 'मानव नर में लीडिग कोशिकाएँ किन वृषणीय हॉर्मोनों का संश्लेषण एवं स्रवण करती हैं?',
    },
    options: [
      { en: 'Androgens', hi: 'एंड्रोजेन्स' },
      { en: 'Estrogens', hi: 'एस्ट्रोजेन्स' },
      { en: 'Progesterone', hi: 'प्रोजेस्टेरॉन' },
      { en: 'Oxytocin', hi: 'ऑक्सीटोसिन' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Interstitial cells or Leydig cells located outside the seminiferous tubules secrete testicular hormones called androgens (primarily testosterone).',
      hi: 'शुक्रजनक नलिकाओं के बाहर स्थित अंतराली या लीडिग कोशिकाएँ एंड्रोजेन्स नामक वृषणीय हॉर्मोन स्रावित करती हैं।',
    },
    topicRef: { en: 'Ch. 2 · Male Reproductive System', hi: 'अध्याय 2 · नर जनन तंत्र' },
  },
  {
    id: 7,
    question: {
      en: 'The anterior cap-like structure of the human sperm head filled with enzymes for fertilisation is:',
      hi: 'मानव शुक्राणु के शीर्ष के अग्र भाग पर स्थित टोपीनुमा संरचना, जो निषेचन हेतु एंजाइमों से भरी होती है, कहलाती है:',
    },
    options: [
      { en: 'Centriole', hi: 'तारककेंद्र' },
      { en: 'Acrosome', hi: 'अग्रपिंडक (एक्रोसोम)' },
      { en: 'Nebenkern', hi: 'नेबेनकर्न' },
      { en: 'Nucleosome', hi: 'न्यूक्लियोसोम' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The acrosome covers the anterior portion of the sperm head and contains hydrolytic enzymes that help dissolve the egg membranes during fertilisation.',
      hi: 'अग्रपिंडक (एक्रोसोम) शुक्राणु के शीर्ष के अग्र भाग को ढकता है तथा इसमें ऐसे एंजाइम होते हैं जो अंडाणु के निषेचन में सहायता करते हैं।',
    },
    topicRef: { en: 'Ch. 2 · Structure of Sperm', hi: 'अध्याय 2 · शुक्राणु की संरचना' },
  },
  {
    id: 8,
    question: {
      en: 'Rapid secretion of which hormone leading to its peak (surge) in the middle of the menstrual cycle induces ovulation?',
      hi: 'आर्तव चक्र के मध्य में किस हॉर्मोन का तीव्र स्रवण (सर्ज) अंडोत्सर्ग को प्रेरित करता है?',
    },
    options: [
      { en: 'Progesterone', hi: 'प्रोजेस्टेरॉन' },
      { en: 'Luteinising Hormone (LH)', hi: 'ल्यूटिनाइजिंग हॉर्मोन (LH)' },
      { en: 'Prolactin', hi: 'प्रोलैक्टिन' },
      { en: 'Relaxin', hi: 'रिलैक्सिन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Rapid secretion of LH leading to its maximum level around the 14th day (LH surge) induces rupture of the Graafian follicle and release of the ovum.',
      hi: 'आर्तव चक्र के लगभग 14वें दिन LH का अधिकतम स्तर (LH सर्ज) ग्राफी पुटक के फटने तथा अंडाणु के मोचन (अंडोत्सर्ग) को प्रेरित करता है।',
    },
    topicRef: { en: 'Ch. 2 · Menstrual Cycle', hi: 'अध्याय 2 · आर्तव चक्र' },
  },
  {
    id: 9,
    question: {
      en: 'In humans, fertilisation normally takes place in which region of the fallopian tube?',
      hi: 'मनुष्यों में निषेचन सामान्यतः डिंबवाहिनी नली के किस क्षेत्र में संपन्न होता है?',
    },
    options: [
      { en: 'Cervical canal', hi: 'ग्रीवा नाल' },
      { en: 'Uterine fundus', hi: 'गर्भाशय फंडस' },
      { en: 'Ampullary region', hi: 'तुंबिका (एम्पुला) क्षेत्र' },
      { en: 'Vagina', hi: 'योनि' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'As per NCERT, fertilisation occurs in the ampullary region of the fallopian tube when the ovum and sperms are transported simultaneously.',
      hi: 'एनसीईआरटी के अनुसार निषेचन डिंबवाहिनी नली के तुंबिका (एम्पुला) क्षेत्र में तब होता है जब अंडाणु और शुक्राणु एक साथ वहाँ पहुँचते हैं।',
    },
    topicRef: { en: 'Ch. 2 · Fertilisation', hi: 'अध्याय 2 · निषेचन' },
  },
  {
    id: 10,
    question: {
      en: 'Which hormone is secreted exclusively by the ovary in the later phase of pregnancy?',
      hi: 'सगर्भता के उत्तरार्ध में कौन-सा हॉर्मोन अंडाशय द्वारा स्रावित किया जाता है?',
    },
    options: [
      { en: 'hCG', hi: 'एचसीजी (hCG)' },
      { en: 'hPL', hi: 'एचपीएल (hPL)' },
      { en: 'Relaxin', hi: 'रिलैक्सिन' },
      { en: 'Androgen', hi: 'एंड्रोजन' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'While hCG and hPL are produced by the placenta, relaxin is secreted by the ovary in the later phase of pregnancy.',
      hi: 'hCG एवं hPL अपरा द्वारा उत्पन्न होते हैं, जबकि रिलैक्सिन सगर्भता के उत्तरार्ध में अंडाशय द्वारा स्रावित होता है।',
    },
    topicRef: { en: 'Ch. 2 · Pregnancy & Placenta', hi: 'अध्याय 2 · सगर्भता एवं अपरा' },
  },
  {
    id: 11,
    question: {
      en: 'The yellowish milk produced during the initial few days of lactation, rich in IgA antibodies, is called:',
      hi: 'दुग्धस्रवण के प्रारंभिक कुछ दिनों में स्रावित पीला दूध, जो IgA प्रतिरक्षियों से समृद्ध होता है, कहलाता है:',
    },
    options: [
      { en: 'Colostrum', hi: 'प्रथम स्तन्य (कोलोस्ट्रम)' },
      { en: 'Sebum', hi: 'सीबम' },
      { en: 'Meconium', hi: 'मेकोनियम' },
      { en: 'Plasma', hi: 'प्लाज्मा' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Colostrum contains several antibodies (especially IgA) essential to develop passive resistance in the newborn baby.',
      hi: 'प्रथम स्तन्य (कोलोस्ट्रम) में अनेक प्रतिरक्षी (विशेषतः IgA) होते हैं जो नवजात शिशु में प्रतिरोधक क्षमता उत्पन्न करने हेतु अत्यावश्यक हैं।',
    },
    topicRef: { en: 'Ch. 2 · Lactation', hi: 'अध्याय 2 · दुग्धस्रवण' },
  },
  {
    id: 12,
    question: {
      en: 'Saheli, an oral contraceptive for females developed by CDRI Lucknow, is a:',
      hi: 'सीडीआरआई लखनऊ द्वारा विकसित महिलाओं की मुखीय गर्भनिरोधक गोली "सहेली" है:',
    },
    options: [
      { en: 'Steroidal daily pill', hi: 'स्टेरॉइडल दैनिक गोली' },
      { en: 'Non-steroidal once-a-week pill', hi: 'गैर-स्टेरॉइडल साप्ताहिक गोली' },
      { en: 'Copper-releasing IUD', hi: 'ताँबा मोचक अंतःगर्भाशयी युक्ति' },
      { en: 'Surgical sterilisation method', hi: 'शल्य बंध्यकरण विधि' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Saheli is a non-steroidal preparation taken once a week with very few side effects and high contraceptive value.',
      hi: 'सहेली एक गैर-स्टेरॉइडल गोली है जिसे सप्ताह में एक बार लिया जाता है; इसके दुष्प्रभाव बहुत कम तथा गर्भनिरोधक क्षमता उच्च होती है।',
    },
    topicRef: { en: 'Ch. 3 · Contraceptives', hi: 'अध्याय 3 · गर्भनिरोधक' },
  },
  {
    id: 13,
    question: {
      en: 'Which of the following is a hormone-releasing Intra Uterine Device (IUD)?',
      hi: 'निम्नलिखित में से कौन-सी एक हॉर्मोन मोचक अंतःगर्भाशयी युक्ति (IUD) है?',
    },
    options: [
      { en: 'Lippes loop', hi: 'लिप्पेस लूप' },
      { en: 'CuT', hi: 'कॉपर-टी (CuT)' },
      { en: 'LNG-20', hi: 'एलएनजी-20 (LNG-20)' },
      { en: 'Multiload 375', hi: 'मल्टीलोड 375' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Progestasert and LNG-20 are hormone-releasing IUDs that make the uterus unsuitable for implantation and the cervix hostile to sperms.',
      hi: 'प्रोजेस्टासर्ट तथा LNG-20 हॉर्मोन मोचक IUD हैं जो गर्भाशय को अंतर्रोपण के लिए अनुपयुक्त तथा ग्रीवा को शुक्राणुओं का विरोधी बनाते हैं।',
    },
    topicRef: { en: 'Ch. 3 · IUDs', hi: 'अध्याय 3 · अंतःगर्भाशयी युक्तियाँ' },
  },
  {
    id: 14,
    question: {
      en: 'Transfer of a zygote or early embryo (up to 8 blastomeres) into the fallopian tube is known as:',
      hi: 'युग्मनज या प्रारंभिक भ्रूण (8 कोरकखंडों तक) का डिंबवाहिनी नली में स्थानांतरण कहलाता है:',
    },
    options: [
      { en: 'IUT', hi: 'आईयूटी (IUT)' },
      { en: 'ZIFT', hi: 'जिफ्ट (ZIFT)' },
      { en: 'GIFT', hi: 'गिफ्ट (GIFT)' },
      { en: 'ICSI', hi: 'आईसीएसआई (ICSI)' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'ZIFT stands for Zygote Intra Fallopian Transfer (up to 8 blastomeres); embryos with more than 8 blastomeres are transferred into the uterus (IUT).',
      hi: 'ZIFT (युग्मनज अंतः डिंबवाहिनी स्थानांतरण) में 8 कोरकखंडों तक के भ्रूण को डिंबवाहिनी नली में स्थानांतरित किया जाता है।',
    },
    topicRef: { en: 'Ch. 3 · ART', hi: 'अध्याय 3 · सहायक जनन प्रौद्योगिकियाँ' },
  },

  // UNIT VII: GENETICS AND EVOLUTION (Q.15 – Q.32)
  {
    id: 15,
    question: {
      en: 'In Antirrhinum (snapdragon), crossing a true-breeding red-flowered (RR) and white-flowered (rr) plant produces pink flowers in F1 due to:',
      hi: 'एंटीराइनम (श्वानपुष्प) में शुद्ध लाल (RR) तथा सफेद (rr) पुष्प वाले पौधों के संकरण से F1 में गुलाबी पुष्प प्राप्त होने का कारण है:',
    },
    options: [
      { en: 'Complete dominance', hi: 'पूर्ण प्रभाविता' },
      { en: 'Incomplete dominance', hi: 'अपूर्ण प्रभाविता' },
      { en: 'Co-dominance', hi: 'सहप्रभाविता' },
      { en: 'Epistasis', hi: 'प्रबलता' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In incomplete dominance, the F1 heterozygote (Rr) expresses an intermediate pink phenotype, and the F2 phenotypic and genotypic ratios are both 1:2:1.',
      hi: 'अपूर्ण प्रभाविता में F1 विषमयुग्मजी (Rr) मध्यवर्ती गुलाबी लक्षण दर्शाता है तथा F2 में लक्षणप्ररूप और जीनप्ररूप दोनों अनुपात 1:2:1 होते हैं।',
    },
    topicRef: { en: 'Ch. 4 · Incomplete Dominance', hi: 'अध्याय 4 · अपूर्ण प्रभाविता' },
  },
  {
    id: 16,
    question: {
      en: 'Human ABO blood group inheritance (I^A I^B producing blood group AB) is a classic example of:',
      hi: 'मानव में ABO रुधिर वर्ग की वंशागति (I^A I^B द्वारा AB रुधिर वर्ग बनना) किसका उत्कृष्ट उदाहरण है?',
    },
    options: [
      { en: 'Co-dominance', hi: 'सहप्रभाविता' },
      { en: 'Pleiotropy', hi: 'बहुप्रभाविता' },
      { en: 'Polygenic inheritance', hi: 'बहुजीनी वंशागति' },
      { en: 'Incomplete dominance', hi: 'अपूर्ण प्रभाविता' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When both I^A and I^B alleles are present together, both express their respective surface sugars equally, demonstrating co-dominance.',
      hi: 'जब I^A और I^B दोनों युग्मविकल्पी साथ उपस्थित होते हैं, तो दोनों अपनी-अपनी शर्कराओं की अभिव्यक्ति करते हैं; इसे सहप्रभाविता कहते हैं।',
    },
    topicRef: { en: 'Ch. 4 · Co-dominance', hi: 'अध्याय 4 · सहप्रभाविता' },
  },
  {
    id: 17,
    question: {
      en: 'Experimental verification of the Chromosomal Theory of Inheritance was performed by:',
      hi: 'वंशागति के क्रोमोसोम सिद्धांत का प्रयोगात्मक सत्यापन किसने किया था?',
    },
    options: [
      { en: 'Gregor Mendel', hi: 'ग्रेगर मेंडल' },
      { en: 'Thomas Hunt Morgan', hi: 'थॉमस हंट मॉर्गन' },
      { en: 'Hugo de Vries', hi: 'ह्यूगो डी ब्रीज' },
      { en: 'Walter Sutton', hi: 'वाल्टर सटन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'T. H. Morgan worked with fruit flies (Drosophila melanogaster) to provide experimental verification of the chromosomal theory of inheritance.',
      hi: 'टी. एच. मॉर्गन ने फल मक्खी (ड्रोसोफिला मेलैनोगैस्टर) पर प्रयोग करके वंशागति के क्रोमोसोम सिद्धांत का प्रयोगात्मक सत्यापन किया।',
    },
    topicRef: { en: 'Ch. 4 · Linkage', hi: 'अध्याय 4 · सहलग्नता' },
  },
  {
    id: 18,
    question: {
      en: 'Which chromosomal mechanism of sex determination is found in birds?',
      hi: 'पक्षियों में लिंग निर्धारण की कौन-सी क्रोमोसोमीय क्रियाविधि पाई जाती है?',
    },
    options: [
      { en: 'XX–XY type', hi: 'XX–XY प्रकार' },
      { en: 'XX–XO type', hi: 'XX–XO प्रकार' },
      { en: 'ZZ–ZW type (Female heterogamety)', hi: 'ZZ–ZW प्रकार (मादा विषमयुग्मकता)' },
      { en: 'Haplodiploid type', hi: 'अगुणित-द्विगुणित प्रकार' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In birds, females are heterogametic (ZW) and males are homogametic (ZZ).',
      hi: 'पक्षियों में मादा विषमयुग्मकी (ZW) तथा नर समयुग्मकी (ZZ) होते हैं।',
    },
    topicRef: { en: 'Ch. 4 · Sex Determination', hi: 'अध्याय 4 · लिंग निर्धारण' },
  },
  {
    id: 19,
    question: {
      en: 'Sickle-cell anaemia is caused by the substitution of Glutamic acid (Glu) by which amino acid at the 6th position of the beta-globin chain?',
      hi: 'दात्र कोशिका अरक्तता (सिकल सेल एनीमिया) बीटा-ग्लोबिन शृंखला की छठी स्थिति पर ग्लूटामिक अम्ल के किस अमीनो अम्ल द्वारा प्रतिस्थापन से होती है?',
    },
    options: [
      { en: 'Alanine', hi: 'एलानीन' },
      { en: 'Valine', hi: 'वैलीन' },
      { en: 'Glycine', hi: 'ग्लाइसीन' },
      { en: 'Leucine', hi: 'ल्यूसीन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A single base substitution (GAG to GUG) in the beta-globin gene replaces Glutamic acid with Valine at the 6th position.',
      hi: 'बीटा-ग्लोबिन जीन में एकल क्षार प्रतिस्थापन (GAG से GUG) के कारण छठे स्थान पर ग्लूटामिक अम्ल के स्थान पर वैलीन आ जाता है।',
    },
    topicRef: { en: 'Ch. 4 · Mendelian Disorders', hi: 'अध्याय 4 · मेंडलीय विकार' },
  },
  {
    id: 20,
    question: {
      en: 'Down’s Syndrome results from which chromosomal abnormality?',
      hi: 'डाउन सिंड्रोम किस क्रोमोसोमीय असामान्यता के कारण उत्पन्न होता है?',
    },
    options: [
      { en: 'Trisomy of chromosome 21', hi: 'क्रोमोसोम 21 की त्रिसूत्रता (ट्राइसोमी)' },
      { en: 'Monosomy of X chromosome (45, XO)', hi: 'X क्रोमोसोम की एकसूत्रता (45, XO)' },
      { en: 'Additional X chromosome (47, XXY)', hi: 'अतिरिक्त X क्रोमोसोम (47, XXY)' },
      { en: 'Deletion on chromosome 5', hi: 'क्रोमोसोम 5 का विलोपन' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Down’s syndrome is caused by the presence of an additional copy of chromosome number 21 (trisomy of 21), first described by Langdon Down (1866).',
      hi: 'डाउन सिंड्रोम 21वें क्रोमोसोम की एक अतिरिक्त प्रति (त्रिसूत्रता) की उपस्थिति से होता है, जिसका सर्वप्रथम वर्णन लैंग्डन डाउन (1866) ने किया था।',
    },
    topicRef: { en: 'Ch. 4 · Chromosomal Disorders', hi: 'अध्याय 4 · क्रोमोसोमीय विकार' },
  },
  {
    id: 21,
    question: {
      en: 'In a typical nucleosome, negatively charged DNA is wrapped around a positively charged octamer of:',
      hi: 'एक प्रारूपिक न्यूक्लियोसोम में ऋणात्मक आवेशित डीएनए किसके धनात्मक आवेशित अष्टक के चारों ओर लिपटा होता है?',
    },
    options: [
      { en: 'Histone proteins', hi: 'हिस्टोन प्रोटीन' },
      { en: 'Keratin proteins', hi: 'केराटिन प्रोटीन' },
      { en: 'Albumin proteins', hi: 'एल्ब्यूमिन प्रोटीन' },
      { en: 'Tubulin proteins', hi: 'ट्यूबुलिन प्रोटीन' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Negatively charged DNA wraps around a positively charged histone octamer (rich in basic amino acids lysine and arginine) containing about 200 bp of DNA helix.',
      hi: 'ऋणात्मक आवेशित डीएनए धनात्मक आवेशित हिस्टोन अष्टक (लाइसीन व आर्जिनिन से समृद्ध) के चारों ओर लिपटकर न्यूक्लियोसोम बनाता है।',
    },
    topicRef: { en: 'Ch. 5 · Packaging of DNA', hi: 'अध्याय 5 · डीएनए की पैकेजिंग' },
  },
  {
    id: 22,
    question: {
      en: 'The unequivocal proof that DNA is the genetic material came from the bacteriophage experiment of:',
      hi: 'डीएनए ही आनुवंशिक पदार्थ है, इसका सुस्पष्ट प्रमाण किसके जीवाणुभोजी प्रयोग से प्राप्त हुआ?',
    },
    options: [
      { en: 'Frederick Griffith', hi: 'फ्रेडरिक ग्रिफिथ' },
      { en: 'Alfred Hershey and Martha Chase', hi: 'अल्फ्रेड हर्षे एवं मार्था चेज' },
      { en: 'Meselson and Stahl', hi: 'मेसेल्सन एवं स्टाल' },
      { en: 'Watson and Crick', hi: 'वाटसन एवं क्रिक' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Hershey and Chase (1952) used radioactive phosphorus (32P for DNA) and radioactive sulphur (35S for protein) in T2 bacteriophages to prove DNA is the genetic material.',
      hi: 'हर्षे एवं चेज (1952) ने जीवाणुभोजी में रेडियोसक्रिय फॉस्फोरस (32P) तथा सल्फर (35S) का उपयोग करके सिद्ध किया कि डीएनए आनुवंशिक पदार्थ है।',
    },
    topicRef: { en: 'Ch. 5 · Genetic Material', hi: 'अध्याय 5 · आनुवंशिक पदार्थ' },
  },
  {
    id: 23,
    question: {
      en: 'DNA-dependent DNA polymerase catalyses polymerisation only in which direction?',
      hi: 'डीएनए-निर्भर डीएनए पॉलिमरेज बहुलकीकरण को केवल किस दिशा में उत्प्रेरित करता है?',
    },
    options: [
      { en: "3' → 5'", hi: "3' → 5'" },
      { en: "5' → 3'", hi: "5' → 3'" },
      { en: 'Both directions simultaneously', hi: 'दोनों दिशाओं में एक साथ' },
      { en: 'Randomly from either end', hi: 'किसी भी सिरे से यादृच्छिक रूप से' },
    ],
    correctIndex: 1,
    explanation: {
      en: "DNA-dependent DNA polymerase catalyses polymerisation strictly in the 5' → 3' direction, leading to continuous synthesis on one strand and discontinuous synthesis on the other.",
      hi: "डीएनए-निर्भर डीएनए पॉलिमरेज केवल 5' → 3' दिशा में बहुलकीकरण उत्प्रेरित करता है।",
    },
    topicRef: { en: 'Ch. 5 · Replication', hi: 'अध्याय 5 · प्रतिकृति' },
  },
  {
    id: 24,
    question: {
      en: 'In eukaryotes, which RNA polymerase transcribes the precursor of mRNA (hnRNA)?',
      hi: 'यूकैरियोट्स में कौन-सा आरएनए पॉलिमरेज mRNA के पूर्ववर्ती (hnRNA) का अनुलेखन करता है?',
    },
    options: [
      { en: 'RNA polymerase I', hi: 'आरएनए पॉलिमरेज I' },
      { en: 'RNA polymerase II', hi: 'आरएनए पॉलिमरेज II' },
      { en: 'RNA polymerase III', hi: 'आरएनए पॉलिमरेज III' },
      { en: 'DNA ligase', hi: 'डीएनए लाइगेज' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'RNA polymerase I transcribes rRNAs (28S, 18S, 5.8S), RNA polymerase II transcribes hnRNA, and RNA polymerase III transcribes tRNA, 5srRNA, and snRNAs.',
      hi: 'आरएनए पॉलिमरेज I rRNA का, आरएनए पॉलिमरेज II hnRNA का, तथा आरएनए पॉलिमरेज III tRNA एवं snRNA का अनुलेखन करता है।',
    },
    topicRef: { en: 'Ch. 5 · Transcription', hi: 'अध्याय 5 · अनुलेखन' },
  },
  {
    id: 25,
    question: {
      en: 'Which codon has dual functions: coding for Methionine (Met) and acting as the initiator codon?',
      hi: 'कौन-सा प्रकूट (कोडॉन) दोहरा कार्य करता है—मेथियोनीन को कूटलेखित करना तथा प्रारंभन प्रकूट के रूप में कार्य करना?',
    },
    options: [
      { en: 'UAA', hi: 'UAA' },
      { en: 'AUG', hi: 'AUG' },
      { en: 'UAG', hi: 'UAG' },
      { en: 'UGA', hi: 'UGA' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'AUG codes for Methionine and serves as the start/initiator codon; UAA, UAG, and UGA are stop codons.',
      hi: 'AUG मेथियोनीन को कूटलेखित करता है तथा प्रारंभन प्रकूट होता है, जबकि UAA, UAG व UGA समापन प्रकूट हैं।',
    },
    topicRef: { en: 'Ch. 5 · Genetic Code', hi: 'अध्याय 5 · आनुवंशिक कूट' },
  },
  {
    id: 26,
    question: {
      en: 'In the lac operon of E. coli, which substance acts as the inducer?',
      hi: 'ई. कोलाई के लैक ओपेरॉन में कौन-सा पदार्थ प्रेरक (इंड्यूसर) के रूप में कार्य करता है?',
    },
    options: [
      { en: 'Glucose', hi: 'ग्लूकोज' },
      { en: 'Lactose / Allolactose', hi: 'लैक्टोज / एलोलैक्टोज' },
      { en: 'Tryptophan', hi: 'ट्रिप्टोफैन' },
      { en: 'Sucrose', hi: 'सुक्रोज' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Lactose (specifically allolactose) binds to and inactivates the repressor protein, allowing RNA polymerase to transcribe z, y, and a structural genes.',
      hi: 'लैक्टोज दमनकारी प्रोटीन से बंधकर उसे निष्क्रिय कर देता है, जिससे आरएनए पॉलिमरेज z, y और a संरचनात्मक जीनों का अनुलेखन कर पाता है।',
    },
    topicRef: { en: 'Ch. 5 · Lac Operon', hi: 'अध्याय 5 · लैक ओपेरॉन' },
  },
  {
    id: 27,
    question: {
      en: 'The technique of DNA Fingerprinting was initially developed by:',
      hi: 'डीएनए अंगुलिछापी (DNA Fingerprinting) तकनीक का प्रारंभिक विकास किसने किया था?',
    },
    options: [
      { en: 'Alec Jeffreys', hi: 'एलेक जेफ्रीज' },
      { en: 'Frederick Sanger', hi: 'फ्रेडरिक सेंगर' },
      { en: 'Kary Mullis', hi: 'कैरी मुलिस' },
      { en: 'Har Gobind Khorana', hi: 'हरगोबिंद खुराना' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Alec Jeffreys developed DNA fingerprinting using a satellite DNA (VNTR — Variable Number of Tandem Repeats) as a probe.',
      hi: 'एलेक जेफ्रीज ने अनुषंगी डीएनए (VNTR) को प्रोब के रूप में उपयोग करके डीएनए अंगुलिछापी तकनीक विकसित की थी।',
    },
    topicRef: { en: 'Ch. 5 · DNA Fingerprinting', hi: 'अध्याय 5 · डीएनए अंगुलिछापी' },
  },
  {
    id: 28,
    question: {
      en: 'In S. L. Miller’s 1953 spark-discharge experiment, which gases were taken in the closed flask at 800°C?',
      hi: 'एस. एल. मिलर के 1953 के विद्युत-विसर्जन प्रयोग में 800°C पर बंद फ्लास्क में कौन-सी गैसें ली गई थीं?',
    },
    options: [
      { en: 'CH4, H2, NH3 and water vapour', hi: 'CH4, H2, NH3 तथा जलवाष्प' },
      { en: 'CO2, O2, N2 and water vapour', hi: 'CO2, O2, N2 तथा जलवाष्प' },
      { en: 'CH4, O2, CO2 and H2', hi: 'CH4, O2, CO2 तथा H2' },
      { en: 'SO2, NH3, O2 and H2', hi: 'SO2, NH3, O2 तथा H2' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Miller simulated primitive reducing Earth conditions using CH4, H2, NH3, and water vapour at 800°C and observed the formation of amino acids.',
      hi: 'मिलर ने आदिम अपचायक वातावरण बनाने हेतु 800°C पर CH4, H2, NH3 व जलवाष्प का उपयोग किया तथा अमीनो अम्लों के निर्माण का अवलोकन किया।',
    },
    topicRef: { en: 'Ch. 6 · Origin of Life', hi: 'अध्याय 6 · जीवन की उत्पत्ति' },
  },
  {
    id: 29,
    question: {
      en: 'Thorns of Bougainvillea and tendrils of Cucurbita represent:',
      hi: 'बोगेनविलिया के काँटे तथा कुकुरबिटा के प्रतान किसका प्रतिनिधित्व करते हैं?',
    },
    options: [
      { en: 'Analogous organs (Convergent evolution)', hi: 'तुल्यरूप अंग (अभिसारी विकास)' },
      { en: 'Homologous organs (Divergent evolution)', hi: 'समजात अंग (अपसारी विकास)' },
      { en: 'Vestigial organs', hi: 'अवशेषी अंग' },
      { en: 'Atavistic structures', hi: 'पूर्वजता संरचनाएँ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Both thorns of Bougainvillea and tendrils of Cucurbita are modified axillary buds (same anatomical origin, different functions), showing homology and divergent evolution.',
      hi: 'बोगेनविलिया के काँटे तथा कुकुरबिटा के प्रतान दोनों कक्षस्थ कलिका के रूपांतरण हैं (समान उत्पत्ति, भिन्न कार्य), अतः ये समजात अंग हैं।',
    },
    topicRef: { en: 'Ch. 6 · Homology', hi: 'अध्याय 6 · समजातता' },
  },
  {
    id: 30,
    question: {
      en: 'Darwin’s finches of the Galapagos Islands are a classic example of:',
      hi: 'गैलापैगोस द्वीप समूह की डार्विन फिंच किसका उत्कृष्ट उदाहरण है?',
    },
    options: [
      { en: 'Adaptive radiation', hi: 'अनुकूली विकिरण' },
      { en: 'Genetic drift only', hi: 'केवल आनुवंशिक विचलन' },
      { en: 'Saltation', hi: 'सॉल्टेशन (एकल विशाल उत्परिवर्तन)' },
      { en: 'Convergent evolution', hi: 'अभिसारी विकास' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'From original seed-eating finches, many varieties with altered beaks evolved in the same geographical area — a process called adaptive radiation.',
      hi: 'मूल बीज-भक्षी फिंच से एक ही भौगोलिक क्षेत्र में विभिन्न चोंच वाली अनेक प्रजातियों का विकास हुआ, जिसे अनुकूली विकिरण कहते हैं।',
    },
    topicRef: { en: 'Ch. 6 · Adaptive Radiation', hi: 'अध्याय 6 · अनुकूली विकिरण' },
  },
  {
    id: 31,
    question: {
      en: 'In the Hardy-Weinberg equation p² + 2pq + q² = 1, the term 2pq represents the frequency of:',
      hi: 'हार्डी-वेनबर्ग समीकरण p² + 2pq + q² = 1 में पद 2pq किसकी आवृत्ति को दर्शाता है?',
    },
    options: [
      { en: 'Homozygous dominant individuals (AA)', hi: 'समयुग्मजी प्रभावी व्यष्टि (AA)' },
      { en: 'Heterozygous individuals (Aa)', hi: 'विषमयुग्मजी व्यष्टि (Aa)' },
      { en: 'Homozygous recessive individuals (aa)', hi: 'समयुग्मजी अप्रभावी व्यष्टि (aa)' },
      { en: 'Mutant alleles', hi: 'उत्परिवर्ती युग्मविकल्पी' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In a diploid population at Hardy-Weinberg equilibrium, p² = AA, q² = aa, and 2pq = Aa (heterozygotes).',
      hi: 'हार्डी-वेनबर्ग संतुलन में p² समयुग्मजी प्रभावी (AA), q² समयुग्मजी अप्रभावी (aa) तथा 2pq विषमयुग्मजी (Aa) की आवृत्ति दर्शाता है।',
    },
    topicRef: { en: 'Ch. 6 · Hardy-Weinberg Principle', hi: 'अध्याय 6 · हार्डी-वेनबर्ग सिद्धांत' },
  },
  {
    id: 32,
    question: {
      en: 'Which prehistoric hominid had a brain capacity of about 1400 cc, used hides to protect their body, and buried their dead?',
      hi: 'किस प्रागैतिहासिक मानव की मस्तिष्क क्षमता लगभग 1400 cc थी, जो शरीर की रक्षा हेतु खाल का उपयोग करता था तथा मृतकों को दफनाता था?',
    },
    options: [
      { en: 'Homo habilis', hi: 'होमो हैबिलिस' },
      { en: 'Homo erectus', hi: 'होमो इरेक्टस' },
      { en: 'Neanderthal man', hi: 'निएंडरथल मानव' },
      { en: 'Australopithecines', hi: 'ऑस्ट्रेलोपिथेसिन' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Neanderthal man (1,00,000–40,000 years ago) had a brain size of 1400 cc, used hides for protection, and buried their dead.',
      hi: 'निएंडरथल मानव (1400 cc मस्तिष्क क्षमता) अपने शरीर की रक्षा के लिए खालों का उपयोग करते थे और अपने मृतकों को जमीन में गाड़ते थे।',
    },
    topicRef: { en: 'Ch. 6 · Human Evolution', hi: 'अध्याय 6 · मानव विकास' },
  },

  // UNIT VIII: BIOLOGY IN HUMAN WELFARE (Q.33 – Q.46)
  {
    id: 33,
    question: {
      en: 'Typhoid fever in humans is caused by Salmonella typhi and is confirmed by which diagnostic test?',
      hi: 'मनुष्यों में टाइफाइड ज्वर साल्मोनेला टाइफी द्वारा होता है; इसकी पुष्टि किस परीक्षण द्वारा की जाती है?',
    },
    options: [
      { en: 'ELISA test', hi: 'एलाइजा (ELISA) परीक्षण' },
      { en: 'Widal test', hi: 'विडाल (Widal) परीक्षण' },
      { en: 'Mantoux test', hi: 'मंटू परीक्षण' },
      { en: 'Biopsy', hi: 'जीवोतिपरीक्षा (बायोप्सी)' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Typhoid fever is confirmed by the Widal test, as documented in NCERT Class 12 Biology Chapter 7.',
      hi: 'एनसीईआरटी कक्षा 12 अध्याय 7 के अनुसार टाइफाइड ज्वर की पुष्टि विडाल (Widal) परीक्षण द्वारा की जाती है।',
    },
    topicRef: { en: 'Ch. 7 · Common Diseases', hi: 'अध्याय 7 · सामान्य रोग' },
  },
  {
    id: 34,
    question: {
      en: 'Which toxic substance released upon rupture of RBCs causes the chill and high fever recurring every 3–4 days in malaria?',
      hi: 'लाल रुधिर कोशिकाओं के फटने पर मुक्त होने वाला कौन-सा आविषालु पदार्थ मलेरिया में प्रति 3–4 दिन में ठिठुरन व उच्च ज्वर उत्पन्न करता है?',
    },
    options: [
      { en: 'Interferon', hi: 'इंटरफेरॉन' },
      { en: 'Haemozoin', hi: 'हीमोजॉइन' },
      { en: 'Histamine', hi: 'हिस्टैमीन' },
      { en: 'Serotonin', hi: 'सेरोटोनिन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Rupture of RBCs releases the toxic substance haemozoin, responsible for the chill and high fever recurring every three to four days.',
      hi: 'RBC के फटने से हीमोजॉइन नामक आविषालु पदार्थ निकलता है, जो प्रत्येक 3–4 दिन बाद ठिठुरन तथा उच्च ज्वर के लिए उत्तरदायी है।',
    },
    topicRef: { en: 'Ch. 7 · Malaria', hi: 'अध्याय 7 · मलेरिया' },
  },
  {
    id: 35,
    question: {
      en: 'The infectious stage of Plasmodium that enters the human body through the bite of an infected female Anopheles mosquito is:',
      hi: 'प्लाज्मोडियम की कौन-सी संक्रामक अवस्था संक्रमित मादा एनोफिलीज मच्छर के काटने से मानव शरीर में प्रवेश करती है?',
    },
    options: [
      { en: 'Gametocyte', hi: 'युग्मकजनक (गैमीटोसाइट)' },
      { en: 'Sporozoite', hi: 'जीवाणुज (स्पोरोजॉइट)' },
      { en: 'Trophozoite', hi: 'ट्रोफोजॉइट' },
      { en: 'Merozoite', hi: 'मीरोजॉइट' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Plasmodium enters the human body as sporozoites (infectious form) stored in the salivary glands of the female Anopheles mosquito.',
      hi: 'प्लाज्मोडियम मादा एनोफिलीज मच्छर की लार ग्रंथियों में संचित जीवाणुज (स्पोरोजॉइट) के रूप में मानव शरीर में प्रवेश करता है।',
    },
    topicRef: { en: 'Ch. 7 · Life Cycle of Plasmodium', hi: 'अध्याय 7 · प्लाज्मोडियम का जीवन चक्र' },
  },
  {
    id: 36,
    question: {
      en: 'Elephantiasis (Filariasis) is caused by which filarial worm?',
      hi: 'हाथीपाँव (फाइलेरियासिस) किस फाइलेरिया कृमि द्वारा उत्पन्न होता है?',
    },
    options: [
      { en: 'Ascaris lumbricoides', hi: 'ऐस्केरिस लुम्ब्रिकॉइडिस' },
      { en: 'Wuchereria bancrofti', hi: 'वुचेरेरिया बैनक्रॉफ्टी' },
      { en: 'Entamoeba histolytica', hi: 'एंटअमीबा हिस्टोलिटिका' },
      { en: 'Trichophyton', hi: 'ट्राइकोफाइटॉन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Wuchereria (W. bancrofti and W. malayi) causes chronic inflammation of lymphatic vessels of the lower limbs (elephantiasis).',
      hi: 'वुचेरेरिया (W. bancrofti तथा W. malayi) निचले पादों की लसीका वाहिकाओं में दीर्घकालिक शोथ (हाथीपाँव) उत्पन्न करता है।',
    },
    topicRef: { en: 'Ch. 7 · Helminthic Diseases', hi: 'अध्याय 7 · कृमि रोग' },
  },
  {
    id: 37,
    question: {
      en: 'Virus-infected cells secrete proteins that protect non-infected cells from further viral infection. These proteins are called:',
      hi: 'विषाणु-संक्रमित कोशिकाएँ ऐसे प्रोटीन स्रावित करती हैं जो असंक्रमित कोशिकाओं को आगे के विषाणु संक्रमण से बचाते हैं। ये कहलाते हैं:',
    },
    options: [
      { en: 'Immunoglobulins', hi: 'इम्यूनोग्लोबुलिन' },
      { en: 'Interferons', hi: 'इंटरफेरॉन' },
      { en: 'Histamines', hi: 'हिस्टैमीन' },
      { en: 'Cytotoxic toxins', hi: 'कोशिकाविषी पदार्थ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Interferons form the cytokine barrier of innate immunity, protecting non-infected cells from viral attack.',
      hi: 'इंटरफेरॉन सहज प्रतिरक्षा के साइटोकाइन रोध का निर्माण करते हैं तथा असंक्रमित कोशिकाओं को विषाणु संक्रमण से बचाते हैं।',
    },
    topicRef: { en: 'Ch. 7 · Innate Immunity', hi: 'अध्याय 7 · सहज प्रतिरक्षा' },
  },
  {
    id: 38,
    question: {
      en: 'Each antibody molecule is represented as H2L2 because it consists of:',
      hi: 'प्रत्येक प्रतिरक्षी अणु को H2L2 से दर्शाया जाता है क्योंकि इसमें होती हैं:',
    },
    options: [
      { en: 'Two heavy and two light peptide chains', hi: 'दो भारी तथा दो हल्की पेप्टाइड शृंखलाएँ' },
      { en: 'Two hydrogen and two lipid chains', hi: 'दो हाइड्रोजन तथा दो लिपिड शृंखलाएँ' },
      { en: 'Four heavy peptide chains', hi: 'चार भारी पेप्टाइड शृंखलाएँ' },
      { en: 'Four light peptide chains', hi: 'चार हल्की पेप्टाइड शृंखलाएँ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'An immunoglobulin molecule has 4 peptide chains: two small light (L) chains and two longer heavy (H) chains, hence denoted H2L2.',
      hi: 'प्रत्येक प्रतिरक्षी अणु में 4 पेप्टाइड शृंखलाएँ होती हैं—दो छोटी हल्की (L) तथा दो बड़ी भारी (H) शृंखलाएँ, अतः इसे H2L2 लिखा जाता है।',
    },
    topicRef: { en: 'Ch. 7 · Antibody Structure', hi: 'अध्याय 7 · प्रतिरक्षी संरचना' },
  },
  {
    id: 39,
    question: {
      en: 'Which type of antibody is primarily produced during allergic reactions?',
      hi: 'एलर्जी प्रतिक्रियाओं के दौरान मुख्य रूप से किस प्रकार के प्रतिरक्षी उत्पन्न होते हैं?',
    },
    options: [
      { en: 'IgA', hi: 'IgA' },
      { en: 'IgE', hi: 'IgE' },
      { en: 'IgG', hi: 'IgG' },
      { en: 'IgM', hi: 'IgM' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Allergy involves exaggerated immune responses mediated by IgE antibodies and release of histamine and serotonin from mast cells.',
      hi: 'एलर्जी में IgE प्रकार के प्रतिरक्षी उत्पन्न होते हैं तथा मास्ट कोशिकाओं से हिस्टैमीन व सेरोटोनिन का स्रवण होता है।',
    },
    topicRef: { en: 'Ch. 7 · Allergy', hi: 'अध्याय 7 · एलर्जी' },
  },
  {
    id: 40,
    question: {
      en: 'HIV (Human Immunodeficiency Virus) primarily attacks and progressively depletes which immune cells in the human body?',
      hi: 'एचआईवी (HIV) मानव शरीर की किन प्रतिरक्षा कोशिकाओं पर मुख्यतः आक्रमण कर उनकी संख्या घटाता है?',
    },
    options: [
      { en: 'Helper T-lymphocytes (TH)', hi: 'सहायक टी-लसीकाणु (TH)' },
      { en: 'Red blood cells', hi: 'लाल रुधिर कणिकाएँ' },
      { en: 'Platelets', hi: 'बिंबाणु (प्लेटलेट्स)' },
      { en: 'Eosinophils', hi: 'इओसिनोफिल' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'HIV enters macrophages (acting as HIV factory) and enters Helper T-lymphocytes (TH), leading to a progressive decrease in TH cells and immunodeficiency.',
      hi: 'एचआईवी सहायक टी-लसीकाणुओं (TH) में प्रवेश कर प्रतिकृति बनाता है, जिससे इनकी संख्या निरंतर घटती है और गंभीर प्रतिरक्षा न्यूनता उत्पन्न होती है।',
    },
    topicRef: { en: 'Ch. 7 · AIDS', hi: 'अध्याय 7 · एड्स' },
  },
  {
    id: 41,
    question: {
      en: 'Normal cells show a property by virtue of which contact with other cells inhibits their uncontrolled growth; cancer cells lose this property called:',
      hi: 'सामान्य कोशिकाओं में वह गुण जिसके कारण अन्य कोशिकाओं से संस्पर्श उनकी अनियंत्रित वृद्धि को संदमित करता है, कैंसर कोशिकाओं में नष्ट हो जाता है; यह कहलाता है:',
    },
    options: [
      { en: 'Metastasis', hi: 'मेटास्टेसिस' },
      { en: 'Contact inhibition', hi: 'संस्पर्श संदमन (कॉन्टैक्ट इनहिबिशन)' },
      { en: 'Opsonisation', hi: 'ऑप्सोनीकरण' },
      { en: 'Homeostasis', hi: 'समस्थापन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Normal cells exhibit contact inhibition; cancer cells lose this property and continue dividing to form masses of cells called tumours.',
      hi: 'सामान्य कोशिकाओं में संस्पर्श संदमन का गुण होता है, जबकि कैंसर कोशिकाओं में यह गुण समाप्त हो जाता है।',
    },
    topicRef: { en: 'Ch. 7 · Cancer', hi: 'अध्याय 7 · कैंसर' },
  },
  {
    id: 42,
    question: {
      en: 'Morphine and heroin (smack) are obtained from the latex of which plant?',
      hi: 'मॉर्फीन तथा हेरोइन (स्मैक) किस पादप के लैटेक्स से प्राप्त किए जाते हैं?',
    },
    options: [
      { en: 'Cannabis sativa', hi: 'कैनाबिस सैटाइवा' },
      { en: 'Papaver somniferum', hi: 'पैपेवर सोम्निफेरम' },
      { en: 'Erythroxylum coca', hi: 'एरिथ्रोजाइलम कोका' },
      { en: 'Atropa belladonna', hi: 'एट्रोपा बेलाडोना' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Morphine is extracted from the latex of the poppy plant (Papaver somniferum), and diacetylation of morphine produces heroin (smack).',
      hi: 'मॉर्फीन पोस्त के पौधे (पैपेवर सोम्निफेरम) के लैटेक्स से प्राप्त होती है तथा इसके डाइएसीटिलीकरण से हेरोइन बनती है।',
    },
    topicRef: { en: 'Ch. 7 · Opioids', hi: 'अध्याय 7 · ओपिऑइड्स' },
  },
  {
    id: 43,
    question: {
      en: 'The large holes in Swiss cheese are produced due to large amounts of CO2 released by which bacterium?',
      hi: 'स्विस चीज़ में बड़े छिद्र किस जीवाणु द्वारा बड़ी मात्रा में CO2 उत्पन्न करने के कारण बनते हैं?',
    },
    options: [
      { en: 'Lactobacillus acidophilus', hi: 'लैक्टोबैसिलस एसिडोफिलस' },
      { en: 'Propionibacterium sharmanii', hi: 'प्रोपियोनिबैक्टीरियम शार्मैनाई' },
      { en: 'Saccharomyces cerevisiae', hi: 'सैकेरोमाइसीज सेरेविसी' },
      { en: 'Aspergillus niger', hi: 'एस्परजिलस नाइगर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The characteristic large holes in Swiss cheese are caused by large amounts of CO2 produced by Propionibacterium sharmanii.',
      hi: 'स्विस चीज़ के बड़े छिद्र प्रोपियोनिबैक्टीरियम शार्मैनाई नामक जीवाणु द्वारा बड़ी मात्रा में CO2 के उत्पादन से बनते हैं।',
    },
    topicRef: { en: 'Ch. 8 · Household Microbes', hi: 'अध्याय 8 · घरेलू उत्पाद में सूक्ष्मजीव' },
  },
  {
    id: 44,
    question: {
      en: 'Cyclosporin A, used as an immunosuppressive agent in organ-transplant patients, is produced by the fungus:',
      hi: 'अंग-प्रत्यारोपण रोगियों में प्रतिरक्षा निरोधक कारक के रूप में प्रयुक्त साइक्लोस्पोरिन-ए किस कवक से प्राप्त होता है?',
    },
    options: [
      { en: 'Monascus purpureus', hi: 'मोनैस्कस परप्यूरियस' },
      { en: 'Trichoderma polysporum', hi: 'ट्राइकोडर्मा पॉलीस्पोरम' },
      { en: 'Penicillium notatum', hi: 'पेनिसिलियम नोटेटम' },
      { en: 'Streptococcus', hi: 'स्ट्रेप्टोकोकस' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Trichoderma polysporum produces Cyclosporin A, whereas Monascus purpureus produces blood-cholesterol lowering statins.',
      hi: 'ट्राइकोडर्मा पॉलीस्पोरम से साइक्लोस्पोरिन-ए प्राप्त होता है, जबकि मोनैस्कस परप्यूरियस से स्टैटिन प्राप्त होते हैं।',
    },
    topicRef: { en: 'Ch. 8 · Bioactive Molecules', hi: 'अध्याय 8 · जैव सक्रिय अणु' },
  },
  {
    id: 45,
    question: {
      en: 'Streptokinase, used as a "clot buster" to remove clots from blood vessels of patients with myocardial infarction, is obtained from:',
      hi: 'हृदयाघात के रोगियों की रक्त वाहिकाओं से थक्का हटाने हेतु "थक्का स्फोटक" के रूप में प्रयुक्त स्ट्रेप्टोकाइनेज किससे प्राप्त होता है?',
    },
    options: [
      { en: 'Clostridium butylicum', hi: 'क्लॉस्ट्रीडियम ब्यूटाइलिकम' },
      { en: 'Streptococcus', hi: 'स्ट्रेप्टोकोकस' },
      { en: 'Acetobacter aceti', hi: 'एसीटोबैक्टर एसीटाई' },
      { en: 'Bacillus thuringiensis', hi: 'बैसिलस थ्यूरिनजिएंसिस' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Streptokinase is produced by the bacterium Streptococcus and modified by genetic engineering for use as a clot buster.',
      hi: 'स्ट्रेप्टोकाइनेज जीवाणु स्ट्रेप्टोकोकस द्वारा उत्पन्न होता है और थक्का स्फोटक के रूप में उपयोग किया जाता है।',
    },
    topicRef: { en: 'Ch. 8 · Enzymes', hi: 'अध्याय 8 · एंजाइम' },
  },
  {
    id: 46,
    question: {
      en: 'Which group of methanogenic bacteria produces methane-rich biogas in anaerobic sludge digesters and cattle rumen?',
      hi: 'अवायवीय आपंक संपाचित्र तथा मवेशियों के रूमेन में मीथेन-समृद्ध बायोगैस उत्पन्न करने वाला जीवाणु कौन-सा है?',
    },
    options: [
      { en: 'Methanobacterium', hi: 'मीथेनोबैक्टीरियम' },
      { en: 'Rhizobium', hi: 'राइजोबियम' },
      { en: 'Azotobacter', hi: 'एजोटोबैक्टर' },
      { en: 'Nitrosomonas', hi: 'नाइट्रोसोमोनास' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Methanogens such as Methanobacterium grow anaerobically on cellulosic material to produce methane along with CO2 and H2.',
      hi: 'मीथेनोबैक्टीरियम जैसे मीथेनोजन सेलुलोसीय पदार्थ पर अवायवीय रूप से वृद्धि करके मीथेन, CO2 तथा H2 उत्पन्न करते हैं।',
    },
    topicRef: { en: 'Ch. 8 · Biogas', hi: 'अध्याय 8 · बायोगैस' },
  },

  // UNIT IX: BIOTECHNOLOGY (Q.47 – Q.56)
  {
    id: 47,
    question: {
      en: 'The recognition sequence (palindromic nucleotide sequence) for the restriction endonuclease EcoRI is:',
      hi: 'प्रतिबंधन एंडोन्यूक्लिएज EcoRI के लिए पहचान अनुक्रम (पैलिंड्रोमिक न्यूक्लियोटाइड अनुक्रम) है:',
    },
    options: [
      { en: "5' - GAATTC - 3'", hi: "5' - GAATTC - 3'" },
      { en: "5' - GGATCC - 3'", hi: "5' - GGATCC - 3'" },
      { en: "5' - AAGCTT - 3'", hi: "5' - AAGCTT - 3'" },
      { en: "5' - CTGCAG - 3'", hi: "5' - CTGCAG - 3'" },
    ],
    correctIndex: 0,
    explanation: {
      en: "EcoRI recognises the 6-base-pair palindrome 5'-GAATTC-3' / 3'-CTTAAG-5' and cuts between G and A to generate sticky ends.",
      hi: "EcoRI 5'-GAATTC-3' पैलिंड्रोमिक अनुक्रम को पहचानता है तथा G और A के मध्य काटकर चिपचिपे सिरे उत्पन्न करता है।",
    },
    topicRef: { en: 'Ch. 9 · Restriction Enzymes', hi: 'अध्याय 9 · प्रतिबंधन एंजाइम' },
  },
  {
    id: 48,
    question: {
      en: 'During agarose gel electrophoresis, DNA fragments move towards the anode because DNA molecules are:',
      hi: 'एगारोज जेल वैद्युतकणसंचलन के दौरान डीएनए खंड एनोड की ओर गति करते हैं क्योंकि डीएनए अणु होते हैं:',
    },
    options: [
      { en: 'Positively charged', hi: 'धनात्मक आवेशित' },
      { en: 'Negatively charged', hi: 'ऋणात्मक आवेशित' },
      { en: 'Electrically neutral', hi: 'विद्युत उदासीन' },
      { en: 'Amphoteric', hi: 'उभयधर्मी' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Due to phosphate groups, DNA fragments are negatively charged and migrate towards the positively charged anode; smaller fragments move farther.',
      hi: 'फॉस्फेट समूहों के कारण डीएनए खंड ऋणात्मक आवेशित होते हैं तथा विद्युत क्षेत्र में एनोड की ओर गति करते हैं।',
    },
    topicRef: { en: 'Ch. 9 · Gel Electrophoresis', hi: 'अध्याय 9 · जेल वैद्युतकणसंचलन' },
  },
  {
    id: 49,
    question: {
      en: 'Which dye is used to stain separated DNA fragments so they appear as bright orange bands under UV light?',
      hi: 'पृथक किए गए डीएनए खंडों को अभिरंजित करने हेतु किस रंजक का उपयोग किया जाता है जिससे वे पराबैंगनी प्रकाश में चमकीली नारंगी पट्टियों के रूप में दिखाई देते हैं?',
    },
    options: [
      { en: 'Safranin', hi: 'सैफ्रेनीन' },
      { en: 'Ethidium bromide', hi: 'इथिडियम ब्रोमाइड' },
      { en: 'Acetocarmine', hi: 'एसीटोकार्मीन' },
      { en: 'Methylene blue', hi: 'मेथिलीन ब्लू' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Separated DNA bands are visualised only after staining with ethidium bromide followed by exposure to UV radiation.',
      hi: 'डीएनए खंडों को इथिडियम ब्रोमाइड से अभिरंजित कर पराबैंगनी विकिरण में देखने पर चमकीली नारंगी पट्टियाँ दिखाई देती हैं।',
    },
    topicRef: { en: 'Ch. 9 · Gel Electrophoresis', hi: 'अध्याय 9 · जेल वैद्युतकणसंचलन' },
  },
  {
    id: 50,
    question: {
      en: 'The thermostable DNA polymerase (Taq polymerase) used in PCR is isolated from which bacterium?',
      hi: 'पीसीआर (PCR) में प्रयुक्त तापस्थायी डीएनए पॉलिमरेज (Taq पॉलिमरेज) किस जीवाणु से पृथक किया जाता है?',
    },
    options: [
      { en: 'Escherichia coli', hi: 'एशरिकिया कोलाई' },
      { en: 'Thermus aquaticus', hi: 'थर्मस एक्वेटिकस' },
      { en: 'Agrobacterium tumefaciens', hi: 'एग्रोबैक्टीरियम ट्यूमीफेसियंस' },
      { en: 'Bacillus subtilis', hi: 'बैसिलस सबटिलिस' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Taq polymerase from Thermus aquaticus remains active during the high-temperature denaturation step of PCR.',
      hi: 'थर्मस एक्वेटिकस से प्राप्त Taq पॉलिमरेज पीसीआर के उच्च ताप निष्क्रियकरण चरण में भी सक्रिय बना रहता है।',
    },
    topicRef: { en: 'Ch. 9 · PCR', hi: 'अध्याय 9 · पॉलिमरेज शृंखला अभिक्रिया' },
  },
  {
    id: 51,
    question: {
      en: 'Which plasmid of Agrobacterium tumefaciens has been modified into a cloning vector for delivering genes into dicot plants?',
      hi: 'एग्रोबैक्टीरियम ट्यूमीफेसियंस के किस प्लाज्मिड को द्विबीजपत्री पादपों में जीन स्थानांतरण हेतु क्लोनिंग संवाहक में रूपांतरित किया गया है?',
    },
    options: [
      { en: 'pBR322', hi: 'pBR322' },
      { en: 'Ti plasmid', hi: 'Ti प्लाज्मिड' },
      { en: 'Cosmid', hi: 'कॉस्मिड' },
      { en: 'YAC', hi: 'YAC' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The tumour-inducing (Ti) plasmid of Agrobacterium tumefaciens is disarmed so it delivers desired genes into plant cells without causing crown gall disease.',
      hi: 'एग्रोबैक्टीरियम ट्यूमीफेसियंस के Ti प्लाज्मिड को रोगजनकता-रहित बनाकर पादपों में वांछित जीन पहुँचाने के संवाहक के रूप में उपयोग किया जाता है।',
    },
    topicRef: { en: 'Ch. 9 · Vectors for Plants', hi: 'अध्याय 9 · पादप संवाहक' },
  },
  {
    id: 52,
    question: {
      en: 'The correct sequence of the three steps in each cycle of Polymerase Chain Reaction (PCR) is:',
      hi: 'पॉलिमरेज शृंखला अभिक्रिया (PCR) के प्रत्येक चक्र के तीन चरणों का सही क्रम है:',
    },
    options: [
      { en: 'Denaturation → Annealing → Extension', hi: 'निष्क्रियकरण → तापानुशीलन → प्रसार' },
      { en: 'Annealing → Denaturation → Extension', hi: 'तापानुशीलन → निष्क्रियकरण → प्रसार' },
      { en: 'Extension → Annealing → Denaturation', hi: 'प्रसार → तापानुशीलन → निष्क्रियकरण' },
      { en: 'Denaturation → Extension → Annealing', hi: 'निष्क्रियकरण → प्रसार → तापानुशीलन' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Each PCR cycle consists of (1) Denaturation, (2) Primer Annealing, and (3) Extension of primers by Taq polymerase.',
      hi: 'पीसीआर के प्रत्येक चक्र में क्रमशः निष्क्रियकरण, तापानुशीलन एवं प्रसार तीन चरण होते हैं।',
    },
    topicRef: { en: 'Ch. 9 · PCR Steps', hi: 'अध्याय 9 · पीसीआर के चरण' },
  },
  {
    id: 53,
    question: {
      en: 'Which Cry genes control the cotton bollworms in Bt cotton?',
      hi: 'बीटी कपास में कौन-से क्राइ (Cry) जीन कपास के मुकुल कृमि (बॉलवर्म) को नियंत्रित करते हैं?',
    },
    options: [
      { en: 'cryIAc and cryIIAb', hi: 'cryIAc तथा cryIIAb' },
      { en: 'cryIAb only', hi: 'केवल cryIAb' },
      { en: 'cryIIAa only', hi: 'केवल cryIIAa' },
      { en: 'nif and nod genes', hi: 'nif तथा nod जीन' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Proteins encoded by genes cryIAc and cryIIAb control cotton bollworms, whereas cryIAb controls corn borer.',
      hi: 'cryIAc एवं cryIIAb जीनों द्वारा कूटलेखित प्रोटीन कपास के मुकुल कृमि को तथा cryIAb मक्का छेदक को नियंत्रित करता है।',
    },
    topicRef: { en: 'Ch. 10 · Bt Cotton', hi: 'अध्याय 10 · बीटी कपास' },
  },
  {
    id: 54,
    question: {
      en: 'RNA interference (RNAi) has been used to protect tobacco plants against which root-infecting nematode?',
      hi: 'आरएनए अंतरक्षेप (RNAi) का उपयोग तंबाकू के पौधों को जड़ों में संक्रमण करने वाले किस सूत्रकृमि से बचाने हेतु किया गया है?',
    },
    options: [
      { en: 'Meloidegyne incognitia', hi: 'मेलॉइडोगाइन इन्कॉग्निशिया' },
      { en: 'Caenorhabditis elegans', hi: 'सीनोरहैब्डाइटिस एलिगेंस' },
      { en: 'Ascaris lumbricoides', hi: 'ऐस्केरिस लुम्ब्रिकॉइडिस' },
      { en: 'Ancylostoma duodenale', hi: 'एंकाइलोस्टोमा ड्यूओडिनेल' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Meloidegyne incognitia infects the roots of tobacco plants and greatly reduces yield; RNAi silences specific mRNA of the nematode.',
      hi: 'मेलॉइडोगाइन इन्कॉग्निशिया तंबाकू की जड़ों को संक्रमित करता है; RNAi तकनीक द्वारा इसके विशिष्ट mRNA का निष्क्रियकरण किया जाता है।',
    },
    topicRef: { en: 'Ch. 10 · RNA Interference', hi: 'अध्याय 10 · आरएनए अंतरक्षेप' },
  },
  {
    id: 55,
    question: {
      en: 'Which polypeptide chain is present in pro-insulin but is removed during maturation into functional insulin?',
      hi: 'प्राक्-इंसुलिन (प्रो-इंसुलिन) में कौन-सी पॉलीपेप्टाइड शृंखला उपस्थित होती है जो परिपक्व सक्रिय इंसुलिन बनते समय हटा दी जाती है?',
    },
    options: [
      { en: 'A-peptide', hi: 'ए-पेप्टाइड' },
      { en: 'B-peptide', hi: 'बी-पेप्टाइड' },
      { en: 'C-peptide', hi: 'सी-पेप्टाइड' },
      { en: 'D-peptide', hi: 'डी-पेप्टाइड' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Mature insulin consists only of A and B chains linked by disulphide bridges; the extra C-peptide present in pro-insulin is excised during maturation.',
      hi: 'परिपक्व इंसुलिन में केवल डाइसल्फाइड बंधों से जुड़ी A व B शृंखलाएँ होती हैं; प्राक्-इंसुलिन का सी-पेप्टाइड परिपक्वन के समय अलग हो जाता है।',
    },
    topicRef: { en: 'Ch. 10 · Recombinant Insulin', hi: 'अध्याय 10 · पुनर्योगज इंसुलिन' },
  },
  {
    id: 56,
    question: {
      en: 'The first clinical gene therapy was given in 1990 to a 4-year-old girl suffering from deficiency of which enzyme?',
      hi: 'वर्ष 1990 में प्रथम चिकित्सीय जीन चिकित्सा एक 4 वर्षीय बालिका को किस एंजाइम की न्यूनता के उपचार हेतु दी गई थी?',
    },
    options: [
      { en: 'Adenosine deaminase (ADA)', hi: 'एडिनोसीन डिएमिनेज (ADA)' },
      { en: 'Phenylalanine hydroxylase', hi: 'फेनिलएलानीन हाइड्रॉक्सिलेज' },
      { en: 'Alpha-1-antitrypsin', hi: 'अल्फा-1-एंटीट्रिप्सिन' },
      { en: 'Tyrosinase', hi: 'टाइरोसिनेज' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'ADA deficiency is caused by deletion of the gene for adenosine deaminase, an enzyme crucial for immune system function.',
      hi: 'एडिनोसीन डिएमिनेज (ADA) एंजाइम प्रतिरक्षा तंत्र के कार्य हेतु अत्यंत आवश्यक है; इसके जीन विलोपन से ADA न्यूनता होती है।',
    },
    topicRef: { en: 'Ch. 10 · Gene Therapy', hi: 'अध्याय 10 · जीन चिकित्सा' },
  },

  // UNIT X: ECOLOGY (Q.57 – Q.70)
  {
    id: 57,
    question: {
      en: 'In the Verhulst-Pearl logistic growth equation dN/dt = rN[(K - N)/K], the symbol K represents:',
      hi: 'वर्हुल्स्ट-पर्ल संभार तंत्र वृद्धि समीकरण dN/dt = rN[(K - N)/K] में प्रतीक K किसे दर्शाता है?',
    },
    options: [
      { en: 'Intrinsic rate of natural increase', hi: 'प्राकृतिक वृद्धि की आंतरिक दर' },
      { en: 'Carrying capacity', hi: 'पोषण क्षमता (कैरिंग कैपेसिटी)' },
      { en: 'Population density', hi: 'समष्टि घनत्व' },
      { en: 'Mortality rate', hi: 'मृत्यु दर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'K denotes carrying capacity — the maximum population size of a species that a habitat can sustain with its limited resources.',
      hi: 'K पोषण क्षमता (कैरिंग कैपेसिटी) को दर्शाता है—सीमित संसाधनों वाले आवास द्वारा धारित की जा सकने वाली अधिकतम समष्टि।',
    },
    topicRef: { en: 'Ch. 11 · Logistic Growth', hi: 'अध्याय 11 · संभार तंत्र वृद्धि' },
  },
  {
    id: 58,
    question: {
      en: 'An interaction in which one species is harmed (-) while the other remains unaffected (0) is known as:',
      hi: 'वह पारस्परिक क्रिया जिसमें एक जाति को हानि (-) होती है जबकि दूसरी जाति अप्रभावित (0) रहती है, कहलाती है:',
    },
    options: [
      { en: 'Commensalism', hi: 'सहभोजिता' },
      { en: 'Amensalism', hi: 'अंतरजातीय परजीविता / असहभोजिता (एमेंसलिज्म)' },
      { en: 'Mutualism', hi: 'सहोपकारिता' },
      { en: 'Parasitism', hi: 'परजीविता' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Amensalism is denoted as (-, 0), whereas commensalism is (+, 0), mutualism is (+, +), and competition is (-, -).',
      hi: 'असहभोजिता (एमेंसलिज्म) को (-, 0), सहभोजिता को (+, 0), सहोपकारिता को (+, +) तथा स्पर्धा को (-, -) द्वारा दर्शाया जाता है।',
    },
    topicRef: { en: 'Ch. 11 · Population Interactions', hi: 'अध्याय 11 · समष्टि पारस्परिक क्रियाएँ' },
  },
  {
    id: 59,
    question: {
      en: 'An orchid growing as an epiphyte on a mango branch exhibits which type of population interaction?',
      hi: 'आम की शाखा पर अधिपादप के रूप में उगने वाला आर्किड किस प्रकार की समष्टि पारस्परिक क्रिया दर्शाता है?',
    },
    options: [
      { en: 'Mutualism', hi: 'सहोपकारिता' },
      { en: 'Commensalism', hi: 'सहभोजिता' },
      { en: 'Parasitism', hi: 'परजीविता' },
      { en: 'Competition', hi: 'स्पर्धा' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The orchid gains physical support and sunlight (+) while the mango tree derives no apparent benefit or harm (0), making it commensalism.',
      hi: 'आर्किड को आश्रय व प्रकाश का लाभ (+) होता है जबकि आम के वृक्ष को न लाभ होता है न हानि (0); अतः यह सहभोजिता है।',
    },
    topicRef: { en: 'Ch. 11 · Commensalism', hi: 'अध्याय 11 · सहभोजिता' },
  },
  {
    id: 60,
    question: {
      en: 'Mycorrhizae represent a mutualistic association between fungi and:',
      hi: 'कवकमूल (माइकोराइजा) कवकों तथा किसके मध्य सहोपकारी संबंध का प्रतिनिधित्व करते हैं?',
    },
    options: [
      { en: 'Blue-green algae', hi: 'नील-हरित शैवाल' },
      { en: 'Roots of higher plants', hi: 'उच्च पादपों की जड़ों' },
      { en: 'Nitrogen-fixing bacteria', hi: 'नाइट्रोजन-स्थिरीकारी जीवाणु' },
      { en: 'Leaves of bryophytes', hi: 'ब्रायोफाइटा की पत्तियों' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Fungi help higher plants absorb essential nutrients (like phosphorus) from soil, while the plant provides energy-yielding carbohydrates to the fungi.',
      hi: 'कवक उच्च पादपों को मृदा से आवश्यक पोषक तत्व (जैसे फॉस्फोरस) अवशोषित करने में सहायता करते हैं तथा पादप कवकों को कार्बोहाइड्रेट प्रदान करते हैं।',
    },
    topicRef: { en: 'Ch. 11 · Mutualism', hi: 'अध्याय 11 · सहोपकारिता' },
  },
  {
    id: 61,
    question: {
      en: 'In an ecosystem, Net Primary Productivity (NPP) is related to Gross Primary Productivity (GPP) and respiration losses (R) as:',
      hi: 'एक पारितंत्र में नेट प्राथमिक उत्पादकता (NPP), सकल प्राथमिक उत्पादकता (GPP) तथा श्वसन क्षति (R) से किस प्रकार संबंधित है?',
    },
    options: [
      { en: 'NPP = GPP + R', hi: 'NPP = GPP + R' },
      { en: 'NPP = GPP - R', hi: 'NPP = GPP - R' },
      { en: 'NPP = GPP × R', hi: 'NPP = GPP × R' },
      { en: 'GPP = NPP - R', hi: 'GPP = NPP - R' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Gross primary productivity minus respiration losses equals Net Primary Productivity (GPP - R = NPP), which is available to heterotrophs.',
      hi: 'सकल प्राथमिक उत्पादकता में से श्वसन क्षति घटाने पर नेट प्राथमिक उत्पादकता प्राप्त होती है (GPP - R = NPP)।',
    },
    topicRef: { en: 'Ch. 12 · Productivity', hi: 'अध्याय 12 · उत्पादकता' },
  },
  {
    id: 62,
    question: {
      en: 'Which ecological pyramid is ALWAYS upright in all ecosystems?',
      hi: 'सभी पारितंत्रों में कौन-सा पारिस्थितिक पिरामिड सदैव सीधा (ऊर्ध्ववर्ती) होता है?',
    },
    options: [
      { en: 'Pyramid of numbers', hi: 'संख्या का पिरामिड' },
      { en: 'Pyramid of biomass', hi: 'जैवभार का पिरामिड' },
      { en: 'Pyramid of energy', hi: 'ऊर्जा का पिरामिड' },
      { en: 'All of the above', hi: 'उपरोक्त सभी' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The pyramid of energy is always upright because some energy is inevitably lost as heat at every transfer from one trophic level to the next.',
      hi: 'ऊर्जा का पिरामिड सदैव सीधा होता है क्योंकि एक पोषी स्तर से अगले पोषी स्तर में ऊर्जा स्थानांतरण के समय कुछ ऊर्जा ऊष्मा के रूप में क्षय हो जाती है।',
    },
    topicRef: { en: 'Ch. 12 · Ecological Pyramids', hi: 'अध्याय 12 · पारिस्थितिक पिरामिड' },
  },
  {
    id: 63,
    question: {
      en: 'According to the 10 per cent law of energy transfer, if producers trap 10,000 J of energy, how much energy reaches the secondary consumer?',
      hi: 'ऊर्जा स्थानांतरण के 10 प्रतिशत नियम के अनुसार, यदि उत्पादक 10,000 J ऊर्जा संचित करते हैं, तो द्वितीयक उपभोक्ता तक कितनी ऊर्जा पहुँचेगी?',
    },
    options: [
      { en: '1000 J', hi: '1000 J' },
      { en: '100 J', hi: '100 J' },
      { en: '10 J', hi: '10 J' },
      { en: '1 J', hi: '1 J' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Producers (10,000 J) → Primary consumers (1,000 J) → Secondary consumers (100 J).',
      hi: 'उत्पादक (10,000 J) → प्राथमिक उपभोक्ता (1,000 J) → द्वितीयक उपभोक्ता (100 J)।',
    },
    topicRef: { en: 'Ch. 12 · Energy Flow', hi: 'अध्याय 12 · ऊर्जा प्रवाह' },
  },
  {
    id: 64,
    question: {
      en: 'The process by which water-soluble inorganic nutrients go down into the soil horizon and get precipitated as unavailable salts is called:',
      hi: 'वह प्रक्रिया जिसके द्वारा जल-घुलनशील अकार्बनिक पोषक मृदा संस्तर में नीचे जाकर अनुपलब्ध लवणों के रूप में अवक्षेपित हो जाते हैं, कहलाती है:',
    },
    options: [
      { en: 'Fragmentation', hi: 'खंडन' },
      { en: 'Leaching', hi: 'निक्षालन (लीचिंग)' },
      { en: 'Humification', hi: 'ह्यूमीफिकेशन' },
      { en: 'Mineralisation', hi: 'खनिजीकरण' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Leaching is the step of decomposition where water-soluble inorganic nutrients percolate downward into deeper soil layers.',
      hi: 'निक्षालन अपघटन का वह चरण है जिसमें जल-घुलनशील अकार्बनिक पोषक मृदा की निचली परतों में प्रवेश कर अवक्षेपित हो जाते हैं।',
    },
    topicRef: { en: 'Ch. 12 · Decomposition', hi: 'अध्याय 12 · अपघटन' },
  },
  {
    id: 65,
    question: {
      en: 'In a marine ecosystem, the pyramid of biomass is generally:',
      hi: 'समुद्री पारितंत्र में जैवभार का पिरामिड सामान्यतः होता है:',
    },
    options: [
      { en: 'Upright', hi: 'सीधा' },
      { en: 'Inverted', hi: 'उल्टा' },
      { en: 'Spindle-shaped', hi: 'तर्कु आकार' },
      { en: 'Constant across all levels', hi: 'सभी स्तरों पर समान' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In the sea, the biomass of fishes (consumers) far exceeds the standing-crop biomass of phytoplankton at any given moment, yielding an inverted pyramid of biomass.',
      hi: 'समुद्र में मछलियों का जैवभार किसी भी क्षण पादपप्लवकों के जैवभार से अधिक होता है, अतः जैवभार का पिरामिड प्रायः उल्टा होता है।',
    },
    topicRef: { en: 'Ch. 12 · Pyramid of Biomass', hi: 'अध्याय 12 · जैवभार का पिरामिड' },
  },
  {
    id: 66,
    question: {
      en: 'The term "Biodiversity" was popularised by which sociobiologist?',
      hi: '"जैव विविधता" (Biodiversity) शब्द को किस समाजजीवविज्ञानी ने लोकप्रिय बनाया था?',
    },
    options: [
      { en: 'Robert May', hi: 'रॉबर्ट मे' },
      { en: 'Edward Wilson', hi: 'एडवर्ड विल्सन' },
      { en: 'Alexander von Humboldt', hi: 'अलेक्जेंडर वॉन हम्बोल्ट' },
      { en: 'Paul Ehrlich', hi: 'पॉल एहरलिच' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Sociobiologist Edward Wilson popularised the term biodiversity to describe combined diversity at genetic, species, and ecological levels.',
      hi: 'समाजजीवविज्ञानी एडवर्ड विल्सन ने जैविक संगठन के सभी स्तरों की संयुक्त विविधता के लिए "जैव विविधता" शब्द को लोकप्रिय बनाया।',
    },
    topicRef: { en: 'Ch. 13 · Biodiversity', hi: 'अध्याय 13 · जैव विविधता' },
  },
  {
    id: 67,
    question: {
      en: 'The Species-Area relationship equation log S = log C + Z log A was formulated by:',
      hi: 'जाति-क्षेत्र संबंध समीकरण log S = log C + Z log A किसने प्रतिपादित किया था?',
    },
    options: [
      { en: 'David Tilman', hi: 'डेविड टिलमैन' },
      { en: 'Alexander von Humboldt', hi: 'अलेक्जेंडर वॉन हम्बोल्ट' },
      { en: 'Norman Myers', hi: 'नॉर्मन मायर्स' },
      { en: 'G. F. Gause', hi: 'जी. एफ. गॉस' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'German naturalist Alexander von Humboldt observed that within a region, species richness increased with explored area up to a limit (S = CA^Z).',
      hi: 'जर्मन प्रकृतिविद् अलेक्जेंडर वॉन हम्बोल्ट ने पाया कि अन्वेषित क्षेत्र बढ़ने पर एक सीमा तक जाति समृद्धि बढ़ती है (S = CA^Z)।',
    },
    topicRef: { en: 'Ch. 13 · Species-Area Relationship', hi: 'अध्याय 13 · जाति-क्षेत्र संबंध' },
  },
  {
    id: 68,
    question: {
      en: 'Which is considered the most important cause driving animals and plants to extinction among "The Evil Quartet"?',
      hi: '"द एविल क्वार्टेट" (चार प्रमुख कारणों) में से जंतुओं और पादपों के विलोपन का सबसे प्रमुख कारण किसे माना जाता है?',
    },
    options: [
      { en: 'Alien species invasions', hi: 'विदेशी जातियों का आक्रमण' },
      { en: 'Habitat loss and fragmentation', hi: 'आवासीय क्षति तथा विखंडन' },
      { en: 'Co-extinctions', hi: 'सह-विलुप्तता' },
      { en: 'Over-exploitation', hi: 'अति-दोहन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Habitat loss and fragmentation (such as clearing tropical Amazon rain forests) is the single most important driver of biodiversity loss.',
      hi: 'आवासीय क्षति तथा विखंडन (जैसे उष्णकटिबंधीय वर्षा वनों की कटाई) जैव विविधता क्षति का सबसे प्रमुख कारण है।',
    },
    topicRef: { en: 'Ch. 13 · Causes of Biodiversity Loss', hi: 'अध्याय 13 · जैव विविधता क्षति के कारण' },
  },
  {
    id: 69,
    question: {
      en: 'Which of the following is an example of Ex-situ (off-site) conservation?',
      hi: 'निम्नलिखित में से कौन-सा बाह्यस्थाने (Ex-situ) संरक्षण का उदाहरण है?',
    },
    options: [
      { en: 'National Parks', hi: 'राष्ट्रीय उद्यान' },
      { en: 'Biosphere Reserves', hi: 'जीवमंडल आरक्षित क्षेत्र' },
      { en: 'Cryopreservation of gametes', hi: 'युग्मकों का निम्नताप परिरक्षण (क्रायोप्रिजर्वेशन)' },
      { en: 'Sacred Groves', hi: 'पवित्र उपवन' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Zoological parks, botanical gardens, seed banks, and cryopreservation of gametes at -196°C in liquid nitrogen are ex-situ conservation methods.',
      hi: 'प्राणी उद्यान, वनस्पति उद्यान, बीज बैंक तथा युग्मकों का निम्नताप परिरक्षण बाह्यस्थाने संरक्षण की विधियाँ हैं।',
    },
    topicRef: { en: 'Ch. 13 · Ex-situ Conservation', hi: 'अध्याय 13 · बाह्यस्थाने संरक्षण' },
  },
  {
    id: 70,
    question: {
      en: 'The historic Convention on Biological Diversity ("The Earth Summit") was held in 1992 in:',
      hi: 'जैव विविधता पर ऐतिहासिक सम्मेलन ("पृथ्वी सम्मेलन") वर्ष 1992 में कहाँ आयोजित हुआ था?',
    },
    options: [
      { en: 'Johannesburg', hi: 'जोहान्सबर्ग' },
      { en: 'Rio de Janeiro', hi: 'रियो डी जनेरियो' },
      { en: 'Kyoto', hi: 'क्योटो' },
      { en: 'Montreal', hi: 'मॉन्ट्रियल' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Earth Summit was held in Rio de Janeiro in 1992, followed by the World Summit on Sustainable Development in Johannesburg in 2002.',
      hi: 'पृथ्वी सम्मेलन 1992 में रियो डी जनेरियो में तथा सतत विकास पर विश्व शिखर सम्मेलन 2002 में जोहान्सबर्ग में आयोजित हुआ था।',
    },
    topicRef: { en: 'Ch. 13 · Biodiversity Conventions', hi: 'अध्याय 13 · जैव विविधता सम्मेलन' },
  },
];

const SECTION_B: ShortQuestion[] = [
  {
    id: 1,
    question: {
      en: 'Differentiate between Geitonogamy and Xenogamy with one ecological significance each.',
      hi: 'सजातपुष्पी परागण (गिटोनोगैमी) तथा परनिषेचन (जीनोगैमी) के मध्य अंतर स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Geitonogamy: Transfer of pollen grains from the anther to the stigma of another flower of the SAME plant. Functionally cross-pollination (requires pollinating agent), but genetically similar to autogamy.',
        hi: 'सजातपुष्पी परागण : एक ही पादप के एक पुष्प के परागकोष से परागकणों का उसी पादप के दूसरे पुष्प के वर्तिकाग्र पर स्थानांतरण। यह क्रियात्मक रूप से पर-परागण है परंतु आनुवंशिक रूप से स्वयुग्मन के समान है।',
      },
      {
        en: 'Xenogamy: Transfer of pollen grains from anther to the stigma of a DIFFERENT plant of the same species. It is the only type of pollination that brings genetically different pollen to the stigma.',
        hi: 'परनिषेचन (जीनोगैमी) : एक पादप के परागकोष से परागकणों का उसी जाति के भिन्न पादप के वर्तिकाग्र पर स्थानांतरण। यह आनुवंशिक रूप से भिन्न परागकण लाता है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Pollination', hi: 'अध्याय 1 · परागण' },
  },
  {
    id: 2,
    question: {
      en: 'What is emasculation? When and why does a plant breeder employ this technique?',
      hi: 'विपुंसन (इमैस्कुलेशन) किसे कहते हैं? एक पादप प्रजनक इस तकनीक का उपयोग कब और क्यों करता है?',
    },
    markingPoints: [
      {
        en: 'Emasculation is the removal of anthers from the floral bud of a bisexual female parent flower using forceps before the anther dehisces.',
        hi: 'द्विलिंगी मादा जनक पुष्प की कली अवस्था में परागकोष के स्फुटन से पूर्व चिमटी की सहायता से परागकोषों को हटाना विपुंसन कहलाता है।',
      },
      {
        en: 'Purpose: Employed during artificial hybridisation to prevent self-pollination and ensure fertilisation only by desired pollen grains.',
        hi: 'उद्देश्य : कृत्रिम संकरण के दौरान स्व-परागण को रोकने तथा केवल वांछित परागकणों द्वारा निषेचन सुनिश्चित करने के लिए इसका उपयोग किया जाता है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Artificial Hybridisation', hi: 'अध्याय 1 · कृत्रिम संकरण' },
  },
  {
    id: 3,
    question: {
      en: 'Give reasons why testes are situated outside the abdominal cavity within a pouch called scrotum.',
      hi: 'कारण बताइए कि मानव नर में वृषण उदर गुहा के बाहर वृषणकोष (स्क्रोटम) में क्यों स्थित होते हैं?',
    },
    markingPoints: [
      {
        en: 'The scrotum helps maintain the low temperature of the testes (2–2.5°C lower than the normal internal body temperature of 37°C).',
        hi: 'वृषणकोष वृषणों के तापमान को शरीर के सामान्य आंतरिक तापमान से 2–2.5°C कम बनाए रखने में सहायक होता है।',
      },
      {
        en: 'This lower temperature is strictly essential for normal spermatogenesis (formation of viable sperms).',
        hi: 'यह कम तापमान सामान्य शुक्रजनन (शुक्राणुओं के निर्माण) के लिए अनिवार्य होता है।',
      },
    ],
    topicRef: { en: 'Ch. 2 · Male Reproductive System', hi: 'अध्याय 2 · नर जनन तंत्र' },
  },
  {
    id: 4,
    question: {
      en: 'Write two major functions of the human placenta during pregnancy.',
      hi: 'सगर्भता के दौरान मानव अपरा (प्लैसेंटा) के कोई दो प्रमुख कार्य लिखिए।',
    },
    markingPoints: [
      {
        en: 'Transport & Excretion: Facilitates supply of oxygen and nutrients to the embryo and removal of carbon dioxide and excretory waste materials produced by the embryo.',
        hi: 'परिवहन एवं उत्सर्जन : यह भ्रूण को ऑक्सीजन एवं पोषक तत्वों की आपूर्ति तथा भ्रूण द्वारा उत्पन्न CO2 एवं उत्सर्जी अपशिष्ट पदार्थों को बाहर निकालने में सहायता करती है।',
      },
      {
        en: 'Endocrine Function: Acts as an endocrine tissue and produces hormones like hCG, hPL, estrogens, and progestogens essential to maintain pregnancy.',
        hi: 'अंतःस्रावी कार्य : यह अंतःस्रावी ऊतक की भाँति कार्य करते हुए hCG, hPL, एस्ट्रोजेन तथा प्रोजेस्टोजेन हॉर्मोन स्रावित करती है।',
      },
    ],
    topicRef: { en: 'Ch. 2 · Placenta', hi: 'अध्याय 2 · अपरा' },
  },
  {
    id: 5,
    question: {
      en: 'Why is amniocentesis statutorily banned in India? Mention its genuine medical use.',
      hi: 'भारत में उल्वबेधन (एम्नियोसेंटेसिस) पर वैधानिक प्रतिबंध क्यों लगाया गया है? इसका वास्तविक चिकित्सीय उपयोग लिखिए।',
    },
    markingPoints: [
      {
        en: 'Reason for ban: To legally check increasing female foeticide caused by misuse of amniocentesis for prenatal sex determination.',
        hi: 'प्रतिबंध का कारण : जन्मपूर्व लिंग निर्धारण हेतु इसके दुरुपयोग के कारण बढ़ती मादा भ्रूण हत्या को रोकने के लिए इस पर वैधानिक प्रतिबंध लगाया गया है।',
      },
      {
        en: 'Genuine medical use: Detection of chromosomal and genetic disorders (e.g., Down’s syndrome, haemophilia, sickle-cell anaemia) by analysing foetal cells in amniotic fluid.',
        hi: 'वास्तविक चिकित्सीय उपयोग : उल्व तरल की भ्रूणीय कोशिकाओं के विश्लेषण द्वारा आनुवंशिक एवं क्रोमोसोमीय विकारों (जैसे डाउन सिंड्रोम, हीमोफीलिया) की जाँच करना।',
      },
    ],
    topicRef: { en: 'Ch. 3 · Amniocentesis', hi: 'अध्याय 3 · उल्वबेधन' },
  },
  {
    id: 6,
    question: {
      en: 'Define test cross and write its phenotypic ratio for a monohybrid cross.',
      hi: 'परीक्षार्थ संकरण (टेस्ट क्रॉस) को परिभाषित कीजिए तथा एकसंकर परीक्षार्थ संकरण का लक्षणप्ररूप अनुपात लिखिए।',
    },
    markingPoints: [
      {
        en: 'Definition: A cross between an organism showing a dominant phenotype (whose genotype is to be determined) and its homozygous recessive parent (e.g., Tt × tt or TT × tt).',
        hi: 'परिभाषा : प्रभावी लक्षणप्ररूप दर्शाने वाले जीव (जिसका जीनप्ररूप ज्ञात करना हो) का समयुग्मजी अप्रभावी जनक के साथ संकरण परीक्षार्थ संकरण कहलाता है।',
      },
      {
        en: 'Ratio: A heterozygous monohybrid test cross (Tt × tt) yields a 1 : 1 phenotypic and genotypic ratio (50% dominant : 50% recessive).',
        hi: 'अनुपात : विषमयुग्मजी एकसंकर परीक्षार्थ संकरण (Tt × tt) में लक्षणप्ररूप तथा जीनप्ररूप अनुपात 1 : 1 प्राप्त होता है।',
      },
    ],
    topicRef: { en: 'Ch. 4 · Test Cross', hi: 'अध्याय 4 · परीक्षार्थ संकरण' },
  },
  {
    id: 7,
    question: {
      en: 'Enumerate two characteristic symptoms of Klinefelter’s Syndrome and state its karyotype.',
      hi: 'क्लाइनफेल्टर सिंड्रोम का गुणसूत्र विन्यास (कैरियोटाइप) तथा कोई दो प्रमुख लक्षण लिखिए।',
    },
    markingPoints: [
      {
        en: 'Karyotype: 47, XXY (caused by presence of an additional copy of the X chromosome in a male).',
        hi: 'कैरियोटाइप : 47, XXY (नर में एक अतिरिक्त X क्रोमोसोम की उपस्थिति के कारण)।',
      },
      {
        en: 'Symptoms: Overall masculine development accompanied by feminine characteristics such as development of breasts (Gynaecomastia); affected individuals are sterile.',
        hi: 'लक्षण : समग्र पौरुष विकास के साथ स्त्री लक्षणों (जैसे स्तन विकास / गाइनेकोमैस्टिया) का प्रकट होना तथा ऐसे व्यष्टि बंध्य (नपुंसक) होते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 4 · Chromosomal Disorders', hi: 'अध्याय 4 · क्रोमोसोमीय विकार' },
  },
  {
    id: 8,
    question: {
      en: 'List two salient features of the genetic code.',
      hi: 'आनुवंशिक कूट (जेनेटिक कोड) की किन्हीं दो प्रमुख विशेषताओं का उल्लेख कीजिए।',
    },
    markingPoints: [
      {
        en: 'Triplet & Degenerate: Each codon is a triplet of nucleotides (61 code for amino acids, 3 are stop codons); some amino acids are coded by more than one codon (degeneracy).',
        hi: 'त्रिक एवं अपह्रासित : प्रकूट तीन न्यूक्लियोटाइडों का त्रिक होता है (61 अमीनो अम्लों को कूटलेखित करते हैं, 3 समापन प्रकूट हैं) तथा एक अमीनो अम्ल के लिए एक से अधिक प्रकूट हो सकते हैं।',
      },
      {
        en: 'Unambiguous & Nearly Universal: One codon codes for only one specific amino acid; genetic code is nearly universal from bacteria to humans (e.g., UUU codes for Phenylalanine).',
        hi: 'असंदिग्ध एवं लगभग सार्वभौमिक : एक प्रकूट केवल एक विशिष्ट अमीनो अम्ल को कूटलेखित करता है तथा यह जीवाणु से मानव तक लगभग सार्वभौमिक होता है।',
      },
    ],
    topicRef: { en: 'Ch. 5 · Genetic Code', hi: 'अध्याय 5 · आनुवंशिक कूट' },
  },
  {
    id: 9,
    question: {
      en: 'Differentiate between Euchromatin and Heterochromatin.',
      hi: 'यूक्रेमेटिन तथा हेटेरोक्रोमेटिन के मध्य अंतर स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Euchromatin: Loosely packed region of chromatin that stains light and is transcriptionally ACTIVE.',
        hi: 'यूक्रेमेटिन : क्रोमेटिन का ढीले रूप से बँधा क्षेत्र जो हल्का अभिरंजित होता है तथा अनुलेखन रूप से सक्रिय होता है।',
      },
      {
        en: 'Heterochromatin: Densely packed region of chromatin that stains dark and is transcriptionally INACTIVE.',
        hi: 'हेटेरोक्रोमेटिन : क्रोमेटिन का सघन रूप से बँधा क्षेत्र जो गहरा अभिरंजित होता है तथा अनुलेखन रूप से निष्क्रिय होता है।',
      },
    ],
    topicRef: { en: 'Ch. 5 · Packaging of DNA', hi: 'अध्याय 5 · डीएनए की पैकेजिंग' },
  },
  {
    id: 10,
    question: {
      en: 'Differentiate between Homologous and Analogous organs with one example each.',
      hi: 'समजात अंग तथा तुल्यरूप अंग के मध्य एक-एक उदाहरण सहित अंतर लिखिए।',
    },
    markingPoints: [
      {
        en: 'Homologous organs: Similar basic anatomical structure and common embryonic origin, performing different functions (divergent evolution). Example: Forelimbs of whales, bats, cheetah, and humans.',
        hi: 'समजात अंग : समान मूल संरचना व उभयनिष्ठ उत्पत्ति परंतु भिन्न कार्य (अपसारी विकास)। उदाहरण : व्हेल, चमगादड़, चीता और मानव के अग्रपाद।',
      },
      {
        en: 'Analogous organs: Different anatomical structure and origin, performing similar functions (convergent evolution). Example: Wings of butterflies and birds, or sweet potato and potato.',
        hi: 'तुल्यरूप अंग : भिन्न मूल संरचना व उत्पत्ति परंतु समान कार्य (अभिसारी विकास)। उदाहरण : तितली तथा पक्षी के पंख, अथवा शकरकंद और आलू।',
      },
    ],
    topicRef: { en: 'Ch. 6 · Evidences of Evolution', hi: 'अध्याय 6 · विकास के प्रमाण' },
  },
  {
    id: 11,
    question: {
      en: 'Distinguish between Active Immunity and Passive Immunity with examples.',
      hi: 'सक्रिय प्रतिरक्षा तथा निष्क्रिय प्रतिरक्षा के मध्य उदाहरण सहित अंतर स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Active Immunity: Host’s own body produces antibodies in response to exposure to antigens (infection or vaccination). It is slow but long-lasting.',
        hi: 'सक्रिय प्रतिरक्षा : प्रतिजन (संक्रमण या टीकाकरण) के संपर्क में आने पर परपोषी का शरीर स्वयं प्रतिरक्षी बनाता है। यह धीमी परंतु दीर्घकालिक होती है।',
      },
      {
        en: 'Passive Immunity: Ready-made antibodies are directly given to protect the body (e.g., IgA in colostrum, anti-tetanus serum). It provides immediate but temporary relief.',
        hi: 'निष्क्रिय प्रतिरक्षा : शरीर को सीधे तैयार प्रतिरक्षी दिए जाते हैं (जैसे कोलोस्ट्रम में IgA, टिटनेस प्रतिसीरम)। यह त्वरित परंतु अस्थायी सुरक्षा देती है।',
      },
    ],
    topicRef: { en: 'Ch. 7 · Immunity', hi: 'अध्याय 7 · प्रतिरक्षा' },
  },
  {
    id: 12,
    question: {
      en: 'Differentiate between Benign Tumours and Malignant Tumours.',
      hi: 'सुदम अर्बुद (बिनाइन ट्यूमर) तथा दुर्दम अर्बुद (मैलिग्नेंट ट्यूमर) के बीच अंतर लिखिए।',
    },
    markingPoints: [
      {
        en: 'Benign tumours: Remain confined to their original location, do not spread to other body parts, and cause little damage.',
        hi: 'सुदम अर्बुद : अपने मूल स्थान तक सीमित रहते हैं, शरीर के अन्य भागों में नहीं फैलते तथा अपेक्षाकृत कम क्षति पहुँचाते हैं।',
      },
      {
        en: 'Malignant tumours: Proliferating neoplastic cells grow rapidly, invade surrounding tissues, starve normal cells, and exhibit metastasis (spreading via blood to distant sites).',
        hi: 'दुर्दम अर्बुद : तीव्रता से विभाजित होने वाली नवद्रव्य कोशिकाएँ आसपास के ऊतकों को नष्ट करती हैं तथा मेटास्टेसिस द्वारा रक्त के माध्यम से दूरस्थ अंगों में फैल जाती हैं।',
      },
    ],
    topicRef: { en: 'Ch. 7 · Cancer', hi: 'अध्याय 7 · कैंसर' },
  },
  {
    id: 13,
    question: {
      en: 'What is BOD (Biochemical Oxygen Demand)? How does it indicate the polluting potential of sewage water?',
      hi: 'बीओडी (जैवरासायनिक ऑक्सीजन माँग) क्या है? यह वाहित मल की प्रदूषण क्षमता को कैसे दर्शाता है?',
    },
    markingPoints: [
      {
        en: 'BOD refers to the amount of oxygen that would be consumed if all the organic matter in one litre of water were oxidised by aerobic bacteria.',
        hi: 'BOD ऑक्सीजन की वह मात्रा है जो एक लीटर जल में उपस्थित संपूर्ण कार्बनिक पदार्थ के वायवीय जीवाणुओं द्वारा ऑक्सीकरण में प्रयुक्त होती है।',
      },
      {
        en: 'Greater the BOD of waste water, more is its polluting potential (high organic matter load); secondary sewage treatment aims to reduce BOD significantly.',
        hi: 'व्यर्थ जल का BOD जितना अधिक होगा, उसकी प्रदूषण क्षमता उतनी ही अधिक होगी; द्वितीयक उपचार का उद्देश्य BOD को कम करना होता है।',
      },
    ],
    topicRef: { en: 'Ch. 8 · Sewage Treatment', hi: 'अध्याय 8 · वाहित मल उपचार' },
  },
  {
    id: 14,
    question: {
      en: 'Name two biofertilisers and briefly state how they enrich soil nutrient quality.',
      hi: 'किन्हीं दो जैव उर्वरकों के नाम लिखिए तथा संक्षेप में बताइए कि वे मृदा की पोषक गुणवत्ता कैसे बढ़ाते हैं।',
    },
    markingPoints: [
      {
        en: 'Rhizobium (symbiotic bacterium in legume root nodules) or Azospirillum/Azotobacter (free-living): Fix atmospheric nitrogen into organic forms usable by plants.',
        hi: 'राइजोबियम (दलहनी पादपों की जड़ ग्रंथिकाओं में सहजीवी) या एजोटोबैक्टर : वायुमंडलीय नाइट्रोजन का स्थिरीकरण कर पादपों को उपलब्ध कराते हैं।',
      },
      {
        en: 'Mycorrhiza (Glomus fungus) / Cyanobacteria (Anabaena, Nostoc): Glomus absorbs phosphorus for plants; cyanobacteria fix nitrogen and add organic matter in paddy fields.',
        hi: 'माइकोराइजा (ग्लोमस कवक) / सायनोबैक्टीरिया (एनाबीना, नॉस्टॉक) : ग्लोमस फॉस्फोरस अवशोषित कर पादप को देता है तथा सायनोबैक्टीरिया धान के खेतों में नाइट्रोजन स्थिरीकरण करते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 8 · Biofertilisers', hi: 'अध्याय 8 · जैव उर्वरक' },
  },
  {
    id: 15,
    question: {
      en: 'What are palindromic nucleotide sequences in DNA? Illustrate with the recognition site of EcoRI.',
      hi: 'डीएनए में पैलिंड्रोमिक न्यूक्लियोटाइड अनुक्रम क्या होते हैं? EcoRI के पहचान स्थल द्वारा उदाहरण दीजिए।',
    },
    markingPoints: [
      {
        en: 'A palindrome in DNA is a sequence of base pairs that reads the same on both complementary strands when orientation of reading is kept the same (e.g., 5′ → 3′).',
        hi: 'डीएनए में पैलिंड्रोम क्षार-युग्मों का वह अनुक्रम है जो पढ़ने का अभिविन्यास समान (जैसे 5′ → 3′) रखने पर दोनों पूरक रज्जुकों में एक समान पढ़ा जाता है।',
      },
      {
        en: "Example (EcoRI recognition site): 5' - GAATTC - 3' and complementary strand 3' - CTTAAG - 5'.",
        hi: "उदाहरण (EcoRI पहचान स्थल) : 5' - GAATTC - 3' तथा पूरक रज्जुक 3' - CTTAAG - 5'।",
      },
    ],
    topicRef: { en: 'Ch. 9 · Restriction Enzymes', hi: 'अध्याय 9 · प्रतिबंधन एंजाइम' },
  },
  {
    id: 16,
    question: {
      en: 'Why does the Bt toxin protein not kill the Bacillus thuringiensis bacterium itself, but kills the target insect?',
      hi: 'बीटी आविष प्रोटीन बैसिलस थ्यूरिनजिएंसिस जीवाणु को स्वयं क्यों नहीं मारता, परंतु लक्षित कीट को नष्ट कर देता है?',
    },
    markingPoints: [
      {
        en: 'In Bacillus thuringiensis, the Bt toxin exists as an INACTIVE protoxin crystal, so it causes no harm to the bacterium.',
        hi: 'बैसिलस थ्यूरिनजिएंसिस जीवाणु में बीटी आविष निष्क्रिय प्राक्-आविष (प्रोटॉक्सिन) के रूप में उपस्थित रहता है, अतः जीवाणु को हानि नहीं पहुँचती।',
      },
      {
        en: 'Once ingested by the insect, the alkaline pH of the insect midgut solubilises the crystals and converts it into active toxin, which binds to epithelial cells creating pores and causing cell lysis.',
        hi: 'कीट द्वारा निगले जाने पर कीट की आहारनाल के क्षारीय pH के कारण क्रिस्टल घुलकर सक्रिय आविष में बदल जाते हैं और मध्यांत्र की उपकला कोशिकाओं में छिद्र बनाकर कीट को नष्ट कर देते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 10 · Bt Cotton', hi: 'अध्याय 10 · बीटी कपास' },
  },
  {
    id: 17,
    question: {
      en: 'Define Biopiracy and cite one example associated with Indian bio-resources.',
      hi: 'बायोपायरेसी (जैव-चोरी) को परिभाषित कीजिए तथा भारतीय जैव संसाधनों से संबंधित एक उदाहरण दीजिए।',
    },
    markingPoints: [
      {
        en: 'Biopiracy is the use of bio-resources by multinational companies and other organisations without proper authorisation from the countries and people concerned and without compensatory payment.',
        hi: 'बहुराष्ट्रीय कंपनियों तथा अन्य संगठनों द्वारा संबंधित राष्ट्रों व लोगों से समुचित अनुमोदन एवं क्षतिपूरक भुगतान के बिना जैव संसाधनों का उपयोग बायोपायरेसी कहलाता है।',
      },
      {
        en: 'Example: Attempt by an American company in 1997 to patent Indian Basmati rice through the US Patent and Trademark Office (similar attempts were made for turmeric and neem).',
        hi: 'उदाहरण : 1997 में एक अमेरिकी कंपनी द्वारा भारतीय बासमती चावल पर एकाधिकार (पेटेंट) प्राप्त करने का प्रयास (इसी प्रकार हल्दी और नीम पर भी प्रयास हुए)।',
      },
    ],
    topicRef: { en: 'Ch. 10 · Biopiracy', hi: 'अध्याय 10 · बायोपायरेसी' },
  },
  {
    id: 18,
    question: {
      en: 'Explain Brood Parasitism in birds with an NCERT example.',
      hi: 'पक्षियों में अंडपरजीविता (ब्रूड पैरासिटिज्म) को एनसीईआरटी उदाहरण सहित समझाइए।',
    },
    markingPoints: [
      {
        en: 'Brood parasitism is a parasitic adaptation in which a parasitic bird lays its eggs in the nest of its host bird and lets the host incubate them.',
        hi: 'अंडपरजीविता एक परजीवी अनुकूलन है जिसमें परजीवी पक्षी अपने अंडे परपोषी पक्षी के घोंसले में देता है और परपोषी उन्हें सेता है।',
      },
      {
        en: 'Example: The cuckoo (koel) lays eggs in a crow’s nest; during evolution, koel eggs have evolved to resemble crow eggs in size and colour to avoid detection.',
        hi: 'उदाहरण : कोयल अपने अंडे कौवे के घोंसले में देती है; विकास के दौरान कोयल के अंडे आकार व रंग में कौवे के अंडों से मिलते-जुलते हो गए हैं।',
      },
    ],
    topicRef: { en: 'Ch. 11 · Parasitism', hi: 'अध्याय 11 · परजीविता' },
  },
  {
    id: 19,
    question: {
      en: 'Differentiate between Grazing Food Chain (GFC) and Detritus Food Chain (DFC).',
      hi: 'चारण खाद्य शृंखला (GFC) तथा अपरद खाद्य शृंखला (DFC) के मध्य अंतर स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Grazing Food Chain (GFC): Begins with living green plants (producers) → herbivores → carnivores. It is the major conduit of energy flow in aquatic ecosystems.',
        hi: 'चारण खाद्य शृंखला (GFC) : यह जीवित हरे पादपों (उत्पादकों) से प्रारंभ होती है। जलीय पारितंत्रों में यह ऊर्जा प्रवाह का प्रमुख माध्यम है।',
      },
      {
        en: 'Detritus Food Chain (DFC): Begins with dead organic matter (detritus) acted upon by decomposers (fungi and bacteria). In terrestrial ecosystems, a much larger fraction of energy flows through DFC.',
        hi: 'अपरद खाद्य शृंखला (DFC) : यह मृत कार्बनिक पदार्थ (अपरद) से प्रारंभ होती है जिस पर अपघटक (कवक व जीवाणु) क्रिया करते हैं। स्थलीय पारितंत्रों में ऊर्जा का अधिक भाग DFC से प्रवाहित होता है।',
      },
    ],
    topicRef: { en: 'Ch. 12 · Food Chains', hi: 'अध्याय 12 · खाद्य शृंखलाएँ' },
  },
  {
    id: 20,
    question: {
      en: 'What are Sacred Groves? Mention their role in biodiversity conservation with two Indian regions.',
      hi: 'पवित्र उपवन (सैक्रेड ग्रोव्स) क्या हैं? दो भारतीय क्षेत्रों के नाम सहित जैव विविधता संरक्षण में इनकी भूमिका लिखिए।',
    },
    markingPoints: [
      {
        en: 'Sacred groves are tracts of forest set aside and given total protection by local communities due to religious and cultural traditions (in-situ conservation).',
        hi: 'पवित्र उपवन ऐसे वन क्षेत्र हैं जिन्हें धार्मिक एवं सांस्कृतिक परंपराओं के कारण स्थानीय समुदायों द्वारा पूर्ण संरक्षण प्रदान किया जाता है (स्वस्थाने संरक्षण)।',
      },
      {
        en: 'Role & Regions: Serve as last refuges for rare and threatened plants; found in Khasi and Jaintia Hills (Meghalaya), Aravalli Hills (Rajasthan), and Western Ghats (Karnataka/Maharashtra).',
        hi: 'भूमिका व क्षेत्र : ये दुर्लभ व संकटग्रस्त पादपों की अंतिम शरणस्थली हैं; मेघालय की खासी व जयंतिया पहाड़ियों तथा राजस्थान की अरावली पहाड़ियों में पाए जाते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 13 · In-situ Conservation', hi: 'अध्याय 13 · स्वस्थाने संरक्षण' },
  },
];

const SECTION_C: LongQuestion[] = [
  {
    id: 21,
    question: {
      en: 'Elucidate the process of Double Fertilisation in angiosperms and describe the post-fertilisation development of endosperm and dicot embryo.',
      hi: 'आवृतबीजी पादपों में द्विनिषेचन की प्रक्रिया का सविस्तार वर्णन कीजिए तथा निषेचन-पश्च भ्रूणपोष एवं द्विबीजपत्री भ्रूण के विकास को स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Pollen Tube Entry: After entering one of the synergids through the filiform apparatus, the pollen tube releases two male gametes into the cytoplasm of the synergid.',
        hi: 'परागनलिका का प्रवेश : तंतुरूप समुच्चय के माध्यम से एक सहायक कोशिका में प्रवेश कर परागनलिका दो नर युग्मक मुक्त करती है।',
      },
      {
        en: 'Syngamy: One male gamete moves towards the egg cell and fuses with its nucleus to form a diploid zygote (2n).',
        hi: 'युग्मक संलयन : एक नर युग्मक अंड कोशिका के केंद्रक से संलयित होकर द्विगुणित युग्मनज (2n) बनाता है।',
      },
      {
        en: 'Triple Fusion: The second male gamete moves to the central cell and fuses with two polar nuclei to produce a triploid Primary Endosperm Nucleus (PEN, 3n). Both events together constitute Double Fertilisation.',
        hi: 'त्रिसंलयन : दूसरा नर युग्मक केंद्रीय कोशिका में दो ध्रुवीय केंद्रकों से जुड़कर त्रिगुणित प्राथमिक भ्रूणपोष केंद्रक (PEN, 3n) बनाता है। दोनों घटनाएँ मिलकर द्विनिषेचन कहलाती हैं।',
      },
      {
        en: 'Endosperm Development: PEN undergoes successive free-nuclear divisions (e.g., coconut water) followed by cell wall formation (cellular endosperm) to supply nutrition to the developing embryo.',
        hi: 'भ्रूणपोष विकास : PEN में क्रमिक मुक्त-केंद्रकीय विभाजन (जैसे नारियल पानी) तथा कोशिका भित्ति निर्माण होकर भ्रूणपोष बनता है, जो विकासशील भ्रूण को पोषण देता है।',
      },
      {
        en: 'Embryogeny: The zygote divides to form proembryo → globular → heart-shaped → mature dicot embryo consisting of an embryonal axis, two cotyledons, plumule (epicotyl), and radicle (hypocotyl).',
        hi: 'भ्रूणोद्भव : युग्मनज विभाजित होकर प्राक्भ्रूण → गोलाकार → हृदयाकार → परिपक्व द्विबीजपत्री भ्रूण (भ्रूणीय अक्ष, दो बीजपत्र, प्रांकुर एवं मूलांकुर) बनाता है।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram (1–1.5 Marks): Labeled sketch of fertilised embryo sac showing zygote & PEN, plus stages of dicot embryo (globular, heart-shaped, mature).',
      hi: 'अपेक्षित एनसीईआरटी आरेख : निषेचित भ्रूणकोष (युग्मनज व PEN सहित) तथा द्विबीजपत्री भ्रूण विकास की गोलाकार, हृदयाकार व परिपक्व अवस्थाओं का नामांकित चित्र।',
    },
    topicRef: { en: 'Ch. 1 · Double Fertilisation & Embryo', hi: 'अध्याय 1 · द्विनिषेचन एवं भ्रूण विकास' },
  },
  {
    id: 22,
    question: {
      en: 'Describe the hormonal regulation and phases of the human Menstrual Cycle with a neat schematic representation.',
      hi: 'मानव में आर्तव चक्र (मासिक चक्र) की विभिन्न प्रावस्थाओं एवं उसके हॉर्मोनीय नियमन का स्वच्छ रेखाचित्र सहित वर्णन कीजिए।',
    },
    markingPoints: [
      {
        en: 'Menstrual Phase (Days 1–5): Breakdown of endometrial lining of the uterus and its blood vessels leads to menstrual flow due to sharp decline in progesterone when fertilisation does not occur.',
        hi: 'आर्तव प्रावस्था (दिन 1–5) : निषेचन न होने पर प्रोजेस्टेरॉन के स्तर में गिरावट से गर्भाशय का अंतःस्तर और उसकी रक्त वाहिकाएँ टूटकर योनि मार्ग से स्रावित होती हैं।',
      },
      {
        en: 'Follicular / Proliferative Phase (Days 6–13): Pituitary LH and FSH rise gradually, stimulating follicular development into a mature Graafian follicle; growing follicles secrete estrogen which regenerates the endometrium.',
        hi: 'पुटकीय / प्रचुरोद्भवन प्रावस्था (दिन 6–13) : पीयूष ग्रंथि के LH व FSH पुटक विकास को प्रेरित करते हैं; विकसित होते पुटक एस्ट्रोजेन स्रावित करते हैं जिससे गर्भाशय अंतःस्तर पुनरुद्भवित होता है।',
      },
      {
        en: 'Ovulatory Phase (Around Day 14): Rapid secretion of LH attaining peak level (LH surge) induces rupture of the Graafian follicle and release of secondary oocyte (ovulation).',
        hi: 'अंडोत्सर्ग प्रावस्था (लगभग 14वाँ दिन) : LH का तीव्र स्रवण (LH सर्ज) ग्राफी पुटक को फाड़कर अंडाणु के मोचन को प्रेरित करता है।',
      },
      {
        en: 'Luteal / Secretory Phase (Days 15–28): Remaining parts of the Graafian follicle transform into the corpus luteum, which secretes large amounts of progesterone essential to maintain the endometrium for implantation.',
        hi: 'पीतपिंड / स्रावी प्रावस्था (दिन 15–28) : ग्राफी पुटक का शेष भाग पीतपिंड (कॉर्पस ल्यूटियम) में बदलकर भारी मात्रा में प्रोजेस्टेरॉन स्रावित करता है जो अंतःस्तर को बनाए रखता है।',
      },
      {
        en: 'Cycle Reset: In the absence of fertilisation, the corpus luteum degenerates, progesterone falls, leading to disintegration of the endometrium and onset of a new menstrual cycle.',
        hi: 'चक्र की पुनरावृत्ति : निषेचन के अभाव में पीतपिंड का ह्रास हो जाता है जिससे प्रोजेस्टेरॉन घटता है और नया आर्तव चक्र प्रारंभ होता है।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: Diagrammatic graph showing Pituitary hormones (FSH, LH), Ovarian events, Ovarian hormones (Estrogen, Progesterone), and Uterine endometrium across Days 1–29.',
      hi: 'अपेक्षित एनसीईआरटी आरेख : दिन 1–29 के दौरान पीयूष हॉर्मोन (FSH, LH), अंडाशयी घटनाएँ, अंडाशयी हॉर्मोन एवं गर्भाशय अंतःस्तर का समन्वित ग्राफ।',
    },
    topicRef: { en: 'Ch. 2 · Menstrual Cycle', hi: 'अध्याय 2 · आर्तव चक्र' },
  },
  {
    id: 23,
    question: {
      en: 'Explain the mechanism of semiconservative DNA replication in prokaryotes and describe the Meselson and Stahl experimental proof.',
      hi: 'प्रोकैरियोट्स में अर्धसंरक्षी डीएनए प्रतिकृति की क्रियाविधि समझाइए तथा मेसेल्सन एवं स्टाल के प्रयोगात्मक प्रमाण का वर्णन कीजिए।',
    },
    markingPoints: [
      {
        en: 'Origin & Replication Fork: Replication initiates at ori; the two DNA strands unwind to form a Y-shaped replication fork where each parental strand acts as a template.',
        hi: 'प्रतिकृति उद्भव व द्विशाख : प्रतिकृति ori से प्रारंभ होती है; डीएनए के दोनों रज्जुक खुलकर प्रतिकृति द्विशाख बनाते हैं जहाँ प्रत्येक पैतृक रज्जुक टेम्पलेट का कार्य करता है।',
      },
      {
        en: 'Enzymatic Polarity & Leading/Lagging Strands: DNA-dependent DNA polymerase polymerises only in 5′ → 3′ direction; synthesis is continuous on the 3′ → 5′ template (leading strand) and discontinuous as Okazaki fragments on the 5′ → 3′ template, later joined by DNA ligase.',
        hi: 'एंजाइमी ध्रुवता तथा सतत/असतत संश्लेषण : डीएनए पॉलिमरेज केवल 5′ → 3′ दिशा में बहुलकीकरण करता है; 3′ → 5′ टेम्पलेट पर सतत तथा 5′ → 3′ पर असतत संश्लेषण होता है जिन्हें डीएनए लाइगेज जोड़ता है।',
      },
      {
        en: 'Meselson & Stahl (1958) Setup: E. coli was grown for many generations in 15NH4Cl medium (heavy nitrogen isotope 15N) so all DNA became heavy (15N/15N).',
        hi: 'मेसेल्सन एवं स्टाल (1958) प्रयोग : ई. कोलाई को अनेक पीढ़ियों तक भारी नाइट्रोजन समस्थानिक (15NH4Cl) माध्यम में संवर्धित कर 15N युक्त भारी डीएनए प्राप्त किया गया।',
      },
      {
        en: 'Density Gradient Centrifugation (CsCl): Cells were transferred to normal 14NH4Cl medium. After 20 minutes (Generation I), DNA showed hybrid/intermediate density (15N/14N).',
        hi: 'सीजियम क्लोराइड घनत्व प्रवणता अपकेंद्रण : कोशिकाओं को सामान्य 14NH4Cl माध्यम में स्थानांतरित किया गया; 20 मिनट (पीढ़ी I) बाद मध्यवर्ती संकर घनत्व (15N/14N) का डीएनए मिला।',
      },
      {
        en: 'Generation II Proof: After 40 minutes, equal proportions (50% hybrid 15N/14N and 50% light 14N/14N) were obtained, conclusively proving semiconservative replication.',
        hi: 'पीढ़ी II का प्रमाण : 40 मिनट बाद 50% संकर (15N/14N) तथा 50% हल्का (14N/14N) डीएनए प्राप्त हुआ, जिसने अर्धसंरक्षी प्रतिकृति को सिद्ध किया।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: Labeled Replicating Fork (3′→5′ and 5′→3′ polarity) and Meselson-Stahl CsCl gradient tubes (0 min, 20 min, 40 min).',
      hi: 'अपेक्षित एनसीईआरटी आरेख : प्रतिकृति द्विशाख तथा मेसेल्सन-स्टाल की CsCl अपकेंद्रण नलियों (0, 20, 40 मिनट) का नामांकित चित्र।',
    },
    topicRef: { en: 'Ch. 5 · DNA Replication', hi: 'अध्याय 5 · डीएनए प्रतिकृति' },
  },
  {
    id: 24,
    question: {
      en: 'Explain the regulation of gene expression in prokaryotes using the Lac Operon model proposed by Jacob and Monod.',
      hi: 'जैकब तथा मोनोड द्वारा प्रस्तावित लैक ओपेरॉन (Lac Operon) मॉडल की सहायता से प्रोकैरियोट्स में जीन अभिव्यक्ति के नियमन की व्याख्या कीजिए।',
    },
    markingPoints: [
      {
        en: 'Components of Lac Operon: Consists of one regulatory gene (i gene coding for repressor), promoter (p), operator (o), and three structural genes: z (β-galactosidase), y (permease), and a (transacetylase).',
        hi: 'लैक ओपेरॉन के घटक : इसमें एक नियामक जीन (i जीन), उन्नायक (p), प्रचालक (o) तथा तीन संरचनात्मक जीन z (बीटा-गैलेक्टोसाइडेज), y (परमिएज) व a (ट्रांसएसीटाइलेज) होते हैं।',
      },
      {
        en: 'Function of Enzymes: β-galactosidase hydrolyses lactose into glucose and galactose; permease increases cell permeability to β-galactosides; transacetylase transfers acetyl group.',
        hi: 'एंजाइमों के कार्य : बीटा-गैलेक्टोसाइडेज लैक्टोज को ग्लूकोज व गैलेक्टोज में तोड़ता है तथा परमिएज कोशिका में बीटा-गैलेक्टोसाइड की पारगम्यता बढ़ाता है।',
      },
      {
        en: 'In Absence of Inducer (Switched OFF): The i gene continuously synthesises active repressor protein, which binds to the operator (o) region and blocks RNA polymerase from transcribing z, y, and a.',
        hi: 'प्रेरक की अनुपस्थिति में (बंद अवस्था) : i जीन द्वारा निर्मित दमनकारी प्रोटीन प्रचालक (o) से बंधकर आरएनए पॉलिमरेज को अनुलेखन से रोक देता है।',
      },
      {
        en: 'In Presence of Inducer (Switched ON): Lactose (or allolactose) binds to the repressor protein and inactivates it; the repressor can no longer bind the operator, allowing RNA polymerase to transcribe lac mRNA.',
        hi: 'प्रेरक की उपस्थिति में (चालू अवस्था) : लैक्टोज दमनकारी प्रोटीन से जुड़कर उसे निष्क्रिय कर देता है, जिससे आरएनए पॉलिमरेज प्रचालक से आगे बढ़कर संरचनात्मक जीनों का अनुलेखन करता है।',
      },
      {
        en: 'Type of Regulation: Regulation of lac operon by the repressor is referred to as negative regulation (inducible operon system).',
        hi: 'नियमन का प्रकार : दमनकारी प्रोटीन द्वारा लैक ओपेरॉन के नियमन को ऋणात्मक नियमन (प्रेरणीय तंत्र) कहा जाता है।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: Two-panel schematic of Lac Operon showing (a) In absence of inducer (switched OFF) and (b) In presence of inducer (switched ON).',
      hi: 'अपेक्षित एनसीईआरटी आरेख : लैक ओपेरॉन का दो-भाग आरेख—(अ) प्रेरक की अनुपस्थिति में तथा (ब) प्रेरक की उपस्थिति में।',
    },
    topicRef: { en: 'Ch. 5 · Lac Operon', hi: 'अध्याय 5 · लैक ओपेरॉन' },
  },
  {
    id: 25,
    question: {
      en: 'Describe the principle and steps of Recombinant DNA Technology. Briefly explain the role of PCR and Bioreactors in obtaining foreign gene products.',
      hi: 'पुनर्योगज डीएनए तकनीक (Recombinant DNA Technology) के सिद्धांत व चरणों का वर्णन कीजिए। बाहरी जीन उत्पाद प्राप्त करने में पीसीआर तथा बायोरिएक्टर की भूमिका स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Isolation & Fragmentation of DNA: Genetic material (DNA) is isolated in pure form (using lysozyme/cellulase/chitinase, RNase, protease, and chilled ethanol) and cut at specific palindromic sites using restriction endonucleases.',
        hi: 'डीएनए का विलगन एवं खंडन : शुद्ध डीएनए को पृथक कर (लाइसोजाइम/सेलुलोज/काइटिनेज व शीतल इथेनॉल द्वारा) प्रतिबंधन एंडोन्यूक्लिएज एंजाइम से विशिष्ट स्थलों पर काटा जाता है।',
      },
      {
        en: 'Separation & Amplification (PCR): Desired DNA fragments are separated via agarose gel electrophoresis and amplified exponentially using PCR (Denaturation, Annealing, Extension with Taq polymerase).',
        hi: 'पृथक्करण एवं प्रवर्धन (PCR) : एगारोज जेल वैद्युतकणसंचलन से वांछित खंड को पृथक कर पीसीआर (निष्क्रियकरण, तापानुशीलन, प्रसार) द्वारा करोड़ों प्रतियाँ बनाई जाती हैं।',
      },
      {
        en: 'Ligation & Host Transformation: The gene of interest is ligated into a cut cloning vector (e.g., pBR322) using DNA ligase to form recombinant DNA, then introduced into competent host cells.',
        hi: 'बंधन एवं रूपांतरण : डीएनए लाइगेज द्वारा वांछित जीन को संवाहक से जोड़कर पुनर्योगज डीएनए बनाया जाता है तथा सक्षम परपोषी कोशिका में प्रवेश कराया जाता है।',
      },
      {
        en: 'Bioreactors for Large-Scale Production: Stirred-tank bioreactors (100–1000 litres) provide optimal temperature, pH, substrate, salts, oxygen delivery, and foam control for high-yield recombinant protein expression.',
        hi: 'बायोरिएक्टर : विलोडन हौज बायोरिएक्टर (100–1000 लीटर) इष्टतम ताप, pH, ऑक्सीजन व पोषक उपलब्ध कराकर बड़े पैमाने पर पुनर्योगज प्रोटीन उत्पादन सुनिश्चित करते हैं।',
      },
      {
        en: 'Downstream Processing: The expressed product undergoes separation, purification, clinical formulation with preservatives, and strict quality-control testing before marketing.',
        hi: 'अनुप्रवाह संसाधन : प्राप्त उत्पाद का पृथक्करण, शोधन, परिरक्षकों के साथ संरूपण तथा विपणन से पूर्व कठोर गुणवत्ता नियंत्रण परीक्षण किया जाता है।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: Labeled Simple Stirred-Tank Bioreactor OR Stepwise flow diagram of Recombinant DNA formation.',
      hi: 'अपेक्षित एनसीईआरटी आरेख : साधारण विलोडन हौज बायोरिएक्टर अथवा पुनर्योगज डीएनए निर्माण के चरणों का नामांकित चित्र।',
    },
    topicRef: { en: 'Ch. 9 · Processes of rDNA Technology', hi: 'अध्याय 9 · पुनर्योगज डीएनए प्रक्रम' },
  },
  {
    id: 26,
    question: {
      en: 'Explain the major causes of Biodiversity Loss ("The Evil Quartet") and compare In-situ and Ex-situ strategies for biodiversity conservation.',
      hi: 'जैव विविधता क्षति के प्रमुख कारणों ("द एविल क्वार्टेट") की व्याख्या कीजिए तथा जैव विविधता संरक्षण की स्वस्थाने (In-situ) एवं बाह्यस्थाने (Ex-situ) रणनीतियों की तुलना कीजिए।',
    },
    markingPoints: [
      {
        en: 'Habitat Loss and Fragmentation: Clearing of tropical rainforests (e.g., Amazon rainforest for soya bean and beef cattle) and breaking large habitats into small fragments severely threatens mammals and migratory birds.',
        hi: 'आवासीय क्षति तथा विखंडन : उष्णकटिबंधीय वर्षा वनों (जैसे अमेज़न वन) की कटाई तथा बड़े आवासों के छोटे खंडों में टूटने से स्तनधारियों व प्रवासी पक्षियों का अस्तित्व संकटग्रस्त हो रहा है।',
      },
      {
        en: 'Over-Exploitation: Human greed over need has driven species like Steller’s sea cow, Passenger pigeon, and many marine fish populations to extinction or endangerment.',
        hi: 'अति-दोहन : मानवीय अति-उपभोग के कारण स्टेलर समुद्री गाय, पैसेंजर कबूतर एवं अनेक समुद्री मछलियाँ विलुप्त या संकटग्रस्त हो गई हैं।',
      },
      {
        en: 'Alien Species Invasions & Co-extinctions: Invasive species (Nile perch in Lake Victoria, Water hyacinth, Parthenium, Clarias gariepinus) eliminate indigenous species; extinction of a host causes obligatory extinction of its dependent parasites/pollinators.',
        hi: 'विदेशी जातियों का आक्रमण एवं सह-विलुप्तता : नाइल पर्च, जलकुंभी, गाजरघास जैसी विदेशी जातियाँ स्थानीय जातियों को नष्ट करती हैं; एक जाति के विलुप्त होने पर उस पर आश्रित सहजीवी/परजीवी जातियाँ भी विलुप्त हो जाती हैं।',
      },
      {
        en: 'In-situ (On-site) Conservation: Protecting species within their natural ecosystem — includes 34 global Biodiversity Hotspots (Western Ghats, Indo-Burma, Himalaya), 14 Biosphere Reserves, National Parks, Wildlife Sanctuaries, and Sacred Groves.',
        hi: 'स्वस्थाने (In-situ) संरक्षण : जातियों को उनके प्राकृतिक आवास में संरक्षित करना—जैव विविधता हॉटस्पॉट (पश्चिमी घाट, हिमालय, इंडो-बर्मा), जीवमंडल आरक्षित क्षेत्र, राष्ट्रीय उद्यान, अभयारण्य तथा पवित्र उपवन।',
      },
      {
        en: 'Ex-situ (Off-site) Conservation: Placing threatened organisms outside natural habitats in specialised care — Zoological parks, Botanical gardens, Wildlife safari parks, Seed banks, Tissue culture, and Cryopreservation (-196°C).',
        hi: 'बाह्यस्थाने (Ex-situ) संरक्षण : संकटग्रस्त जीवों को प्राकृतिक आवास से बाहर विशेष देखभाल में रखना—प्राणी उद्यान, वनस्पति उद्यान, बीज बैंक, ऊतक संवर्धन एवं निम्नताप परिरक्षण।',
      },
    ],
    diagramNote: {
      en: 'Expected Visual Aid: Structured summary table comparing In-situ vs. Ex-situ conservation methods with Indian examples.',
      hi: 'अपेक्षित प्रस्तुति : भारतीय उदाहरणों सहित स्वस्थाने तथा बाह्यस्थाने संरक्षण विधियों की तुलनात्मक सारणी।',
    },
    topicRef: { en: 'Ch. 13 · Biodiversity Conservation', hi: 'अध्याय 13 · जैव विविधता संरक्षण' },
  },
];

export const SAMPLE_FULL_SYLLABUS_SET_33: ModelPaper = {
  setNumber: 33,
  setCode: 'BSEB-BIO-F01',
  mode: 'full',
  title: {
    en: 'Model Set 33 — Full Syllabus Board Mock Paper 1',
    hi: 'मॉडल सेट 33 — संपूर्ण पाठ्यक्रम बोर्ड मॉडल पेपर 1',
  },
  unitTitle: {
    en: 'Full Syllabus (Units VI to X)',
    hi: 'संपूर्ण पाठ्यक्रम (इकाई VI से X)',
  },
  chapterLabel: {
    en: 'Official BSEB 70-Marks Board Blueprint · All 13 NCERT Chapters',
    hi: 'आधिकारिक बीएसईबी 70-अंक बोर्ड ब्लूप्रिंट · सभी 13 एनसीईआरटी अध्याय',
  },
  sourceLabel: {
    en: 'Pre-loaded Official NCERT Class 12 Biology Sample Paper (Full 70M Pattern)',
    hi: 'पूर्व-संकलित आधिकारिक एनसीईआरटी कक्षा 12 जीव विज्ञान सैंपल पेपर (पूर्ण 70 अंक पैटर्न)',
  },
  generatedAt: '2026-12-09T08:00:00.000Z',
  isPreloaded: true,
  sectionA: SECTION_A,
  sectionB: SECTION_B,
  sectionC: SECTION_C,
};
