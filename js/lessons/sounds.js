// js/lessons/sounds.js — Sounds & Letters (replaces the old Alphabet lesson), launch units for all four stages.
// Content: project files, content/01-sounds-and-letters.md (draft of 14 Dec 2026). Sound first, letter name small.
// Seedling listens (no letters) · Sprout meets 8 sounds · Blossom has a sound for 20 letters and blends them ·
// Bloom reads words with sh ch th ng ck and ai ee igh oa oo.
// A sound is written [s]: it plays Abhi's recording when there is one, else a stand-in (js/phonics.js).
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, letter, wordTile, shape, opt, named, find, sq, shuffle } from './kit.js';
import { sound } from '../phonics.js';

// ── Pictures (name -> photo) ──
const PIC = {
  car: 'transport/car', train: 'transport/train', drum: 'things/drum', bee: 'common/queen-bee', clock: 'things/clock',
  sun: 'nature/sunny-sky', apple: 'fruits/apple', tomato: 'vegetables/tomato', parrot: 'birds/parrot', pear: 'fruits/pear', igloo: 'places/igloo',
  nest: 'common/nest', mango: 'fruits/mango', monkey: 'wild-animals/monkey', dog: 'farm-animals/dog', duck: 'farm-animals/duck',
  pot: 'common/honeypot', map: 'things/map', goat: 'farm-animals/goat', orange: 'fruits/orange', tin: 'things/tin', pan: 'things/pan', pin: 'things/pin',
  cat: 'farm-animals/cat', kite: 'things/kite', egg: 'food/egg', umbrella: 'common/umbrella', rabbit: 'farm-animals/rabbit', hen: 'farm-animals/hen',
  bus: 'transport/bus', fox: 'wild-animals/fox', lemon: 'fruits/lemon', jellyfish: 'common/jellyfish', hat: 'things/hat', bed: 'things/bed', cup: 'things/cup',
  rug: 'things/rug', jam: 'food/jam', log: 'nature/log', fan: 'things/fan', box: 'things/box', boat: 'transport/boat', bear: 'wild-animals/bear',
  ship: 'transport/ship', chick: 'farm-animals/chick', moth: 'minibeasts/moth', ring: 'things/ring', fish: 'sea/fish', shell: 'sea/shell',
  chin: 'people/body/body-face', lunch: 'things/lunchbox', bath: 'things/bath', sock: 'things/sock', wing: 'birds/parrot', rock: 'nature/rock', shop: 'places/shop-front',
  rain: 'nature/rain', snail: 'minibeasts/snail', tree: 'nature/tree', sheep: 'farm-animals/sheep', light: 'things/lamp', night: 'nature/night-sky',
  coat: 'things/coat', moon: 'nature/moon', spoon: 'things/spoon',
};
const P = (name) => name === 'star' ? shape('star', 'yellow') : pic(PIC[name], name);
const N = (name, ok = false) => named(P(name), name, ok);                       // a picture the child can hear named
const pics = (names) => names.map((n, i) => N(n, i === 0));
const lp = (letters, name) => `<span class="kit-lp">${letter(letters)}<span class="kit-lp-pic">${P(name)}</span></span>`;
const tile = (l, ok = false) => ({ e: wordTile(l), l: '', say: sound(l).text, sayParts: [sound(l)], c: ok });

// ── Question makers ──
const firstSound = (s, names) => sq(`Which one starts with [${s}]?`, find('', pics(names)));
const lastSound = (s, names) => sq(`Which one ends with [${s}]?`, find('', pics(names)));
const blend = (sounds, names) => sq(sounds.map(x => `[${x}]`).join('-') + ' Tap the picture!', { ...find('', pics(names)), question: sounds.join(' - ') });
const rhyme = (word, names) => find(`Which one rhymes with ${word}?`, pics(names), { image: `<span class="kit-qpic">${P(word)}</span>` });
const clap = (syllables, name) => ({ type: 'beat', question: 'Clap the word with me. Tap the drum for each part!', syllables, word: name, image: P(name) });
const findLetter = (s, others) => sq(`Find the letter that says [${s}].`, { question: '', options: shuffle([tile(s, true), ...others.map(o => tile(o))]) });
/** READ: the word is shown, not spoken, until the child has had a try. */
const read = (word, names) => ({ ...find('Read the word. Tap the picture.', names.map(n => opt(P(n), n))), image: wordTile(word), read: true, speak: [word] });

