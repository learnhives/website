// js/lessons/colours.js — Colours, all four stages.
// Content: project files, content/04-colours.md (draft of 14 Dec 2026).
// A colour is always shown on a real thing. Red against green is never the only choice (colour vision).
// Seedling matches 5 colours · Sprout names 8 and sorts · Blossom mixes, light and dark, rainbow ·
// Bloom reads colour words, shades, warm and cool.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, swatch, wordTile, opt, named, find, qpic, shuffle, COLOURS } from './kit.js';

const PIC = {
  strawberry: 'fruits/strawberry', banana: 'fruits/banana', ball: 'things/ball', peas: 'vegetables/peas', flamingo: 'birds/flamingo',
  tomato: 'vegetables/tomato', corn: 'vegetables/corn', blueberries: 'fruits/blueberries', cucumber: 'vegetables/cucumber',
  orange: 'fruits/orange', carrot: 'vegetables/carrot', grapes: 'fruits/grapes', aubergine: 'vegetables/aubergine',
  coconut: 'fruits/coconut', bear: 'wild-animals/bear', crow: 'birds/crow', elephant: 'wild-animals/elephant',
  sky: 'nature/sky', night: 'nature/night-sky', rainbow: 'nature/rainbow', leaves: 'nature/leaves', snow: 'nature/snow', cloud: 'nature/cloud',
  sunset: 'nature/sunset', sea: 'nature/sea', frog: 'nature/frog-on-leaf', swan: 'birds/swan', apple: 'fruits/apple', duck: 'farm-animals/duck',
  tree: 'nature/tree', cat: 'farm-animals/cat', rock: 'nature/rock', boat: 'transport/boat',
};
const NAME = { ball: 'blue ball', night: 'night sky', frog: 'frog on a leaf' };
const P = (n) => pic(PIC[n], NAME[n] || n);
const O = (n, ok = false) => opt(P(n), NAME[n] || n, ok);
const things = (names) => names.map((n, i) => O(n, i === 0));

// Extra paint colours for shades.
const TINT = { ...COLOURS, 'light blue': '#A9D4F5', 'dark blue': '#1B4F9C', navy: '#0E2A5C', 'light green': '#A8E0A0', 'dark green': '#1E6B2E', violet: '#7A4FBF', indigo: '#3F3A9E' };
const sw = (c) => swatch(TINT[c] || c).replace(/aria-label="[^"]*"/, `aria-label="${c}"`);
const S = (c, ok = false) => named(sw(c), c, ok);                               // a paint splash the child can hear named
const splashes = (names) => names.map((n, i) => S(n, i === 0));
const row = (...parts) => `<span class="kit-mix">${parts.join('')}</span>`;
const mix = (a, b, c) => row(sw(a), '<b>+</b>', sw(b), '<b>=</b>', sw(c));
const withPic = (c, n) => row(sw(c), P(n));
const pattern = (cols) => row(...cols.map(sw), '<b>?</b>');

const say = (c) => ['🔊', `${c[0].toUpperCase() + c.slice(1)}. Say it with me!`, c];

// ── SEEDLING: five colours, each on one thing ──
const seed = (key, thing, meet, wrong, chips) => ({ key, word: key[0].toUpperCase() + key.slice(1), pic: withPic(key, thing), backPic: P(thing), meet,
  chips: [say(key), ...chips], quiz: [find(`Find ${key}.`, things([thing, wrong]), { image: sw(key) })] });
