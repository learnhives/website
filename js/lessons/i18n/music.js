// Music & Rhymes: questions and challenges in Hindi and Bengali (first drafts).
// The rhymes themselves ("Twinkle, twinkle, little…?") are English content and are not translated.
export const PATTERNS = [
  [/^Which one do you (tap|pluck|blow|shake)\?$/, { hi: m => `इनमें से किसे ${{ tap: 'थपथपाकर', pluck: 'तार छेड़कर', blow: 'फूँककर', shake: 'हिलाकर' }[m[1]]} बजाते हैं?`, bn: m => `এর মধ্যে কোনটা ${{ tap: 'টোকা দিয়ে', pluck: 'তার টেনে', blow: 'ফুঁ দিয়ে', shake: 'ঝাঁকিয়ে' }[m[1]]} বাজায়?` }],
  [/^(.+!) Which one\?$/, { hi: m => `${m[1]} कौन सा?`, bn: m => `${m[1]} কোনটা?` }],
];
export const ROWS = [
  ['Which one goes up in the sky?', 'कौन सा आसमान में ऊपर जाता है?', 'কোনটা আকাশে ওঠে?'],
  ['What was in the sky?', 'आसमान में क्या था?', 'আকাশে কী ছিল?'],
  ['Which one is loud? Boom!', 'कौन सा ज़ोर से बजता है? Boom!', 'কোনটা জোরে বাজে? Boom!'],
  ['Which one goes boom?', 'कौन सा boom करता है?', 'কোনটা boom করে?'],
  ['Which one is quiet? Tinkle, tinkle.', 'कौन सा धीमे बजता है? Tinkle, tinkle.', 'কোনটা আস্তে বাজে? Tinkle, tinkle.'],
  ['Touch your head. Now touch your toes! Tap the tick when you have done it.', 'अपना सिर छुओ। अब पैरों की उँगलियाँ छुओ! कर लो, तो सही के निशान पर टैप करो।', 'মাথা ছোঁও। এবার পায়ের আঙুল ছোঁও! হয়ে গেলে টিক চিহ্নে ট্যাপ করো।'],
  ['What came out?', 'क्या बाहर आया?', 'কী বেরিয়ে এল?'],
  ["Goat, boat, cow. Which one doesn't rhyme?", 'Goat, boat, cow. किसकी तुक नहीं मिलती?', 'Goat, boat, cow. কোনটার মিল নেই?'],
  ['What did the monkey find?', 'बंदर को क्या मिला?', 'বানরটা কী খুঁজে পেল?'],
  ['Tap fast with the drum!', 'ढोल के साथ तेज़-तेज़ टैप करो!', 'ঢোলের সঙ্গে তাড়াতাড়ি ট্যাপ করো!'],
  ['What did Sam tap?', 'Sam ने किस पर थपकी दी?', 'Sam কীসে টোকা দিল?'],
  ['Keep the beat. Tap the drum with me!', 'ताल बनाए रखो। मेरे साथ ढोल पर टैप करो!', 'তাল ঠিক রাখো। আমার সঙ্গে ঢোলে ট্যাপ করো!'],
  ['Listen: tap, tap, taaap. How many taps?', 'सुनो: tap, tap, taaap. कितनी थपकियाँ?', 'শোনো: tap, tap, taaap. কয়টা টোকা?'],
  ['Tweet, tweet! Is this high or low?', 'Tweet, tweet! यह आवाज़ high है या low?', 'Tweet, tweet! এই আওয়াজটা high না low?'],
  ['What did Rania play?', 'Rania ने क्या बजाया?', 'Rania কী বাজাল?'],
  ['Which one uses a bow?', 'कौन सा bow (गज) से बजता है?', 'কোনটা bow (ছড়) দিয়ে বাজে?'],
  ['Do you tap it or pluck it? Tap the group.', 'इसे थपथपाते हैं या तार छेड़ते हैं? सही समूह पर टैप करो।', 'এটায় টোকা দেয়, না তার টানে? ঠিক দলে ট্যাপ করো।'],
  ['Who had a pen?', 'pen किसके पास था?', 'কার কাছে pen ছিল?'],
  ['Which word is in the op family?', 'कौन सा शब्द op परिवार का है?', 'কোন শব্দটা op পরিবারের?'],
  ['How many syllables in elephant?', 'elephant में कितने हिस्से (syllables) हैं?', 'elephant-এ কয়টা ভাগ (syllables) আছে?'],
  ['Who made up the rhyme?', 'तुकबंदी किसने बनाई?', 'ছড়াটা কে বানাল?'],
  ['Make your own pattern. Clap or rest, four times. Tap the tick when you have done it.', 'अपना पैटर्न बनाओ। चार बार ताली या आराम। कर लो, तो सही के निशान पर टैप करो।', 'নিজের নকশা বানাও। চারবার হাততালি বা বিরতি। হয়ে গেলে টিক চিহ্নে ট্যাপ করো।'],
  ['Sing Twinkle Twinkle at bedtime!', 'सोते समय Twinkle Twinkle गाओ!', 'ঘুমোনোর সময় Twinkle Twinkle গাও!'],
  ['Clap the syllables in your name!', 'अपने नाम के हिस्सों पर ताली बजाओ!', 'তোমার নামের ভাগে ভাগে হাততালি দাও!'],
  ['Make a band with pots and spoons!', 'बर्तनों और चम्मचों से एक बैंड बनाओ!', 'হাঁড়ি আর চামচ দিয়ে একটা ব্যান্ড বানাও!'],
  ['Make up a rhyme and say it to your grown-up!', 'एक तुकबंदी बनाओ और अपने बड़ों को सुनाओ!', 'একটা ছড়া বানাও আর বড়দের শোনাও!'],
];
