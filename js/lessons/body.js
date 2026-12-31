// js/lessons/body.js — Me & My Body, all four stages.
// Content: project files, content/11-me-and-my-body.md (draft of 14 Dec 2026).
// Rules: bodies are never judged and bodies differ · no private-parts content · nothing about illness or injury ·
// never a question about the child's own body or health: prompts are actions ("Touch your nose!").
// PICTURES: only 10 of about 35 exist (face, whole body, hands and feet, five senses, washing hands, brushing teeth).
// Until the rest are drawn, several parts share one picture, "Find the …" on a highlighted body is replaced by an
// action ("Touch your knees!"), and a few cards show a plain name card. NOT BUILT YET: highlights on body parts,
// close-ups (elbow, wrist, ankle …), growing (baby, child, grown-up), the five hand-washing steps.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, nopic, named, find, howMany, row, wordTile, shape } from './kit.js';

const PATH = {
  face: 'people/body/body-face', body: 'people/body/body-full', hands: 'people/body/body-hands-feet',
  see: 'people/body/sense-see', hear: 'people/body/sense-hear', smell: 'people/body/sense-smell', taste: 'people/body/sense-taste', touch: 'people/body/sense-touch',
  wash: 'people/scenes/wash-hands', brush: 'people/scenes/brush-teeth', water: 'things/glass-of-water', milk: 'food/glass-of-milk', lemon: 'fruits/lemon',
  bed: 'things/bed', boots: 'things/wellies', car: 'transport/car', sock: 'things/sock', stone: 'nature/stone', beach: 'places/beach',
  'sun hat': 'things/sun-hat', jumper: 'things/jumper', coat: 'things/coat', bottle: 'things/water-bottle', star: 'people/moves/star-body',
};
const P = (n, alt = n) => pic(PATH[n], alt);
const pics = (list) => list.map(([n, say], i) => named(P(n, say), say, i === 0));
const heard = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 }));
const words = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: false, name: w, c: i === 0 }));
const act = (line, image) => ({ type: 'move', question: `${line} Tap the tick when you have done it.`, image });
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const STARS = ['Clever you!', 'Great pointing!', 'Keep going!'];

// part: [what it does, move, picture]
const B = {
  eyes: ['We see with our eyes.', 'Blink, blink!', 'see'], nose: ['We smell with our nose.', 'Sniff, sniff!', 'smell'],
  mouth: ['We talk and eat with our mouth.', 'Open wide. Now close!', 'taste'], ears: ['We hear with our ears.', 'Cup your ears and listen!', 'hear'],
  hands: ['We hold and clap with our hands.', 'Clap, clap, clap!', 'hands'], feet: ['We walk and run on our feet.', 'Stamp your feet!', 'hands'],
  tummy: ['Food goes to our tummy.', 'Pat your tummy!', 'body'], knees: ['Knees help our legs bend.', 'Bend your knees!', 'body'],
  fingers: ['We have ten fingers.', 'Wiggle your fingers!', 'hands'], toes: ['We have ten toes.', 'Wiggle your toes!', 'hands'],
  teeth: ['Teeth help us chew.', 'Show me a toothy smile!', 'face'],
  elbow: ['Elbows help our arms bend.', 'Bend and stretch your elbows!', 'body'], shoulder: ['Shoulders join our arms to our body.', 'Shrug your shoulders!', 'body'],
  wrist: ['Wrists help our hands turn.', 'Roll your wrists!', 'hands'], ankle: ['Ankles help our feet move.', 'Circle your ankles!', 'body'],
  chin: ['Your chin is under your mouth.', 'Touch your chin!', 'face'], cheeks: ['Cheeks are soft and round.', 'Puff out your cheeks!', 'face'],
  heart: ['Your heart pumps blood all around.', 'Jump, then feel your heart beat!', null], lungs: ['Lungs fill with air when we breathe.', 'Breathe in big, breathe out slow!', null],
  bones: ['Bones hold us up, like a frame.', 'Stand tall and strong!', 'body'],
};
const your = (p) => `your ${p}`;
const NOTOUCH = ['heart', 'lungs', 'bones', 'teeth'];
// A simple, friendly drawing of two lungs (not an anatomical picture).
const LUNGS = '<svg class="kit-draw" viewBox="0 0 100 100" role="img" aria-label="lungs"><rect x="46" y="8" width="8" height="34" rx="4" fill="#F2A5A0"/>' +
  '<path d="M50 38 q-6 4 -10 10" stroke="#F2A5A0" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 38 q6 4 10 10" stroke="#F2A5A0" stroke-width="7" fill="none" stroke-linecap="round"/>' +
  '<path d="M40 30 q-26 6 -28 44 q0 16 14 14 q16 -2 18 -14 z" fill="#F48FB1"/><path d="M60 30 q26 6 28 44 q0 16 -14 14 q-16 -2 -18 -14 z" fill="#F48FB1"/></svg>';