// ── SEEDLING: sounds around us (no letters) ──
const listen = (key, word, says, extra, chips) => ({ key, word, pic: P(key), meet: `${word}. ${says}!`, chips,
  quiz: [find(`${says}! Who says ${says.toLowerCase()}?`, pics([key, ...extra]))] });
const seedling = {
  items: [
    listen('car', 'Car', 'Beep beep', ['train', 'drum', 'bee'],
      [['🔊', 'Car. Say it with me!', 'car'], ['👂', 'The car says beep beep!'], ['❓', 'A car has four round wheels.'], ['🤸', 'Hold the wheel. Drive, drive!'], ['⭐', 'You listened so well!']]),
    listen('train', 'Train', 'Choo choo', ['car', 'clock', 'drum'],
      [['🔊', 'Train. Say it with me!', 'train'], ['👂', 'The train says choo choo!'], ['❓', 'A train is long and goes on tracks.'], ['🤸', 'Move your arms like a train!'], ['⭐', 'Great listening!']]),
    { ...listen('drum', 'Drum', 'Boom boom', ['bee', 'car', 'clock'],
      [['🔊', 'Drum. Say it with me!', 'drum'], ['👂', 'The drum says boom boom!'], ['❓', 'Tap a drum and it goes boom.'], ['🤸', 'Pat your knees: boom, boom!'], ['⭐', 'You are a good listener!']]) },
    listen('bee', 'Bee', 'Buzz buzz', ['clock', 'train', 'drum'],
      [['🔊', 'Bee. Say it with me!', 'bee'], ['👂', 'The bee says buzz buzz!'], ['❓', 'Bees fly from flower to flower.'], ['🤸', 'Flap your wings and buzz!'], ['⭐', 'Buzz buzz, well done!']]),
    listen('clock', 'Clock', 'Tick tock', ['drum', 'bee', 'car'],
      [['🔊', 'Clock. Say it with me!', 'clock'], ['👂', 'The clock says tick tock!'], ['❓', 'A clock tells us the time.'], ['🤸', 'Swing your arm: tick, tock!'], ['⭐', 'Lovely listening!']]),
  ],
  stories: [
    { after: 'drum', pic: P('train'), text: 'The car goes beep, the train goes choo. The drum goes boom, and so can you!',
      question: { question: 'Where is the train?', options: [opt(P('train'), 'train', true), opt(P('car'), 'car')] },
      challenge: 'Listen! What can you hear at home?', grownUp: 'Stop for a moment and listen together. Name one sound you hear: a door, a bird, a tap.' },
    { after: 'clock', pic: P('bee'), text: '{buddy} hears a sound. Buzz, buzz! It is a little bee.',
      question: { question: 'Who said buzz buzz?', options: [opt(P('bee'), 'bee', true), opt(P('clock'), 'clock')] },
      challenge: 'Listen! What can you hear at home?' },
  ],
};
seedling.items[2].quiz.push(find('Which one is loud? Boom!', [opt(P('drum'), 'drum'), opt(P('bee'), 'bee')]));

