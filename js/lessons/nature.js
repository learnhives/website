// js/lessons/nature.js — Nature & Seasons. Sprout, Blossom and Bloom only (no Seedling, decided 14 Dec 2026).
// Content: project files, content/12-nature-and-seasons.md (draft of 14 Dec 2026).
// Rules: weather is never scary · seasons depend on where you live (UAE, India, UK each get a card) ·
// experiments are watching-only or with a grown-up, no heat, fire or electricity.
// Pictures not taken yet (windy trees, shadow, desert, spring blossom, swimsuit, coin, key, bird feeder) are replaced by
// the nearest picture we have or by a plain name card. Moon shapes, recycling bins and Earth are drawn here.
// NOT BUILT YET: picture retell of the two Blossom experiments.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, nopic, named, find, row, wordTile } from './kit.js';

const PATH = {
  sun: 'nature/sunny-sky', rain: 'nature/rain', cloud: 'nature/cloud', rainbow: 'nature/rainbow', snow: 'nature/snow', day: 'nature/sky', night: 'nature/night-sky',
  moon: 'nature/moon', tree: 'nature/tree', leaves: 'nature/leaves', stone: 'nature/stone', rock: 'nature/rock', log: 'nature/log',
  kite: 'things/kite', 'sun hat': 'things/sun-hat', coat: 'things/coat', raincoat: 'things/raincoat', wellies: 'things/wellies', jumper: 'things/jumper',
  beach: 'places/beach', flower: 'common/flower', bee: 'common/queen-bee', seeds: 'growing/seeds', water: 'things/bowl-of-water', ice: 'things/ice-cube',
  duck: 'things/rubber-duck', 'paper boat': 'things/paper-boat', lamp: 'things/lamp', tin: 'things/tin', pan: 'things/pan', sock: 'things/sock',
  'wooden spoon': 'things/wooden-spoon', 'metal spoon': 'things/spoon', 'plastic cup': 'things/plastic-cup', 'glass jar': 'things/glass-jar', 'wooden block': 'things/wooden-block',
  'watering can': 'things/watering-can', tap: 'things/tap', bird: 'birds/sparrow', fish: 'sea/fish', banana: 'fruits/banana',
};
const P = (n, alt = n) => pic(PATH[n], alt);
const pics = (list) => list.map((x, i) => { const [n, say] = Array.isArray(x) ? x : [x, x]; return named(P(n, say), say, i === 0); });
const heard = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 }));
const words = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: false, name: w, c: i === 0 }));
const move = (line, image) => ({ type: 'move', question: `${line} Tap the tick when you have done it.`, image });