const partPic = (p) => p === 'heart' ? shape('heart', 'red') : p === 'lungs' ? LUNGS : P(B[p][2], p);
const part = (p, quiz, i = 0, meet = null) => ({ key: p, word: p, pic: partPic(p), find: false, meet: meet || (p === 'teeth' ? 'Teeth! Show me your teeth.' : `${cap(p)}! Touch ${your(p)}.`),
  chips: [['🔊', `${cap(p)}. Say it with me!`, p], ...(NOTOUCH.includes(p) ? [] : [['👉', `Touch ${your(p)}!`]]), ['❓', B[p][0]], ['🤸', B[p][1]], ['⭐', STARS[i % 3]]], quiz });
const sense = (p, ok = false) => named(P(B[p][2], p), p, ok);      // eyes, nose, mouth, ears, hands as picture choices

// ── SEEDLING ──
const HEAD = 'Head, shoulders, knees and toes, knees and toes. Head, shoulders, knees and toes, knees and toes. And eyes and ears and mouth and nose. Head, shoulders, knees and toes, knees and toes!';
const seedling = {
  items: [
    part('eyes', [find('What do we see with?', [sense('eyes', true), sense('hands')]), act('Blink, blink!', P('see', 'eyes'))], 0),
    part('nose', [find('Find the nose.', [sense('nose', true), sense('ears')])], 1),
    part('mouth', [find('Find the mouth.', [sense('mouth', true), sense('eyes')])], 2),
    part('ears', [find('What do we hear with?', [sense('ears', true), sense('mouth')])], 0),
    part('hands', [find('What do we clap with?', [sense('hands', true), sense('ears')]), act('Clap, clap, clap!', P('hands'))], 1),
  ],
  stories: [
    { after: 'mouth', pic: P('body', 'a person standing'), text: HEAD,
      question: { question: 'Where are the eyes?', options: [sense('eyes', true), sense('hands')] },
      challenge: 'Touch your nose, then your ears!', grownUp: "Play 'Where's your…?' at bath time or dressing time. Name each part as you wash or dress it." },
    { after: 'hands', pic: P('see', 'eyes'), text: 'Bamboo wakes up. Bamboo rubs his eyes and wiggles his nose. Good morning, Bamboo!',
      question: { question: 'What did Bamboo rub?', options: [sense('eyes', true), sense('ears')] }, challenge: 'Touch your nose, then your ears!' },   // "ears" [build]: feet share the hands picture
  ],
};

// ── SPROUT ──
const routine = (key, word, picture, fact, action, quiz) => ({ key, word, pic: picture, find: false, meet: `${cap(word)}.`,
  chips: [['🔊', `${cap(word)}. Say it with me!`], ['❓', fact], ['🤸', action], ['⭐', 'Great learning!']], quiz });
