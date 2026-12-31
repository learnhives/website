// Colours: questions and challenges in Hindi and Bengali (first drafts). Colour words stay in English.
export const PATTERNS = [
  [/^(\w+) and (\w+) make which colour\?$/, { hi: m => `${m[1]} और ${m[2]} मिलकर कौन सा रंग बनाते हैं?`, bn: m => `${m[1]} আর ${m[2]} মিশে কোন রং হয়?` }],
  [/^Which colour\? Tap (\w+) or (\w+)\.$/, { hi: m => `कौन सा रंग? ${m[1]} या ${m[2]} पर टैप करो।`, bn: m => `কোন রং? ${m[1]} বা ${m[2]}-এ ট্যাপ করো।` }],
  [/^Which is the same colour as the (\w+)\?$/, { hi: m => `किसका रंग ${m[1]} जैसा है?`, bn: m => `কোনটার রং ${m[1]}-এর মতো?` }],
  [/^Which one is not (\w+)\?$/, { hi: m => `इनमें से कौन सा ${m[1]} नहीं है?`, bn: m => `এর মধ্যে কোনটা ${m[1]} নয়?` }],
  [/^Which one is ([\w ]+)\?$/, { hi: m => `इनमें से कौन सा ${m[1]} है?`, bn: m => `এর মধ্যে কোনটা ${m[1]}?` }],
  [/^What was (\w+)\?$/, { hi: m => `क्या ${m[1]} था?`, bn: m => `কোনটা ${m[1]} ছিল?` }],
  [/^Where is (\w+)\?$/, { hi: m => `${m[1]} कहाँ है?`, bn: m => `${m[1]} কোথায়?` }],
  [/^Which colours are (warm|cool)\?$/, { hi: m => `कौन से रंग ${m[1]} हैं?`, bn: m => `কোন রংগুলো ${m[1]}?` }],
];
export const ROWS = [
  ['Which is the same colour?', 'किसका रंग वही है?', 'কোনটার রং একই?'],
  ['What colour was the ball?', 'ball किस रंग की थी?', 'ball-টা কী রঙের ছিল?'],
  ['What did he paint?', 'उसने क्या रंगा?', 'সে কী আঁকল?'],
  ['What came after the rain?', 'बारिश के बाद क्या आया?', 'বৃষ্টির পরে কী এল?'],
  ['Light or dark? Tap the group.', 'Light या dark? सही समूह पर टैप करो।', 'Light না dark? ঠিক দলে ট্যাপ করো।'],
  ['Make the rainbow. Tap the colours in order, red first.', 'rainbow बनाओ। रंगों पर क्रम से टैप करो, सबसे पहले red।', 'rainbow বানাও। রংগুলোয় পরপর ট্যাপ করো, আগে red।'],
  ['Read the word. Tap the colour.', 'शब्द पढ़ो। रंग पर टैप करो।', 'শব্দটা পড়ো। রঙে ট্যাপ করো।'],
  ['How did Leo make light blue?', 'Leo ने light blue कैसे बनाया?', 'Leo কীভাবে light blue বানাল?'],
  ['Light to dark. Tap the lightest first.', 'Light से dark तक। पहले सबसे हल्के पर टैप करो।', 'Light থেকে dark। আগে সবচেয়ে হালকাটায় ট্যাপ করো।'],
  ['Where can a green frog hide best?', 'green frog सबसे अच्छी तरह कहाँ छिप सकता है?', 'green frog সবচেয়ে ভালো কোথায় লুকোতে পারে?'],
  ['Which picture has warm colours?', 'किस तस्वीर में warm रंग हैं?', 'কোন ছবিতে warm রং আছে?'],
  ['Find something red at home!', 'घर में कोई red चीज़ ढूँढो!', 'বাড়িতে red কিছু খোঁজো!'],
  ['Sort your toys into colour groups!', 'अपने खिलौनों को रंगों के समूहों में बाँटो!', 'তোমার খেলনাগুলো রং অনুযায়ী ভাগ করো!'],
  ['Mix two colours with paint or playdough!', 'पेंट या playdough से दो रंग मिलाओ!', 'রং বা playdough দিয়ে দুটো রং মেশাও!'],
  ['Write or say three colour words you can see!', 'जो तीन रंग दिख रहे हैं, उनके नाम लिखो या बोलो!', 'যে তিনটে রং দেখছ, তাদের নাম লেখো বা বলো!'],
];