const seedling = {
  items: [
    seed('red', 'strawberry', 'Red. A red strawberry!', 'banana',
      [['🎨', 'A strawberry is red.'], ['❓', 'Apples can be red too.'], ['🤸', 'Touch something red!'], ['⭐', 'Red-y, steady, well done!']]),
    seed('yellow', 'banana', 'Yellow. A yellow banana!', 'ball',
      [['🎨', 'A banana is yellow.'], ['❓', 'The sun looks yellow.'], ['🤸', 'Wave like the sunshine!'], ['⭐', 'Bright work!']]),
    { ...seed('blue', 'ball', 'Blue. A blue ball!', 'strawberry',
      [['🎨', 'This ball is blue.'], ['❓', 'The sky is blue on a sunny day.'], ['🤸', 'Reach up to the blue sky!'], ['⭐', 'Lovely looking!']]),
      quiz: [find('Find blue.', things(['ball', 'strawberry']), { image: sw('blue') }),
        find('Which is the same colour?', things(['strawberry', 'ball']), { image: sw('red') })] },
    seed('green', 'peas', 'Green. Green peas!', 'flamingo',
      [['🎨', 'Peas are green.'], ['❓', 'Grass and leaves are green.'], ['🤸', 'Hop like a green frog!'], ['⭐', 'Great finding!']]),
    seed('pink', 'flamingo', 'Pink. A pink flamingo!', 'banana',
      [['🎨', 'The flamingo is pink.'], ['❓', 'Some flowers are pink.'], ['🤸', 'Stand on one leg like a flamingo!'], ['⭐', 'Pink and perfect!']]),
  ],
  stories: [
    { after: 'blue', pic: row(sw('red'), sw('yellow'), sw('blue'), sw('green')), text: 'Red and yellow, blue and green, the brightest colours you have seen!',
      question: { question: 'Where is blue?', options: things(['ball', 'banana']) },
      challenge: 'Find something red at home!',
      grownUp: 'Name colours as you dress: "Your blue socks, your yellow top." Ask "Which one is blue?" rather than "What colour is this?"' },
    { after: 'pink', pic: P('flamingo'), text: '{buddy} sees a pink flamingo. The flamingo stands by green grass. Pink and green, so pretty!',
      question: { question: 'What was pink?', options: things(['flamingo', 'peas']) },
      challenge: 'Find something red at home!' },
  ],
};

// ── SPROUT: eight colours, two things each; sorting and patterns ──
const two = (key, a, b, meet, chips, quiz) => ({ key, word: key, pic: row(P(a), P(b)), backPic: sw(key), meet,
  chips: [say(key), ...chips, ['⭐', 'Colourful work!']], quiz });
const sort = (question, cols, items) => ({ type: 'sort', question,
  groups: cols.map(c => ({ key: c, e: sw(c), l: c })), items: shuffle(items.map(([n, g]) => ({ e: P(n), l: NAME[n] || n, g }))) });