const sprout = {
  items: [
    part('feet', [act('Stamp your feet!', P('hands', 'hands and feet'))], 0),
    part('tummy', [act('Pat your tummy!', P('body', 'a person standing'))], 1),
    part('knees', [act('Touch your knees. Now bend them!', P('body', 'a person standing'))], 2),
    part('fingers', [howMany('How many fingers on two hands?', P('hands', 'two hands'), [10, 5, 2])], 0),
    part('toes', [act('Wiggle your toes!', P('hands', 'hands and feet'))], 1),
    part('teeth', [act('Show me a toothy smile!', P('face', 'a smiling face'))], 2),
    routine('wash-hands', 'wash hands', P('wash', 'washing hands'), 'Soap and water wash away germs.', 'Rub, rub, rub your hands!',
      [find('What do we use to wash hands?', heard(['soap and water', 'sand', 'paper'])), find('What comes first?', heard(['wet hands', 'dry hands']))]),
    routine('brush-teeth', 'brush teeth', P('brush', 'brushing teeth'), 'Brush your teeth in the morning and at night.', 'Brush, brush in little circles!',
      [find('When do we brush teeth?', heard(['morning and night', 'never'])), find('What helps us chew?', heard(['teeth', 'knees', 'toes']))]),
  ],
  stories: [
    { after: 'fingers', pic: P('brush', 'brushing teeth'), text: 'Coco is ready for bed. Coco brushes his teeth: brush, brush, brush. He puts on his pyjamas. Goodnight, sleepy Coco!',
      question: { question: 'What did Coco brush?', options: heard(['teeth', 'hair', 'feet']) },
      challenge: 'Wash your hands while you sing a song!', grownUp: 'Sing one song while washing hands (about 20 seconds) so your child knows how long to rub.' },
    { after: 'brush-teeth', pic: P('wash', 'washing hands'), text: 'Clover plays in the garden. Her hands get muddy. She washes them with soap and water. Now her hands are clean!',
      question: { question: 'How did Clover clean her hands?', options: heard(['soap and water', 'a towel only', 'sand']) }, challenge: 'Wash your hands while you sing a song!' },
  ],
};

// ── BLOSSOM ──
const S = { see: 'eyes', hear: 'ears', smell: 'nose', taste: 'tongue', touch: 'fingers' };
const senses = (list) => list.map((s, i) => named(P(s, S[s]), S[s], i === 0));
const bl = (key, tab, word, picture, fact, action, quiz) => ({ key, tab, word, pic: picture, find: false, meet: word,
  chips: [['🔊', 'Say it with me!'], ...(fact ? [['❓', fact]] : []), ...(action ? [['🤸', action]] : []), ['⭐', 'Super senses!']], quiz });
