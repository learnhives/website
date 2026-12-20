// js/lessons/music.js — Music & Rhymes, all four stages.
// Content: project files, content/09-music-and-rhymes.md (draft of 14 Dec 2026).
// Principles: singing, rhythm, beat, loud and quiet; instruments are met by their sound.
// The device voice SPEAKS the rhymes (it cannot sing). Instrument sounds are spoken sound words
// ("Boom, boom!") until short recordings are approved (licence check + legal register, Abhi's OK).
// Pictures that are not drawn yet (spider, mouse, pat-a-cake hands, mat, pen, mop, mug) are left out or shown as word tiles.
// NOT BUILT YET: the Bloom story retell (order the four events), word highlighting while a rhyme is spoken.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, nopic, named, find, howMany, row, wordTile, shape } from './kit.js';

const PATH = {
  star: 'nature/night-sky', boat: 'transport/boat', rain: 'nature/rain', sun: 'nature/sunny-sky', moon: 'nature/moon', tree: 'nature/tree',
  sheep: 'farm-animals/sheep', cow: 'farm-animals/cow', cat: 'farm-animals/cat', hen: 'farm-animals/hen', dog: 'farm-animals/dog',
  goat: 'farm-animals/goat', duck: 'farm-animals/duck', rabbit: 'farm-animals/rabbit', fish: 'sea/fish',
  clock: 'things/clock', hat: 'things/hat', box: 'things/box', rug: 'things/rug', spoon: 'things/spoon', bed: 'things/bed', pan: 'things/pan', drum: 'things/drum',
  bus: 'transport/bus', car: 'transport/car', apple: 'fruits/apple', watermelon: 'fruits/watermelon',
  butterfly: 'minibeasts/butterfly', elephant: 'wild-animals/elephant', bear: 'wild-animals/bear', bird: 'birds/sparrow',
  bee: 'common/queen-bee', flower: 'common/flower', beehive: 'common/beehive', xylophone: 'common/xylophone', body: 'people/body/body-full',
  bell: 'music/bell', shaker: 'music/shaker', tabla: 'music/tabla', oud: 'music/oud', sitar: 'music/sitar', darbuka: 'music/darbuka',
  flute: 'music/flute', violin: 'music/violin', piano: 'music/piano',
};
const P = (n) => n === 'star' ? shape('star', 'yellow') : pic(PATH[n], n);   // the night-sky photo shows a moon, so star choices are drawn
const pics = (names) => names.map((n, i) => named(P(n), n, i === 0));               // picture choices the child can hear named
const words = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: false, name: w, c: i === 0 }));   // word choices to READ
const heard = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 }));                // word choices that are spoken
const clap = (syllables, name) => ({ type: 'beat', question: 'Clap the word with me. Tap the drum for each part!', syllables, word: name, image: P(name) });
const sortPlay = () => ({ type: 'sort', question: 'Do you tap it or pluck it? Tap the group.',
  groups: [{ key: 'tap', e: P('drum'), l: 'tap' }, { key: 'pluck', e: P('violin'), l: 'strings' }],
  items: [{ e: P('tabla'), l: 'tabla', g: 'tap' }, { e: P('oud'), l: 'oud', g: 'pluck' }, { e: P('darbuka'), l: 'darbuka', g: 'tap' }, { e: P('sitar'), l: 'sitar', g: 'pluck' }] });

// Drawn cards: steady beat, long and short sounds, a clap-and-rest pattern.
const svg = (label, body, w = 220) => `<svg class="kit-draw" viewBox="0 0 ${w} 80" role="img" aria-label="${label}">${body}</svg>`;
const BEAT = svg('four beats', [30, 83, 137, 190].map(x => `<circle cx="${x}" cy="40" r="20" fill="#F28C28"/>`).join(''));
const LONGSHORT = svg('a long bar and a short bar', '<rect x="10" y="14" width="200" height="20" rx="10" fill="#2F7FD8"/><rect x="10" y="48" width="60" height="20" rx="10" fill="#3DAA4B"/>');
const hand = (x) => `<circle cx="${x}" cy="40" r="20" fill="#F7C600" stroke="#C99700" stroke-width="3"/>`;
const rest = (x) => `<circle cx="${x}" cy="40" r="20" fill="none" stroke="#9AA0A6" stroke-width="4" stroke-dasharray="6 6"/>`;
const RHYTHM = svg('clap, clap, rest, clap', hand(30) + hand(83) + rest(137) + hand(190));