// ── SPROUT: s a t p i n m d ──
const sp = (s, name, word, second, air, moveLine, cheer, quiz) => ({
  key: s, word, tab: s, showWord: false, find: false, pic: letter(s, s.toUpperCase()), backPic: P(word), back: word,
  meet: `[${s}]. [${s}], ${word}!`, backSay: word,
  chips: [['🔊', `[${s}]. Say it with me!`], ['👂', `${word.charAt(0).toUpperCase() + word.slice(1)} starts with [${s}]. ${second.charAt(0).toUpperCase() + second.slice(1)} does too!`, `${word}, ${second}`],
    ['❓', `Its name is ${name}. It says [${s}].`], ['✍️', `Draw it in the air. ${air}`], ['🤸', moveLine], ['⭐', cheer]],
  quiz,
});
const sprout = {
  items: [
    sp('s', 'ess', 'sun', 'submarine', 'Curl like a snake!', 'Hiss like a snake: sss!', 'Super sound! Keep going.',
      [firstSound('s', ['sun', 'apple', 'dog', 'nest']), { ...findLetter('s', ['a', 't', 'p']), question: 'Here is big S. Find little s.', image: letter('S') }]),
    sp('a', 'ay', 'apple', 'ant', 'Round, then down!', 'Open your mouth wide: a, a, a!', 'You are a sound finder!',
      [firstSound('a', ['apple', 'mango', 'parrot', 'sun']), rhyme('goat', ['boat', 'car', 'dog', 'apple'])]),
    sp('t', 'tee', 'tomato', 'turtle', 'Down, then across!', 'Tap your toes: t, t, t!', 'Terrific trying!',
      [firstSound('t', ['tomato', 'nest', 'duck', 'igloo']), clap(['to', 'ma', 'to'], 'tomato')]),
    sp('p', 'pee', 'parrot', 'pear', 'Down, up and round!', 'Pop your lips: p, p, p!', 'Perfect listening!',
      [firstSound('p', ['pear', 'dog', 'apple', 'mango']), rhyme('bear', ['pear', 'duck', 'bus', 'sun'])]),
    sp('i', 'eye', 'igloo', 'insect', 'Down, then a dot!', 'Be tiny like an insect!', 'Well done, keep trying!',
      [firstSound('i', ['igloo', 'tomato', 'nest', 'parrot']), rhyme('car', ['star', 'bus', 'duck', 'tomato'])]),
    sp('n', 'en', 'nest', 'nut', 'Down, up and over!', 'Shake your head: no, no, no!', 'Nice and clear!',
      [firstSound('n', ['nest', 'sun', 'pear', 'duck']), rhyme('fox', ['box', 'cat', 'hen', 'nest'])]),
    sp('m', 'em', 'mango', 'monkey', 'Over two hills!', 'Rub your tummy: mmm!', 'Mmm, marvellous!',
      [firstSound('m', ['monkey', 'tomato', 'igloo', 'apple']), clap(['mon', 'key'], 'monkey')]),
    sp('d', 'dee', 'dog', 'duck', 'Round, up tall, down!', 'Drum on the floor: d, d, d!', 'Dazzling! Keep going.',
      [firstSound('d', ['duck', 'parrot', 'sun', 'mango']), clap(['dog'], 'dog')]),
  ],
  stories: [
    { after: 'p', pic: P('parrot'), text: '{buddy} sits in the sun. A parrot lands on a tree. The parrot has a pear and an apple. It taps the pear: tap, tap, tap!',
      question: { question: 'What did the parrot have?', options: [opt(P('pear'), 'pear', true), opt(P('dog'), 'dog'), opt(P('sun'), 'sun')] },
      challenge: 'I spy something that starts with sss!', grownUp: "Play I spy with sounds, not letter names: 'I spy something beginning with mmm.' Say the sound short and clear." },
    { after: 'd', pic: P('nest'), text: 'A dog finds a nest. In the nest is a little duck. "Mmm," says the duck, "I like mango." The dog and the duck share a mango.',
      question: { question: 'Who was in the nest?', options: [opt(P('duck'), 'duck', true), opt(P('dog'), 'dog'), opt(P('mango'), 'mango')] },
      challenge: 'I spy something that starts with mmm!' },
  ],
};