const blossom = {
  items: [
    bl('see', 'see', 'I see with my eyes.', P('see', 'looking at a rainbow'), 'Some people wear glasses to see clearly.', 'Look up. Look down!',   // action [build]
      [find('Which sense do you use to see a rainbow?', senses(['see', 'hear', 'smell']))]),   // [build]
    bl('hear', 'hear', 'I hear with my ears.', P('hear', 'listening to a bell'), 'Some people use hearing aids to hear.', 'Cup your ears and listen!',
      [find('Which sense do you use to hear a bell?', senses(['hear', 'smell', 'taste']))]),
    bl('smell', 'smell', 'I smell with my nose.', P('smell', 'smelling a flower'), 'Our nose tells us when something smells nice.', 'Sniff, sniff!',   // fact [build]
      [find('Which sense tells you a flower smells nice?', senses(['smell', 'see', 'touch']))]),
    bl('taste', 'taste', 'I taste with my tongue.', P('taste', 'tasting a lemon'), 'Lemons taste sour, mangoes taste sweet.', 'Pretend to taste a lemon!',   // action [build]
      [find('Which sense tells you a lemon is sour?', senses(['taste', 'hear', 'see']))]),   // [build]
    bl('touch', 'touch', 'I feel with my fingers.', P('touch', 'touching a soft blanket'), 'Our fingers can feel soft, hard, hot and cold.', 'Wiggle your fingers!',
      [find('A soft blanket. Taste or touch?', senses(['touch', 'taste']))]),
    bl('growing', 'growing', 'Baby, child, grown-up.', nopic('Baby, child, grown-up'), 'Everyone was a baby once!', 'Curl up small. Now stretch up tall!',   // action [build]
      [find('Who is youngest?', heard(['a baby', 'a child', 'a grown-up']))]),
    bl('wash-steps', 'washing', 'Wet, soap, rub, rinse, dry.', P('wash', 'washing hands'), 'Soap and water wash away germs.', 'Rub, rub, rub your hands!',
      [find('After soap, what next?', heard(['rub', 'dry', 'wet']))]),
    bl('water', 'water', 'Water keeps us healthy.', P('water', 'a glass of water'), 'We drink water when we are thirsty.', 'Pretend to drink a big glass of water!',   // [build]
      [find('Which one do we drink?', pics([['water', 'water'], ['sock', 'a sock'], ['stone', 'a stone']]))]),   // [build]
    bl('sleep', 'sleep', 'Sleep helps us grow.', P('bed', 'a bed'), 'Our bodies rest while we sleep.', 'Stretch and yawn!',   // [build]
      [find('What helps us grow?', pics([['bed', 'sleep'], ['boots', 'boots'], ['car', 'a toy car']]))]),
    bl('move', 'moving', 'Moving makes us strong.', P('star', 'a star jump'), 'We can move in lots of different ways.', 'Stretch like a star!',   // [build]
      [act('Stretch like a star!', P('star', 'a star jump'))]),   // [build]
    bl('different', 'different', 'Bodies are all different.', row(P('see', 'a person with glasses'), P('hear', 'a person with a hearing aid'), P('touch', 'a person in a wheelchair')), 'Being different is what makes us special.', null,
      [act('Give yourself a big hug!', P('touch', 'a person in a wheelchair'))]),   // [build]
  ],
  stories: [
    { after: 'touch', pic: P('beach', 'the beach'), text: 'Ali goes to the beach with his grandma. He sees the blue sea. He hears the waves: whoosh! He smells the salty air. He feels the warm sand between his toes. "My senses are busy today!" says Ali.',
      question: { question: 'What did Ali smell?', options: heard(['salty air', 'cake', 'a flower']) },   // third choice [build]
      challenge: 'Go on a sense walk: find something soft, something loud, something that smells nice!',
      grownUp: 'Put three things in a bag (a spoon, a sock, a leaf). Your child feels and guesses without looking.' },
    { after: 'different', pic: P('water', 'a glass of water'), text: 'Mina was thirsty after playing. She drank a big glass of water. Then she washed her hands for lunch. At night she went to bed early. "Sleep helps me grow!" said Mina.',   // [build]
      question: { question: 'What did Mina drink?', options: pics([['water', 'water'], ['milk', 'milk'], ['lemon', 'a lemon']]) },
      challenge: 'Go on a sense walk: find something soft, something loud, something that smells nice!' },
  ],
};

// ── BLOOM ──
const readQ = (w, list) => ({ ...find(`Find the word ${w}.`, words(list)), read: true, speak: [`Find the word ${w}.`] });   // word choices [build]
const bm = (p, i, sentence, quiz) => ({ ...part(p, quiz, i, sentence), chips: [['🔊', `${cap(p)}. Say it with me!`, p], ['📖', `Read it with me: ${p}.`], ['❓', B[p][0]], ['🤸', B[p][1]], ['⭐', STARS[i % 3]]] });
const habit = (key, tab, word, picture, action, quiz) => ({ key, tab, word, pic: picture, find: false, meet: word,
  chips: [['🔊', 'Say it with me!'], ['📖', 'Read it with me!'], ...(action ? [['🤸', action]] : []), ['⭐', 'You are a body expert!']], quiz });
