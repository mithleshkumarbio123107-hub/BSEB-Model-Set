import type { ModelPaper, McqQuestion, ShortQuestion, LongQuestion } from '../types/bseb';

const CHAPTER_1_MCQS: McqQuestion[] = [
  {
    id: 1,
    question: {
      en: 'A typical angiosperm anther is:',
      hi: 'एक प्रारूपिक आवृतबीजी परागकोष होता है:',
    },
    options: [
      { en: 'Bilobed and dithecous', hi: 'द्विपालित तथा द्विकोष्ठीय' },
      { en: 'Unilobed and monothecous', hi: 'एकपालित तथा एककोष्ठीय' },
      { en: 'Trilobed and tetrathecous', hi: 'त्रिपालित तथा चतुष्कोष्ठीय' },
      { en: 'Bilobed and monothecous', hi: 'द्विपालित तथा एककोष्ठीय' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A typical angiosperm anther is bilobed with each lobe having two thecae (dithecous), containing four microsporangia in total.',
      hi: 'एक प्रारूपिक आवृतबीजी परागकोष द्विपालित होता है तथा प्रत्येक पालि में दो कोष्ठ (द्विकोष्ठीय) होते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Stamen & Anther', hi: 'अध्याय 1 · पुंकेसर व परागकोष' },
  },
  {
    id: 2,
    question: {
      en: 'How many microsporangia are located in a typical tetragonal bilobed anther?',
      hi: 'एक प्रारूपिक चतुष्कोणीय द्विपालित परागकोष में कितनी लघुबीजाणुधानियाँ स्थित होती हैं?',
    },
    options: [
      { en: 'Two', hi: 'दो' },
      { en: 'Four', hi: 'चार' },
      { en: 'Six', hi: 'छह' },
      { en: 'Eight', hi: 'आठ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The anther is a four-sided (tetragonal) structure consisting of four microsporangia located at the corners, two in each lobe.',
      hi: 'परागकोष चतुष्कोणीय संरचना है जिसके चारों कोनों पर चार लघुबीजाणुधानियाँ (प्रत्येक पालि में दो) स्थित होती हैं।',
    },
    topicRef: { en: 'Ch. 1 · Microsporangium', hi: 'अध्याय 1 · लघुबीजाणुधानी' },
  },
  {
    id: 3,
    question: {
      en: 'Which three outer wall layers of the microsporangium perform the function of protection and help in dehiscence of the anther?',
      hi: 'लघुबीजाणुधानी की कौन-सी तीन बाहरी भित्ति परतें संरक्षण तथा परागकोष के स्फुटन में सहायता करती हैं?',
    },
    options: [
      { en: 'Epidermis, endothecium, and middle layers', hi: 'बाह्यत्वचा, अंतस्थीसियम तथा मध्य परतें' },
      { en: 'Endothecium, middle layers, and tapetum', hi: 'अंतस्थीसियम, मध्य परतें तथा टेपीटम' },
      { en: 'Epidermis, tapetum, and nucellus', hi: 'बाह्यत्वचा, टेपीटम तथा बीजांडकाय' },
      { en: 'Exine, intine, and tapetum', hi: 'बाह्यचोल, अंतःचोल तथा टेपीटम' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The outer three wall layers (epidermis, endothecium, and middle layers) protect the anther and aid in dehiscence, while the innermost tapetum nourishes developing pollen grains.',
      hi: 'बाहरी तीन परतें (बाह्यत्वचा, अंतस्थीसियम तथा मध्य परतें) संरक्षण एवं परागकोष के स्फुटन का कार्य करती हैं।',
    },
    topicRef: { en: 'Ch. 1 · Microsporangium Wall', hi: 'अध्याय 1 · लघुबीजाणुधानी भित्ति' },
  },
  {
    id: 4,
    question: {
      en: 'Cells of the tapetum generally possess dense cytoplasm and:',
      hi: 'टेपीटम की कोशिकाओं में सामान्यतः सघन जीवद्रव्य तथा होता है:',
    },
    options: [
      { en: 'No nucleus', hi: 'कोई केंद्रक नहीं' },
      { en: 'More than one nucleus', hi: 'एक से अधिक केंद्रक' },
      { en: 'Only haploid nucleus', hi: 'केवल अगुणित केंद्रक' },
      { en: 'Large central vacuole only', hi: 'केवल बड़ी केंद्रीय रिक्तिका' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Tapetal cells have dense cytoplasm and generally have more than one nucleus due to endomitosis/free nuclear divisions.',
      hi: 'टेपीटम की कोशिकाएँ सघन जीवद्रव्य से भरी होती हैं तथा सामान्यतः इनमें एक से अधिक केंद्रक होते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Tapetum', hi: 'अध्याय 1 · टेपीटम' },
  },
  {
    id: 5,
    question: {
      en: 'The process of formation of microspores from a pollen mother cell (PMC) through meiosis is called:',
      hi: 'अर्धसूत्री विभाजन द्वारा पराग मातृ कोशिका (PMC) से लघुबीजाणुओं के निर्माण की प्रक्रिया कहलाती है:',
    },
    options: [
      { en: 'Megasporogenesis', hi: 'गुरुबीजाणुजनन' },
      { en: 'Microsporogenesis', hi: 'लघुबीजाणुजनन' },
      { en: 'Spermatogenesis', hi: 'शुक्रजनन' },
      { en: 'Embryogenesis', hi: 'भ्रूणोद्भव' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Each diploid pollen mother cell (2n) undergoes meiosis to form a microspore tetrad of four haploid microspores (n) — called microsporogenesis.',
      hi: 'पराग मातृ कोशिका से अर्धसूत्री विभाजन द्वारा लघुबीजाणु चतुष्क के निर्माण की प्रक्रिया लघुबीजाणुजनन कहलाती है।',
    },
    topicRef: { en: 'Ch. 1 · Microsporogenesis', hi: 'अध्याय 1 · लघुबीजाणुजनन' },
  },
  {
    id: 6,
    question: {
      en: 'What is the ploidy of each cell in a microspore tetrad?',
      hi: 'लघुबीजाणु चतुष्क की प्रत्येक कोशिका की गुणिता (Ploidy) क्या होती है?',
    },
    options: [
      { en: 'Haploid (n)', hi: 'अगुणित (n)' },
      { en: 'Diploid (2n)', hi: 'द्विगुणित (2n)' },
      { en: 'Triploid (3n)', hi: 'त्रिगुणित (3n)' },
      { en: 'Tetraploid (4n)', hi: 'चतुर्गुणित (4n)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Microspores are formed by meiotic division of diploid sporogenous cells (PMC), so each cell of the microspore tetrad is haploid (n).',
      hi: 'लघुबीजाणु द्विगुणित पराग मातृ कोशिका के अर्धसूत्री विभाजन से बनते हैं, अतः चतुष्क की प्रत्येक कोशिका अगुणित (n) होती है।',
    },
    topicRef: { en: 'Ch. 1 · Microsporogenesis', hi: 'अध्याय 1 · लघुबीजाणुजनन' },
  },
  {
    id: 7,
    question: {
      en: 'Prominent apertures on the pollen grain exine where sporopollenin is absent are called:',
      hi: 'परागकण के बाह्यचोल पर वे सुस्पष्ट द्वारक जहाँ स्पोरोपोलेनिन अनुपस्थित होता है, कहलाते हैं:',
    },
    options: [
      { en: 'Micropyle', hi: 'बीजांडद्वार' },
      { en: 'Germ pores', hi: 'जनन छिद्र (जर्म पोर)' },
      { en: 'Hilum', hi: 'नाभिका' },
      { en: 'Chalaza', hi: 'निभाग' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Pollen grain exine has prominent apertures called germ pores where sporopollenin is absent; the pollen tube emerges through a germ pore.',
      hi: 'परागकण के बाह्यचोल पर स्थित जनन छिद्रों में स्पोरोपोलेनिन अनुपस्थित होता है; इन्हीं से परागनलिका बाहर निकलती है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Grain', hi: 'अध्याय 1 · परागकण' },
  },
  {
    id: 8,
    question: {
      en: 'The inner thin, continuous wall of a pollen grain (intine) is made up of:',
      hi: 'परागकण की पतली एवं सतत भीतरी भित्ति (अंतःचोल) किसकी बनी होती है?',
    },
    options: [
      { en: 'Sporopollenin and suberin', hi: 'स्पोरोपोलेनिन एवं सुबेरिन' },
      { en: 'Cellulose and pectin', hi: 'सेलुलोस एवं पेक्टिन' },
      { en: 'Chitin and lignin', hi: 'काइटिन एवं लिग्निन' },
      { en: 'Cutin and wax', hi: 'क्यूटिन एवं मोम' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Intine is a thin and continuous inner layer of the pollen grain composed of cellulose and pectin.',
      hi: 'अंतःचोल एक पतली एवं सतत परत है जो सेलुलोस और पेक्टिन की बनी होती है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Grain', hi: 'अध्याय 1 · परागकण' },
  },
  {
    id: 9,
    question: {
      en: 'In over 60 per cent of angiosperms, pollen grains are shed at which cellular stage?',
      hi: '60 प्रतिशत से अधिक आवृतबीजी पादपों में परागकण किस कोशिकीय अवस्था में झड़ते हैं?',
    },
    options: [
      { en: '1-celled stage', hi: '1-कोशिकीय अवस्था' },
      { en: '2-celled stage', hi: '2-कोशिकीय अवस्था' },
      { en: '3-celled stage', hi: '3-कोशिकीय अवस्था' },
      { en: '4-celled stage', hi: '4-कोशिकीय अवस्था' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In over 60% of angiosperms, pollen is shed at the 2-celled stage (vegetative cell + generative cell); in the remaining species, the generative cell divides into two male gametes prior to shedding (3-celled stage).',
      hi: '60% से अधिक आवृतबीजियों में परागकण 2-कोशिकीय अवस्था (कायिक कोशिका + जनन कोशिका) में झड़ते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Grain', hi: 'अध्याय 1 · परागकण' },
  },
  {
    id: 10,
    question: {
      en: 'Which invasive weed came into India as a contaminant with imported wheat and causes severe pollen allergy?',
      hi: 'कौन-सा आक्रामक खरपतवार आयातित गेहूँ के साथ संदूषक के रूप में भारत आया तथा गंभीर पराग एलर्जी उत्पन्न करता है?',
    },
    options: [
      { en: 'Eichhornia crassipes', hi: 'आइकोर्निया क्रैसिपिस' },
      { en: 'Parthenium (Carrot grass)', hi: 'पार्थेनियम (गाजर घास)' },
      { en: 'Lantana camara', hi: 'लैंटाना कैमरा' },
      { en: 'Commelina', hi: 'कॉमेलिना' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Parthenium (carrot grass) entered India as a contaminant with imported wheat and causes bronchial afflictions like asthma and bronchitis.',
      hi: 'पार्थेनियम (गाजर घास) आयातित गेहूँ के साथ भारत आया और पराग एलर्जी एवं श्वसनी विकार (दमा, श्वसनीशोथ) का प्रमुख कारक बन गया है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Allergy', hi: 'अध्याय 1 · पराग एलर्जी' },
  },
  {
    id: 11,
    question: {
      en: 'In cereals such as rice and wheat, pollen grains lose viability within approximately:',
      hi: 'धान तथा गेहूँ जैसे अनाजों में परागकण लगभग कितने समय में अपनी जीवनक्षमता खो देते हैं?',
    },
    options: [
      { en: '30 minutes', hi: '30 मिनट' },
      { en: '24 hours', hi: '24 घंटे' },
      { en: '1 month', hi: '1 माह' },
      { en: '6 months', hi: '6 माह' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In cereals like rice and wheat, pollen grains lose viability within 30 minutes of release; in Rosaceae, Leguminosae, and Solanaceae, viability lasts for months.',
      hi: 'धान और गेहूँ में परागकण मुक्त होने के लगभग 30 मिनट के भीतर अपनी जीवनक्षमता खो देते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Viability', hi: 'अध्याय 1 · पराग जीवनक्षमता' },
  },
  {
    id: 12,
    question: {
      en: 'Pollen grains of many species can be stored for years in pollen banks using liquid nitrogen at:',
      hi: 'पराग बैंकों में अनेक जातियों के परागकणों को वर्षों तक द्रव नाइट्रोजन में किस ताप पर भंडारित किया जा सकता है?',
    },
    options: [
      { en: '-196°C', hi: '-196°C' },
      { en: '-70°C', hi: '-70°C' },
      { en: '0°C', hi: '0°C' },
      { en: '-20°C', hi: '-20°C' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Cryopreservation in liquid nitrogen at -196°C preserves pollen viability for years for crop breeding programmes.',
      hi: 'द्रव नाइट्रोजन (-196°C) में परागकणों को फसल प्रजनन कार्यक्रमों हेतु वर्षों तक सुरक्षित रखा जा सकता है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Banks', hi: 'अध्याय 1 · पराग बैंक' },
  },
  {
    id: 13,
    question: {
      en: 'Multicarpellary syncarpous pistil is found in which NCERT example?',
      hi: 'एनसीईआरटी के अनुसार बहुअंडपी युक्तांडपी (सिंकार्पस) स्त्रीकेसर किसमें पाया जाता है?',
    },
    options: [
      { en: 'Michelia', hi: 'माइकेलिया' },
      { en: 'Papaver', hi: 'पैपेवर (पोस्त)' },
      { en: 'Hibiscus only', hi: 'केवल गुड़हल' },
      { en: 'Wheat', hi: 'गेहूँ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Papaver has a multicarpellary syncarpous (fused carpels) pistil, whereas Michelia has a multicarpellary apocarpous (free carpels) gynoecium.',
      hi: 'पैपेवर में बहुअंडपी युक्तांडपी (जुड़े हुए अंडप) जबकि माइकेलिया में बहुअंडपी वियुक्तांडपी (मुक्त अंडप) जायांग होता है।',
    },
    topicRef: { en: 'Ch. 1 · Gynoecium', hi: 'अध्याय 1 · जायांग' },
  },
  {
    id: 14,
    question: {
      en: 'Which of the following plants has only ONE ovule in its ovary?',
      hi: 'निम्नलिखित में से किस पादप के अंडाशय में केवल एक बीजांड होता है?',
    },
    options: [
      { en: 'Papaya', hi: 'पपीता' },
      { en: 'Watermelon', hi: 'तरबूज' },
      { en: 'Mango', hi: 'आम' },
      { en: 'Orchids', hi: 'आर्किड' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Wheat, paddy, and mango have one ovule per ovary, whereas papaya, watermelon, and orchids have many ovules.',
      hi: 'गेहूँ, धान तथा आम के अंडाशय में एक बीजांड होता है, जबकि पपीता, तरबूज व आर्किड में अनेक बीजांड होते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Ovule', hi: 'अध्याय 1 · बीजांड' },
  },
  {
    id: 15,
    question: {
      en: 'The stalk by which the ovule is attached to the placenta is called:',
      hi: 'वह वृंत जिसके द्वारा बीजांड अपरा से जुड़ा रहता है, कहलाता है:',
    },
    options: [
      { en: 'Hilum', hi: 'नाभिका (हाइलम)' },
      { en: 'Funicle', hi: 'बीजांडवृंत (फ्यूनिकल)' },
      { en: 'Chalaza', hi: 'निभाग' },
      { en: 'Raphe', hi: 'रेफी' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The funicle is the stalk attaching the ovule to the placenta, and the junction between ovule body and funicle is the hilum.',
      hi: 'बीजांडवृंत (फ्यूनिकल) बीजांड को अपरा से जोड़ता है, जबकि बीजांड तथा बीजांडवृंत का संधि बिंदु नाभिका कहलाता है।',
    },
    topicRef: { en: 'Ch. 1 · Megasporangium', hi: 'अध्याय 1 · गुरुबीजाणुधानी' },
  },
  {
    id: 16,
    question: {
      en: 'The basal part of the ovule lying directly opposite to the micropylar end is known as:',
      hi: 'बीजांडद्वारी सिरे के ठीक विपरीत स्थित बीजांड का आधारीय भाग कहलाता है:',
    },
    options: [
      { en: 'Hilum', hi: 'नाभिका' },
      { en: 'Integument', hi: 'अध्यावरण' },
      { en: 'Chalaza', hi: 'निभाग (चलाजा)' },
      { en: 'Nucellus', hi: 'बीजांडकाय' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Opposite the micropylar end is the chalaza, representing the basal part of the ovule.',
      hi: 'बीजांडद्वार के ठीक विपरीत निभाग (चलाजा) स्थित होता है जो बीजांड के आधारीय भाग का प्रतिनिधित्व करता है।',
    },
    topicRef: { en: 'Ch. 1 · Anatropous Ovule', hi: 'अध्याय 1 · प्रतीप बीजांड' },
  },
  {
    id: 17,
    question: {
      en: 'In the majority of flowering plants, how many megaspores remain functional after meiosis of the megaspore mother cell?',
      hi: 'अधिकांश पुष्पी पादपों में गुरुबीजाणु मातृ कोशिका के अर्धसूत्री विभाजन के पश्चात् कितने गुरुबीजाणु क्रियाशील रहते हैं?',
    },
    options: [
      { en: 'One', hi: 'एक' },
      { en: 'Two', hi: 'दो' },
      { en: 'Three', hi: 'तीन' },
      { en: 'Four', hi: 'चार' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'One of the four megaspores is functional while the other three degenerate; development of the embryo sac from a single megaspore is termed monosporic development.',
      hi: 'चार में से केवल एक गुरुबीजाणु क्रियाशील रहता है जबकि अन्य तीन अपह्रासित हो जाते हैं; इसे एकबीजाणुज विकास कहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Megasporogenesis', hi: 'अध्याय 1 · गुरुबीजाणुजनन' },
  },
  {
    id: 18,
    question: {
      en: 'Special cellular thickenings at the micropylar tip of synergids that guide the pollen tube are called:',
      hi: 'सहायक कोशिकाओं के बीजांडद्वारी छोर पर स्थित विशेष कोशिकीय स्थूलन जो परागनलिका का मार्गदर्शन करते हैं, कहलाते हैं:',
    },
    options: [
      { en: 'Antipodals', hi: 'प्रतिव्यासांत' },
      { en: 'Filiform apparatus', hi: 'तंतुरूप समुच्चय (फिलीफॉर्म एपरेटस)' },
      { en: 'Polar nuclei', hi: 'ध्रुवीय केंद्रक' },
      { en: 'Suspensor', hi: 'निलंबक' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Synergids possess filiform apparatus at their micropylar tip which plays an important role in guiding pollen tubes into the synergid.',
      hi: 'सहायक कोशिकाओं के बीजांडद्वारी छोर पर स्थित तंतुरूप समुच्चय परागनलिका को सहायक कोशिका में निर्देशित करता है।',
    },
    topicRef: { en: 'Ch. 1 · Embryo Sac', hi: 'अध्याय 1 · भ्रूणकोष' },
  },
  {
    id: 19,
    question: {
      en: 'How many sequential mitotic nuclear divisions occur in a functional megaspore to form an 8-nucleate embryo sac?',
      hi: 'एक क्रियाशील गुरुबीजाणु से 8-केंद्रकीय भ्रूणकोष बनने हेतु कितने क्रमिक समसूत्री केंद्रकीय विभाजन होते हैं?',
    },
    options: [
      { en: 'One', hi: 'एक' },
      { en: 'Two', hi: 'दो' },
      { en: 'Three', hi: 'तीन' },
      { en: 'Four', hi: 'चार' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Three sequential free-nuclear mitotic divisions convert 1 nucleus → 2 → 4 → 8 nuclei.',
      hi: 'तीन क्रमिक मुक्त-केंद्रकीय समसूत्री विभाजनों से 1 → 2 → 4 → 8 केंद्रकों का निर्माण होता है।',
    },
    topicRef: { en: 'Ch. 1 · Female Gametophyte', hi: 'अध्याय 1 · मादा युग्मकोद्भिद' },
  },
  {
    id: 20,
    question: {
      en: 'Flowers that do NOT open at all, ensuring assured seed-set even without pollinators, are termed:',
      hi: 'वे पुष्प जो कभी खिलते नहीं हैं तथा परागणकों के बिना भी निश्चित बीज निर्माण करते हैं, कहलाते हैं:',
    },
    options: [
      { en: 'Chasmogamous flowers', hi: 'उन्मील परागणी पुष्प' },
      { en: 'Cleistogamous flowers', hi: 'अनुन्मील्य परागणी (क्लिस्टोगैमस) पुष्प' },
      { en: 'Dioecious flowers', hi: 'एकलिंगाश्रयी पुष्प' },
      { en: 'Anemophilous flowers', hi: 'वायु-परागित पुष्प' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Viola, Oxalis, and Commelina produce both chasmogamous and cleistogamous flowers; cleistogamous flowers remain closed and are invariably autogamous.',
      hi: 'वायोला, ऑक्सैलिस और कॉमेलिना में अनुन्मील्य परागणी पुष्प कभी नहीं खुलते तथा सदैव स्वयुग्मन द्वारा निश्चित बीज बनाते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Autogamy', hi: 'अध्याय 1 · स्वयुग्मन' },
  },
  {
    id: 21,
    question: {
      en: 'Which of the following plants bears BOTH chasmogamous and cleistogamous flowers?',
      hi: 'निम्नलिखित में से किस पादप में उन्मील तथा अनुन्मील्य दोनों प्रकार के पुष्प लगते हैं?',
    },
    options: [
      { en: 'Oxalis', hi: 'ऑक्सैलिस' },
      { en: 'Papaya', hi: 'पपीता' },
      { en: 'Maize', hi: 'मक्का' },
      { en: 'Vallisneria', hi: 'वैलिसनेरिया' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Viola (common pansy), Oxalis, and Commelina produce both chasmogamous and cleistogamous flowers.',
      hi: 'वायोला, ऑक्सैलिस और कॉमेलिना में उन्मील तथा अनुन्मील्य दोनों प्रकार के पुष्प उत्पन्न होते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Pollination', hi: 'अध्याय 1 · परागण' },
  },
  {
    id: 22,
    question: {
      en: 'The tassels in a corn cob (maize) are actually:',
      hi: 'मक्का के भुट्टे के रेशेदार गुच्छे (टैसेल्स) वास्तव में होते हैं:',
    },
    options: [
      { en: 'Anthers and filaments', hi: 'परागकोष तथा पुंतंतु' },
      { en: 'Stigma and style', hi: 'वर्तिकाग्र तथा वर्तिका' },
      { en: 'Bracts and sepals', hi: 'सहपत्र तथा बाह्यदल' },
      { en: 'Petals and nectaries', hi: 'दल तथा मकरंदकोष' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The tassels of corn cob are long, feathery stigma and style waving in the wind to trap airborne pollen grains.',
      hi: 'भुट्टे के गुच्छे (टैसेल्स) वास्तव में वर्तिकाग्र और वर्तिका हैं जो हवा में लहराकर परागकणों को पकड़ते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Wind Pollination', hi: 'अध्याय 1 · वायु परागण' },
  },
  {
    id: 23,
    question: {
      en: 'In Vallisneria, pollination takes place:',
      hi: 'वैलिसनेरिया (Vallisneria) में परागण संपन्न होता है:',
    },
    options: [
      { en: 'On the surface of water (Epihydrophily)', hi: 'जल की सतह पर' },
      { en: 'Completely submerged under water', hi: 'जल के अंदर पूर्णतः डूबी अवस्था में' },
      { en: 'By insects above water', hi: 'जल के ऊपर कीटों द्वारा' },
      { en: 'By wind currents', hi: 'वायु प्रवाह द्वारा' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Vallisneria, female flowers reach the water surface via a long stalk and pollen grains are passively carried by water currents on the surface.',
      hi: 'वैलिसनेरिया में मादा पुष्प लंबे वृंत द्वारा जल की सतह पर पहुँचते हैं तथा परागकण जलधाराओं द्वारा सतह पर बहकर वर्तिकाग्र तक पहुँचते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Water Pollination', hi: 'अध्याय 1 · जल परागण' },
  },
  {
    id: 24,
    question: {
      en: 'In sea-grasses such as Zostera, pollen grains are:',
      hi: 'समुद्री घास जैसे जोस्टेरा (Zostera) में परागकण होते हैं:',
    },
    options: [
      { en: 'Long, ribbon-like and released inside water', hi: 'लंबे, फीते जैसे तथा जल के भीतर मुक्त होते हैं' },
      { en: 'Round, spiny and sticky', hi: 'गोल, काँटेदार तथा चिपचिपे' },
      { en: 'Winged and buoyant in air', hi: 'पंखयुक्त तथा वायु में तैरने वाले' },
      { en: 'Heavy and non-wettable on soil', hi: 'भारी तथा मृदा में न भीगने वाले' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Zostera (sea-grass), female flowers remain submerged and long, ribbon-like pollen grains are released inside water and carried passively.',
      hi: 'जोस्टेरा में मादा पुष्प जल में डूबे रहते हैं तथा लंबे फीते जैसे परागकण जल के अंदर मुक्त होकर वर्तिकाग्र तक पहुँचते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Hydrophily', hi: 'अध्याय 1 · जल परागण' },
  },
  {
    id: 25,
    question: {
      en: 'Water hyacinth and water lily are aquatic plants, yet they are pollinated by:',
      hi: 'जलकुंभी तथा जल लिली जलीय पादप हैं, फिर भी इनमें परागण किसके द्वारा होता है?',
    },
    options: [
      { en: 'Water currents only', hi: 'केवल जलधाराओं द्वारा' },
      { en: 'Insects or wind', hi: 'कीटों अथवा वायु द्वारा' },
      { en: 'Bats only', hi: 'केवल चमगादड़ों द्वारा' },
      { en: 'Snails only', hi: 'केवल घोंघों द्वारा' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In water hyacinth and water lily, the flowers emerge above the water level and are pollinated by insects or wind, not by water.',
      hi: 'जलकुंभी एवं जल लिली के पुष्प जल स्तर से ऊपर निकल आते हैं तथा कीटों या वायु द्वारा परागित होते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Pollination Agents', hi: 'अध्याय 1 · परागण अभिकर्मक' },
  },
  {
    id: 26,
    question: {
      en: 'In water-pollinated species, pollen grains are protected from wetting by a:',
      hi: 'जल-परागित जातियों में परागकणों को भीगने से बचाने के लिए किसका आवरण होता है?',
    },
    options: [
      { en: 'Mucilaginous covering', hi: 'श्लेष्मी आवरण' },
      { en: 'Waxy cuticle', hi: 'मोमी उपत्वचा' },
      { en: 'Silica coat', hi: 'सिलिका आवरण' },
      { en: 'Suberin layer', hi: 'सुबेरिन परत' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Most water-pollinated species have pollen grains protected from wetting by a mucilaginous covering.',
      hi: 'अधिकांश जल-परागित पादपों में परागकण एक श्लेष्मी आवरण द्वारा भीगने से सुरक्षित रहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Hydrophily', hi: 'अध्याय 1 · जल परागण' },
  },
  {
    id: 27,
    question: {
      en: 'Which tallest flower (about 6 feet in height) offers a safe place to lay eggs as a floral reward to pollinators?',
      hi: 'कौन-सा सबसे ऊँचा पुष्प (लगभग 6 फीट) परागणकों को अंडे देने हेतु सुरक्षित स्थान के रूप में पुष्पीय पारितोषिक देता है?',
    },
    options: [
      { en: 'Amorphophallus', hi: 'एमोर्फोफैलस' },
      { en: 'Rafflesia', hi: 'रैफ्लेसिया' },
      { en: 'Hibiscus', hi: 'गुड़हल' },
      { en: 'Salvia', hi: 'साल्विया' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Amorphophallus (tallest flower, ~6 feet) and the Yucca–moth mutualism provide safe egg-laying sites as floral rewards.',
      hi: 'एमोर्फोफैलस (लगभग 6 फीट ऊँचा पुष्प) परागणकों को अंडे देने के लिए सुरक्षित स्थान प्रदान करता है।',
    },
    topicRef: { en: 'Ch. 1 · Floral Rewards', hi: 'अध्याय 1 · पुष्पीय पारितोषिक' },
  },
  {
    id: 28,
    question: {
      en: 'A classic obligate mutualism for pollination exists between the Yucca plant and a species of:',
      hi: 'युक्का (Yucca) पादप तथा किसकी एक जाति के मध्य परागण हेतु अनिवार्य सहोपकारिता पाई जाती है?',
    },
    options: [
      { en: 'Honeybee', hi: 'मधुमक्खी' },
      { en: 'Moth', hi: 'शलभ (मॉथ)' },
      { en: 'Wasp', hi: 'बर्र (ततैया)' },
      { en: 'Ant', hi: 'चींटी' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The moth deposits eggs in the locule of the Yucca ovary and simultaneously pollinates the flower; neither can complete its life cycle without the other.',
      hi: 'शलभ युक्का के अंडाशय के कोष्ठक में अंडे देता है तथा साथ ही पुष्प का परागण करता है; दोनों एक-दूसरे के बिना जीवन चक्र पूर्ण नहीं कर सकते।',
    },
    topicRef: { en: 'Ch. 1 · Insect Pollination', hi: 'अध्याय 1 · कीट परागण' },
  },
  {
    id: 29,
    question: {
      en: 'In monoecious plants such as castor and maize, unisexual flowers prevent:',
      hi: 'अरंडी और मक्का जैसे उभयलिंगाश्रयी पादपों में एकलिंगी पुष्प किसे रोकते हैं?',
    },
    options: [
      { en: 'Autogamy, but NOT geitonogamy', hi: 'स्वयुग्मन को, परंतु सजातपुष्पी परागण को नहीं' },
      { en: 'Both autogamy and geitonogamy', hi: 'स्वयुग्मन तथा सजातपुष्पी परागण दोनों को' },
      { en: 'Only xenogamy', hi: 'केवल परनिषेचन को' },
      { en: 'Only fertilisation', hi: 'केवल निषेचन को' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Because male and female flowers occur on the same plant in castor and maize, autogamy is prevented, while geitonogamy can still occur.',
      hi: 'अरंडी व मक्का में नर व मादा पुष्प एक ही पौधे पर होते हैं, अतः स्वयुग्मन रुकता है परंतु सजातपुष्पी परागण नहीं।',
    },
    topicRef: { en: 'Ch. 1 · Outbreeding Devices', hi: 'अध्याय 1 · बहिःप्रजनन युक्तियाँ' },
  },
  {
    id: 30,
    question: {
      en: 'Dioecy in papaya prevents:',
      hi: 'पपीता में एकलिंगाश्रयता (डायोसी) किसे रोकती है?',
    },
    options: [
      { en: 'Only autogamy', hi: 'केवल स्वयुग्मन को' },
      { en: 'Both autogamy and geitonogamy', hi: 'स्वयुग्मन तथा सजातपुष्पी परागण दोनों को' },
      { en: 'Only xenogamy', hi: 'केवल परनिषेचन को' },
      { en: 'Seed germination', hi: 'बीज अंकुरण को' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In dioecious plants like papaya, male and female flowers are borne on different plants, preventing both autogamy and geitonogamy.',
      hi: 'पपीता जैसे एकलिंगाश्रयी पादपों में नर और मादा पुष्प भिन्न पादपों पर होते हैं, जिससे स्वयुग्मन एवं सजातपुष्पी परागण दोनों रुक जाते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Outbreeding Devices', hi: 'अध्याय 1 · बहिःप्रजनन युक्तियाँ' },
  },
  {
    id: 31,
    question: {
      en: 'The genetic mechanism that prevents self-pollen from fertilising ovules by inhibiting pollen germination or pollen tube growth in the pistil is:',
      hi: 'वह आनुवंशिक क्रियाविधि जो स्त्रीकेसर में स्व-पराग के अंकुरण या परागनलिका की वृद्धि को रोककर स्व-निषेचन को रोकती है, कहलाती है:',
    },
    options: [
      { en: 'Self-incompatibility', hi: 'स्व-असामंजस्य (सेल्फ-इनकॉम्पैटिबिलिटी)' },
      { en: 'Apomixis', hi: 'असंगजनन' },
      { en: 'Parthenocarpy', hi: 'अनिषेकफलन' },
      { en: 'Polyembryony', hi: 'बहुभ्रूणता' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Self-incompatibility is a genetic outbreeding mechanism preventing self-pollen from fertilising the ovules.',
      hi: 'स्व-असामंजस्य एक आनुवंशिक बहिःप्रजनन युक्ति है जो स्व-पराग को बीजांड निषेचित करने से रोकती है।',
    },
    topicRef: { en: 'Ch. 1 · Outbreeding Devices', hi: 'अध्याय 1 · बहिःप्रजनन युक्तियाँ' },
  },
  {
    id: 32,
    question: {
      en: 'Covering an emasculated flower with a butter-paper bag to prevent contamination of its stigma by unwanted pollen is called:',
      hi: 'विपुंसित पुष्प के वर्तिकाग्र को अवांछित परागकणों के संदूषण से बचाने हेतु बटर-पेपर थैली से ढकना कहलाता है:',
    },
    options: [
      { en: 'Emasculation', hi: 'विपुंसन' },
      { en: 'Bagging', hi: 'बोरावस्त्रण (बैगिंग)' },
      { en: 'Tagging', hi: 'टैगिंग' },
      { en: 'Hybridisation', hi: 'संकरण' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Bagging protects the stigma of emasculated (or unisexual female) flowers from unwanted pollen until controlled pollination is performed.',
      hi: 'बोरावस्त्रण (बैगिंग) द्वारा विपुंसित पुष्प के वर्तिकाग्र को अवांछित परागकणों से सुरक्षित रखा जाता है।',
    },
    topicRef: { en: 'Ch. 1 · Artificial Hybridisation', hi: 'अध्याय 1 · कृत्रिम संकरण' },
  },
  {
    id: 33,
    question: {
      en: 'If the female parent produces unisexual flowers during artificial hybridisation, which step is NOT required?',
      hi: 'यदि कृत्रिम संकरण में मादा जनक एकलिंगी पुष्प उत्पन्न करता है, तो किस चरण की आवश्यकता नहीं होती?',
    },
    options: [
      { en: 'Bagging', hi: 'बोरावस्त्रण (बैगिंग)' },
      { en: 'Emasculation', hi: 'विपुंसन' },
      { en: 'Dusting desired pollen', hi: 'वांछित परागकणों का छिड़काव' },
      { en: 'Re-bagging', hi: 'पुनः बोरावस्त्रण' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Unisexual female flowers lack anthers, so emasculation is not needed; buds are directly bagged before opening.',
      hi: 'एकलिंगी मादा पुष्प में परागकोष नहीं होते, अतः विपुंसन की आवश्यकता नहीं होती; केवल बोरावस्त्रण किया जाता है।',
    },
    topicRef: { en: 'Ch. 1 · Artificial Hybridisation', hi: 'अध्याय 1 · कृत्रिम संकरण' },
  },
  {
    id: 34,
    question: {
      en: 'What is the ploidy of the Primary Endosperm Nucleus (PEN) formed in a typical angiosperm?',
      hi: 'एक प्रारूपिक आवृतबीजी में निर्मित प्राथमिक भ्रूणपोष केंद्रक (PEN) की गुणिता क्या होती है?',
    },
    options: [
      { en: 'Haploid (n)', hi: 'अगुणित (n)' },
      { en: 'Diploid (2n)', hi: 'द्विगुणित (2n)' },
      { en: 'Triploid (3n)', hi: 'त्रिगुणित (3n)' },
      { en: 'Pentaploid (5n)', hi: 'पंचगुणित (5n)' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Fusion of one haploid male gamete (n) with two haploid polar nuclei (n + n) yields a triploid (3n) Primary Endosperm Nucleus.',
      hi: 'एक अगुणित नर युग्मक (n) के दो ध्रुवीय केंद्रकों (n + n) से संलयन से त्रिगुणित (3n) प्राथमिक भ्रूणपोष केंद्रक बनता है।',
    },
    topicRef: { en: 'Ch. 1 · Triple Fusion', hi: 'अध्याय 1 · त्रिसंलयन' },
  },
  {
    id: 35,
    question: {
      en: 'Tender coconut water represents:',
      hi: 'कच्चे नारियल का पानी किसे निरूपित करता है?',
    },
    options: [
      { en: 'Free-nuclear endosperm', hi: 'मुक्त-केंद्रकीय भ्रूणपोष' },
      { en: 'Cellular endosperm', hi: 'कोशिकीय भ्रूणपोष' },
      { en: 'Perisperm', hi: 'परिभ्रूणपोष' },
      { en: 'Liquid mesocarp', hi: 'तरल मध्यफलभित्ति' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Coconut water is free-nuclear endosperm (thousands of nuclei) and the surrounding white kernel is cellular endosperm.',
      hi: 'नारियल का पानी मुक्त-केंद्रकीय भ्रूणपोष है तथा इसके चारों ओर स्थित सफेद गिरी कोशिकीय भ्रूणपोष है।',
    },
    topicRef: { en: 'Ch. 1 · Endosperm', hi: 'अध्याय 1 · भ्रूणपोष' },
  },
  {
    id: 36,
    question: {
      en: 'In which group of plants is the endosperm completely consumed by the developing embryo before seed maturation (non-albuminous seeds)?',
      hi: 'निम्नलिखित में से किस समूह के पादपों में बीज परिपक्वन से पूर्व ही विकासशील भ्रूण द्वारा संपूर्ण भ्रूणपोष का उपभोग कर लिया जाता है?',
    },
    options: [
      { en: 'Pea, groundnut, and beans', hi: 'मटर, मूँगफली तथा सेम' },
      { en: 'Castor and coconut', hi: 'अरंडी तथा नारियल' },
      { en: 'Wheat and maize', hi: 'गेहूँ तथा मक्का' },
      { en: 'Barley and castor', hi: 'जौ तथा अरंडी' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pea, groundnut, and beans are non-albuminous (ex-albuminous) seeds where endosperm is completely consumed during embryo development.',
      hi: 'मटर, मूँगफली तथा सेम गैर-एल्बुमिनस (अभ्रूणपोषी) बीज हैं जिनमें भ्रूणपोष पूर्णतः उपभोग कर लिया जाता है।',
    },
    topicRef: { en: 'Ch. 1 · Endosperm & Seed', hi: 'अध्याय 1 · भ्रूणपोष एवं बीज' },
  },
  {
    id: 37,
    question: {
      en: 'In the grass family (monocots), the single shield-shaped cotyledon situated laterally to the embryonal axis is called:',
      hi: 'घास कुल (एकबीजपत्री) में भ्रूणीय अक्ष के पार्श्व में स्थित एकल ढालनुमा बीजपत्र कहलाता है:',
    },
    options: [
      { en: 'Coleoptile', hi: 'प्रांकुरचोल (कोलियोप्टाइल)' },
      { en: 'Scutellum', hi: 'वरूथिका (स्कूटेलम)' },
      { en: 'Epiblast', hi: 'एपीब्लास्ट' },
      { en: 'Coleorrhiza', hi: 'मूलांकुरचोल (कोलियोराइजा)' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In grass embryos, the single cotyledon is called the scutellum.',
      hi: 'घास कुल में एकल बीजपत्र को वरूथिका (स्कूटेलम) कहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Monocot Embryo', hi: 'अध्याय 1 · एकबीजपत्री भ्रूण' },
  },
  {
    id: 38,
    question: {
      en: 'The hollow foliar structure enclosing the shoot apex and a few leaf primordia in a monocot embryo is:',
      hi: 'एकबीजपत्री भ्रूण में प्ररोह शीर्ष तथा कुछ आदिपर्णकों को ढकने वाली खोखली पर्णीय संरचना कहलाती है:',
    },
    options: [
      { en: 'Coleorrhiza', hi: 'मूलांकुरचोल' },
      { en: 'Coleoptile', hi: 'प्रांकुरचोल' },
      { en: 'Epicotyl', hi: 'बीजपत्रोपरिक' },
      { en: 'Hypocotyl', hi: 'बीजपत्राधार' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Coleoptile encloses the shoot apex (plumule), while coleorrhiza is the undifferentiated sheath enclosing the radicle and root cap.',
      hi: 'प्रांकुरचोल (कोलियोप्टाइल) प्ररोह शीर्ष को ढकता है, जबकि मूलांकुरचोल (कोलियोराइजा) मूलांकुर व मूलगोप को ढकता है।',
    },
    topicRef: { en: 'Ch. 1 · Monocot Embryo', hi: 'अध्याय 1 · एकबीजपत्री भ्रूण' },
  },
  {
    id: 39,
    question: {
      en: 'The residual, persistent nucellus present in seeds of black pepper and beet is known as:',
      hi: 'काली मिर्च तथा चुकंदर के बीजों में उपस्थित अवशिष्ट, स्थायी बीजांडकाय कहलाता है:',
    },
    options: [
      { en: 'Pericarp', hi: 'फलभित्ति' },
      { en: 'Perisperm', hi: 'परिभ्रूणपोष (पेरीस्पर्म)' },
      { en: 'Endosperm', hi: 'भ्रूणपोष' },
      { en: 'Testa', hi: 'बीजचोल' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In black pepper and beet, remnants of nucellus persist in mature seeds and are called perisperm.',
      hi: 'काली मिर्च एवं चुकंदर के बीजों में बीजांडकाय का अवशिष्ट भाग बचा रहता है जिसे परिभ्रूणपोष (पेरीस्पर्म) कहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Seed Structure', hi: 'अध्याय 1 · बीज की संरचना' },
  },
  {
    id: 40,
    question: {
      en: 'During seed maturation, the integuments of the ovule harden into:',
      hi: 'बीज परिपक्वन के समय बीजांड के अध्यावरण कठोर होकर क्या बनाते हैं?',
    },
    options: [
      { en: 'Pericarp', hi: 'फलभित्ति' },
      { en: 'Protective seed coats', hi: 'संरक्षी बीजावरण' },
      { en: 'Endosperm', hi: 'भ्रूणपोष' },
      { en: 'Cotyledons', hi: 'बीजपत्र' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Integuments of ovules harden as tough protective seed coats, while the ovary wall develops into the fruit wall (pericarp).',
      hi: 'बीजांड के अध्यावरण कठोर संरक्षी बीजावरण बनाते हैं, जबकि अंडाशय भित्ति फलभित्ति में विकसित होती है।',
    },
    topicRef: { en: 'Ch. 1 · Seed', hi: 'अध्याय 1 · बीज' },
  },
  {
    id: 41,
    question: {
      en: 'Fruits that develop without fertilisation (such as banana) are called:',
      hi: 'वे फल जो बिना निषेचन के विकसित होते हैं (जैसे केला), कहलाते हैं:',
    },
    options: [
      { en: 'False fruits', hi: 'आभासी फल' },
      { en: 'Parthenocarpic fruits', hi: 'अनिषेकजनित फल (पार्थेनोकार्पिक फल)' },
      { en: 'Aggregate fruits', hi: 'पुंज फल' },
      { en: 'True seeded fruits', hi: 'सत्य बीजयुक्त फल' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Parthenocarpic fruits develop without fertilisation and are seedless; parthenocarpy can also be induced by growth hormones.',
      hi: 'अनिषेकजनित फल बिना निषेचन के बनते हैं तथा बीजरहित होते हैं; इन्हें वृद्धि हॉर्मोन द्वारा भी प्रेरित किया जा सकता है।',
    },
    topicRef: { en: 'Ch. 1 · Parthenocarpy', hi: 'अध्याय 1 · अनिषेकफलन' },
  },
  {
    id: 42,
    question: {
      en: 'The oldest viable seed excavated from the Arctic Tundra that germinated after 10,000 years of dormancy belongs to:',
      hi: 'आर्कटिक टुंड्रा से उत्खनित वह सबसे पुराना जीवनक्षम बीज, जो 10,000 वर्षों की प्रसुप्ति के बाद अंकुरित हुआ, किसका है?',
    },
    options: [
      { en: 'Phoenix dactylifera', hi: 'फीनिक्स डैक्टाइलिफेरा' },
      { en: 'Lupinus arcticus', hi: 'ल्यूपिनस आर्कटिकस' },
      { en: 'Orobanche', hi: 'ओरोबैंकी' },
      { en: 'Striga', hi: 'स्ट्राइगा' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Lupinus arcticus (lupine) seeds excavated from Arctic Tundra germinated after an estimated 10,000 years of dormancy; Phoenix dactylifera (date palm) was viable for 2,000 years.',
      hi: 'आर्कटिक टुंड्रा से प्राप्त ल्यूपिनस आर्कटिकस का बीज 10,000 वर्ष की प्रसुप्ति के बाद अंकुरित हुआ था।',
    },
    topicRef: { en: 'Ch. 1 · Seed Viability', hi: 'अध्याय 1 · बीज जीवनक्षमता' },
  },
  {
    id: 43,
    question: {
      en: 'A 2,000-year-old viable seed of date palm (Phoenix dactylifera) was discovered during archaeological excavation at:',
      hi: 'खजूर (फीनिक्स डैक्टाइलिफेरा) का 2,000 वर्ष पुराना जीवनक्षम बीज पुरातात्विक खुदाई में कहाँ से प्राप्त हुआ था?',
    },
    options: [
      { en: 'King Herod’s palace near the Dead Sea', hi: 'मृत सागर के पास किंग हेरोड के महल से' },
      { en: 'Harappa valley', hi: 'हड़प्पा घाटी से' },
      { en: 'Arctic Tundra', hi: 'आर्कटिक टुंड्रा से' },
      { en: 'Amazon basin', hi: 'अमेज़न बेसिन से' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A 2,000-year-old viable seed of Phoenix dactylifera was excavated at King Herod’s palace near the Dead Sea.',
      hi: '2,000 वर्ष पुराना जीवनक्षम खजूर का बीज मृत सागर के पास किंग हेरोड के महल की खुदाई के दौरान मिला था।',
    },
    topicRef: { en: 'Ch. 1 · Seed Viability', hi: 'अध्याय 1 · बीज जीवनक्षमता' },
  },
  {
    id: 44,
    question: {
      en: 'Production of seeds WITHOUT fertilisation, seen in some species of Asteraceae and grasses, is termed:',
      hi: 'एस्टरेसी तथा घासों की कुछ जातियों में बिना निषेचन के बीज निर्माण की प्रक्रिया कहलाती है:',
    },
    options: [
      { en: 'Parthenocarpy', hi: 'अनिषेकफलन' },
      { en: 'Apomixis', hi: 'असंगजनन (एपोमिक्सिस)' },
      { en: 'Syngamy', hi: 'युग्मक संलयन' },
      { en: 'Xenogamy', hi: 'परनिषेचन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Apomixis is a form of asexual reproduction that mimics sexual reproduction by producing seeds without fertilisation.',
      hi: 'असंगजनन (एपोमिक्सिस) अलैंगिक जनन का एक रूप है जो बिना निषेचन के बीज बनाकर लैंगिक जनन का अनुकरण करता है।',
    },
    topicRef: { en: 'Ch. 1 · Apomixis', hi: 'अध्याय 1 · असंगजनन' },
  },
  {
    id: 45,
    question: {
      en: 'Occurrence of more than one embryo in a single seed (as in Citrus and Mango varieties) is called:',
      hi: 'एक ही बीज में एक से अधिक भ्रूणों की उपस्थिति (जैसे नींबू वंश तथा आम की किस्मों में) कहलाती है:',
    },
    options: [
      { en: 'Polyembryony', hi: 'बहुभ्रूणता (पॉलीएम्ब्रियोनी)' },
      { en: 'Polyspermy', hi: 'बहुशुक्राणुता' },
      { en: 'Apogamy', hi: 'अपयुग्मन' },
      { en: 'Cleistogamy', hi: 'अनुन्मील्यता' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In many Citrus and Mango varieties, nucellar cells surrounding the embryo sac start dividing and protrude into the embryo sac to develop into multiple embryos (polyembryony).',
      hi: 'नींबू वंश तथा आम की अनेक किस्मों में बीजांडकाय की कोशिकाएँ विभाजित होकर भ्रूणकोष में अनेक भ्रूण बनाती हैं, जिसे बहुभ्रूणता कहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Polyembryony', hi: 'अध्याय 1 · बहुभ्रूणता' },
  },
  {
    id: 46,
    question: {
      en: 'In Citrus, the additional embryos formed in polyembryony arise from diploid cells of the:',
      hi: 'नींबू वंश (Citrus) में बहुभ्रूणता के दौरान अतिरिक्त भ्रूण किसकी द्विगुणित कोशिकाओं से विकसित होते हैं?',
    },
    options: [
      { en: 'Nucellus', hi: 'बीजांडकाय (न्यूसेलस)' },
      { en: 'Antipodals', hi: 'प्रतिव्यासांत कोशिकाएँ' },
      { en: 'Pollen tube', hi: 'परागनलिका' },
      { en: 'Tapetum', hi: 'टेपीटम' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Nucellar cells surrounding the embryo sac protrude into it and develop into genetically identical maternal embryos.',
      hi: 'भ्रूणकोष के चारों ओर स्थित बीजांडकाय की कोशिकाएँ विभाजित होकर अतिरिक्त भ्रूण बनाती हैं।',
    },
    topicRef: { en: 'Ch. 1 · Polyembryony', hi: 'अध्याय 1 · बहुभ्रूणता' },
  },
  {
    id: 47,
    question: {
      en: 'Which cell of a mature 2-celled pollen grain is larger, has abundant food reserve, and possesses a large irregularly shaped nucleus?',
      hi: 'परिपक्व 2-कोशिकीय परागकण की कौन-सी कोशिका बड़ी, प्रचुर खाद्य भंडार युक्त तथा विशाल अनियमित आकार के केंद्रक वाली होती है?',
    },
    options: [
      { en: 'Generative cell', hi: 'जनन कोशिका' },
      { en: 'Vegetative cell', hi: 'कायिक कोशिका' },
      { en: 'Synergid cell', hi: 'सहायक कोशिका' },
      { en: 'Antipodal cell', hi: 'प्रतिव्यासांत कोशिका' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The vegetative cell is bigger with abundant food reserve and a large irregular nucleus; the small spindle-shaped generative cell floats in its cytoplasm.',
      hi: 'कायिक कोशिका बड़ी होती है जिसमें प्रचुर खाद्य भंडार व बड़ा अनियमित केंद्रक होता है, जबकि छोटी जनन कोशिका इसके जीवद्रव्य में तैरती है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Grain', hi: 'अध्याय 1 · परागकण' },
  },
  {
    id: 48,
    question: {
      en: 'How many pollen mother cells (PMCs) are required to produce 100 haploid pollen grains?',
      hi: '100 अगुणित परागकणों के निर्माण के लिए कितनी पराग मातृ कोशिकाओं (PMC) की आवश्यकता होगी?',
    },
    options: [
      { en: '25', hi: '25' },
      { en: '50', hi: '50' },
      { en: '100', hi: '100' },
      { en: '400', hi: '400' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Each PMC undergoes one meiotic division to yield 4 microspores (pollen grains); therefore 100 / 4 = 25 PMCs.',
      hi: 'एक पराग मातृ कोशिका के अर्धसूत्री विभाजन से 4 परागकण बनते हैं, अतः 100 परागकणों के लिए 25 PMC आवश्यक हैं।',
    },
    topicRef: { en: 'Ch. 1 · Microsporogenesis', hi: 'अध्याय 1 · लघुबीजाणुजनन' },
  },
  {
    id: 49,
    question: {
      en: 'How many meiotic divisions are required to produce 100 functional embryo sacs in an angiosperm?',
      hi: 'आवृतबीजी पादप में 100 क्रियाशील भ्रूणकोष बनाने के लिए कितने अर्धसूत्री विभाजनों की आवश्यकता होती है?',
    },
    options: [
      { en: '25', hi: '25' },
      { en: '50', hi: '50' },
      { en: '100', hi: '100' },
      { en: '200', hi: '200' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Because 3 of the 4 megaspores degenerate after each meiosis, 1 meiotic division produces only 1 functional megaspore/embryo sac; hence 100 divisions.',
      hi: 'प्रत्येक अर्धसूत्री विभाजन से 4 में से केवल 1 गुरुबीजाणु क्रियाशील रहता है, अतः 100 भ्रूणकोषों हेतु 100 अर्धसूत्री विभाजन आवश्यक हैं।',
    },
    topicRef: { en: 'Ch. 1 · Megasporogenesis', hi: 'अध्याय 1 · गुरुबीजाणुजनन' },
  },
  {
    id: 50,
    question: {
      en: 'The proximal end of the filament of a stamen is attached to the:',
      hi: 'पुंकेसर के पुंतंतु का समीपस्थ छोर किससे जुड़ा होता है?',
    },
    options: [
      { en: 'Thalamus or petal of the flower', hi: 'पुष्पासन अथवा पुष्प के दल से' },
      { en: 'Stigma', hi: 'वर्तिकाग्र से' },
      { en: 'Ovule', hi: 'बीजांड से' },
      { en: 'Connective tissue of ovary', hi: 'अंडाशय के संयोजी ऊतक से' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The proximal end of the filament is attached to the thalamus or the petal of the flower.',
      hi: 'पुंतंतु का समीपस्थ छोर पुष्पासन या पुष्प के दल से जुड़ा रहता है।',
    },
    topicRef: { en: 'Ch. 1 · Stamen', hi: 'अध्याय 1 · पुंकेसर' },
  },
  {
    id: 51,
    question: {
      en: 'The body of the ovule fuses with the funicle in the region called:',
      hi: 'बीजांड का शरीर बीजांडवृंत के साथ किस क्षेत्र में संलयित होता है?',
    },
    options: [
      { en: 'Hilum', hi: 'नाभिका (हाइलम)' },
      { en: 'Micropyle', hi: 'बीजांडद्वार' },
      { en: 'Chalaza', hi: 'निभाग' },
      { en: 'Synergid', hi: 'सहायक कोशिका' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Hilum represents the junction between the ovule and the funicle.',
      hi: 'नाभिका (हाइलम) बीजांड तथा बीजांडवृंत के मध्य संधि बिंदु का प्रतिनिधित्व करती है।',
    },
    topicRef: { en: 'Ch. 1 · Ovule', hi: 'अध्याय 1 · बीजांड' },
  },
  {
    id: 52,
    question: {
      en: 'The small opening left at the tip of the ovule where integuments do not cover the nucellus is:',
      hi: 'बीजांड के शीर्ष पर स्थित वह छोटा छिद्र जहाँ अध्यावरण बीजांडकाय को नहीं ढकते, कहलाता है:',
    },
    options: [
      { en: 'Germ pore', hi: 'जनन छिद्र' },
      { en: 'Micropyle', hi: 'बीजांडद्वार (माइक्रोपाइल)' },
      { en: 'Hilum', hi: 'नाभिका' },
      { en: 'Stomata', hi: 'रंध्र' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Integuments encircle the nucellus except at the tip where a small opening called the micropyle is organised.',
      hi: 'अध्यावरण बीजांडकाय को चारों ओर से घेरे रहते हैं, केवल शीर्ष पर एक छोटा छिद्र रह जाता है जिसे बीजांडद्वार कहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Ovule', hi: 'अध्याय 1 · बीजांड' },
  },
  {
    id: 53,
    question: {
      en: 'In an embryo sac, the egg apparatus at the micropylar end consists of:',
      hi: 'भ्रूणकोष के बीजांडद्वारी छोर पर स्थित अंड समुच्चय में सम्मिलित होते हैं:',
    },
    options: [
      { en: 'Two synergids and one egg cell', hi: 'दो सहायक कोशिकाएँ तथा एक अंड कोशिका' },
      { en: 'Three antipodal cells', hi: 'तीन प्रतिव्यासांत कोशिकाएँ' },
      { en: 'Two polar nuclei and one egg cell', hi: 'दो ध्रुवीय केंद्रक तथा एक अंड कोशिका' },
      { en: 'One synergid and two egg cells', hi: 'एक सहायक कोशिका तथा दो अंड कोशिकाएँ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The egg apparatus consists of two synergids and one egg cell at the micropylar end.',
      hi: 'अंड समुच्चय में दो सहायक कोशिकाएँ तथा एक अंड कोशिका होती हैं।',
    },
    topicRef: { en: 'Ch. 1 · Embryo Sac', hi: 'अध्याय 1 · भ्रूणकोष' },
  },
  {
    id: 54,
    question: {
      en: 'Three cells grouped together at the chalazal end of a mature embryo sac are called:',
      hi: 'परिपक्व भ्रूणकोष के निभागीय छोर पर स्थित तीन कोशिकाओं का समूह कहलाता है:',
    },
    options: [
      { en: 'Synergids', hi: 'सहायक कोशिकाएँ' },
      { en: 'Antipodals', hi: 'प्रतिव्यासांत कोशिकाएँ (एंटीपोडल्स)' },
      { en: 'Polar cells', hi: 'ध्रुवीय कोशिकाएँ' },
      { en: 'Suspensor cells', hi: 'निलंबक कोशिकाएँ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Three cells at the chalazal end of the embryo sac are termed antipodals.',
      hi: 'निभागीय छोर पर स्थित तीन कोशिकाओं को प्रतिव्यासांत कोशिकाएँ कहते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Embryo Sac', hi: 'अध्याय 1 · भ्रूणकोष' },
  },
  {
    id: 55,
    question: {
      en: 'Wind pollination (anemophily) is quite common in:',
      hi: 'वायु परागण सामान्यतः किसमें पाया जाता है?',
    },
    options: [
      { en: 'Grasses', hi: 'घासों में' },
      { en: 'Orchids', hi: 'आर्किड में' },
      { en: 'Yucca', hi: 'युक्का में' },
      { en: 'Zostera', hi: 'जोस्टेरा में' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Wind pollination is very common in grasses, which possess light, non-sticky pollen grains, well-exposed stamens, and large feathery stigmas.',
      hi: 'घासों में वायु परागण अत्यंत सामान्य है; इनके परागकण हल्के व चिपचिपाहट-रहित तथा वर्तिकाग्र पिच्छकी होते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Wind Pollination', hi: 'अध्याय 1 · वायु परागण' },
  },
  {
    id: 56,
    question: {
      en: 'Among animals, which group serves as the dominant biotic pollinating agent?',
      hi: 'जंतुओं में कौन-सा समूह प्रमुख जैविक परागण अभिकर्मक के रूप में कार्य करता है?',
    },
    options: [
      { en: 'Insects, particularly bees', hi: 'कीट, विशेष रूप से मधुमक्खियाँ' },
      { en: 'Birds', hi: 'पक्षी' },
      { en: 'Bats', hi: 'चमगादड़' },
      { en: 'Reptiles', hi: 'सरीसृप' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Among animals, insects — particularly bees — are the dominant biotic pollinating agents.',
      hi: 'जंतुओं में कीट, विशेष रूप से मधुमक्खियाँ, प्रधान जैविक परागण अभिकर्मक हैं।',
    },
    topicRef: { en: 'Ch. 1 · Biotic Pollination', hi: 'अध्याय 1 · जैविक परागण' },
  },
  {
    id: 57,
    question: {
      en: 'Flowers pollinated by flies and beetles generally secrete:',
      hi: 'मक्खियों तथा भृंगों (बीटल्स) द्वारा परागित पुष्प सामान्यतः क्या स्रावित करते हैं?',
    },
    options: [
      { en: 'Foul odours', hi: 'दुर्गंध' },
      { en: 'Sweet jasmine fragrance', hi: 'मधुर सुगंध' },
      { en: 'Resin only', hi: 'केवल रेजिन' },
      { en: 'Latex', hi: 'लैटेक्स' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Flowers pollinated by flies and beetles secrete foul odours to attract these insects.',
      hi: 'मक्खियों व भृंगों द्वारा परागित पुष्प इन कीटों को आकर्षित करने के लिए दुर्गंध स्रावित करते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Insect Pollination', hi: 'अध्याय 1 · कीट परागण' },
  },
  {
    id: 58,
    question: {
      en: 'Which insects consume pollen or nectar without bringing about pollination?',
      hi: 'वे कीट जो परागण किए बिना परागकण या मकरंद का उपभोग कर लेते हैं, कहलाते हैं:',
    },
    options: [
      { en: 'Pollen/nectar robbers', hi: 'पराग/मकरंद लुटेरे (रॉबर्स)' },
      { en: 'Mutualistic pollinators', hi: 'सहोपकारी परागणक' },
      { en: 'Biocontrol agents', hi: 'जैवनियंत्रण कारक' },
      { en: 'Detritivores', hi: 'अपरदाहारी' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Many floral visitors consume pollen or nectar without effecting pollination and are called pollen/nectar robbers.',
      hi: 'अनेक कीट बिना परागण किए पराग या मकरंद खा लेते हैं; इन्हें पराग/मकरंद लुटेरे कहा जाता है।',
    },
    topicRef: { en: 'Ch. 1 · Floral Visitors', hi: 'अध्याय 1 · पुष्प आगंतुक' },
  },
  {
    id: 59,
    question: {
      en: 'Which chemical components mediate the dynamic dialogue between pollen and pistil during pollen-pistil interaction?',
      hi: 'पराग-स्त्रीकेसर संकर्षण के दौरान पराग तथा स्त्रीकेसर के मध्य सतत संवाद किसके द्वारा मध्यस्थ होता है?',
    },
    options: [
      { en: 'Chemical components of the pollen interacting with those of the pistil', hi: 'पराग तथा स्त्रीकेसर के रासायनिक घटकों के मध्य पारस्परिक क्रिया द्वारा' },
      { en: 'Atmospheric oxygen concentration only', hi: 'केवल वायुमंडलीय ऑक्सीजन सांद्रता द्वारा' },
      { en: 'Gravitational pull only', hi: 'केवल गुरुत्वाकर्षण द्वारा' },
      { en: 'Wind speed', hi: 'वायु गति द्वारा' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The pistil recognises right (compatible) vs wrong (incompatible) pollen via continuous chemical dialogue between pollen and pistil components.',
      hi: 'स्त्रीकेसर परागकण तथा स्त्रीकेसर के रासायनिक घटकों के मध्य संवाद द्वारा सुयोग्य व अयोग्य पराग की पहचान करता है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen-Pistil Interaction', hi: 'अध्याय 1 · पराग-स्त्रीकेसर संकर्षण' },
  },
  {
    id: 60,
    question: {
      en: 'In a typical dicot embryo, the portion of the embryonal axis above the level of cotyledons that terminates in the plumule is:',
      hi: 'एक प्रारूपिक द्विबीजपत्री भ्रूण में बीजपत्रों के स्तर से ऊपर भ्रूणीय अक्ष का वह भाग जो प्रांकुर पर समाप्त होता है, कहलाता है:',
    },
    options: [
      { en: 'Hypocotyl', hi: 'बीजपत्राधार (हाइपोकॉटिल)' },
      { en: 'Epicotyl', hi: 'बीजपत्रोपरिक (एपीकॉटिल)' },
      { en: 'Radicle', hi: 'मूलांकुर' },
      { en: 'Root cap', hi: 'मूलगोप' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Epicotyl lies above the cotyledons and terminates with the plumule (stem tip); hypocotyl lies below and terminates at the radicle (root tip).',
      hi: 'बीजपत्रोपरिक (एपीकॉटिल) बीजपत्रों के स्तर से ऊपर होता है और प्रांकुर पर समाप्त होता है।',
    },
    topicRef: { en: 'Ch. 1 · Dicot Embryo', hi: 'अध्याय 1 · द्विबीजपत्री भ्रूण' },
  },
  {
    id: 61,
    question: {
      en: 'Why does endosperm development precede embryo development in angiosperms?',
      hi: 'आवृतबीजी पादपों में भ्रूणपोष का विकास भ्रूण के विकास से पूर्व क्यों होता है?',
    },
    options: [
      { en: 'To ensure assured nutrition for the developing embryo', hi: 'विकासशील भ्रूण को सुनिश्चित पोषण प्रदान करने हेतु' },
      { en: 'To inhibit seed coat formation', hi: 'बीजावरण निर्माण को रोकने हेतु' },
      { en: 'To destroy antipodals', hi: 'प्रतिव्यासांत कोशिकाओं को नष्ट करने हेतु' },
      { en: 'To prevent water entry', hi: 'जल प्रवेश को रोकने हेतु' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Endosperm tissues are filled with reserve food materials; developing first guarantees nutrition to the growing embryo.',
      hi: 'भ्रूणपोष ऊतक संरक्षित खाद्य पदार्थों से भरे होते हैं, अतः पहले विकसित होकर यह विकासशील भ्रूण को पोषण सुनिश्चित करता है।',
    },
    topicRef: { en: 'Ch. 1 · Endosperm', hi: 'अध्याय 1 · भ्रूणपोष' },
  },
  {
    id: 62,
    question: {
      en: 'During seed maturation, moisture content of the seed reduces to approximately:',
      hi: 'बीज के परिपक्व होने पर बीज में जल की मात्रा घटकर लगभग कितनी रह जाती है?',
    },
    options: [
      { en: '10–15 per cent by mass', hi: 'द्रव्यमान का 10–15 प्रतिशत' },
      { en: '60–70 per cent by mass', hi: 'द्रव्यमान का 60–70 प्रतिशत' },
      { en: '85–90 per cent by mass', hi: 'द्रव्यमान का 85–90 प्रतिशत' },
      { en: '0 per cent completely', hi: 'पूर्णतः 0 प्रतिशत' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'As the seed matures, its water content drops to 10–15% by mass, metabolic activity slows down, and the embryo may enter dormancy.',
      hi: 'बीज परिपक्व होने पर जल की मात्रा घटकर 10–15% रह जाती है और भ्रूण प्रसुप्ति अवस्था में प्रवेश कर सकता है।',
    },
    topicRef: { en: 'Ch. 1 · Seed Dormancy', hi: 'अध्याय 1 · बीज प्रसुप्ति' },
  },
  {
    id: 63,
    question: {
      en: 'Which pore remains in the seed coat to facilitate entry of oxygen and water into the seed during germination?',
      hi: 'बीजावरण में कौन-सा छिद्र बचा रहता है जो अंकुरण के समय बीज में ऑक्सीजन एवं जल के प्रवेश को सुगम बनाता है?',
    },
    options: [
      { en: 'Micropyle', hi: 'बीजांडद्वार (माइक्रोपाइल)' },
      { en: 'Germ pore', hi: 'जनन छिद्र' },
      { en: 'Lenticel', hi: 'वातरंध्र' },
      { en: 'Hydathode', hi: 'जलंध्र' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The micropyle persists as a small pore in the seed coat, facilitating entry of oxygen and water during germination.',
      hi: 'बीजांडद्वार बीजावरण में छोटे छिद्र के रूप में रह जाता है जो अंकुरण के समय जल व ऑक्सीजन के प्रवेश में सहायक होता है।',
    },
    topicRef: { en: 'Ch. 1 · Seed Structure', hi: 'अध्याय 1 · बीज संरचना' },
  },
  {
    id: 64,
    question: {
      en: 'Which of the following is an example of a parasitic plant whose fruit contains thousands of tiny seeds?',
      hi: 'निम्नलिखित में से किस परजीवी पादप के फल में हजारों सूक्ष्म बीज होते हैं?',
    },
    options: [
      { en: 'Orobanche and Striga', hi: 'ओरोबैंकी तथा स्ट्राइगा' },
      { en: 'Mango and Pea', hi: 'आम तथा मटर' },
      { en: 'Wheat and Rice', hi: 'गेहूँ तथा धान' },
      { en: 'Castor and Groundnut', hi: 'अरंडी तथा मूँगफली' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Orchid fruits and parasitic species such as Orobanche and Striga produce thousands of tiny seeds per fruit.',
      hi: 'आर्किड तथा ओरोबैंकी व स्ट्राइगा जैसी परजीवी जातियों के प्रत्येक फल में हजारों लघु बीज होते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Seed Production', hi: 'अध्याय 1 · बीज उत्पादन' },
  },
  {
    id: 65,
    question: {
      en: 'Why is converting hybrid crop varieties into apomictic varieties highly advantageous for farmers?',
      hi: 'संकर फसल किस्मों को असंगजननिक (एपोमिक्टिक) बनाने से किसानों को क्या प्रमुख लाभ होता है?',
    },
    options: [
      { en: 'No segregation of hybrid characters in progeny; farmers can reuse seeds year after year', hi: 'संतति में संकर लक्षणों का पृथक्करण नहीं होता; किसान वर्ष-दर-वर्ष उन्हीं बीजों का उपयोग कर सकते हैं' },
      { en: 'Plants grow without sunlight or water', hi: 'पौधे बिना सूर्यप्रकाश या जल के उग सकते हैं' },
      { en: 'Seeds become completely sterile', hi: 'बीज पूर्णतः बंध्य हो जाते हैं' },
      { en: 'Pollen becomes resistant to insects', hi: 'परागकण कीट-प्रतिरोधी हो जाते हैं' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'If hybrids are made into apomicts, there is no segregation of characters in the hybrid progeny, so farmers do not need to buy costly hybrid seeds every year.',
      hi: 'संकरों को असंगजननिक बनाने पर संतति में लक्षणों का विसंयोजन नहीं होता, जिससे किसानों को प्रतिवर्ष महँगे संकर बीज नहीं खरीदने पड़ते।',
    },
    topicRef: { en: 'Ch. 1 · Apomixis in Agriculture', hi: 'अध्याय 1 · कृषि में असंगजनन' },
  },
  {
    id: 66,
    question: {
      en: 'Which hormone can be applied to induce parthenocarpy (seedless fruit development)?',
      hi: 'अनिषेकफलन (बीजरहित फल विकास) को प्रेरित करने के लिए किसका अनुप्रयोग किया जा सकता है?',
    },
    options: [
      { en: 'Growth hormones (Auxins / Gibberellins)', hi: 'वृद्धि हॉर्मोन (ऑक्सिन / जिबरेलिन)' },
      { en: 'Insulin', hi: 'इंसुलिन' },
      { en: 'Thyroxine', hi: 'थायरॉक्सिन' },
      { en: 'Adrenaline', hi: 'एड्रिनेलिन' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Parthenocarpy can be induced through the application of plant growth hormones, yielding seedless fruits.',
      hi: 'पादप वृद्धि हॉर्मोनों के अनुप्रयोग से अनिषेकफलन प्रेरित कर बीजरहित फल प्राप्त किए जा सकते हैं।',
    },
    topicRef: { en: 'Ch. 1 · Parthenocarpy', hi: 'अध्याय 1 · अनिषेकफलन' },
  },
  {
    id: 67,
    question: {
      en: 'Which of the following is an albuminous (endospermic) seed?',
      hi: 'निम्नलिखित में से कौन-सा एक एल्बुमिनस (भ्रूणपोषी) बीज है?',
    },
    options: [
      { en: 'Castor', hi: 'अरंडी' },
      { en: 'Pea', hi: 'मटर' },
      { en: 'Groundnut', hi: 'मूँगफली' },
      { en: 'Bean', hi: 'सेम' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Wheat, maize, barley, castor, and coconut retain part of endosperm and are albuminous seeds.',
      hi: 'गेहूँ, मक्का, जौ, अरंडी एवं नारियल में भ्रूणपोष का कुछ भाग शेष रहता है, अतः ये एल्बुमिनस (भ्रूणपोषी) बीज हैं।',
    },
    topicRef: { en: 'Ch. 1 · Seed Types', hi: 'अध्याय 1 · बीज के प्रकार' },
  },
  {
    id: 68,
    question: {
      en: 'In a typical angiosperm, if a leaf cell has 24 chromosomes, what will be the chromosome number in the endosperm and egg cell respectively?',
      hi: 'यदि किसी आवृतबीजी पादप की पत्ती की कोशिका में 24 गुणसूत्र हैं, तो इसके भ्रूणपोष तथा अंड कोशिका में क्रमशः कितने गुणसूत्र होंगे?',
    },
    options: [
      { en: '36 and 12', hi: '36 तथा 12' },
      { en: '24 and 12', hi: '24 तथा 12' },
      { en: '12 and 36', hi: '12 तथा 36' },
      { en: '48 and 24', hi: '48 तथा 24' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Leaf cell is diploid (2n = 24), so n = 12 (egg cell) and endosperm is triploid (3n = 36).',
      hi: 'पत्ती की कोशिका द्विगुणित (2n = 24) है, अतः अगुणित अंड कोशिका (n) = 12 तथा त्रिगुणित भ्रूणपोष (3n) = 36 गुणसूत्र होंगे।',
    },
    topicRef: { en: 'Ch. 1 · Ploidy Calculation', hi: 'अध्याय 1 · गुणिता गणना' },
  },
  {
    id: 69,
    question: {
      en: 'In which structure do the pollen grains germinate on the stigma after compatible pollination?',
      hi: 'सुयोग्य परागण के पश्चात् वर्तिकाग्र पर परागकण अंकुरित होकर किस संरचना का निर्माण करते हैं?',
    },
    options: [
      { en: 'Pollen tube emerging through a germ pore', hi: 'जनन छिद्र से निकलती परागनलिका का' },
      { en: 'Sporangium', hi: 'बीजाणुधानी का' },
      { en: 'Funicle', hi: 'बीजांडवृंत का' },
      { en: 'Pericarp', hi: 'फलभित्ति का' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Upon compatible pollination, the pollen grain germinates on the stigma to produce a pollen tube through one of the germ pores.',
      hi: 'सुयोग्य परागण के बाद परागकण वर्तिकाग्र पर अंकुरित होकर जनन छिद्र से परागनलिका उत्पन्न करता है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Germination', hi: 'अध्याय 1 · पराग अंकुरण' },
  },
  {
    id: 70,
    question: {
      en: 'The scientific study of pollen grains (and their preservation as fossils due to sporopollenin) shows that pollen tablets are used as:',
      hi: 'परागकणों की पोषक समृद्धि के कारण पराग गोलियों (पॉलन टैबलेट्स) का उपयोग किस रूप में किया जाता है?',
    },
    options: [
      { en: 'Food supplements for athletes and race horses', hi: 'खिलाड़ियों व धावक घोड़ों के लिए आहार संपूरक के रूप में' },
      { en: 'Antibiotics against viral fevers', hi: 'विषाणु ज्वर हेतु प्रतिजैविक के रूप में' },
      { en: 'Synthetic fertilisers', hi: 'कृत्रिम उर्वरक के रूप में' },
      { en: 'Herbicides', hi: 'शाकनाशी के रूप में' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pollen grains are rich in nutrients; pollen tablets and syrups are widely consumed in western countries as food supplements claimed to increase athletic performance.',
      hi: 'परागकण पोषण से भरपूर होते हैं; पश्चिमी देशों में इनका उपयोग खिलाड़ियों व धावक घोड़ों की कार्यक्षमता बढ़ाने हेतु आहार संपूरक के रूप में किया जाता है।',
    },
    topicRef: { en: 'Ch. 1 · Pollen Products', hi: 'अध्याय 1 · पराग उत्पाद' },
  },
];

const CHAPTER_1_SHORT: ShortQuestion[] = [
  {
    id: 1,
    question: {
      en: 'Enumerate the four wall layers of a microsporangium and mention the specific role of the tapetum.',
      hi: 'लघुबीजाणुधानी की चारों भित्ति परतों के नाम लिखिए तथा टेपीटम की विशिष्ट भूमिका स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Four wall layers (outer to inner): Epidermis, Endothecium, Middle layers, and Tapetum.',
        hi: 'चार भित्ति परतें (बाहर से भीतर) : बाह्यत्वचा, अंतस्थीसियम, मध्य परतें तथा टेपीटम।',
      },
      {
        en: 'Role of Tapetum: Innermost nutritive layer with dense cytoplasm and multinucleate cells; it nourishes the developing pollen grains.',
        hi: 'टेपीटम की भूमिका : सबसे भीतरी पोषक परत जिसमें सघन जीवद्रव्य व बहुकेंद्रकीय कोशिकाएँ होती हैं; यह विकासशील परागकणों को पोषण देती है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Microsporangium', hi: 'अध्याय 1 · लघुबीजाणुधानी' },
  },
  {
    id: 2,
    question: {
      en: 'Why are pollen grains well-preserved as fossils? Name the two wall layers of a pollen grain.',
      hi: 'परागकण जीवाश्मों के रूप में भली-भाँति क्यों संरक्षित रहते हैं? परागकण की दो भित्ति परतों के नाम लिखिए।',
    },
    markingPoints: [
      {
        en: 'Pollen grains are preserved as fossils because their hard outer exine is made of sporopollenin — the most resistant organic material known, unaffected by high temperature, strong acids, alkalis, or enzymes.',
        hi: 'परागकण का कठोर बाह्यचोल स्पोरोपोलेनिन का बना होता है जो सर्वाधिक प्रतिरोधी कार्बनिक पदार्थ है तथा उच्च ताप, अम्ल, क्षार व एंजाइम से निम्नीकृत नहीं होता; अतः परागकण जीवाश्म रूप में सुरक्षित रहते हैं।',
      },
      {
        en: 'Two wall layers: Outer Exine (sporopollenin) and inner Intine (cellulose and pectin).',
        hi: 'दो भित्ति परतें : बाहरी बाह्यचोल (स्पोरोपोलेनिन) तथा भीतरी अंतःचोल (सेलुलोस व पेक्टिन)।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Pollen Grain', hi: 'अध्याय 1 · परागकण' },
  },
  {
    id: 3,
    question: {
      en: 'Differentiate between the Vegetative cell and the Generative cell of a mature pollen grain.',
      hi: 'परिपक्व परागकण की कायिक कोशिका तथा जनन कोशिका के मध्य अंतर स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Vegetative cell: Larger in size, contains abundant reserve food material and a large irregularly shaped nucleus; forms the pollen tube.',
        hi: 'कायिक कोशिका : आकार में बड़ी, प्रचुर खाद्य भंडार तथा विशाल अनियमित आकार के केंद्रक युक्त; परागनलिका बनाती है।',
      },
      {
        en: 'Generative cell: Small, spindle-shaped with dense cytoplasm and a nucleus, floating in the cytoplasm of the vegetative cell; divides mitotically to form two male gametes.',
        hi: 'जनन कोशिका : छोटी, तर्कुरूपी, सघन जीवद्रव्य युक्त जो कायिक कोशिका के जीवद्रव्य में तैरती है; समसूत्री विभाजन से दो नर युग्मक बनाती है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Pollen Grain', hi: 'अध्याय 1 · परागकण' },
  },
  {
    id: 4,
    question: {
      en: 'What is meant by monosporic development of a female gametophyte?',
      hi: 'मादा युग्मकोद्भिद के एकबीजाणुज (मोनोस्पोरिक) विकास से आप क्या समझते हैं?',
    },
    markingPoints: [
      {
        en: 'Following meiosis of the diploid megaspore mother cell (MMC), four haploid megaspores are produced in a linear tetrad; three degenerate and only one remains functional.',
        hi: 'द्विगुणित गुरुबीजाणु मातृ कोशिका के अर्धसूत्री विभाजन से चार अगुणित गुरुबीजाणु बनते हैं, जिनमें से तीन अपह्रासित हो जाते हैं और केवल एक क्रियाशील रहता है।',
      },
      {
        en: 'The method of embryo sac (female gametophyte) formation from this single functional megaspore is termed monosporic development.',
        hi: 'केवल एक क्रियाशील गुरुबीजाणु से भ्रूणकोष (मादा युग्मकोद्भिद) के निर्माण की विधि को एकबीजाणुज विकास कहते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Female Gametophyte', hi: 'अध्याय 1 · मादा युग्मकोद्भिद' },
  },
  {
    id: 5,
    question: {
      en: 'State the exact location and function of the filiform apparatus in an angiosperm embryo sac.',
      hi: 'आवृतबीजी भ्रूणकोष में तंतुरूप समुच्चय (फिलीफॉर्म एपरेटस) की सटीक स्थिति तथा कार्य लिखिए।',
    },
    markingPoints: [
      {
        en: 'Location: Special cellular thickenings present at the micropylar tip of the two synergid cells in the egg apparatus.',
        hi: 'स्थिति : अंड समुच्चय की दोनों सहायक कोशिकाओं के बीजांडद्वारी छोर पर स्थित विशेष कोशिकीय स्थूलन।',
      },
      {
        en: 'Function: Chemotropically guides the entry of the pollen tube into the synergid during fertilisation.',
        hi: 'कार्य : निषेचन के समय परागनलिका को सहायक कोशिका में प्रवेश हेतु मार्गदर्शन प्रदान करना।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Embryo Sac', hi: 'अध्याय 1 · भ्रूणकोष' },
  },
  {
    id: 6,
    question: {
      en: 'Distinguish between Chasmogamous and Cleistogamous flowers with two examples of plants bearing both.',
      hi: 'उन्मील परागणी तथा अनुन्मील्य परागणी पुष्पों में अंतर स्पष्ट कीजिए तथा दोनों धारण करने वाले दो पादपों के नाम लिखिए।',
    },
    markingPoints: [
      {
        en: 'Chasmogamous flowers open at maturity with exposed anthers and stigma (allowing cross- or self-pollination), whereas cleistogamous flowers do not open at all and are invariably autogamous.',
        hi: 'उन्मील परागणी पुष्प परिपक्वता पर खिलते हैं (अनावृत परागकोष व वर्तिकाग्र), जबकि अनुन्मील्य परागणी पुष्प कभी नहीं खिलते और सदैव स्वयुग्मनी होते हैं।',
      },
      {
        en: 'Examples of plants bearing both: Viola (common pansy), Oxalis, and Commelina (any two).',
        hi: 'दोनों प्रकार के पुष्प वाले पादप : वायोला, ऑक्सैलिस तथा कॉमेलिना (कोई दो)।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Autogamy', hi: 'अध्याय 1 · स्वयुग्मन' },
  },
  {
    id: 7,
    question: {
      en: 'Enumerate four characteristic floral adaptations seen in wind-pollinated (anemophilous) flowers.',
      hi: 'वायु-परागित पुष्पों में पाए जाने वाले किन्हीं चार प्रमुख पुष्पीय अनुकूलनों का उल्लेख कीजिए।',
    },
    markingPoints: [
      {
        en: 'Pollen & Stamens: Pollen grains are light and non-sticky; stamens are well-exposed for easy dispersal by wind currents.',
        hi: 'परागकण व पुंकेसर : परागकण हल्के व चिपचिपाहट-रहित होते हैं तथा पुंकेसर भली-भाँति अनावृत रहते हैं।',
      },
      {
        en: 'Stigma & Ovary: Large, often feathery stigma to trap airborne pollen; single ovule in each ovary and numerous flowers packed into an inflorescence (e.g., corn cob).',
        hi: 'वर्तिकाग्र व अंडाशय : बड़ा पिच्छकी वर्तिकाग्र, प्रत्येक अंडाशय में एकल बीजांड तथा पुष्पक्रम में अनेक पुष्प (जैसे मक्का)।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Wind Pollination', hi: 'अध्याय 1 · वायु परागण' },
  },
  {
    id: 8,
    question: {
      en: 'How does pollination occur in Vallisneria? Contrast it briefly with Zostera.',
      hi: 'वैलिसनेरिया में परागण किस प्रकार होता है? जोस्टेरा से इसकी संक्षिप्त तुलना कीजिए।',
    },
    markingPoints: [
      {
        en: 'Vallisneria: Female flower reaches the water surface via a long stalk; male flowers/pollen grains float on the water surface and reach the stigma passively via water currents.',
        hi: 'वैलिसनेरिया : मादा पुष्प लंबे वृंत से जल की सतह पर आता है और परागकण जल की सतह पर तैरते हुए वर्तिकाग्र तक पहुँचते हैं।',
      },
      {
        en: 'Zostera (Sea-grass): Female flowers remain submerged under water; long ribbon-like pollen grains are released inside water and carried passively beneath the surface.',
        hi: 'जोस्टेरा : मादा पुष्प जल में डूबे रहते हैं तथा लंबे फीतेनुमा परागकण जल के भीतर ही मुक्त होकर परागण करते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Water Pollination', hi: 'अध्याय 1 · जल परागण' },
  },
  {
    id: 9,
    question: {
      en: 'What are outbreeding devices? Mention any two devices developed by flowering plants to discourage self-pollination.',
      hi: 'बहिःप्रजनन युक्तियाँ क्या हैं? स्व-परागण को हतोत्साहित करने हेतु पुष्पी पादपों द्वारा विकसित किन्हीं दो युक्तियों का उल्लेख कीजिए।',
    },
    markingPoints: [
      {
        en: 'Outbreeding devices are structural, temporal, or genetic adaptations evolved by flowering plants to prevent continuous self-pollination (which causes inbreeding depression) and promote cross-pollination.',
        hi: 'बहिःप्रजनन युक्तियाँ वे अनुकूलन हैं जो निरंतर स्व-परागण (अंतःप्रजनन अवनमन) को रोककर पर-परागण को प्रोत्साहित करते हैं।',
      },
      {
        en: 'Two devices (any two): (i) Non-synchronised pollen release and stigma receptivity, (ii) Different positions of anther and stigma, (iii) Self-incompatibility (genetic), (iv) Production of unisexual flowers (dioecy in papaya).',
        hi: 'दो युक्तियाँ (कोई दो) : (i) पराग मोचन व वर्तिकाग्र ग्राह्यता का समकालिक न होना, (ii) परागकोष व वर्तिकाग्र की भिन्न स्थिति, (iii) स्व-असामंजस्य, (iv) एकलिंगी पुष्प (जैसे पपीता)।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Outbreeding Devices', hi: 'अध्याय 1 · बहिःप्रजनन युक्तियाँ' },
  },
  {
    id: 10,
    question: {
      en: 'Explain the mutualistic relationship between the Yucca plant and its pollinating moth.',
      hi: 'युक्का (Yucca) पादप तथा उसके परागणक शलभ (मॉथ) के मध्य सहोपकारी संबंध को स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'The moth deposits its eggs in the locule of the ovary of the Yucca flower and simultaneously pollinates the flower with pollen.',
        hi: 'शलभ युक्का पुष्प के अंडाशय के कोष्ठक में अपने अंडे देता है तथा इसी प्रक्रिया में पुष्प का परागण कर देता है।',
      },
      {
        en: 'As the seeds begin to develop, the moth larvae emerge from the eggs and feed on some of the developing seeds; neither species can complete its life cycle without the other.',
        hi: 'बीजों के विकास प्रारंभ होने पर शलभ के लार्वा अंडों से बाहर आकर कुछ बीजों से पोषण लेते हैं; दोनों जातियाँ एक-दूसरे के बिना अपना जीवन चक्र पूर्ण नहीं कर सकतीं।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Insect Pollination', hi: 'अध्याय 1 · कीट परागण' },
  },
  {
    id: 11,
    question: {
      en: 'What is Triple Fusion? Where and how does it take place? Name the nuclei involved.',
      hi: 'त्रिसंलयन (ट्रिपल फ्यूजन) क्या है? यह कहाँ और कैसे संपन्न होता है? इसमें सम्मिलित केंद्रकों के नाम लिखिए।',
    },
    markingPoints: [
      {
        en: 'Triple fusion is the fusion of one haploid male gamete (n) with two haploid polar nuclei (n + n) inside the central cell of the embryo sac.',
        hi: 'त्रिसंलयन भ्रूणकोष की केंद्रीय कोशिका के भीतर एक अगुणित नर युग्मक का दो अगुणित ध्रुवीय केंद्रकों के साथ संलयन है।',
      },
      {
        en: 'Product & Nuclei involved: Three haploid nuclei (1 male gamete nucleus + 2 polar nuclei) fuse to form the triploid Primary Endosperm Nucleus (PEN, 3n).',
        hi: 'सम्मिलित केंद्रक व उत्पाद : तीन अगुणित केंद्रक (1 नर युग्मक केंद्रक + 2 ध्रुवीय केंद्रक) संलयित होकर त्रिगुणित प्राथमिक भ्रूणपोष केंद्रक (PEN, 3n) बनाते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Triple Fusion', hi: 'अध्याय 1 · त्रिसंलयन' },
  },
  {
    id: 12,
    question: {
      en: 'Differentiate between Albuminous (Endospermic) and Non-albuminous seeds with two examples each.',
      hi: 'एल्बुमिनस (भ्रूणपोषी) तथा गैर-एल्बुमिनस (अभ्रूणपोषी) बीजों में दो-दो उदाहरण सहित अंतर लिखिए।',
    },
    markingPoints: [
      {
        en: 'Non-albuminous seeds: Have no residual endosperm as it is completely consumed during embryo development. Examples: Pea, groundnut, beans.',
        hi: 'गैर-एल्बुमिनस बीज : इनमें कोई अवशिष्ट भ्रूणपोष नहीं बचता क्योंकि यह भ्रूण विकास में पूर्णतः उपभोग कर लिया जाता है। उदाहरण : मटर, मूँगफली, सेम।',
      },
      {
        en: 'Albuminous seeds: Retain a part of endosperm as it is not completely used up during embryo development. Examples: Wheat, maize, barley, castor, coconut.',
        hi: 'एल्बुमिनस बीज : इनमें भ्रूणपोष का कुछ भाग शेष रहता है। उदाहरण : गेहूँ, मक्का, जौ, अरंडी, नारियल।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Seed', hi: 'अध्याय 1 · बीज' },
  },
  {
    id: 13,
    question: {
      en: 'Distinguish between Perisperm and Pericarp with suitable examples.',
      hi: 'परिभ्रूणपोष (पेरीस्पर्म) तथा फलभित्ति (पेरीकार्प) के मध्य उदाहरण सहित अंतर लिखिए।',
    },
    markingPoints: [
      {
        en: 'Perisperm: Residual, persistent nucellus present in certain mature seeds (diploid, part of seed). Examples: Black pepper and beet.',
        hi: 'परिभ्रूणपोष : कुछ परिपक्व बीजों में उपस्थित अवशिष्ट, स्थायी बीजांडकाय। उदाहरण : काली मिर्च तथा चुकंदर।',
      },
      {
        en: 'Pericarp: The protective fruit wall developed from the wall of the ovary after fertilisation; may be fleshy (guava, orange, mango) or dry (groundnut, mustard).',
        hi: 'फलभित्ति : निषेचन के पश्चात् अंडाशय की भित्ति से विकसित फल की भित्ति; यह गूदेदार (अमरूद, आम) या शुष्क (मूँगफली, सरसों) हो सकती है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Seed & Fruit', hi: 'अध्याय 1 · बीज एवं फल' },
  },
  {
    id: 14,
    question: {
      en: 'Differentiate between Coleoptile and Coleorrhiza in a monocot embryo.',
      hi: 'एकबीजपत्री भ्रूण में प्रांकुरचोल (कोलियोप्टाइल) तथा मूलांकुरचोल (कोलियोराइजा) के बीच अंतर लिखिए।',
    },
    markingPoints: [
      {
        en: 'Coleoptile: A hollow foliar sheath located above the attachment of the scutellum that encloses the shoot apex (plumule) and a few leaf primordia.',
        hi: 'प्रांकुरचोल : वरूथिका के जुड़ाव से ऊपर स्थित खोखली पर्णीय संरचना जो प्ररोह शीर्ष (प्रांकुर) तथा कुछ आदिपर्णकों को ढकती है।',
      },
      {
        en: 'Coleorrhiza: An undifferentiated sheath located at the lower end of the embryonal axis enclosing the radicle and root cap.',
        hi: 'मूलांकुरचोल : भ्रूणीय अक्ष के निचले सिरे पर स्थित अविभेदित आवरण जो मूलांकुर एवं मूलगोप को ढकता है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Monocot Embryo', hi: 'अध्याय 1 · एकबीजपत्री भ्रूण' },
  },
  {
    id: 15,
    question: {
      en: 'Give reasons why apple is called a false fruit. Which floral part forms the edible portion of apple?',
      hi: 'कारण बताइए कि सेब को आभासी फल क्यों कहा जाता है? पुष्प का कौन-सा भाग सेब का खाने योग्य भाग बनाता है?',
    },
    markingPoints: [
      {
        en: 'A true fruit develops exclusively from the ovary, whereas in apple (as well as strawberry and cashew) the thalamus also contributes significantly to fruit formation.',
        hi: 'सत्य फल केवल अंडाशय से विकसित होता है, जबकि सेब (स्ट्रॉबेरी व काजू में भी) में फल की रचना में पुष्पासन की महत्वपूर्ण भागीदारी होती है; अतः इसे आभासी फल कहते हैं।',
      },
      {
        en: 'The fleshy edible portion of apple is formed by the thalamus.',
        hi: 'सेब का गूदेदार खाने योग्य भाग पुष्पासन (थैलेमस) से बनता है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · False Fruits', hi: 'अध्याय 1 · आभासी फल' },
  },
  {
    id: 16,
    question: {
      en: 'What is Parthenocarpy? How is it different from Apomixis?',
      hi: 'अनिषेकफलन (पार्थेनोकार्पी) क्या है? यह असंगजनन (एपोमिक्सिस) से किस प्रकार भिन्न है?',
    },
    markingPoints: [
      {
        en: 'Parthenocarpy is the development of SEEDLESS FRUITS without fertilisation (e.g., banana; can be induced by growth hormones).',
        hi: 'अनिषेकफलन बिना निषेचन के बीजरहित फल बनने की प्रक्रिया है (जैसे केला)।',
      },
      {
        en: 'Apomixis is the production of SEEDS without fertilisation (e.g., Asteraceae and grasses), mimicking sexual reproduction.',
        hi: 'असंगजनन बिना निषेचन के बीज निर्माण की प्रक्रिया है (जैसे एस्टरेसी तथा घास)।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Parthenocarpy & Apomixis', hi: 'अध्याय 1 · अनिषेकफलन व असंगजनन' },
  },
  {
    id: 17,
    question: {
      en: 'Define Polyembryony and explain how it occurs naturally in Citrus and Mango.',
      hi: 'बहुभ्रूणता को परिभाषित कीजिए तथा स्पष्ट कीजिए कि यह नींबू वंश व आम में प्राकृतिक रूप से कैसे होती है।',
    },
    markingPoints: [
      {
        en: 'Definition: Occurrence of more than one embryo within a single seed is called polyembryony.',
        hi: 'परिभाषा : एक ही बीज में एक से अधिक भ्रूणों की उपस्थिति को बहुभ्रूणता कहते हैं।',
      },
      {
        en: 'Mechanism in Citrus & Mango: Several diploid nucellar cells surrounding the embryo sac start dividing, protrude into the embryo sac, and develop into multiple embryos.',
        hi: 'क्रियाविधि : नींबू वंश तथा आम में भ्रूणकोष के चारों ओर की कुछ बीजांडकाय कोशिकाएँ विभाजित होकर भ्रूणकोष में उभर आती हैं और अनेक भ्रूणों में विकसित हो जाती हैं।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Polyembryony', hi: 'अध्याय 1 · बहुभ्रूणता' },
  },
  {
    id: 18,
    question: {
      en: 'Explain the importance of bagging and re-bagging during artificial hybridisation.',
      hi: 'कृत्रिम संकरण के दौरान बोरावस्त्रण (बैगिंग) तथा पुनः बोरावस्त्रण का महत्व स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Bagging (before pollination): Covers the emasculated bud/female flower with a butter-paper bag to prevent contamination of the stigma by unwanted foreign pollen.',
        hi: 'बोरावस्त्रण (परागण से पूर्व) : विपुंसित कली को बटर-पेपर की थैली से ढककर वर्तिकाग्र को अवांछित परागकणों के संदूषण से बचाया जाता है।',
      },
      {
        en: 'Re-bagging (after dusting desired pollen): Protects the pollinated stigma until fruit development begins, ensuring genetic purity of the hybrid seed.',
        hi: 'पुनः बोरावस्त्रण (वांछित पराग छिड़कने के बाद) : फल विकास तक पुष्प को पुनः ढक दिया जाता है जिससे संकर बीज की आनुवंशिक शुद्धता बनी रहती है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Artificial Hybridisation', hi: 'अध्याय 1 · कृत्रिम संकरण' },
  },
  {
    id: 19,
    question: {
      en: 'State two major adaptive advantages of seeds to angiosperms.',
      hi: 'आवृतबीजी पादपों के लिए बीजों के कोई दो प्रमुख अनुकूली लाभ लिखिए।',
    },
    markingPoints: [
      {
        en: 'Water-independence & Dispersal: Pollination and fertilisation are independent of water, making seed formation dependable; seeds have superior adaptations for dispersal to new habitats.',
        hi: 'जल से स्वतंत्रता एवं प्रकीर्णन : परागण व निषेचन जल पर निर्भर नहीं रहते तथा बीजों में नए आवासों में प्रकीर्णन हेतु उत्तम अनुकूलन होते हैं।',
      },
      {
        en: 'Nourishment, Protection & Variation: Seeds possess sufficient food reserves to nourish young seedlings, a hard protective seed coat, and generate new genetic combinations via sexual reproduction.',
        hi: 'पोषण, संरक्षण एवं विविधता : बीज में पर्याप्त खाद्य भंडार व कठोर बीजावरण होता है तथा लैंगिक जनन के कारण नए आनुवंशिक संयोजन बनते हैं।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Significance of Seed', hi: 'अध्याय 1 · बीज का महत्व' },
  },
  {
    id: 20,
    question: {
      en: 'Write a short note on Pollen Viability and Pollen Banks.',
      hi: 'पराग जीवनक्षमता तथा पराग बैंकों पर संक्षिप्त टिप्पणी लिखिए।',
    },
    markingPoints: [
      {
        en: 'Pollen Viability: The period for which pollen retains the ability to germinate depends on temperature, humidity, and species — ~30 minutes in rice and wheat, but several months in Rosaceae, Leguminosae, and Solanaceae.',
        hi: 'पराग जीवनक्षमता : वह अवधि जिसमें परागकण अंकुरण क्षमता बनाए रखते हैं—धान व गेहूँ में लगभग 30 मिनट, जबकि रोजेसी, लेग्युमिनोसी व सोलेनेसी में कई महीनों तक।',
      },
      {
        en: 'Pollen Banks: Pollen grains of numerous species can be stored for years in liquid nitrogen (-196°C) in pollen banks for use in crop breeding programmes.',
        hi: 'पराग बैंक : फसल प्रजनन कार्यक्रमों हेतु अनेक जातियों के परागकणों को द्रव नाइट्रोजन (-196°C) में वर्षों तक भंडारित किया जा सकता है।',
      },
    ],
    topicRef: { en: 'Ch. 1 · Pollen Viability', hi: 'अध्याय 1 · पराग जीवनक्षमता' },
  },
];

const CHAPTER_1_LONG: LongQuestion[] = [
  {
    id: 21,
    question: {
      en: 'Describe the structure of a typical microsporangium and explain the process of Microsporogenesis and development of the male gametophyte (pollen grain).',
      hi: 'एक प्रारूपिक लघुबीजाणुधानी की संरचना का वर्णन कीजिए तथा लघुबीजाणुजनन एवं नर युग्मकोद्भिद (परागकण) के विकास की प्रक्रिया स्पष्ट कीजिए।',
    },
    markingPoints: [
      {
        en: 'Anther & Microsporangium Structure: A bilobed, dithecous, tetragonal anther contains four microsporangia surrounded by four wall layers: epidermis, endothecium, middle layers (protection and dehiscence), and innermost nutritive tapetum (dense cytoplasm, multinucleate).',
        hi: 'परागकोष व लघुबीजाणुधानी संरचना : द्विपालित द्विकोष्ठीय परागकोष में चार लघुबीजाणुधानियाँ होती हैं जो बाह्यत्वचा, अंतस्थीसियम, मध्य परतों तथा भीतरी पोषक परत टेपीटम से घिरी होती हैं।',
      },
      {
        en: 'Sporogenous Tissue & Microsporogenesis: The centre of each young microsporangium contains compactly arranged diploid sporogenous tissue; each cell serves as a Pollen Mother Cell (PMC) undergoing meiosis to yield a haploid microspore tetrad.',
        hi: 'बीजाणुजन ऊतक व लघुबीजाणुजनन : केंद्र में स्थित द्विगुणित बीजाणुजन ऊतक की प्रत्येक पराग मातृ कोशिका (PMC) अर्धसूत्री विभाजन द्वारा अगुणित लघुबीजाणु चतुष्क बनाती है।',
      },
      {
        en: 'Dehiscence & Pollen Wall: As the anther dehydrates, microspores dissociate and develop into pollen grains having a sculpted sporopollenin exine (with germ pores) and a thin cellulose-pectin intine.',
        hi: 'स्फुटन एवं पराग भित्ति : परागकोष के परिपक्व व शुष्क होने पर लघुबीजाणु पृथक होकर परागकण बनाते हैं, जिनमें स्पोरोपोलेनिन का बाह्यचोल (जनन छिद्र युक्त) व सेलुलोस-पेक्टिन का अंतःचोल होता है।',
      },
      {
        en: '2-Celled Stage: Mature pollen undergoes asymmetric mitosis forming a large vegetative cell (abundant food, irregular nucleus) and a small spindle-shaped generative cell floating in its cytoplasm (>60% angiosperms shed at this stage).',
        hi: '2-कोशिकीय अवस्था : परागकण में असमान समसूत्री विभाजन से बड़ी कायिक कोशिका तथा छोटी तर्कुरूपी जनन कोशिका बनती है (60% से अधिक आवृतबीजियों में इसी अवस्था में मोचन होता है)।',
      },
      {
        en: '3-Celled Stage: In the remaining species (~40%), the generative cell divides mitotically to produce two male gametes before shedding (or inside the pollen tube after pollination).',
        hi: '3-कोशिकीय अवस्था : शेष जातियों में जनन कोशिका समसूत्री विभाजन द्वारा दो नर युग्मक बनाती है।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: Transverse section of a young anther showing all 4 wall layers & sporogenous tissue, plus stages of microspore maturing into a 2-celled pollen grain.',
      hi: 'अपेक्षित एनसीईआरटी आरेख : तरुण परागकोष की अनुप्रस्थ काट (चारों भित्ति परतों सहित) तथा 2-कोशिकीय परागकण का नामांकित चित्र।',
    },
    topicRef: { en: 'Ch. 1 · Microsporangium & Pollen', hi: 'अध्याय 1 · लघुबीजाणुधानी व परागकण' },
  },
  {
    id: 22,
    question: {
      en: 'With a neat labeled diagram of a typical anatropous ovule, explain Megasporogenesis and the monosporic development of a 7-celled, 8-nucleate embryo sac.',
      hi: 'एक प्रारूपिक प्रतीप बीजांड के स्वच्छ नामांकित चित्र सहित गुरुबीजाणुजनन तथा 7-कोशिकीय, 8-केंद्रकीय भ्रूणकोष के एकबीजाणुज विकास का वर्णन कीजिए।',
    },
    markingPoints: [
      {
        en: 'Structure of Anatropous Ovule: Attached to placenta via funicle at hilum; protected by outer and inner integuments enclosing diploid nucellus except at the micropyle; chalaza lies opposite the micropyle.',
        hi: 'प्रतीप बीजांड की संरचना : बीजांडवृंत द्वारा अपरा से जुड़ा, नाभिका संधि बिंदु, बाहरी व भीतरी अध्यावरण से घिरा बीजांडकाय, शीर्ष पर बीजांडद्वार तथा विपरीत छोर पर निभाग।',
      },
      {
        en: 'Megasporogenesis: A single large diploid Megaspore Mother Cell (MMC) differentiates in the micropylar region of the nucellus and undergoes meiosis to form a linear tetrad of four haploid megaspores.',
        hi: 'गुरुबीजाणुजनन : बीजांडकाय के बीजांडद्वारी क्षेत्र में एक बड़ी द्विगुणित गुरुबीजाणु मातृ कोशिका (MMC) अर्धसूत्री विभाजन द्वारा चार अगुणित गुरुबीजाणु बनाती है।',
      },
      {
        en: 'Monosporic Selection: Out of the four megaspores, three degenerate and only one (usually chalazal) remains functional to form the female gametophyte.',
        hi: 'एकबीजाणुज चयन : चार में से तीन गुरुबीजाणु अपह्रासित हो जाते हैं तथा केवल एक क्रियाशील गुरुबीजाणु भ्रूणकोष बनाता है।',
      },
      {
        en: 'Free-Nuclear Divisions: The functional megaspore nucleus undergoes three sequential free-nuclear mitotic divisions (1 → 2 → 4 → 8 nuclei), moving four nuclei to each pole.',
        hi: 'मुक्त-केंद्रकीय विभाजन : क्रियाशील गुरुबीजाणु के केंद्रक में तीन क्रमिक मुक्त-केंद्रकीय समसूत्री विभाजन (2, 4, 8 केंद्रक) होते हैं।',
      },
      {
        en: 'Cellular Organisation (7-celled, 8-nucleate): Cell walls form around 6 of the 8 nuclei — 3 form the egg apparatus at the micropylar end (2 synergids with filiform apparatus + 1 egg cell), 3 form antipodals at the chalazal end, and 2 polar nuclei sit in the large central cell.',
        hi: 'कोशिकीय संगठन (7-कोशिकीय, 8-केंद्रकीय) : बीजांडद्वारी छोर पर अंड समुच्चय (2 सहायक कोशिकाएँ + 1 अंड कोशिका), निभागीय छोर पर 3 प्रतिव्यासांत कोशिकाएँ तथा बड़ी केंद्रीय कोशिका में 2 ध्रुवीय केंद्रक स्थित होते हैं।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: Diagrammatic view of a typical Anatropous Ovule AND Mature 7-celled, 8-nucleate Embryo Sac.',
      hi: 'अपेक्षित एनसीईआरटी आरेख : प्रतीप बीजांड तथा परिपक्व 7-कोशिकीय, 8-केंद्रकीय भ्रूणकोष का नामांकित चित्र।',
    },
    topicRef: { en: 'Ch. 1 · Ovule & Embryo Sac', hi: 'अध्याय 1 · बीजांड एवं भ्रूणकोष' },
  },
  {
    id: 23,
    question: {
      en: 'Explain the different types of Pollination based on the source of pollen and describe the major abiotic and biotic pollinating agents with NCERT examples.',
      hi: 'पराग के स्रोत के आधार पर परागण के विभिन्न प्रकारों की व्याख्या कीजिए तथा प्रमुख अजैविक व जैविक परागण अभिकर्मकों का एनसीईआरटी उदाहरणों सहित वर्णन कीजिए।',
    },
    markingPoints: [
      {
        en: 'Autogamy: Transfer of pollen from anther to stigma of the SAME flower (e.g., cleistogamous flowers of Viola, Oxalis, Commelina).',
        hi: 'स्वयुग्मन : एक ही पुष्प के परागकोष से उसी पुष्प के वर्तिकाग्र पर परागकणों का स्थानांतरण (जैसे वायोला, ऑक्सैलिस, कॉमेलिना के अनुन्मील्य पुष्प)।',
      },
      {
        en: 'Geitonogamy: Transfer of pollen to the stigma of ANOTHER flower of the SAME plant (functionally cross-pollination, genetically autogamy).',
        hi: 'सजातपुष्पी परागण : एक ही पादप के एक पुष्प से दूसरे पुष्प के वर्तिकाग्र पर परागण (क्रियात्मक पर-परागण, आनुवंशिक स्वयुग्मन)।',
      },
      {
        en: 'Xenogamy: Transfer of pollen from anther to stigma of a DIFFERENT plant of the same species; brings genetically distinct pollen.',
        hi: 'परनिषेचन : एक पादप से उसी जाति के भिन्न पादप के वर्तिकाग्र पर परागण; यह आनुवंशिक विविधता लाता है।',
      },
      {
        en: 'Abiotic Agents (Wind & Water): Wind pollination in grasses/maize (light, non-sticky pollen, feathery stigma); Water pollination in Vallisneria (surface) and Zostera (submerged, ribbon-like pollen with mucilage).',
        hi: 'अजैविक अभिकर्मक (वायु व जल) : घासों व मक्का में वायु परागण तथा वैलिसनेरिया (जल सतह) व जोस्टेरा (जलमग्न) में जल परागण।',
      },
      {
        en: 'Biotic Agents (Insects, Birds, etc.): Bees dominate; flowers are colourful, fragrant, nectar-rich, sticky pollen; specialised rewards like safe egg-laying sites in Amorphophallus and Yucca–moth mutualism.',
        hi: 'जैविक अभिकर्मक (कीट, पक्षी आदि) : मधुमक्खियाँ प्रमुख; रंगीन, सुगंधित, मकरंदयुक्त पुष्प तथा एमोर्फोफैलस व युक्का-शलभ में अंडे देने हेतु सुरक्षित स्थान।',
      },
    ],
    diagramNote: {
      en: 'Expected Visual Aid: Flowchart classifying Autogamy, Geitonogamy, and Xenogamy + Abiotic vs Biotic Pollination table.',
      hi: 'अपेक्षित प्रस्तुति : स्वयुग्मन, सजातपुष्पी परागण व परनिषेचन का वर्गीकरण आरेख तथा अजैविक बनाम जैविक परागण सारणी।',
    },
    topicRef: { en: 'Ch. 1 · Pollination', hi: 'अध्याय 1 · परागण' },
  },
  {
    id: 24,
    question: {
      en: 'What is Pollen-Pistil Interaction? Describe the events from pollen deposition on the stigma until entry of the pollen tube into the ovule, and explain Artificial Hybridisation.',
      hi: 'पराग-स्त्रीकेसर संकर्षण क्या है? वर्तिकाग्र पर परागकण के पहुँचने से लेकर बीजांड में परागनलिका के प्रवेश तक की घटनाओं तथा कृत्रिम संकरण की विधि का वर्णन कीजिए।',
    },
    markingPoints: [
      {
        en: 'Recognition & Acceptance/Rejection: The pistil has the ability to recognise compatible vs incompatible pollen through continuous chemical dialogue between pollen and pistil components.',
        hi: 'पहचान एवं स्वीकृति/अस्वीकृति : पराग व स्त्रीकेसर के रासायनिक घटकों के मध्य संवाद द्वारा स्त्रीकेसर सुयोग्य पराग को स्वीकार तथा अयोग्य को अस्वीकार करता है।',
      },
      {
        en: 'Pollen Germination & Tube Growth: Compatible pollen germinates on the stigma to produce a pollen tube through a germ pore, carrying vegetative and generative cell (or two male gametes) through style tissues.',
        hi: 'पराग अंकुरण व नलिका वृद्धि : सुयोग्य परागकण जनन छिद्र से परागनलिका बनाकर वर्तिका के ऊतकों से होते हुए अंडाशय तक बढ़ता है।',
      },
      {
        en: 'Entry into Ovule & Synergid: The pollen tube enters the ovule through the micropyle and penetrates one of the synergids guided by the filiform apparatus.',
        hi: 'बीजांड व सहायक कोशिका में प्रवेश : परागनलिका बीजांडद्वार से बीजांड में प्रवेश कर तंतुरूप समुच्चय के मार्गदर्शन में एक सहायक कोशिका में पहुँचती है।',
      },
      {
        en: 'Artificial Hybridisation — Emasculation: In crop improvement, anthers are removed from bisexual female parent buds before dehiscence using forceps (skipped if female flowers are unisexual).',
        hi: 'कृत्रिम संकरण — विपुंसन : द्विलिंगी मादा जनक कली से परागकोष स्फुटन से पूर्व चिमटी द्वारा हटा दिए जाते हैं।',
      },
      {
        en: 'Bagging, Controlled Dusting & Re-bagging: Emasculated buds are bagged with butter paper; when the stigma becomes receptive, desired pollen is dusted on it and the flower is re-bagged until fruit set.',
        hi: 'बोरावस्त्रण, नियंत्रित परागण व पुनः बोरावस्त्रण : थैली से ढककर अवांछित पराग रोका जाता है; वर्तिकाग्र ग्राह्य होने पर वांछित पराग छिड़ककर पुनः थैली बाँध दी जाती है।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: L.S. of pistil showing path of pollen tube growth through style into micropyle and synergid.',
      hi: 'अपेक्षित एनसीईआरटी आरेख : स्त्रीकेसर की अनुदैर्ध्य काट जिसमें परागनलिका का बीजांडद्वार एवं सहायक कोशिका में प्रवेश दर्शाया गया हो।',
    },
    topicRef: { en: 'Ch. 1 · Pollen-Pistil Interaction', hi: 'अध्याय 1 · पराग-स्त्रीकेसर संकर्षण' },
  },
  {
    id: 25,
    question: {
      en: 'Elucidate Double Fertilisation in angiosperms and trace the development of endosperm and a mature dicot vs. monocot embryo.',
      hi: 'आवृतबीजी पादपों में द्विनिषेचन की व्याख्या कीजिए तथा भ्रूणपोष एवं द्विबीजपत्री बनाम एकबीजपत्री भ्रूण के विकास की तुलना कीजिए।',
    },
    markingPoints: [
      {
        en: 'Syngamy & Triple Fusion: Two male gametes released into a synergid — one fuses with egg cell (syngamy → 2n zygote) and the other fuses with two polar nuclei (triple fusion → 3n PEN). Both together are unique to flowering plants as Double Fertilisation.',
        hi: 'युग्मक संलयन एवं त्रिसंलयन : एक नर युग्मक अंड कोशिका से (2n युग्मनज) तथा दूसरा दो ध्रुवीय केंद्रकों से (3n PEN) संलयित होता है; दोनों मिलकर द्विनिषेचन कहलाते हैं।',
      },
      {
        en: 'Endosperm Formation: PEN undergoes successive free-nuclear divisions (free-nuclear endosperm like coconut water) followed by cell wall formation (cellular endosperm like white coconut kernel) prior to embryogeny.',
        hi: 'भ्रूणपोष निर्माण : PEN से मुक्त-केंद्रकीय विभाजन (नारियल पानी) तथा कोशिका भित्ति निर्माण (सफेद गिरी) द्वारा पोषक भ्रूणपोष बनता है।',
      },
      {
        en: 'Embryogeny Stages: The zygote at the micropylar end gives rise to proembryo and sequentially globular, heart-shaped, and mature embryo stages.',
        hi: 'भ्रूणोद्भव के चरण : बीजांडद्वारी सिरे पर युग्मनज से प्राक्भ्रूण, गोलाकार, हृदयाकार तथा परिपक्व भ्रूण का विकास होता है।',
      },
      {
        en: 'Dicot Embryo Structure: Consists of an embryonal axis and two cotyledons; epicotyl above cotyledons terminates in plumule, while hypocotyl below terminates in radicle covered by root cap.',
        hi: 'द्विबीजपत्री भ्रूण : इसमें भ्रूणीय अक्ष व दो बीजपत्र होते हैं; ऊपर बीजपत्रोपरिक (प्रांकुर) तथा नीचे बीजपत्राधार (मूलांकुर व मूलगोप) स्थित होता है।',
      },
      {
        en: 'Monocot (Grass) Embryo Structure: Possesses a single lateral shield-shaped cotyledon (scutellum), radicle/root cap enclosed in coleorrhiza, and shoot apex/leaf primordia enclosed in hollow foliar coleoptile.',
        hi: 'एकबीजपत्री (घास) भ्रूण : इसमें एकल पार्श्व बीजपत्र (वरूथिका/स्कूटेलम), मूलांकुर को ढकता मूलांकुरचोल (कोलियोराइजा) तथा प्ररोह शीर्ष को ढकता प्रांकुरचोल (कोलियोप्टाइल) होता है।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: Labeled diagrams of a Typical Dicot Embryo and L.S. of a Grass (Monocot) Embryo.',
      hi: 'अपेक्षित एनसीईआरटी आरेख : प्रारूपिक द्विबीजपत्री भ्रूण तथा घास के एकबीजपत्री भ्रूण की अनुदैर्ध्य काट का नामांकित चित्र।',
    },
    topicRef: { en: 'Ch. 1 · Post-Fertilisation Events', hi: 'अध्याय 1 · निषेचन-पश्च घटनाएँ' },
  },
  {
    id: 26,
    question: {
      en: 'Describe post-fertilisation changes leading to Seed and Fruit formation. Explain Apomixis and Polyembryony and their significance in hybrid seed agriculture.',
      hi: 'निषेचन-पश्च बीज एवं फल निर्माण में होने वाले परिवर्तनों का वर्णन कीजिए। असंगजनन (एपोमिक्सिस) एवं बहुभ्रूणता तथा संकर बीज कृषि में उनके महत्व की व्याख्या कीजिए।',
    },
    markingPoints: [
      {
        en: 'Ovule to Seed & Ovary to Fruit: Fertilised ovules mature into seeds (integuments → protective seed coats with micropyle pore; zygote → embryo; PEN → endosperm), while the ovary transforms into fruit (ovary wall → pericarp).',
        hi: 'बीजांड से बीज व अंडाशय से फल : अध्यावरण बीजावरण बनाते हैं, अंडाशय फल में तथा अंडाशय भित्ति फलभित्ति (पेरीकार्प) में रूपांतरित होती है।',
      },
      {
        en: 'Seed Types & Dormancy: Seeds may be non-albuminous (pea, groundnut), albuminous (wheat, maize, castor), or perispermic (black pepper, beet); dehydration to 10–15% moisture induces protective dormancy.',
        hi: 'बीज के प्रकार व प्रसुप्ति : बीज अभ्रूणपोषी (मटर), भ्रूणपोषी (गेहूँ, अरंडी) या परिभ्रूणपोषी (काली मिर्च) होते हैं; 10–15% नमी पर बीज प्रसुप्ति में चले जाते हैं।',
      },
      {
        en: 'True, False & Parthenocarpic Fruits: True fruits arise only from ovary (mango); false fruits include thalamus (apple, strawberry, cashew); parthenocarpic fruits develop without fertilisation and are seedless (banana).',
        hi: 'सत्य, आभासी व अनिषेकजनित फल : सत्य फल केवल अंडाशय से, आभासी फल पुष्पासन की भागीदारी से (सेब, स्ट्रॉबेरी) तथा अनिषेकजनित फल बिना निषेचन के बीजरहित बनते हैं (केला)।',
      },
      {
        en: 'Apomixis & Polyembryony: Apomixis produces seeds without fertilisation (Asteraceae, grasses — diploid egg without reduction division or nucellar embryos); polyembryony is multiple embryos in one seed (Citrus, Mango).',
        hi: 'असंगजनन व बहुभ्रूणता : असंगजनन बिना निषेचन के बीज निर्माण है (एस्टरेसी, घास); बहुभ्रूणता एक बीज में अनेक भ्रूणों की उपस्थिति है (नींबू वंश, आम)।',
      },
      {
        en: 'Significance in Hybrid Agriculture: Conventional hybrid seeds must be purchased every year because progeny segregate; transferring apomixis genes into hybrid crops prevents segregation, enabling farmers to reuse hybrid seeds annually at low cost.',
        hi: 'संकर कृषि में महत्व : सामान्य संकर बीजों की संतति में लक्षणों का विसंयोजन हो जाता है; संकरों को असंगजननिक बनाने से किसान प्रतिवर्ष नए महँगे बीज खरीदे बिना उन्हीं बीजों का पुनः उपयोग कर सकेंगे।',
      },
    ],
    diagramNote: {
      en: 'Expected NCERT Diagram: False fruit of Apple and Strawberry showing thalamus, pericarp, and seed.',
      hi: 'अपेक्षित एनसीईआरटी आरेख : सेब एवं स्ट्रॉबेरी के आभासी फल का नामांकित चित्र (पुष्पासन, फलभित्ति व बीज सहित)।',
    },
    topicRef: { en: 'Ch. 1 · Seed, Fruit & Apomixis', hi: 'अध्याय 1 · बीज, फल एवं असंगजनन' },
  },
];

export const SAMPLE_CHAPTER_SET_1: ModelPaper = {
  setNumber: 1,
  setCode: 'BSEB-BIO-C01',
  mode: 'chapter',
  title: {
    en: 'Model Set 1 — Sexual Reproduction in Flowering Plants',
    hi: 'मॉडल सेट 1 — पुष्पी पादपों में लैंगिक जनन',
  },
  unitTitle: {
    en: 'Unit VI: Reproduction',
    hi: 'इकाई VI : जनन',
  },
  chapterLabel: {
    en: 'Chapter 1 · Complete 70-Marks BSEB Chapter-Wise Board Set',
    hi: 'अध्याय 1 · संपूर्ण 70-अंक बीएसईबी अध्याय-वार बोर्ड सेट',
  },
  sourceLabel: {
    en: 'Pre-loaded Official NCERT Class 12 Biology Sample Paper (Chapter 1)',
    hi: 'पूर्व-संकलित आधिकारिक एनसीईआरटी कक्षा 12 जीव विज्ञान सैंपल पेपर (अध्याय 1)',
  },
  generatedAt: '2026-12-09T08:00:00.000Z',
  isPreloaded: true,
  sectionA: CHAPTER_1_MCQS,
  sectionB: CHAPTER_1_SHORT,
  sectionC: CHAPTER_1_LONG,
};
