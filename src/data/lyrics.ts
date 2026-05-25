export interface LyricLine {
  en: string;
  mr: string;
}

export interface Song {
  id: string;
  title: string;
  titleMr: string;
  lyrics: LyricLine[];
}

export const ANIMALS_LYRICS: Song[] = [
  {
    id: "pigs-on-the-wing-1",
    title: "Pigs on the Wing (Part 1)",
    titleMr: "डुकरांचे उडणे (भाग १)",
    lyrics: [
      { en: "If you didn't care what happened to me", mr: "जर तुला माझी काळजी नसती" },
      { en: "And I didn't care for you", mr: "आणि मला तुझी काळजी नसती" },
      { en: "We would zigzag our way through the boredom and pain", mr: "तर आपण कंटाळा आणि वेदनांच्या वळणावळणाने चाललो असतो" },
      { en: "Occasionally glancing up through the rain", mr: "कधीतरी पावसात वर पाहत" },
      { en: "Wondering which of the buggers to blame", mr: "कोणाला दोष द्यायचा याचा विचार करत" },
      { en: "And watching for pigs on the wing", mr: "आणि उडणाऱ्या डुकरांची वाट पाहत" }
    ]
  },
  {
    id: "dogs",
    title: "Dogs",
    titleMr: "कुत्रे",
    lyrics: [
      { en: "You gotta be crazy, you gotta have a real need", mr: "तुला वेडे असावे लागेल, तुला खरी गरज असावी लागेल" },
      { en: "You gotta sleep on your toes, and when you're on the street", mr: "तुला सावध झोपावे लागेल, आणि जेव्हा तू रस्त्यावर असशील" },
      { en: "You gotta be able to pick out the easy meat with your eyes closed", mr: "डोळे मिटून तुला सोपी शिकार शोधता आली पाहिजे" },
      { en: "And then moving in silently, downwind and out of sight", mr: "आणि मग शांतपणे, वाऱ्याच्या दिशेने आणि नजरेआड पुढे सरकलं पाहिजे" },
      { en: "You gotta strike when the moment is right without thinking", mr: "योग्य वेळ येईल तेव्हा विचार न करता हल्ला केला पाहिजे" },
      { en: "And after a while, you can work on points for style", mr: "आणि थोड्या वेळानंतर, तू तुझ्या पद्धतीवर लक्ष देऊ शकतोस" },
      { en: "Like the club tie, and the firm handshake", mr: "क्लबच्या टायसारखे, आणि घट्ट हस्तांदोलनासारखे" },
      { en: "A certain look in the eye and an easy smile", mr: "डोळ्यांमधली एक विशिष्ट नजर आणि सोपे स्मित" },
      { en: "You have to be trusted by the people that you lie to", mr: "ज्यांच्याशी तू खोटे बोलतोस त्यांचा विश्वास तुला संपादावा लागेल" },
      { en: "So that when they turn their backs on you", mr: "जेणेकरून जेव्हा ते तुझ्याकडे पाठ फिरवतील" },
      { en: "You'll get the chance to put the knife in", mr: "तुला त्यांच्या पाठीत वार करण्याची संधी मिळेल" },
      { en: "You gotta keep one eye looking over your shoulder", mr: "तुला खांद्यावरून मागे एक डोळा ठेवून लक्ष ठेवावे लागेल" },
      { en: "You know it's going to get harder, and harder, and harder as you get older", mr: "तुला माहित आहे की तू जसजसा मोठा होशील तसतसे हे कठीण, अधिक कठीण होत जाईल" },
      { en: "And in the end you'll pack up and fly down south", mr: "आणि शेवटी तू सर्व आवरून दक्षिणेकडे उडून जाशील" },
      { en: "Hide your head in the sand", mr: "तुझे डोके वाळूत लपवशील" },
      { en: "Just another sad old man", mr: "फक्त एक उदास म्हातारा माणूस" },
      { en: "All alone and dying of cancer", mr: "पूर्णपणे एकटा आणि कर्करोगाने मरत असलेला" }
    ]
  },
  {
    id: "pigs",
    title: "Pigs (Three Different Ones)",
    titleMr: "डुकरे (तीन वेगवेगळी)",
    lyrics: [
      { en: "Big man, pig man", mr: "मोठा माणूस, डुक्कर माणूस" },
      { en: "Ha, ha, charade you are", mr: "हा, हा, तू एक ढोंग आहेस" },
      { en: "You well-heeled big wheel", mr: "तू श्रीमंत आणि प्रभावशाली माणूस" },
      { en: "Ha, ha, charade you are", mr: "हा, हा, तू एक ढोंग आहेस" },
      { en: "And when your hand is on your heart", mr: "आणि जेव्हा तुझा हात तुझ्या हृदयावर असतो" },
      { en: "You're nearly a good laugh", mr: "तू जवळजवळ एका विनोदासारखा असतोस" },
      { en: "Almost a joker", mr: "जवळजवळ एका विदूषकासारखा" },
      { en: "With your head down in the pig bin", mr: "तुझे डोके डुकरांच्या कुंडीत घालून" },
      { en: "Saying 'Keep on digging'", mr: "म्हणत असतोस 'खोदत राहा'" },
      { en: "Pig stain on your fat chin", mr: "तुझ्या जाड हनुवटीवर डुकराचा डाग" },
      { en: "What do you hope to find?", mr: "तुला काय शोधण्याची आशा आहे?" },
      { en: "When you're down in the pig mine", mr: "जेव्हा तू डुकरांच्या खाणीत खाली असतोस" },
      { en: "You're nearly a laugh", mr: "तू जवळजवळ एक विनोद आहेस" },
      { en: "You're nearly a laugh", mr: "तू जवळजवळ एक विनोद आहेस" },
      { en: "But you're really a cry", mr: "पण तू खरोखर एक रडगाणे आहेस" }
    ]
  },
  {
    id: "sheep",
    title: "Sheep",
    titleMr: "मेंढ्या",
    lyrics: [
      { en: "Harmlessly passing your time in the grassland away", mr: "गवताळ प्रदेशात तुझा वेळ निरुपद्रवीपणे घालवत आहेस" },
      { en: "Only dimly aware of a certain unease in the air", mr: "हवेतील एका विशिष्ट अस्वस्थतेची तुला फक्त पुसटशी जाणीव आहे" },
      { en: "You better watch out, there may be dogs about", mr: "तू सावध राहिलेले बरे, आजूबाजूला कुत्रे असू शकतात" },
      { en: "I've looked over Jordan, and I have seen", mr: "मी जॉर्डनच्या पलीकडे पाहिले आहे, आणि मी पाहिले आहे" },
      { en: "Things are not what they seem", mr: "गोष्टी जशा दिसतात तशा नसतात" },
      { en: "What do you get for pretending the danger's not real", mr: "धोका खरा नाही असे ढोंग करून तुला काय मिळते?" },
      { en: "Meek and obedient you follow the leader", mr: "नम्र आणि आज्ञाधारकपणे तू नेत्याच्या मागे जातोस" },
      { en: "Down well trodden corridors into the valley of steel", mr: "चांगल्या तुडवलेल्या कॉरिडॉरमधून पोलादाच्या दरीत" },
      { en: "What a surprise!", mr: "काय आश्चर्य!" },
      { en: "A shock of terminal eyes", mr: "प्राणघातक डोळ्यांचा धक्का" },
      { en: "Now things are really what they seem", mr: "आता गोष्टी खरोखरच जशा आहेत तशा आहेत" },
      { en: "No, this is no bad dream", mr: "नाही, हे कोणतेही वाईट स्वप्न नाही" }
    ]
  },
  {
    id: "pigs-on-the-wing-2",
    title: "Pigs on the Wing (Part 2)",
    titleMr: "डुकरांचे उडणे (भाग २)",
    lyrics: [
      { en: "You know that I care what happens to you", mr: "तुला माहित आहे की मला तुझी काळजी आहे" },
      { en: "And I know that you care for me too", mr: "आणि मला माहित आहे की तुलाही माझी काळजी आहे" },
      { en: "So I don't feel alone", mr: "म्हणून मला एकटे वाटत नाही" },
      { en: "Or the weight of the stone", mr: "किंवा दगडाचे ओझे वाटत नाही" },
      { en: "Now that I've found a safe place to bury my bone", mr: "आता मला माझे हाड पुरण्यासाठी सुरक्षित जागा सापडली आहे" },
      { en: "And any fool knows a dog needs a home", mr: "आणि कोणत्याही मूर्खाला माहित आहे की कुत्र्याला घराची गरज असते" },
      { en: "A shelter from pigs on the wing", mr: "उडणाऱ्या डुकरांपासून निवारा" }
    ]
  }
];