const bloom = {
  items: [
    bm('elbow', 0, 'Your elbow helps your arm bend.', [readQ('elbow', ['elbow', 'egg', 'ankle', 'yellow']), act('Touch your elbow!', P('body', 'a person standing'))]),
    bm('shoulder', 1, 'Shoulders join your arms to your body.', [readQ('shoulder', ['shoulder', 'shower', 'shell', 'should'])]),
    bm('wrist', 2, 'Wrists help your hands turn.', [readQ('wrist', ['wrist', 'rest', 'list', 'wrong']), act('Roll your wrists!', P('hands', 'two hands'))]),
    bm('ankle', 0, 'Ankles help your feet move.', [readQ('ankle', ['ankle', 'apple', 'uncle', 'angle'])]),
    bm('chin', 1, 'Your chin is under your mouth.', [readQ('chin', ['chin', 'chip', 'shin', 'thin'])]),
    bm('cheeks', 2, 'Cheeks are soft and round.', [readQ('cheeks', ['cheeks', 'chicks', 'cheese', 'checks']), act('Puff out your cheeks!', P('face', 'a face'))]),
    bm('heart', 0, 'Your heart pumps blood around your body.', [find('What pumps blood around your body?', heard(['heart', 'lungs', 'bones', 'teeth'])),
      find('Feel your heart after jumping. Is it…?', heard(['faster', 'slower', 'stopped', 'the same']))]),
    bm('lungs', 1, 'Lungs fill with air when you breathe.', [find('What fills with air?', heard(['lungs', 'heart', 'elbow', 'tummy']))]),
    bm('bones', 2, 'Bones are strong and hold you up.', [find('What holds you up, like a frame?', heard(['bones', 'hair', 'cheeks', 'lungs'])), readQ('knee', ['knee', 'nose', 'neck', 'knot'])]),   // first question [build]
    habit('sun-safety', 'sun', 'Wear a hat in strong sun.', P('sun hat', 'a sun hat'), 'Pretend to put on your sun hat!',
      [find("Which helps your body when it's sunny?", pics([['sun hat', 'a sun hat'], ['jumper', 'a woolly jumper'], ['coat', 'a warm coat'], ['boots', 'wellies']]))]),   // last three choices [build]
    habit('drink-water', 'water', 'Drink water when you play outside.', P('bottle', 'a water bottle'), 'Pretend to drink some water!',
      [find('Which is a healthy habit?', heard(['drinking water', 'staying up very late', 'skipping sleep', 'never moving']))]),   // last choice [build]
    habit('exercise', 'exercise', 'Run, jump and dance every day.', P('star', 'a star jump'), 'Jump, jump, jump!',
      [act('Run on the spot. Then feel your heart!', P('star', 'a star jump'))]),   // [build]
    habit('rest', 'rest', 'Rest when your body feels tired.', P('bed', 'a bed'), 'Sit still and breathe slowly.',
      [find('What helps a tired body?', heard(['a rest', 'running faster', 'shouting', 'skipping sleep']))]),   // [build]
    habit('unwell', 'feeling unwell', 'Tell a grown-up if you feel unwell.', nopic('Tell a grown-up'), null,
      [find('Who can help when someone feels unwell?', heard(['a grown-up', 'a toy', 'a bird', 'nobody']))]),   // [build]
  ],
  stories: [
    { after: 'cheeks', pic: P('body', 'a person standing'), text: 'Tom played a pointing game with his dad. "Touch your elbow!" said Dad. Tom touched his elbow. "Touch your ankle!" said Dad. Tom bent down and touched his ankle. "You know your body!" said Dad.',   // [build]
      question: { question: 'What did Tom touch first?', options: heard(['his elbow', 'his ankle', 'his chin', 'his wrist']) },
      challenge: 'Jump 20 times, then feel your heart!', grownUp: 'Feel your heartbeats together before and after a run. Talk about why it changes.' },
    { after: 'unwell', pic: row(P('sun hat', 'a sun hat'), P('bottle', 'a water bottle')), text: 'On sports day, Sara put on her sun hat. She filled her water bottle. First came the hopping race on one foot. Then came the beanbag throw with a strong arm. Sara felt her heart beating fast. She sat in the shade and drank her water. Soon she felt ready for the next race. "My body is amazing!" said Sara.',
      question: { question: 'Why did Sara sit in the shade?', options: heard(['to rest and cool down', 'to sleep', 'to hide', 'to eat']) }, challenge: 'Jump 20 times, then feel your heart!' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'body', subject: 'Me & My Body', icon: '🧒', colour: '#FCDDC5',
  fallbackChips: [['🤸', "Let's wiggle together!"], ['⭐', 'Great learning! Keep going.']],
  stages: { seedling, sprout, blossom, bloom },
});