const RHYME = {
  twinkle: 'Twinkle, twinkle, little star, how I wonder what you are! Up above the world so high, like a diamond in the sky. Twinkle, twinkle, little star, how I wonder what you are!',
  row: 'Row, row, row your boat, gently down the stream. Merrily, merrily, merrily, merrily, life is but a dream.',
  incy: 'Incy Wincy Spider climbed up the water spout. Down came the rain and washed the spider out. Out came the sunshine and dried up all the rain, and Incy Wincy Spider climbed up the spout again.',
  pat: "Pat-a-cake, pat-a-cake, baker's man, bake me a cake as fast as you can. Pat it and roll it and mark it with a B, and put it in the oven for baby and me.",
  head: 'Head, shoulders, knees and toes, knees and toes. Head, shoulders, knees and toes, knees and toes. And eyes and ears and mouth and nose. Head, shoulders, knees and toes, knees and toes!',
  baa: 'Baa, baa, black sheep, have you any wool? Yes, sir, yes, sir, three bags full! One for the farmer, one for the friend, and one for the little one who lives at the end.',
  hickory: 'Hickory, dickory, dock. The mouse ran up the clock. The clock struck one, the mouse ran down. Hickory, dickory, dock.',
  diddle: 'Hey diddle diddle, the cat and the fiddle, the cow jumped over the moon. The little dog laughed to see such fun, and the dish ran away with the spoon.',
  rain: 'Rain, rain, go away, come again another day. All the children want to play. Rain, rain, go away.',
  bee: 'Buzz, buzz, little bee, flying round the flower tree. Up so high and down so low, buzz, buzz, off you go!',
  hive: 'Buzz in the hive, bees are alive! Hop on a bud, rest in the sun. Bees work as a team, and honey is fun!',
  moon: "The moon is up, the sun is down. A soft light shines on all the town. Shut your eyes and rest your head, it's time to snuggle into bed.",
  rainSong: 'Drip, drop, rain on top. Splish, splash, jump and stop! Puddles big and puddles small, wellies on, we jump them all!',
};

// ── SEEDLING ──
const seedChips = (action, fact) => [['🔊', "Let's say it together!"], ['🤸', action], ['❓', fact], ['🔉', 'Now say it quietly. Now loudly!'], ['⭐', 'Lovely singing!']];
const seedling = {
  items: [
    { key: 'twinkle', tab: 'Twinkle', word: 'Twinkle, Twinkle, Little Star', pic: pic(PATH.star, 'night sky'), meet: RHYME.twinkle,
      chips: seedChips('Open and close your hands like stars!', 'Stars shine at night.'),
      quiz: [find('Which one goes up in the sky?', pics(['star', 'boat']))] },
    { key: 'row-boat', tab: 'Row Your Boat', word: 'Row, Row, Row Your Boat', pic: P('boat'), meet: RHYME.row,
      chips: seedChips('Row, row with your arms!', 'A stream is a little river.'),
      quiz: [find('Row, row, row your…?', pics(['boat', 'star']))] },
    { key: 'incy', tab: 'Incy Wincy', word: 'Incy Wincy Spider', pic: P('rain'), meet: RHYME.incy,
      chips: seedChips('Climb your fingers up, up, up!', 'The sun dries up the rain.'),
      quiz: [find('Down came the…?', pics(['rain', 'sun']))] },   // [build]
    { key: 'pat-a-cake', tab: 'Pat-a-cake', word: 'Pat-a-cake', pic: nopic('Pat-a-cake'), find: false, meet: RHYME.pat,
      chips: seedChips('Pat your hands together!', 'Bakers make bread and cakes.'),
      quiz: [find('Which one is loud? Boom!', pics(['drum', 'bell']))] },
    { key: 'head-shoulders', tab: 'Head, Shoulders', word: 'Head, Shoulders, Knees and Toes', pic: P('body'), meet: RHYME.head,
      chips: seedChips('Touch each one as we say it!', "That's lots of body parts!"),
      quiz: [find('Which one is quiet? Tinkle, tinkle.', pics(['bell', 'drum'])),
        { type: 'move', question: 'Touch your head. Now touch your toes! Tap the tick when you have done it.', image: P('body') }] },   // move [build]: the draft's head and toes pictures are not drawn
  ],
  stories: [
    { after: 'incy', pic: P('boat'), text: '{buddy} sits in a little boat. Row, row, row! {buddy} looks up. A star is in the sky!',   // [build]
      question: { question: 'What was in the sky?', options: pics(['star', 'drum']) },
      challenge: 'Sing Twinkle Twinkle at bedtime!', grownUp: 'Sing the same few rhymes every day. Pause before the last word and let your child fill it in.' },
    { after: 'head-shoulders', pic: P('drum'), text: 'Buzz taps a drum. Boom, boom! {buddy} rings a bell. Ding, ding!',   // [build]
      question: { question: 'Which one goes boom?', options: pics(['drum', 'bell']) }, challenge: 'Sing Twinkle Twinkle at bedtime!' },
  ],
};