// ── BLOSSOM: unit 1 (s a t p i n m d g o) and unit 2 (c k e u r h b f l j) ──
const bl = (s, word, air, blendOf, fact, cheer, quiz) => ({
  key: s, word: `${s} is for ${word}`, tab: s, find: false, pic: lp(s, word), meet: `[${s}], ${word}. ${word.charAt(0).toUpperCase() + word.slice(1)} starts with [${s}].`,
  chips: [['🔊', `[${s}]. Say it with me!`], ['👂', `[${s}], ${word}. Can you hear it?`, word], ['✍️', air],
    ['🔤', `Listen: ${blendOf[0].map(x => `[${x}]`).join('-')}`, blendOf[1]], ['❓', fact], ['⭐', cheer]],
  quiz,
});
const U1 = ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o'], U2 = ['c', 'k', 'e', 'u', 'r', 'h', 'b', 'f', 'l', 'j'];
const others = (s, pool) => shuffle(pool.filter(x => x !== s && !(s === 'c' && x === 'k') && !(s === 'k' && x === 'c'))).slice(0, 3);
const blossom = {
  items: [
    bl('s', 'sun', 'Curl round like a snake, then back.', [['s', 'a', 't'], 'sat'], 'The sun gives us light and warmth.', 'Brilliant sound spotting!',
      [firstSound('s', ['sun', 'dog', 'nest', 'map']), () => findLetter('s', others('s', U1))]),
    bl('a', 'apple', 'Round like a ball, then down.', [['a', 'n', 't'], 'ant'], 'Apples grow on trees.', 'Great listening!',
      [blend(['m', 'a', 'p'], ['map', 'pot', 'tin', 'dog']), () => findLetter('a', others('a', U1))]),
    bl('t', 'tomato', 'Down, then a line across.', [['t', 'i', 'n'], 'tin'], 'Tomatoes start green, then turn red.', 'You are trying so hard!',
      [lastSound('t', ['pot', 'dog', 'sun', 'map']), () => findLetter('t', others('t', U1))]),
    bl('p', 'pot', 'Down long, then up and round.', [['p', 'o', 't'], 'pot'], 'We keep honey in a pot.', 'Perfect! Keep going.',
      [blend(['p', 'o', 't'], ['pot', 'dog', 'map', 'nest']), () => findLetter('p', others('p', U1))]),
    bl('i', 'igloo', 'Down, then a dot on top.', [['p', 'i', 'n'], 'pin'], 'An igloo is a house made of snow.', 'Super sounding!',
      [blend(['t', 'i', 'n'], ['tin', 'pan', 'dog', 'map']), () => findLetter('i', others('i', U1))]),
    bl('n', 'nest', 'Down, up, and over the hill.', [['n', 'e', 't'], 'net'], 'Birds build nests from twigs and grass.', 'Nicely done!',
      [blend(['p', 'a', 'n'], ['pan', 'pot', 'pin', 'nest']), () => findLetter('n', others('n', U1))]),
    bl('m', 'map', 'Down, up, over one hill, over two hills.', [['m', 'a', 'p'], 'map'], 'A map shows us the way to go.', 'Marvellous!',
      [firstSound('m', ['map', 'pot', 'tomato', 'goat']), () => findLetter('m', others('m', U1))]),
    bl('d', 'dog', 'Round like a ball, then up tall and down.', [['d', 'o', 'g'], 'dog'], 'Dogs wag their tails when they are happy.', 'You did it!',
      [blend(['d', 'o', 'g'], ['dog', 'goat', 'pot', 'map']), () => findLetter('d', others('d', U1))]),
    bl('g', 'goat', 'Round like a ball, then down and curl.', [['g', 'a', 'p'], 'gap'], 'Goats are very good at climbing.', 'Great going!',
      [firstSound('g', ['goat', 'dog', 'sun', 'apple']), lastSound('g', ['dog', 'map', 'nest', 'pot'])]),
    bl('o', 'orange', 'All the way round, back to the start.', [['p', 'o', 't'], 'pot'], 'An orange is a fruit and a colour.', 'Outstanding trying!',
      [firstSound('o', ['orange', 'igloo', 'map', 'nest']), () => findLetter('o', others('o', U1))]),
    // Unit 2
    bl('c', 'cat', 'Round like a ball, but stop early.', [['c', 'a', 't'], 'cat'], 'Cats clean themselves with their tongues.', 'Clever listening!',
      [firstSound('c', ['cat', 'hen', 'bus', 'fox']), blend(['c', 'a', 't'], ['cat', 'hat', 'cup', 'hen'])]),
    bl('k', 'kite', 'Down tall, then in and out.', [['k', 'i', 'd'], 'kid'], 'A kite flies when the wind blows.', 'Keep it up!',
      [firstSound('k', ['kite', 'egg', 'rabbit', 'lemon']), () => findLetter('k', others('k', U2))]),
    bl('e', 'egg', 'Across, then round.', [['h', 'e', 'n'], 'hen'], 'Baby birds grow inside eggs.', 'Excellent!',
      [firstSound('e', ['egg', 'umbrella', 'bus', 'fox']), blend(['b', 'e', 'd'], ['bed', 'bus', 'hat', 'jam'])]),
    bl('u', 'umbrella', 'Down, round, up, and down.', [['b', 'u', 's'], 'bus'], 'An umbrella keeps us dry in the rain.', 'Super trying!',
      [firstSound('u', ['umbrella', 'egg', 'kite', 'hen']), blend(['c', 'u', 'p'], ['cup', 'cat', 'rug', 'fan'])]),
    bl('r', 'rabbit', 'Down, up, and a little bump.', [['r', 'u', 'g'], 'rug'], 'Rabbits have long ears to hear well.', 'Really good!',
      [firstSound('r', ['rabbit', 'lemon', 'hen', 'jellyfish']), blend(['r', 'u', 'g'], ['rug', 'log', 'cup', 'jam'])]),
    bl('h', 'hen', 'Down tall, up, and over the hill.', [['h', 'a', 't'], 'hat'], 'A hen lays eggs.', 'Hooray for you!',
      [firstSound('h', ['hen', 'bus', 'fox', 'cat']), blend(['h', 'a', 't'], ['hat', 'hen', 'cat', 'fan']), blend(['h', 'e', 'n'], ['hen', 'hat', 'bed', 'bus'])]),
    bl('b', 'bus', 'Down tall, up, and round.', [['b', 'e', 'd'], 'bed'], 'A bus can carry lots of people.', 'Brilliant!',
      [firstSound('b', ['bus', 'fox', 'lemon', 'kite']), blend(['b', 'u', 's'], ['bus', 'bed', 'cup', 'rug']), lastSound('n', ['hen', 'bus', 'cat', 'rug'])]),
    bl('f', 'fox', 'Hook over, down, then across.', [['f', 'a', 'n'], 'fan'], 'A fox has a big bushy tail.', 'Fantastic!',
      [firstSound('f', ['fox', 'hen', 'rabbit', 'egg']), blend(['f', 'a', 'n'], ['fan', 'fox', 'hat', 'jam'])]),
    bl('l', 'lemon', 'One tall line down.', [['l', 'o', 'g'], 'log'], 'Lemons taste sour.', 'Lovely!',
      [firstSound('l', ['lemon', 'jellyfish', 'bus', 'cat']), blend(['l', 'o', 'g'], ['log', 'rug', 'bed', 'cup'])]),
    bl('j', 'jellyfish', 'Down and curl, then a dot.', [['j', 'a', 'm'], 'jam'], 'Jellyfish are soft and float in the sea.', 'Just right!',
      [firstSound('j', ['jellyfish', 'rabbit', 'kite', 'umbrella']), blend(['j', 'a', 'm'], ['jam', 'hat', 'log', 'fan'])]),
  ],
  stories: [
    { after: 'i', pic: P('pot'), text: '{buddy} has a pot. In the pot is a tin. "Tap, tap," goes {buddy} on the tin. Out pops a tiny ant! The ant sits in the sun. "What a fun pot!" says {buddy}.',
      question: { question: 'What was in the pot?', options: [opt(P('tin'), 'tin', true), opt(P('igloo'), 'igloo'), opt(P('map'), 'map')] },     // [build] the draft's ant picture is not made yet
      challenge: 'Find something at home that starts with mmm!', grownUp: 'Say a word in sounds and let your child guess it: d-o-g. Then swap!' },
    { after: 'o', pic: P('map'), text: 'A dog and a goat look at a map. "Where is the nest?" asks the goat. They go up a big hill. The dog finds an orange on the way. At the top is a nest! The dog and the goat smile.',
      question: { question: 'What did they look at?', options: [opt(P('map'), 'map', true), opt(P('nest'), 'nest'), opt(P('orange'), 'orange')] },
      challenge: 'Find something at home that starts with mmm!' },
    { after: 'r', pic: P('kite'), text: 'A cat sees a red kite. The kite is up, up, up! A rabbit runs to help. Oh no, rain! The cat and the rabbit sit under an umbrella. Then the sun comes out again.',
      question: { question: 'Where did they sit?', options: [opt(P('umbrella'), 'under the umbrella', true), opt(P('nest'), 'in a nest'), opt(P('bus'), 'on a bus')] },
      challenge: 'Find something that starts with buh!', grownUp: 'Point to letters on signs and packets and say the sound, not the name.' },
    { after: 'j', pic: P('bus'), text: "A hen gets on a bus. A fox is on the bus too. The fox has a lemon and some jam. 'Shall we share?' asks the fox. The hen and the fox have a picnic. They wave from the bus window.",
      question: { question: 'Who did the hen meet?', options: [opt(P('fox'), 'fox', true), opt(P('cat'), 'cat'), opt(P('jellyfish'), 'jellyfish')] },
      challenge: 'Find something that starts with buh!' },
  ],
};