// Drawn pictures
const svg = (label, body, vb = '0 0 100 100') => `<svg class="kit-draw" viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;
const SKY = '<rect width="100" height="100" rx="12" fill="#1F2A56"/>';
const MOON = {
  crescent: svg('crescent moon', SKY + '<path d="M62 18 a34 34 0 1 0 0 64 a27 27 0 1 1 0 -64z" fill="#F6E7A6"/>'),
  half: svg('half moon', SKY + '<path d="M50 16 a34 34 0 0 0 0 68z" fill="#F6E7A6"/>'),
  full: svg('full moon', SKY + '<circle cx="50" cy="50" r="34" fill="#F6E7A6"/>'),
};
const bin = (x, c) => `<rect x="${x}" y="34" width="46" height="56" rx="6" fill="${c}"/><rect x="${x - 4}" y="24" width="54" height="12" rx="5" fill="${c}"/>`;
const BINS = svg('three recycling bins', bin(10, '#2F7FD8') + bin(77, '#3DAA4B') + bin(144, '#F28C28'), '0 0 200 100');
const EARTH = svg('the Earth and the sun', '<circle cx="42" cy="50" r="30" fill="#F7C600"/><circle cx="150" cy="50" r="26" fill="#2F7FD8"/><path d="M150 24 a26 26 0 0 1 0 52z" fill="#1F2A56" opacity=".55"/><path d="M134 40 q10 -8 18 2 q-4 10 -14 8z M140 60 q8 -4 14 4 q-6 6 -12 2z" fill="#3DAA4B"/>', '0 0 200 100');

// ── SPROUT ── weather, what to wear, day and night
const w = (key, picture, meet, fact, wear, action, star, quiz) => ({ key, word: key, pic: picture, meet,
  chips: [['🔊', `${key[0].toUpperCase() + key.slice(1)}. Say it with me!`, key], ['❓', fact], ...(wear ? [['👕', wear]] : []), ...(action ? [['🤸', action]] : []), ['⭐', star]], quiz });
const sprout = {
  items: [
    w('sun', P('sun'), "Sun. It's sunny and warm!", 'Never look straight at the sun.', 'Wear a sun hat!', 'Stretch up like sunshine!', 'Sunny work!',
      [find("What do we wear when it's sunny?", pics([['sun hat', 'a sun hat'], ['coat', 'a warm coat'], ['wellies', 'wellies']]))]),
    w('rain', P('rain'), 'Rain. Drip, drop!', 'Plants drink the rain.', 'Wear a raincoat!', 'Tap your fingers like rain!', 'Great looking!',
      [find('Find the rain.', pics(['rain', 'sun', 'snow'])), find('What do we wear in the rain?', pics([['raincoat', 'a raincoat'], ['sun hat', 'a sun hat'], ['jumper', 'a jumper']]))]),   // "a jumper" [build]: no swimsuit picture
    w('cloud', P('cloud'), 'Cloud. Fluffy and white.', 'Clouds are made of tiny drops of water.', null, null, 'Great looking!',
      [find('Find the cloud.', pics(['cloud', 'rainbow', 'moon']))]),   // [build]
    w('wind', P('kite'), 'Wind. Whoosh!', "We can't see wind, but we feel it.", 'Zip up your jacket!', 'Sway like a tree in the wind!', 'Sunny work!',
      [find('Which one flies in the wind?', pics([['kite', 'a kite'], ['stone', 'a stone'], ['wellies', 'wellies']])), move('Sway like a tree in the wind!', P('kite'))]),   // [build]
    w('rainbow', P('rainbow'), 'Rainbow. So many colours!', 'Rainbows come when sun shines through rain.', null, null, 'Great looking!',
      [find('Which one has lots of colours?', pics(['rainbow', 'cloud', 'snow']))]),
    w('snow', P('snow'), 'Snow. Cold and white!', 'Snow is frozen water.', 'Wear a warm coat!', 'Shiver, brrr!', 'Sunny work!',
      [find('Which one is cold?', pics(['snow', 'sun', 'rainbow']))]),
    w('day', P('day'), 'Day. The sun is up.', 'In the day we play and learn.', null, null, 'Great looking!',
      [find('When do we play and learn?', pics(['day', 'night']))]),   // [build]
    w('night', P('night'), 'Night. The moon is up.', 'At night we sleep.', null, 'Curl up and sleep!', 'Sunny work!',
      [find('When do we see the moon?', pics(['night', 'day']))]),
  ],
  stories: [
    { after: 'wind', pic: P('raincoat'), text: 'In the morning, the sun is shining. Coco plays in the park. Then the clouds come and it rains. Coco puts on a raincoat and splashes!',
      question: { question: 'What did Coco put on?', options: pics([['raincoat', 'a raincoat'], ['sun hat', 'a sun hat'], ['jumper', 'a jumper']]) },   // "a jumper" [build]: no scarf picture
      challenge: 'Look out of the window. What is the weather?', grownUp: 'Make a weather chart for a week: draw a sun, a cloud or rain each morning.' },
    { after: 'night', pic: P('moon'), text: 'The sun goes down and it gets dark. Out comes the moon and the stars. Mittens looks out of the window. "Goodnight, moon!"',
      question: { question: 'What came out at night?', options: pics([['moon', 'the moon'], ['sun', 'the sun'], ['rainbow', 'a rainbow']]) }, challenge: 'Look out of the window. What is the weather?' },
  ],
};

// ── BLOSSOM ── look, guess and find out
const b = (key, tab, word, picture, fact, quiz, action = null) => ({ key, tab, word, pic: picture, find: false, meet: word,
  chips: [['🔊', 'Say it with me!'], ['❓', fact], ['🔬', "Let's guess first!"], ...(action ? [['🤸', action]] : []), ['⭐', 'Super scientist!']], quiz });
const floatSort = () => ({ type: 'sort', question: 'Will it float or sink? Tap the group.',
  groups: [{ key: 'float', e: P('duck', 'rubber duck'), l: 'float' }, { key: 'sink', e: P('stone'), l: 'sink' }],
  items: [{ e: P('leaves', 'a leaf'), l: 'leaf', g: 'float' }, { e: P('rock', 'a rock'), l: 'rock', g: 'sink' }, { e: P('paper boat'), l: 'paper boat', g: 'float' }, { e: P('metal spoon'), l: 'spoon', g: 'sink' }] });   // paper boat and spoon [build]
const blossom = {
  items: [
    b('hot-days', 'hot days', 'Hot days: stay cool!', P('beach'), 'On hot days we drink water and find shade.',   // fact [build]
      [find('What do we wear on a hot day?', pics([['sun hat', 'a sun hat'], ['coat', 'a warm coat'], ['jumper', 'a jumper']]))]),   // [build]
    b('cool-days', 'cool days', 'Cool days: wear a jumper.', P('jumper'), 'A jumper keeps us warm.',   // fact [build]
      [find('What do we wear on a cool day?', pics([['jumper', 'a jumper'], ['sun hat', 'a sun hat'], ['wellies', 'wellies']]))]),
    b('rainy-days', 'rainy days', 'Rainy days: wear wellies.', P('wellies'), 'Wellies keep our feet dry.',   // fact [build]
      [find('What do we wear on a rainy day?', pics([['wellies', 'wellies'], ['sun hat', 'a sun hat'], ['sock', 'a sock']]))]),   // [build]
    b('float-sink', 'float or sink', 'Does it float or sink?', P('water', 'a bowl of water'), 'Light things often float, heavy things often sink.',
      [floatSort, find('Which will float?', pics([['duck', 'a rubber duck'], ['stone', 'a stone'], ['metal spoon', 'a spoon']]))]),
    b('ice', 'ice', 'Ice melts into water.', P('ice', 'an ice cube'), 'When ice gets warm, it melts.',
      [find('What happens to ice in the sun?', heard(['it melts', 'it grows', 'it flies']))]),
    b('trees', 'trees', 'Trees have leaves and roots.', P('tree'), 'Trees give us shade and fresh air.',
      [find('Which one has leaves and roots?', pics([['tree', 'a tree'], ['stone', 'a stone'], ['cloud', 'a cloud']]))]),   // [build]
    b('flowers', 'flowers', 'Flowers help make seeds.', P('flower'), 'Bees visit flowers for nectar.',
      [find('Who visits flowers?', pics([['bee', 'a bee'], ['fish', 'a fish'], ['duck', 'a rubber duck']]))]),   // [build]
    b('seeds', 'seeds', 'Seeds grow into plants.', P('seeds'), 'A seed needs water and light to grow.',   // fact [build]
      [find('Which one is a seed?', pics([['seeds', 'seeds'], ['leaves', 'a leaf'], ['flower', 'a flower']]))]),
    b('moon-stars', 'moon and stars', 'The moon shines at night.', P('moon'), 'We see the moon and stars when the sky is dark.',   // fact [build]
      [find('When does the moon shine?', pics([['night', 'at night'], ['sun', 'on a sunny day'], ['rainbow', 'in a rainbow']]))]),   // [build]
    b('shadow', 'shadows', 'Shadows come from light.', nopic('Shadow'), 'Your shadow follows you in the sun.',
      [find('What makes a shadow?', pics([['lamp', 'light'], ['rain', 'rain'], ['snow', 'snow']])), move('Make a shadow shape with your hands!', P('lamp', 'a lamp'))], 'Make a shadow shape with your hands!'),
    b('wind-moves', 'wind', 'Wind moves kites and leaves.', P('kite'), "We can't see wind, but we see what it moves.",   // fact [build]
      [find('What does the wind move?', pics([['kite', 'a kite'], ['stone', 'a stone'], ['tin', 'a tin']]))]),   // [build]
  ],
  stories: [
    { after: 'ice', pic: P('water', 'a bowl of water'), text: 'Ravi and his grandma have a bowl of water. "Let\'s test what floats!" says Grandma. Ravi drops in a leaf, and it floats. He drops in a stone, and it sinks. Then he tries a rubber duck. It bobs on top, so it floats too!',
      question: { question: 'What did the duck do?', options: heard(['it floated', 'it sank', 'it flew away']) },   // asked after the story; third choice [build]
      challenge: 'Do a float or sink test in the bath with a grown-up!', grownUp: "Before each test, ask 'What do you think will happen?' Guessing first is real science." },
    { after: 'wind-moves', pic: P('ice', 'an ice cube'), text: 'It is a hot day, so Layla gets an ice cube. She puts it on a plate in the sun. Drip, drip, it gets smaller. Soon there is only a little puddle. "Where did the ice go?" asks Layla. "It melted into water!" says her dad.',
      question: { question: 'What happened to the ice?', options: heard(['it melted', 'it grew', 'it flew away']) }, challenge: 'Do a float or sink test in the bath with a grown-up!' },
  ],
};

// ── BLOOM ── seasons where you live, materials, caring for nature
const m = (key, tab, word, picture, chips, quiz) => ({ key, tab, word, pic: picture, find: false, meet: word,
  chips: [['🔊', 'Say it with me!'], ...chips, ['🌍', 'How can you help nature today?'], ['⭐', 'Nature hero!']], quiz });
const moons = (list) => list.map((n, i) => named(MOON[n], n === 'crescent' ? 'a crescent moon' : `a ${n} moon`, i === 0));
const bloom = {
  items: [
    m('seasons-uae', 'UAE', 'In the UAE, summer is very hot.', P('sun', 'a hot, sunny sky'), [['❓', 'The UAE has hot months and cooler months.']],
      [find('Which season is very hot in the UAE?', heard(['summer', 'winter', 'monsoon', 'autumn']))]),   // [build]
    m('seasons-india', 'India', 'India has summer, monsoon and winter.', P('rain', 'monsoon rain'), [['❓', 'The monsoon brings lots of rain.']],   // fact [build]
      [find('When does India have lots of rain?', heard(['monsoon', 'summer', 'winter', 'spring']))]),   // [build]
    m('seasons-uk', 'UK', 'The UK has four seasons.', row(P('leaves', 'autumn leaves'), P('snow')), [['❓', 'Spring, summer, autumn and winter.']],   // fact [build]
      [{ type: 'order', question: 'Put the four seasons in order. Start with spring.', items: ['spring', 'summer', 'autumn', 'winter'].map(s => ({ e: wordTile(s), l: s })) }]),
    m('moon-shapes', 'moon shapes', 'The moon looks different each night.', row(MOON.crescent, MOON.half, MOON.full), [['❓', 'The moon reflects light from the sun.']],
      [{ type: 'order', question: 'The moon grows. Tap the thinnest moon first.', items: ['crescent', 'half', 'full'].map(n => ({ e: MOON[n], l: n })) },
        find('Which comes after the crescent moon?', moons(['half', 'full', 'crescent']))]),
    m('wood', 'wood', 'Wood comes from trees.', P('wooden spoon'), [['❓', 'Wood is strong. We make spoons and tables from it.']],   // fact [build]
      [find('Which is made of wood?', pics([['wooden spoon', 'a wooden spoon'], ['metal spoon', 'a metal spoon'], ['plastic cup', 'a plastic cup'], ['glass jar', 'a glass jar']]))]),
    m('metal', 'metal', 'Metal is hard and shiny.', P('metal spoon'), [['❓', 'Spoons, pans and tins can be made of metal.']],   // fact [build]
      [() => ({ type: 'sort', question: 'Wood or metal? Tap the group.', groups: [{ key: 'wood', e: P('wooden spoon'), l: 'wood' }, { key: 'metal', e: P('metal spoon'), l: 'metal' }],
        items: [{ e: P('wooden block'), l: 'block', g: 'wood' }, { e: P('pan'), l: 'pan', g: 'metal' }, { e: P('log'), l: 'log', g: 'wood' }, { e: P('tin'), l: 'tin', g: 'metal' }] })]),   // [build]
    m('plastic', 'plastic', 'Plastic is light and bendy.', P('plastic cup'), [['❓', 'Plastic can be recycled.']],   // fact [build]
      [find('Which is made of plastic?', pics([['plastic cup', 'a plastic cup'], ['glass jar', 'a glass jar'], ['wooden spoon', 'a wooden spoon'], ['metal spoon', 'a metal spoon']]))]),   // [build]
    m('paper', 'paper', 'Paper is made from trees.', P('paper boat', 'a paper boat'), [['📖', 'Read it with me: rain.'], ['❓', 'Paper can be recycled into new paper.']],
      [{ ...find('Find the word rain.', words(['rain', 'ran', 'sun', 'snow'])), read: true, speak: ['Find the word rain.'] }]),
    m('glass', 'glass', 'Glass is clear and can break.', P('glass jar'), [['❓', 'Glass is made from sand.']],
      [find('Which one can be see-through?', pics([['glass jar', 'a glass jar'], ['wooden spoon', 'a wooden spoon'], ['metal spoon', 'a metal spoon'], ['paper boat', 'paper']]))]),
    m('recycling', 'recycling', 'Recycling makes old things into new.', BINS, [['❓', 'Paper can be recycled into new paper.']],
      [find('Which goes in recycling?', pics([['paper boat', 'paper'], ['banana', 'a banana'], ['leaves', 'leaves'], ['stone', 'a stone']]))]),   // "a stone" [build]
    m('plants', 'plants', 'Water plants to help them grow.', P('watering can'), [['❓', 'Plants need water, light and air.']],   // fact [build]
      [find('What helps plants grow?', pics([['watering can', 'water'], ['tin', 'a tin'], ['sock', 'a sock'], ['kite', 'a kite']]))]),   // [build]
    m('animals', 'animals', "Look at animals, but don't disturb them.", P('bird', 'a small bird'), [['❓', 'Wild animals like quiet, gentle visitors.']],   // fact [build]
      [find('What do we do when we see a bird?', heard(['watch quietly', 'chase it', 'shout', 'pick it up']))]),   // [build]
    m('water', 'saving water', 'Turn off the tap while brushing.', P('tap'), [['❓', 'Clean water is precious. We do not waste it.']],   // fact [build]
      [find('How can we save water?', heard(['turn off the tap', 'leave it running', 'pour it away', 'splash it about']))]),   // last two choices [build]
    m('earth-turns', 'day and night', 'Day and night come as Earth turns.', EARTH, [['❓', "When our side faces the sun, it's day."]],
      [find('Why is it night?', heard(['our side of Earth faces away from the sun', 'the sun goes to sleep', 'clouds cover the sun', 'the moon is too bright']))]),   // last choice [build]
  ],
  stories: [
    { after: 'metal', pic: row(MOON.crescent, MOON.full), text: 'Each night, Zayd looked at the moon. On Monday it was a thin crescent. A week later it was a half moon. Then it grew round and full. "The moon changes shape!" said Zayd.',   // [build]
      question: { question: 'What shape was the moon on Monday?', options: moons(['crescent', 'half', 'full']) },
      challenge: 'Sort your recycling at home with a grown-up!', grownUp: 'Look at the moon each night for a week and draw its shape together.' },
    { after: 'earth-turns', pic: BINS, text: 'Amira\'s class went on a nature walk. They took a bag for litter. They saw a bee visiting a flower. They found a plastic bottle and an old newspaper on the path. "Plastic and paper can be recycled," said their teacher. They sorted the litter into the right bins. Amira watered the class plant before going home. "We helped nature today!" she said.',
      question: { question: 'What did they do with the litter?', options: heard(['sorted it into bins', 'threw it away', 'left it', 'buried it']) }, challenge: 'Sort your recycling at home with a grown-up!' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'nature', subject: 'Nature & Seasons', icon: '🌦️', colour: '#D6EFC7',
  fallbackChips: [['🌿', 'Nature is amazing!'], ['⭐', 'Great looking! Keep going.']],
  stages: { sprout, blossom, bloom },
});