// ── SPROUT ──
const rhymeChips = (pair, action) => [['🔊', 'Say it with me!'], ['🎵', `Which words rhyme? ${pair}!`], ['🤸', action], ['⭐', 'Lovely rhyming!']];
const instChips = (name, sound, how) => [['🔊', `${name}. Say it with me!`, name.toLowerCase()], ['👂', sound], ['❓', how], ['🔉', 'Play it fast! Now slow.'], ['⭐', 'Lovely music!']];
const sprout = {
  items: [
    { key: 'baa-baa', tab: 'Baa, Baa', word: 'Baa, Baa, Black Sheep', pic: P('sheep'), meet: RHYME.baa,
      chips: rhymeChips('Wool and full', 'Count three bags on your fingers!'),   // action [build]
      quiz: [find('Baa, baa, black…?', pics(['sheep', 'cow', 'cat'])),   // [build]
        find('Twinkle, twinkle, little…?', pics(['star', 'boat', 'sun']))] },
    { key: 'hickory', tab: 'Hickory', word: 'Hickory, Dickory, Dock', pic: P('clock'), meet: RHYME.hickory,
      chips: rhymeChips('Dock and clock', 'Run your fingers up your arm!'),   // action [build]
      quiz: [find('The mouse ran up the…?', pics(['clock', 'tree', 'moon'])), clap(['rab', 'bit'], 'rabbit')] },
    { key: 'hey-diddle', tab: 'Hey Diddle', word: 'Hey Diddle Diddle', pic: row(P('cow'), P('moon')), find: false, meet: RHYME.diddle,
      chips: rhymeChips('Diddle and fiddle', 'Jump over the moon!'),   // action [build]
      quiz: [find('Which one rhymes with cat?', pics(['hat', 'dog', 'bus']))] },
    { key: 'rain-rain', tab: 'Rain, Rain', word: 'Rain, Rain, Go Away', pic: P('rain'), meet: RHYME.rain,
      chips: rhymeChips('Away, day and play', 'Wiggle your fingers like rain!'),   // action [build]
      quiz: [find("Goat, boat, cow. Which one doesn't rhyme?", pics(['cow', 'goat', 'boat']))] },
    { key: 'buzz-bee', tab: 'Buzz Bee', word: 'Buzz Buzz Bee', pic: row(P('bee'), P('flower')), find: false, meet: RHYME.bee,
      chips: rhymeChips('Bee and tree', 'Fly your hand up high and down low!'),   // action [build]
      quiz: [find('Which one rhymes with bee?', pics(['tree', 'car', 'sun'])), clap(['but', 'ter', 'fly'], 'butterfly')] },
    { key: 'drum', word: 'Drum', pic: P('drum'), meet: 'Drum. Boom, boom, boom!', chips: instChips('Drum', 'Boom, boom, boom!', 'You hit a drum.'),
      quiz: [find('Boom, boom! Which one?', pics(['drum', 'bell', 'shaker']))] },
    { key: 'bell', word: 'Bell', pic: P('bell'), meet: 'Bell. Ding, ding, ding!', chips: instChips('Bell', 'Ding, ding, ding!', 'You ring a bell.'),
      quiz: [find('Ding, ding! Which one?', pics(['bell', 'drum', 'shaker']))] },   // [build]
    { key: 'shaker', word: 'Shaker', pic: P('shaker'), meet: 'Shaker. Shh, shh, shh!', chips: instChips('Shaker', 'Shh, shh, shh!', 'You shake a shaker.'),
      quiz: [find('Plink, plonk! Which one?', pics(['xylophone', 'shaker', 'drum'])),   // [build] from the draft's review instrument
        { type: 'beat', question: 'Tap fast with the drum!', beats: 8, tempo: 132 }] },   // [build]: stands in for "Which one is fast?"
  ],
  stories: [
    { after: 'rain-rain', pic: P('rain'), text: 'Drip, drop went the rain. {buddy} sang, "Rain, rain, go away!" Out came the sun. Now {buddy} can play!',   // [build]
      question: { question: 'What came out?', options: pics(['sun', 'rain', 'moon']) },
      challenge: 'Clap the syllables in your name!', grownUp: "Clap names and words together: 'Ba-na-na' is three claps. Make a shaker from a closed tub with rice." },
    { after: 'shaker', pic: row(P('drum'), P('bell')), text: 'Coco the monkey finds a drum: boom, boom! Clover the bunny brings a bell: ding, ding! Together they make music. What a happy sound!',
      question: { question: 'What did the monkey find?', options: pics(['drum', 'bell', 'shaker']) }, challenge: 'Clap the syllables in your name!' },
  ],
};