const sprout = {
  items: [
    two('red', 'strawberry', 'tomato', 'Red. A red tomato and strawberry.',
      [['🎨', 'A strawberry is red.'], ['❓', 'Tomatoes are red too!'], ['🤸', 'Touch something red!']],
      [find('Which is the same colour as the tomato?', things(['strawberry', 'banana', 'peas']), { image: qpic(P('tomato')) })]),
    two('yellow', 'banana', 'corn', 'Yellow. Yellow banana, yellow corn.',
      [['🎨', 'A banana is yellow.'], ['❓', 'Corn is yellow too!'], ['🤸', 'Wave like the sunshine!']],
      [find('Which one is not yellow?', things(['blueberries', 'banana', 'corn']))]),
    two('blue', 'blueberries', 'ball', 'Blue. Blue berries and a blue ball.',
      [['🎨', 'This ball is blue.'], ['❓', 'The sky is blue on a sunny day.'], ['🤸', 'Reach up to the blue sky!']],
      [find('Red, yellow, red, yellow. What comes next?', splashes(['red', 'yellow', 'blue']), { image: pattern(['red', 'yellow', 'red', 'yellow']) })]),
    two('green', 'peas', 'cucumber', 'Green. Green peas, green cucumber.',
      [['🎨', 'Peas are green.'], ['❓', 'Grass and leaves are green.'], ['🤸', 'Hop like a green frog!']],
      [find('Which is the same colour as the cucumber?', things(['peas', 'carrot', 'grapes']), { image: qpic(P('cucumber')) }),
        () => sort('Which colour? Tap yellow or blue.', ['yellow', 'blue'], [['banana', 'yellow'], ['ball', 'blue'], ['corn', 'yellow'], ['blueberries', 'blue']])]),   // [build] from the Sprout goal "sorts by colour"
    two('orange', 'orange', 'carrot', 'Orange. An orange and a carrot.',
      [['🎨', 'An orange is orange. So is a carrot!'], ['❓', 'Orange is a colour and a fruit.'], ['🏠', 'Can you find something orange?'], ['🤸', 'Peel a pretend orange!']],
      [find('Find orange.', things(['carrot', 'cucumber', 'blueberries']), { image: sw('orange') })]),
    two('purple', 'grapes', 'aubergine', 'Purple. Purple grapes and aubergine.',
      [['🎨', 'Grapes can be purple.'], ['❓', 'Mix red and blue to make purple.'], ['🤸', 'Squish pretend grapes!']],
      [find('Find purple.', things(['grapes', 'orange', 'banana']), { image: sw('purple') }),
        find('Blue, blue, orange, blue, blue. What comes next?', splashes(['orange', 'blue', 'purple']), { image: pattern(['blue', 'blue', 'orange', 'blue', 'blue']) })]),
    two('brown', 'coconut', 'bear', 'Brown. A brown coconut and bear.',
      [['🎨', 'A coconut is brown and hairy.'], ['❓', 'Tree trunks are brown.'], ['🤸', 'Stand still like a tree trunk!']],
      [find('Find brown.', things(['coconut', 'strawberry', 'ball']), { image: sw('brown') })]),
    { ...two('black', 'crow', 'crow', 'Black. A black crow.',
      [['🎨', 'A crow is black.'], ['❓', 'The night sky looks black.'], ['🤸', 'Close your eyes. Is it dark?']],
      [find('Find black.', things(['crow', 'banana', 'carrot']), { image: sw('black') }),
        () => sort('Which colour? Tap orange or purple.', ['orange', 'purple'], [['carrot', 'orange'], ['grapes', 'purple'], ['orange', 'orange'], ['aubergine', 'purple']])]),   // [build]
      pic: P('crow') },
  ],
  stories: [
    { after: 'green', pic: P('grapes'), text: '{buddy} goes to the market. {buddy} gets an orange carrot and purple grapes. Then {buddy} finds yellow corn. What a colourful bag!',
      question: { question: 'What was purple?', options: things(['grapes', 'carrot', 'corn']) },
      challenge: 'Sort your toys into colour groups!', grownUp: 'Sort the washing by colour together: "All the blue things here."' },
    { after: 'black', pic: P('crow'), text: 'A black crow sits on a brown tree. It sees a blue ball in the grass. "Caw!" says the crow. The ball rolls down the green hill.',
      question: { question: 'What colour was the ball?', options: splashes(['blue', 'brown', 'black']) },
      challenge: 'Sort your toys into colour groups!' },
  ],
};

// ── BLOSSOM: mixing, light and dark, rainbow ──
const RAINBOW = ['red', 'orange', 'yellow', 'green', 'blue'];
const made = (key, a, b, c, thing, word, meet, others) => ({ key, tab: c, word, pic: mix(a, b, c), backPic: P(thing), meet,
  chips: [['🔊', word], ['🎨', `What two colours made ${c}? ${a[0].toUpperCase() + a.slice(1)} and ${b}!`], ['🤸', 'Mix with your hands: swirl, swirl!'], ['⭐', 'Artist at work!']],
  quiz: [find(`${a[0].toUpperCase() + a.slice(1)} and ${b} make which colour?`, splashes([c, ...others]), { image: row(sw(a), '<b>+</b>', sw(b)) })] });