// ── BLOOM: unit 1 (sh ch th ng ck) and unit 2 (ai ee igh oa oo) ──
const W1 = ['ship', 'fish', 'shell', 'chick', 'bath', 'ring', 'duck', 'rock', 'sock', 'moth', 'shop', 'wing', 'chin', 'lunch'];
const W2 = ['rain', 'snail', 'bee', 'tree', 'sheep', 'light', 'night', 'goat', 'boat', 'coat', 'moon', 'spoon'];
const rd = (word, pool) => read(word, [word, ...shuffle(pool.filter(w => w !== word)).slice(0, 3)]);
const snd = (s, word, sentence, sounds, hear, readWord, fact, cheer, quiz) => ({
  key: s, word: sentence, tab: s, find: false, pic: lp(s, word), meet: `[${s}]. ${word.charAt(0).toUpperCase() + word.slice(1)}. ${sounds.map(x => `[${x}]`).join('-')} ${word}!`,
  chips: [['🔊', `[${s}]. Say it with me!`], ['👂', hear], ['🔤', sounds.map(x => `[${x}]`).join('-'), word],
    ['📖', `Can you read ${readWord[0]}? ${readWord[1].map(x => `[${x}]`).join('-')}`, readWord[0]], ['❓', fact], ['⭐', cheer]],
  quiz,
});
const wd = (word, sentence, sounds, fact, pool, extra = []) => ({
  key: word, word: sentence, tab: word, find: false, pic: P(word), meet: `${word.charAt(0).toUpperCase() + word.slice(1)}. ${sounds.map(x => `[${x}]`).join('-')} ${word}!`,
  chips: [['🔊', `Read it with me: ${sounds.map(x => `[${x}]`).join('-')}`, word], ['📖', 'Now read it by yourself!'], ['❓', fact], ['⭐', 'You read it!']],
  quiz: [() => rd(word, pool), ...extra],
});
const bloom = {
  items: [
    snd('sh', 'ship', 'sh: a ship on the sea.', ['sh', 'i', 'p'], 'Two letters, s and h, make one sound: [sh].', ['fish', ['f', 'i', 'sh']], 'Ships carry people and things across the sea.', 'Shh… you are a super reader!',
      [read('ship', ['ship', 'shop', 'fish', 'sock']), firstSound('sh', ['shell', 'chick', 'moth', 'rock'])]),
    snd('ch', 'chick', 'ch: a chick in the nest.', ['ch', 'i', 'ck'], 'c and h together say [ch].', ['chin', ['ch', 'i', 'n']], 'A chick hatches from an egg.', 'Choo choo, well done!',
      [read('chick', ['chick', 'duck', 'rock', 'bath'])]),
    snd('th', 'moth', 'th: a moth on a leaf.', ['m', 'o', 'th'], 't and h together say [th].', ['moth', ['m', 'o', 'th']], 'Most moths fly at night.', 'Thank you for trying so hard!',
      [read('bath', ['bath', 'moth', 'sock', 'ring'])]),
    snd('ng', 'ring', 'ng: a ring for a finger.', ['r', 'i', 'ng'], 'n and g together say [ng].', ['wing', ['w', 'i', 'ng']], 'Birds use wings to fly.', 'Amazing reading!',
      [read('ring', ['ring', 'wing', 'rock', 'sock'])]),
    snd('ck', 'duck', 'ck: a duck in the pond.', ['d', 'u', 'ck'], 'c and k together say one [c] sound.', ['sock', ['s', 'o', 'ck']], 'Ducks have waterproof feathers.', 'Quack-tastic!',
      [read('duck', ['duck', 'chick', 'fish', 'moth'])]),
    wd('fish', 'A fish can swim fast.', ['f', 'i', 'sh'], 'Fish breathe under water.', W1, [read('a fish in a dish', ['fish', 'ship', 'chick', 'shell'])]),
    wd('shell', 'I hold a shell.', ['sh', 'e', 'll'], 'Some sea animals live in shells.', W1),
    wd('chin', 'Point to your chin.', ['ch', 'i', 'n'], 'Your chin is under your mouth.', W1),
    wd('lunch', 'We eat lunch in the middle of the day.', ['l', 'u', 'n', 'ch'], 'Lunch gives us energy to play.', W1),
    wd('bath', 'The bath has bubbles.', ['b', 'a', 'th'], 'Warm water and soap get us clean.', W1),
    wd('sock', 'Put a sock on your foot.', ['s', 'o', 'ck'], 'Socks keep our feet warm.', W1, [read('a sock on a rock', ['sock', 'ring', 'fish', 'ship'])]),
    wd('wing', 'A bird has a wing.', ['w', 'i', 'ng'], 'Most birds have two wings.', W1),
    wd('rock', 'A big rock on the hill.', ['r', 'o', 'ck'], 'Rocks can be big or tiny.', W1),
    wd('shop', 'We buy food at the shop.', ['sh', 'o', 'p'], 'Shops sell food and things we need.', W1),
    // Unit 2. The five sound-card sentences and the word-card sentences not in the draft are [build].
    snd('ai', 'rain', 'ai: rain on the snail.', ['r', 'ai', 'n'], 'a and i together say [ai].', ['snail', ['s', 'n', 'ai', 'l']], 'Plants need rain to grow.', 'You read it!', [() => rd('rain', W2)]),
    wd('rain', 'Rain falls from the clouds.', ['r', 'ai', 'n'], 'Plants need rain to grow.', W2),
    wd('snail', 'A snail is slow.', ['s', 'n', 'ai', 'l'], 'A snail carries its shell on its back.', W2),
    snd('ee', 'bee', 'ee: a bee in a tree.', ['b', 'ee'], 'e and e together say [ee].', ['tree', ['t', 'r', 'ee']], 'Bees make honey.', 'You read it!', [() => rd('tree', W2)]),
    wd('bee', 'A bee buzzes in the tree.', ['b', 'ee'], 'Bees make honey.', W2, [read('a bee in a tree', ['bee', 'sheep', 'boat', 'moon'])]),
    wd('sheep', 'A sheep has a woolly coat.', ['sh', 'ee', 'p'], 'Wool comes from sheep.', W2),
    snd('igh', 'light', 'igh: a light at night.', ['l', 'igh', 't'], 'i, g and h together say [igh].', ['night', ['n', 'igh', 't']], 'Light helps us see.', 'You read it!', [() => rd('light', W2)]),
    wd('night', 'At night we see the moon.', ['n', 'igh', 't'], 'At night the sky is dark.', W2),
    snd('oa', 'goat', 'oa: a goat in a boat.', ['g', 'oa', 't'], 'o and a together say [oa].', ['boat', ['b', 'oa', 't']], 'Boats float on water.', 'You read it!', [() => rd('goat', W2)]),
    wd('boat', 'A boat floats on the sea.', ['b', 'oa', 't'], 'Boats float on water.', W2, [read('a goat in a boat', ['boat', 'coat', 'moon', 'tree'])]),
    wd('coat', 'Put on your coat.', ['c', 'oa', 't'], 'A coat keeps us warm.', W2),
    snd('oo', 'moon', 'oo: the moon and a spoon.', ['m', 'oo', 'n'], 'o and o together say [oo].', ['spoon', ['s', 'p', 'oo', 'n']], 'The moon shines at night.', 'You read it!', [() => rd('moon', W2)]),
    wd('spoon', 'We eat soup with a spoon.', ['s', 'p', 'oo', 'n'], 'A spoon has a round end.', W2, [read('the moon at night', ['night', 'light', 'rain', 'spoon'])]),
  ],
  stories: [
    { after: 'fish', pic: P('chick'), text: 'A chick sat on a rock. The chick had a red sock. "I can hop!" said the chick. Hop, hop, hop! The sock fell in the pond. A duck got the sock. The duck got wet but the sock was not lost. The chick and the duck had fun.',
      question: { question: 'Where did the chick sit?', options: [opt(P('rock'), 'rock', true), opt(P('ship'), 'ship'), opt(P('bath'), 'bath'), opt(P('shop'), 'shop')] },
      challenge: 'Read this word to your grown-up: ship!', grownUp: 'Write sh, ch, th on paper. Your child points as you say the sound. Then swap.' },
    { after: 'shop', pic: P('ship'), text: 'Sam and Aisha went to the shop. They got fish, rice and a melon. Then they went to the beach. A big ship sat on the sea. A duck swam by. "Quack!" said the duck. They had lunch on a rock. What a fun day!',
      question: { question: 'Where did they have lunch?', options: [opt(P('rock'), 'rock', true), opt(P('ship'), 'ship'), opt(P('shop'), 'shop'), opt(P('bath'), 'bath')] },
      challenge: 'Read this word to your grown-up: ship!' },
    { after: 'spoon', pic: P('boat'), text: "One night, a goat sat in a boat. The moon was bright. 'Toot, toot!' said a big ship. The goat had a coat and a spoon. It began to rain. A snail sat on the boat too. The goat and the snail had a fine trip. Soon they got home, wet but happy.",
      question: { question: 'Who sat in the boat?', options: [opt(P('goat'), 'goat', true), opt(P('sheep'), 'sheep'), opt(P('bee'), 'bee'), opt(P('tree'), 'tree')] },     // [build]
      challenge: 'Read this word to your grown-up: moon!' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'sounds', subject: 'Sounds & Letters', icon: '🔤', colour: '#FFE9A8',
  fallbackChips: [['👂', 'Listen carefully. You can do it!'], ['🔊', 'Say it with me!'], ['⭐', 'Good listening! Keep going.']],
  stages: { seedling, sprout, blossom, bloom },
});