// ── BLOSSOM ──
const bChips = (word, fact, action = 'Pretend to play it!') => [['🔊', `${word}. Say it with me!`], ['❓', fact], ['🤸', action], ['⭐', 'Musical marvel!']];
const inst = (key, line, fact, quiz) => ({ key, word: key, pic: P(key), meet: line, chips: bChips(key[0].toUpperCase() + key.slice(1), fact), quiz });
const blossom = {
  items: [
    { key: 'rhyme-pairs', tab: 'rhymes', word: 'Cat, hat. They rhyme!', pic: row(P('cat'), P('hat')), find: false, meet: 'Cat, hat. They rhyme!',
      chips: bChips('Cat, hat', 'Rhyming words sound the same at the end.', 'Clap when you hear a rhyme!'),   // fact [build]
      quiz: [find('Which one rhymes with car?', pics(['star', 'bus', 'cow'])), find('Which one rhymes with pear?', pics(['bear', 'apple', 'duck']))] },
    { key: 'steady-beat', tab: 'beat', word: 'Tap, tap, tap, tap.', pic: BEAT, find: false, meet: 'Tap, tap, tap, tap. A steady beat.',
      chips: bChips('Steady beat', 'A steady beat stays the same, like a clock.', 'Tap your knees to the beat!'),   // [build]
      quiz: [{ type: 'beat', question: 'Keep the beat. Tap the drum with me!', beats: 8, tempo: 80 }] },
    { key: 'long-short', tab: 'long, short', word: 'Long sound, short sound.', pic: LONGSHORT, find: false, meet: 'Long sound, short sound. Laaa. La.',
      chips: bChips('Long and short', 'Some sounds go on and on. Some stop quickly.', 'Sing a long sound. Now a short one!'),   // [build]
      quiz: [howMany('Listen: tap, tap, taaap. How many taps?', LONGSHORT, [3, 2, 4])] },
    { key: 'high-low', tab: 'high, low', word: 'High like a bird, low like a bear.', pic: row(P('bird'), P('bear')), find: false, meet: 'High like a bird, low like a bear.',
      chips: bChips('High and low', 'Small birds sing high. Big bears growl low.', 'Sing high! Now sing low.'),   // [build]
      quiz: [find('Tweet, tweet! Is this high or low?', [named(P('bird'), 'high', true), named(P('bear'), 'low')])] },
    inst('tabla', 'Tabla: two drums you tap.', 'The tabla is played in India.', [find('Which one do you tap?', pics(['tabla', 'flute', 'violin']))]),   // [build]
    inst('oud', 'Oud: you pluck the strings.', 'The oud is played in the Middle East.', [find('Which one do you pluck?', pics(['oud', 'darbuka', 'flute']))]),
    inst('sitar', 'Sitar: long neck, many strings.', 'The sitar is played in India.', [find('Which one rhymes with fox?', pics(['box', 'dog', 'fish']))]),   // fact [build]
    inst('darbuka', 'Darbuka: a drum you hold.', 'The darbuka is played in the Middle East.', [find('Which one is a drum?', pics(['darbuka', 'sitar', 'piano']))]),   // fact and question [build]
    inst('flute', 'Flute: you blow across it.', 'You blow a flute to make a sound.', [find('Which one do you blow?', pics(['flute', 'tabla', 'piano']))]),   // fact [build]
    inst('violin', 'Violin: you use a bow.', 'A violin has four strings.', [find('Which one uses a bow?', pics(['violin', 'piano', 'darbuka']))]),   // fact and question [build]
    inst('piano', 'Piano: press the keys.', 'A piano has black and white keys.', [sortPlay]),
  ],
  stories: [
    { after: 'tabla', pic: P('pan'), text: "Sam tapped a steady beat on a pan. Tap, tap, tap, tap. A bird sang a high song. Sam's dad hummed a low hum. Together they sounded like a band!",   // [build]
      question: { question: 'What did Sam tap?', options: pics(['pan', 'drum', 'bell']) },
      challenge: 'Make a band with pots and spoons!', grownUp: 'Clap a short rhythm and let your child copy it. Then swap who leads.' },
    { after: 'piano', pic: row(P('oud'), P('darbuka')), text: "Rania's family had a music night. Her uncle played the oud. Her grandma tapped the darbuka. Rania shook a shaker to the beat. Everyone clapped along: one, two, three, four. \"Again!\" shouted Rania, and they played it once more.",
      question: { question: 'What did Rania play?', options: pics(['shaker', 'oud', 'darbuka']) }, challenge: 'Make a band with pots and spoons!' },
  ],
};