const blossom = {
  items: [
    made('red-yellow', 'red', 'yellow', 'orange', 'orange', 'Red and yellow make orange.', 'Red and yellow mix. Orange!', ['green', 'purple']),
    made('yellow-blue', 'yellow', 'blue', 'green', 'peas', 'Yellow and blue make green.', 'Yellow and blue mix. Green!', ['orange', 'pink']),
    made('red-blue', 'red', 'blue', 'purple', 'grapes', 'Red and blue make purple.', 'Red and blue mix. Purple!', ['brown', 'orange']),
    made('red-white', 'red', 'white', 'pink', 'flamingo', 'Red and white make pink.', 'Red and white mix. Pink!', ['orange', 'grey']),
    made('black-white', 'black', 'white', 'grey', 'elephant', 'Black and white make grey.', 'Black and white mix. Grey!', ['pink', 'brown']),
    { key: 'light', tab: 'light', word: 'Add white to make light.', pic: mix('blue', 'white', 'light blue'), backPic: P('sky'), meet: 'Add white. The colour gets lighter.',
      chips: [['🔊', 'Add white to make light.'], ['❓', 'Pastel colours have lots of white.'], ['🏠', 'Find something light and something dark!'], ['⭐', 'Artist at work!']],
      quiz: [find('Which one is lighter?', splashes(['light blue', 'dark blue', 'navy']))] },
    { key: 'dark', tab: 'dark', word: 'Add black to make dark.', pic: mix('blue', 'black', 'dark blue'), backPic: P('night'), meet: 'Add black. The colour gets darker.',
      chips: [['🔊', 'Add black to make dark.'], ['❓', 'The sky is dark at night.'], ['🏠', 'Find something light and something dark!'], ['⭐', 'Artist at work!']],   // ❓ [build]
      quiz: [find('Which one is dark?', things(['night', 'sky', 'snow'])),
        () => ({ type: 'sort', question: 'Light or dark? Tap the group.', groups: [{ key: 'light', e: sw('light blue'), l: 'light' }, { key: 'dark', e: sw('navy'), l: 'dark' }],
          items: shuffle([{ e: P('sky'), l: 'sky', g: 'light' }, { e: P('night'), l: 'night sky', g: 'dark' }, { e: P('snow'), l: 'snow', g: 'light' }, { e: P('crow'), l: 'crow', g: 'dark' }]) })] },
    { key: 'rainbow', tab: 'rainbow', word: 'Red, orange, yellow, green, blue…', pic: P('rainbow'), meet: 'Red, orange, yellow, green, blue, indigo, violet!',
      chips: [['🔊', 'Red, orange, yellow, green, blue, indigo, violet!'], ['❓', 'A rainbow needs sun and rain.'], ['🤸', 'Draw a big rainbow in the air!'], ['⭐', 'Artist at work!']],   // 🤸 [build]
      quiz: [find('Red, orange, yellow. What comes next?', splashes(['green', 'blue', 'purple']), { image: pattern(['red', 'orange', 'yellow']) }),
        { type: 'order', question: 'Make the rainbow. Tap the colours in order, red first.', items: RAINBOW.map(c => ({ e: sw(c), l: c })) }] },
    { key: 'nature-green', tab: 'greens', word: 'Leaves are many greens.', pic: P('leaves'), meet: 'So many greens in nature!',
      chips: [['🔊', 'Leaves are many greens.'], ['❓', 'Some leaves are light green. Some are dark green.'], ['🏠', 'Find two different greens!'], ['⭐', 'Artist at work!']],   // ❓ 🏠 [build]
      quiz: [find('Which one is dark green?', splashes(['dark green', 'light green', 'yellow']))] },   // [build]
    { key: 'white', tab: 'white', word: 'Snow and clouds are white.', pic: row(P('snow'), P('cloud')), backPic: sw('white'), meet: 'White. Clouds and snow are white.',
      chips: [['🔊', 'White. Say it with me!', 'white'], ['❓', 'Milk is white too.'], ['🤸', 'Float like a soft cloud!'], ['⭐', 'Artist at work!']],   // ❓ 🤸 [build]
      quiz: [find('Which one is white?', things(['snow', 'night', 'banana']))] },   // [build]
    { key: 'grey', tab: 'grey', word: 'Elephants are grey.', pic: P('elephant'), backPic: sw('grey'), meet: 'Grey. A grey elephant.',
      chips: [['🔊', 'Grey. Say it with me!', 'grey'], ['❓', 'Rain clouds are often grey.'], ['🤸', 'Swing your arm like a trunk!'], ['⭐', 'Artist at work!']],   // 🤸 [build]
      quiz: [find('Which one is grey?', things(['elephant', 'flamingo', 'banana']))] },
  ],
  stories: [
    { after: 'black-white', pic: P('sunset'), text: 'Omar has red paint and yellow paint. He wants to paint the sun. Swirl, swirl, he mixes them! "Orange!" he shouts. He paints an orange sunset. Then he adds a little white for the clouds.',
      question: { question: 'What did he paint?', options: things(['sunset', 'tree', 'cat']) },
      challenge: 'Mix two colours with paint or playdough!', grownUp: 'Put a little red and yellow paint in a sealed bag and let your child squish it to make orange. No mess!' },
    { after: 'grey', pic: P('rainbow'), text: 'After the rain, the sun comes out. Priya looks up at the sky. A rainbow! She names the colours: red, orange, yellow, green, blue. "Where does it go?" she asks her grown-up. "Let\'s go and look!"',
      question: { question: 'What came after the rain?', options: things(['rainbow', 'snow', 'night']) },
      challenge: 'Mix two colours with paint or playdough!' },
  ],
};

// ── BLOOM: reading colour words, shades, warm and cool ──
const word = (w, ok = false) => ({ e: wordTile(w), l: '', say: w, c: ok });
const readWord = (c, thing, sentence, others) => ({ key: 'read-' + c, tab: c, word: sentence, pic: row(wordTile(c), P(thing)), meet: sentence.replace(':', '.'),
  chips: [['🔊', `Read it with me: ${c}.`], ['📖', `Find the letters ${c.split('').join('-')}.`], ['⭐', 'Super reading!']],
  quiz: [{ ...find('Read the word. Tap the colour.', splashes([c, ...others]).map(o => ({ ...o, say: false, name: o.say })), { image: wordTile(c) }), read: true, speak: [c] }] });
const bloom = {
  items: [
    readWord('red', 'tomato', 'red: a red tomato', ['blue', 'yellow', 'black']),
    readWord('blue', 'ball', 'blue: a blue ball', ['brown', 'black', 'red']),
    readWord('green', 'leaves', 'green: a green leaf', ['grey', 'blue', 'yellow']),
    readWord('yellow', 'banana', 'yellow: a yellow banana', ['pink', 'green', 'white']),
    readWord('black', 'crow', 'black: a black crow', ['blue', 'brown', 'white']),
    { ...readWord('white', 'swan', 'white: a white swan', ['black', 'yellow', 'pink']),
      quiz: [{ ...find('Read the words. Tap the picture.', things(['swan', 'crow', 'flamingo', 'duck'])), image: wordTile('a white swan'), read: true, speak: ['a white swan'] },
        { question: 'Find the word blue.', options: shuffle([word('blue', true), word('black'), word('brown'), word('red')]) }] },
    { key: 'shades', tab: 'shades', word: 'Light green, green, dark green.', pic: row(sw('light green'), sw('green'), sw('dark green')), meet: 'Light green, green, dark green.',
      chips: [['🔊', 'Light green, green, dark green.'], ['❓', 'One colour can be light or dark.'], ['🏠', 'Find a light colour and a dark colour!'], ['⭐', 'Super looking!']],   // ❓ 🏠 [build]
      quiz: [{ type: 'order', question: 'Light to dark. Tap the lightest first.', items: ['light green', 'green', 'dark green'].map(c => ({ e: sw(c), l: c })) }] },
    { key: 'warm', tab: 'warm', word: 'Red, orange and yellow feel warm.', pic: row(sw('red'), sw('orange'), sw('yellow')), backPic: P('sunset'), meet: 'Red, orange and yellow feel warm.',
      chips: [['🔊', 'Red, orange and yellow feel warm.'], ['❓', 'Warm colours remind us of the sun.'], ['⭐', 'Super colour science!']],
      quiz: [find('Which colours are warm?', [named(row(sw('red'), sw('orange'), sw('yellow')), 'red, orange, yellow', true), named(row(sw('blue'), sw('green'), sw('purple')), 'blue, green, purple')])] },
    { key: 'cool', tab: 'cool', word: 'Blue, green and purple feel cool.', pic: row(sw('blue'), sw('green'), sw('purple')), backPic: P('sea'), meet: 'Blue, green and purple feel cool.',
      chips: [['🔊', 'Blue, green and purple feel cool.'], ['❓', 'Cool colours remind us of water.'], ['⭐', 'Super colour science!']],
      quiz: [find('Which colours are cool?', [named(row(sw('blue'), sw('green'), sw('purple')), 'blue, green, purple', true), named(row(sw('red'), sw('orange'), sw('yellow')), 'red, orange, yellow')])] },   // [build] mirror of the warm question
    { key: 'describe', tab: 'describe', word: 'A shiny red apple.', pic: P('apple'), meet: 'A shiny red apple.',
      chips: [['🔊', 'A shiny red apple.'], ['🎨', 'Can you say: a shiny red apple?'], ['⭐', 'Super describing!']],
      quiz: [find('Red, red, blue, red, red, blue. What comes next?', splashes(['red', 'blue', 'green', 'yellow']), { image: pattern(['red', 'red', 'blue', 'red', 'red', 'blue']) })] },
    { key: 'camouflage', tab: 'hiding', word: 'Green frogs hide on green leaves.', pic: P('frog'), meet: 'Green frogs hide on green leaves.',
      chips: [['🔊', 'Green frogs hide on green leaves.'], ['❓', "Some animals' colours help them hide."], ['🤸', 'Crouch down small like a frog!'], ['⭐', 'Sharp eyes!']],   // 🤸 [build]
      quiz: [find('Where can a green frog hide best?', things(['leaves', 'snow', 'rock', 'sea']))] },   // [build] wording; the draft asks "Where is the frog hiding?"
    { key: 'artist', tab: 'artist', word: 'Artists choose colours to show feelings.', pic: row(P('sunset'), P('sea')), meet: 'Artists choose colours to show feelings.',
      chips: [['🔊', 'Artists choose colours to show feelings.'], ['❓', 'Warm colours can feel happy. Cool colours can feel calm.'], ['⭐', 'Artist at work!']],   // ❓ [build]
      quiz: [find('Which picture has warm colours?', things(['sunset', 'sea', 'night']))] },   // [build]
  ],
  stories: [
    { after: 'artist', pic: P('sea'), text: 'Leo wanted to paint the sea. He took blue paint. "The sea is not just one blue," said Aisha. Leo added white to make light blue. He added a little black to make dark blue. Now the sea had waves of light and dark. A white boat sailed on top. "Now it looks real!" said Aisha.',
      question: { question: 'How did Leo make light blue?', options: [named(row(sw('blue'), '<b>+</b>', sw('white')), 'He added white', true), named(row(sw('blue'), '<b>+</b>', sw('black')), 'He added black'), named(row(sw('blue'), '<b>+</b>', sw('red')), 'He added red')] },
      challenge: 'Write or say three colour words you can see!', grownUp: 'Read colour words on crayons together, then ask your child to draw with only warm or only cool colours.' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'colours', subject: 'Colours', icon: '🎨', colour: '#FAD1DB',
  fallbackChips: [['🎨', 'What a lovely colour!'], ['⭐', 'Good looking! Keep going.']],
  stages: { seedling, sprout, blossom, bloom },
});