// ── BLOOM ──
const tiles = (...w) => row(...w.map(wordTile));
const famChips = (end) => [['🔊', 'Say them with me!'], ['📖', 'Read it with me!'], ['🎵', `Can you think of another word ending in ${end}?`], ['🤸', 'Clap the beats!'], ['⭐', 'Rhyme superstar!']];
const verseChips = [['🔊', 'Say it with me!'], ['📖', 'Read it with me!'], ['🤸', 'Clap the beats!'], ['⭐', 'Rhyme superstar!']];
const readQ = (question, list) => ({ ...find(question, words(list)), read: true, speak: [question] });
const bloom = {
  items: [
    { key: 'at', tab: '-at', word: 'cat, hat, mat, bat', pic: row(P('cat'), P('hat')), find: false, meet: 'Cat, hat, mat, bat. They all end in at!', chips: famChips('at'),
      quiz: [readQ('Which word rhymes with cat?', ['hat', 'hen', 'hop', 'bug'])] },   // [build]
    { key: 'en', tab: '-en', word: 'hen, pen, ten', pic: row(P('hen'), wordTile('10')), find: false, meet: 'Hen, pen, ten. They all end in en!', chips: famChips('en'),
      quiz: [readQ('Find the word that rhymes with hen.', ['ten', 'hat', 'hop', 'bug'])] },
    { key: 'ig', tab: '-ig', word: 'big, dig, wig', pic: tiles('big', 'dig', 'wig'), find: false, meet: 'Big, dig, wig. They all end in ig!', chips: famChips('ig'),
      quiz: [readQ('Which word rhymes with big?', ['dig', 'dog', 'bug', 'bat'])] },   // [build]
    { key: 'op', tab: '-op', word: 'hop, mop, top', pic: tiles('hop', 'mop', 'top'), find: false, meet: 'Hop, mop, top. They all end in op!', chips: famChips('op'),
      quiz: [readQ('Which word is in the op family?', ['mop', 'map', 'mug', 'men'])] },
    { key: 'ug', tab: '-ug', word: 'bug, mug, rug, hug', pic: row(P('rug'), wordTile('rug')), find: false, meet: 'Bug, mug, rug, hug. They all end in ug!', chips: famChips('ug'),
      quiz: [readQ('Which word rhymes with bug?', ['rug', 'rag', 'red', 'bat'])] },   // [build]
    { key: 'syllables', word: 'Wa-ter-mel-on has four beats!', pic: P('watermelon'), find: false, meet: 'Wa-ter-mel-on has four beats!',
      chips: [['🔊', 'Say it with me!'], ['🤸', 'Clap the beats!'], ['🎵', 'Clap your own name!'], ['⭐', 'Rhyme superstar!']],
      quiz: [clap(['wa', 'ter', 'mel', 'on'], 'watermelon'), howMany('How many syllables in elephant?', P('elephant'), [3, 2, 4, 1])] },
    { key: 'rhythm', word: 'Clap, clap, rest, clap.', pic: RHYTHM, find: false, meet: 'Clap, clap, rest, clap.',
      chips: [['🔊', 'Say it with me!'], ['🤸', 'Clap it with me: clap, clap, rest, clap!'], ['❓', 'A rest is a quiet beat.'], ['⭐', 'Rhyme superstar!']],   // fact [build]
      quiz: [find('Clap, clap, rest. Clap, clap, rest. What comes next?', heard(['clap', 'rest', 'stamp']))] },
    { key: 'verse-1', tab: 'My Hive', word: 'My Hive', pic: P('beehive'), find: false, meet: RHYME.hive, chips: verseChips,
      quiz: [readQ('Which word rhymes with hive?', ['alive', 'sun', 'bud', 'team'])] },   // [build]
    { key: 'verse-2', tab: 'The Moon', word: 'The Moon', pic: P('moon'), find: false, meet: RHYME.moon, chips: verseChips,
      quiz: [find('Moon rhymes with…?', pics(['spoon', 'star', 'sun', 'bed']))] },
    { key: 'verse-3', tab: 'Rain Song', word: 'Rain Song', pic: P('rain'), find: false, meet: RHYME.rainSong, chips: verseChips,
      quiz: [readQ('Which word rhymes with drop?', ['top', 'rain', 'big', 'jump'])] },   // [build]
    { key: 'families', tab: 'families', word: 'Hit, shake, blow or pluck it!', pic: row(P('drum'), P('shaker'), P('flute'), P('oud')), find: false, meet: 'Hit, shake, blow or pluck it!',
      chips: [['🔊', 'Say it with me!'], ['❓', 'We play instruments in different ways.'], ['🤸', 'Pretend to play a drum!'], ['⭐', 'Rhyme superstar!']],   // [build]
      quiz: [sortPlay, find('Which one do you shake?', pics(['shaker', 'flute', 'piano', 'violin']))] },   // second question [build]
    { key: 'compose', word: 'Make your own four-beat pattern.', pic: RHYTHM, find: false, meet: 'Make your own four-beat pattern.',
      chips: [['🔊', 'Say it with me!'], ['🤸', 'Clap or rest, four times!'], ['⭐', 'Rhyme superstar!']],
      quiz: [{ type: 'move', question: 'Make your own pattern. Clap or rest, four times. Tap the tick when you have done it.', image: RHYTHM }] },   // [build]
  ],
  stories: [
    { after: 'syllables', pic: row(P('hen'), P('cat')), text: 'Ben the hen had a pen. Ben drew a cat in a hat. The cat sat on a mat. A bug ran up and gave the cat a hug. What a lot of rhymes!',   // [build]
      question: { question: 'Who had a pen?', options: pics(['hen', 'cat', 'dog', 'duck']) },
      challenge: 'Make up a rhyme and say it to your grown-up!', grownUp: "Play rhyme ping-pong: say 'cat', your child says a rhyme, then you, until you run out. Silly words count!" },
    { after: 'compose', pic: P('beehive'), text: 'The bees wanted to put on a show. One bee tapped a beat on a leaf. Another bee hummed a high note. A big bee hummed a low note. Buzz made up a rhyme about the sun. "Sun, fun, everyone!" sang Buzz. All the flowers swayed to the music. It was the best show in the garden!',
      question: { question: 'Who made up the rhyme?', options: heard(['Buzz', 'the big bee', 'the flowers', 'the leaf']) }, challenge: 'Make up a rhyme and say it to your grown-up!' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'music', subject: 'Music & Rhymes', icon: '🎵', colour: '#FFE9A8',
  fallbackChips: [['🎵', "Let's clap together!"], ['🔊', 'Say it with me!'], ['⭐', 'Lovely music! Keep going.']],
  stages: { seedling, sprout, blossom, bloom },
});
