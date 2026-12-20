// js/lessons/food.js — Food & Growing, all four stages.
// Content: project files, content/06-food-and-growing.md (draft of 14 Dec 2026).
// Rules: no pork, beef, alcohol, junk food or brands · no food is "bad" or a reward · activities never ask the child to eat ·
// local foods (date, okra, roti, dal, hummus, rice) beside international ones.
// Seedling: 5 everyday foods · Sprout: 8 fruits and vegetables, where they grow · Blossom: how a plant grows, where food comes from ·
// Bloom: plant parts we eat, foods of many cultures, meals, washing hands.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, opt, named, find, row, wordTile, shuffle } from './kit.js';

// name: [photo, colour / taste, fact, where it grows, move]
const F = {
  apple: ['fruits/apple', 'Apples can be red or green. Crunchy!', 'Apples have seeds inside.', 'Apples grow on trees.', 'Reach up and pick an apple!'],
  banana: ['fruits/banana', 'Bananas are yellow and soft.', 'Bananas grow in big bunches.', 'Bananas grow on big plants.', 'Peel a pretend banana!'],
  mango: ['fruits/mango', 'Mangoes are sweet and juicy.', "Mango is India's national fruit.", 'Mangoes grow on trees.', 'Smell a pretend mango: mmm!'],
  orange: ['fruits/orange', 'Oranges are orange and juicy.', 'An orange has pieces called segments.', 'Oranges grow on trees.', 'Squeeze a pretend orange!'],
  grapes: ['fruits/grapes', 'Grapes can be green or purple.', 'Grapes grow in bunches.', 'Grapes grow on vines.', 'Pick one grape at a time!'],
  watermelon: ['fruits/watermelon', 'Green outside, red inside!', 'A watermelon is mostly water.', 'Watermelons grow on the ground.', 'Hold a big, heavy watermelon!'],
  date: ['fruits/dates', 'Dates are brown and very sweet.', 'Dates grow in big bunches.', 'Dates grow on tall palm trees.', 'Climb a pretend palm tree!'],
  carrot: ['vegetables/carrot', 'Carrots are orange and crunchy.', 'We eat the root of a carrot.', 'Carrots grow under the ground.', 'Pull up a carrot: heave!'],
  peas: ['vegetables/peas', 'Peas are green and round.', 'Peas grow in pods.', 'Peas grow on climbing plants.', 'Pop open a pea pod!'],
  tomato: ['vegetables/tomato', 'Tomatoes are red and juicy.', 'Tomatoes start green, then turn red.', 'Tomatoes grow on plants.', 'Pick a tomato gently!'],
  cucumber: ['vegetables/cucumber', 'Cucumbers are green and crunchy.', 'Cucumbers are full of water.', 'Cucumbers grow on vines.', 'Crunch, crunch, crunch!'],
  corn: ['vegetables/corn', 'Corn is yellow and sweet.', 'Corn grows on a cob.', 'Corn grows on tall plants.', 'Stand tall like corn!'],
  okra: ['vegetables/okra', 'Okra is green and long.', "Some people call okra lady's finger.", 'Okra grows on plants.', 'Wiggle your fingers!'],
};
const PIC = {
  lemon: 'fruits/lemon', coconut: 'fruits/coconut', spinach: 'vegetables/spinach', broccoli: 'vegetables/broccoli', celery: 'vegetables/celery',
  seed: 'growing/seed-in-soil', sprout: 'growing/sprout', plant: 'growing/seedling-plant', bean: 'growing/bean-plant', tomatoPlant: 'growing/tomato-plant',
  wheat: 'growing/wheat', seeds: 'growing/seeds', flower: 'common/flower', can: 'things/watering-can', sun: 'nature/sunny-sky', milk: 'food/glass-of-milk',
  egg: 'food/egg', honey: 'common/honeypot', bee: 'common/queen-bee', cow: 'farm-animals/cow', hen: 'farm-animals/hen', goat: 'farm-animals/goat', duck: 'farm-animals/duck',
  rice: 'food/rice', bread: 'food/bread', roti: 'food/roti', hummus: 'food/hummus', noodles: 'food/noodles', dal: 'food/dal', cat: 'farm-animals/cat',
  hands: 'people/scenes/wash-hands', ball: 'things/ball', sock: 'things/sock',
};
const NAME = { tomatoPlant: 'tomato plant', bean: 'bean plant', plant: 'little plant', can: 'watering can', honey: 'honey', hands: 'washing hands', seed: 'seed', date: 'date' };
const P = (n) => pic(F[n] ? F[n][0] : PIC[n], NAME[n] || n);
const O = (n, ok = false) => opt(P(n), NAME[n] || n, ok);
const pics = (names) => names.map((n, i) => O(n, i === 0));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const CHEER = ['Yummy learning!', 'Great looking!', 'You know so much about food!', 'Keep going!'];
const tiles = (list) => shuffle(list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 })));

// ── SEEDLING ──
const sd = (n, yum, quiz) => ({ key: n, word: cap(n), pic: P(n), meet: `${cap(n)}. ${yum}!`,
  chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['🎨', F[n][1]], ['🤸', F[n][4]], ['⭐', 'Yummy learning!']], quiz });
const seedling = {
  items: [
    sd('apple', 'Crunch', [find('Find the apple.', pics(['apple', 'mango']))]),   // [build] question
    sd('banana', 'Yum', [find('Find the banana.', pics(['banana', 'apple'])), find('Which is yellow?', pics(['banana', 'peas']))]),
    sd('mango', 'Mmm', [find('Find the mango.', pics(['mango', 'banana']))]),
    sd('carrot', 'Crunch', [find('Find the carrot.', pics(['carrot', 'peas']))]),
    sd('peas', 'Pop', [find('Which is green?', pics(['peas', 'carrot']))]),
  ],
  stories: [
    { after: 'mango', pic: row(P('apple'), P('banana'), P('mango')), text: 'Apple, banana, mango too, yummy fruit for me and you!',
      question: { question: 'Where is the apple?', options: pics(['apple', 'mango']) },
      challenge: 'Find a fruit in your kitchen!', grownUp: 'Name foods at mealtimes and let your child touch and smell them. No pressure to eat.' },
    { after: 'peas', pic: P('carrot'), text: '{buddy} plants a carrot seed. It grows and grows. Pull! A big orange carrot!',
      question: { question: 'What did {buddy} pull up?', options: pics(['carrot', 'banana']) }, challenge: 'Find a fruit in your kitchen!' },
  ],
};

// ── SPROUT ──
const sp = (n, quiz, i) => ({ key: n, word: n, pic: P(n), meet: `${cap(n)}. ${F[n][1]}`,
  chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['🎨', F[n][1]], ['❓', F[n][2]], ['🏠', F[n][3]], ['🤸', F[n][4]], ['⭐', CHEER[i % 4]]], quiz });
const sprout = {
  items: [
    sp('orange', [find('Which grows under the ground?', pics(['carrot', 'orange', 'grapes']))], 0),
    sp('grapes', [find('Which grows in a bunch?', pics(['grapes', 'watermelon', 'okra']))], 1),
    sp('watermelon', [find('Which one is green outside and red inside?', pics(['watermelon', 'orange', 'corn']))], 2),
    sp('date', [find('Find the date.', pics(['date', 'grapes', 'orange'])), find('Which grows on a tall palm tree?', pics(['date', 'tomato', 'cucumber']))], 3),
    sp('tomato', [find('Find the tomato.', pics(['tomato', 'orange', 'okra']))], 0),   // [build]
    sp('cucumber', [find('Which one is not a fruit?', pics(['cucumber', 'orange', 'grapes']))], 1),
    sp('corn', [find('Find the yellow one.', pics(['corn', 'okra', 'tomato']))], 2),
    sp('okra', [find('Find the okra.', pics(['okra', 'cucumber', 'corn']))], 3),   // [build]
  ],
  stories: [
    { after: 'date', pic: P('watermelon'), text: 'Mei and her grown-up go to the market. They buy oranges, grapes and dates. Mei carries the big watermelon. "Phew, it is heavy!"',
      question: { question: 'What was heavy?', options: pics(['watermelon', 'grapes', 'date']) },
      challenge: 'Sort fruit by colour with your grown-up!', grownUp: 'At the shop, ask your child to find something red, something green and something yellow.' },
    { after: 'okra', pic: P('tomatoPlant'), text: 'Omar waters the garden. He sees red tomatoes on a plant. He sees long green okra too. "Our garden grows food!" he smiles.',
      question: { question: 'What did Omar see?', options: pics(['tomato', 'banana', 'coconut']) }, challenge: 'Sort fruit by colour with your grown-up!' },
  ],
};

// ── BLOSSOM ──
const bl = (key, word, picHtml, chips, quiz, extra = {}) => ({ key, tab: key, word, pic: picHtml, meet: word,
  chips: [['🔊', word], ...chips, ['⭐', CHEER[key.length % 4]]], quiz, ...extra });
const grow = ['seed', 'sprout', 'plant', 'bean'];
const blossom = {
  items: [
    bl('seed', 'A seed goes in soil.', P('seed'), [['❓', 'Every plant starts as a seed.'], ['🤸', 'Curl up like a seed, then grow!']],
      [find('What comes first?', pics(['seed', 'flower', 'tomatoPlant']))]),
    bl('sprout', 'The seed sprouts!', P('sprout'), [['❓', 'A sprout is a tiny new plant.'], ['🤸', 'Pop up like a sprout!']],   // [build] chips
      [find('Find the sprout.', pics(['sprout', 'seed', 'flower']))]),   // [build]
    bl('plant', 'The plant grows leaves.', P('plant'), [['❓', 'Leaves catch the sunlight.'], ['🤸', 'Stretch out your arms like leaves!']],   // [build] chips
      [{ type: 'order', question: 'How does a plant grow? Tap the pictures in order. The seed is first.', items: grow.map(n => ({ e: P(n), l: NAME[n] || n })) }]),
    bl('flower', 'Then a flower opens.', P('flower'), [['❓', 'Bees visit flowers.'], ['🤸', 'Open your hands like a flower!']],   // [build] chips
      [find('Find the flower.', pics(['flower', 'seed', 'sprout']))]),   // [build]
    bl('fruit', 'The flower becomes fruit.', P('tomatoPlant'), [['❓', 'Fruit holds the seeds for new plants.'], ['🏠', 'Can you find a fruit with seeds?']],   // [build] chips
      [find('Which plant has fruit on it?', pics(['tomatoPlant', 'sprout', 'plant']))]),   // [build]
    bl('needs', 'Plants need water and sun.', row(P('can'), P('sun')), [['❓', 'Plants drink water through their roots.'], ['🤸', 'Pretend to water a plant!']],
      [find('What do plants need?', [named(row(P('can'), P('sun')), 'water and sun', true), named(P('ball'), 'a ball'), named(P('sock'), 'a sock')])]),
    bl('milk', 'Milk comes from cows.', row(P('milk'), P('cow')), [['❓', 'Cows eat grass and make milk.'], ['🤸', 'Walk slowly like a cow!']],   // [build] chips
      [find('Where does milk come from?', pics(['cow', 'hen', 'bee']))]),
    bl('egg', 'Eggs come from hens.', row(P('egg'), P('hen')), [['❓', 'A hen lays her eggs in a nest.'], ['🤸', 'Flap your elbows like a hen!']],   // [build] chips
      [find('Where do eggs come from?', pics(['hen', 'cow', 'goat']))]),
    bl('honey', 'Honey comes from bees.', row(P('honey'), P('bee')), [['❓', 'Bees make honey from flower nectar.'], ['🤸', 'Buzz from flower to flower!']],
      [find('Who makes honey?', pics(['bee', 'cow', 'duck']))]),
    bl('rice-bread', 'Rice and wheat are plants.', row(P('rice'), P('bread'), P('wheat')), [['❓', 'Rice grows in wet fields.'], ['🏠', 'Is there rice or bread in your kitchen?']],
      [find('Which comes from a plant?', pics(['rice', 'milk', 'egg'])),
        () => ({ type: 'sort', question: 'From a plant or from an animal? Tap the group.', groups: [{ key: 'plant', e: P('wheat'), l: 'plant' }, { key: 'animal', e: P('cow'), l: 'animal' }],
          items: shuffle([{ e: P('bread'), l: 'bread', g: 'plant' }, { e: P('milk'), l: 'milk', g: 'animal' }, { e: P('rice'), l: 'rice', g: 'plant' }, { e: P('egg'), l: 'egg', g: 'animal' }]) })], { tab: 'rice' }),
    bl('tastes', 'Sweet, sour, crunchy, juicy!', row(P('mango'), P('lemon'), P('carrot'), P('orange')), [['❓', 'Lemons taste sour. Mangoes taste sweet.'], ['🤸', 'Make a sour face!']],
      [find('Which one tastes sour?', pics(['lemon', 'mango', 'banana']))]),
  ],
  stories: [
    { after: 'fruit', pic: P('bean'), text: 'Kabir plants a seed in a pot. He gives it water every day. He puts it in the sunny window. One morning, a tiny green sprout pops up! It grows taller and taller. Soon there is a little bean plant.',
      question: { question: 'What popped up one morning?', options: pics(['sprout', 'cat', 'flower']) },   // [build] from the draft's predict question
      challenge: 'Plant a seed in a cup with your grown-up!', grownUp: 'Grow cress or a bean on wet cotton wool. Check it each day together.' },
    { after: 'tastes', pic: row(P('milk'), P('egg'), P('bread')), text: 'Aisha makes breakfast with her grown-up. Milk comes from the cow. Eggs come from the hen. Honey comes from busy bees. Bread is made from wheat. "Thank you, farm!" says Aisha.',
      question: { question: 'Where does honey come from?', options: pics(['bee', 'cow', 'hen']) }, challenge: 'Plant a seed in a cup with your grown-up!' },
  ],
};

// ── BLOOM ──
const bm = (key, word, picHtml, chips, quiz) => ({ key, tab: key, word, pic: picHtml, meet: word,
  chips: [['🔊', word], ...chips, ['⭐', CHEER[key.length % 4]]], quiz });
const bloom = {
  items: [
    bm('root', 'We eat the root of a carrot.', P('carrot'), [['❓', 'Roots grow down into the soil.'], ['🤸', 'Pull up a carrot: heave!']],   // ❓ [build]
      [find('Which one is a root?', pics(['carrot', 'spinach', 'broccoli', 'peas']))]),
    bm('leaf', 'We eat spinach leaves.', P('spinach'), [['❓', 'Leaves are green and flat.'], ['🤸', 'Flap your hands like leaves!']],   // ❓ [build]
      [find('Which do we eat the leaves of?', pics(['spinach', 'carrot', 'corn', 'tomato']))]),
    bm('flower', 'Broccoli is a flower we eat.', P('broccoli'), [['❓', 'Broccoli looks like tiny trees.'], ['🤸', 'Be a tiny broccoli tree!']],
      [find('Which one is a flower we eat?', pics(['broccoli', 'carrot', 'celery', 'corn']))]),   // [build]
    bm('seed', 'Peas and corn are seeds.', row(P('peas'), P('corn')), [['❓', 'Peas grow in pods.'], ['🤸', 'Pop open a pea pod!']],
      [find('Which ones are seeds?', pics(['peas', 'spinach', 'carrot', 'celery']))]),   // [build]
    bm('fruit', 'A tomato is a fruit!', P('tomato'), [['❓', 'Fruits hold seeds, so tomatoes are fruits.'], ['🤸', 'Pick a tomato gently!']],
      [find('Which one is a fruit?', pics(['tomato', 'carrot', 'spinach', 'celery']))]),   // [build] picture form of "Is a tomato a fruit?"
    bm('stem', 'Celery is a stem we eat.', P('celery'), [['❓', 'A stem holds the plant up.'], ['🤸', 'Stand up straight like a stem!']],   // [build] chips
      [() => ({ type: 'sort', question: 'Root or leaf? Tap the group.', groups: [{ key: 'root', e: P('carrot'), l: 'root' }, { key: 'leaf', e: P('spinach'), l: 'leaf' }],
        items: shuffle([{ e: pic('vegetables/beetroot', 'beetroot'), l: 'beetroot', g: 'root' }, { e: pic('vegetables/cabbage', 'cabbage'), l: 'cabbage', g: 'leaf' }, { e: pic('vegetables/radish', 'radish'), l: 'radish', g: 'root' }]) })]),   // sort from the draft's SORT by plant part
    bm('rice', 'Rice is eaten all over the world.', P('rice'), [['📖', 'Read it with me: r-i-ce.'], ['❓', 'Rice grows in wet fields.']],
      [{ question: 'Find the word: rice.', options: tiles(['rice', 'roti', 'ride', 'nice']) }]),
    bm('roti', 'Roti is a flat bread.', P('roti'), [['❓', 'Roti is cooked on a hot pan.'], ['🤸', 'Pat a pretend roti flat!']],   // 🤸 [build]
      [{ ...find('Read the words. Tap the picture.', pics(['roti', 'rice', 'noodles', 'dal'])), image: wordTile('a flat bread'), read: true, speak: ['a flat bread'] }]),
    bm('hummus', 'Hummus is made from chickpeas.', P('hummus'), [['❓', 'Hummus is popular in the Middle East.'], ['🤸', 'Pretend to dip some bread!']],   // 🤸 [build]
      [find('Find the hummus.', pics(['hummus', 'dal', 'rice', 'noodles']))]),   // [build]
    bm('noodles', 'Noodles are long and thin.', P('noodles'), [['❓', 'Noodles are eaten in many countries.'], ['🤸', 'Wiggle like a noodle!']],   // [build] chips
      [find('Which food is long and thin?', pics(['noodles', 'rice', 'roti', 'hummus']))]),   // [build]
    bm('dal', 'Dal is made from lentils.', P('dal'), [['❓', 'Lentils are small seeds.'], ['🤸', 'Stir a pretend pot!']],   // [build] chips
      [find('Find the dal.', pics(['dal', 'noodles', 'roti', 'rice']))]),   // [build]
    bm('meals', 'Breakfast, lunch and dinner each day.', row(P('bread'), P('rice'), P('noodles')), [['❓', 'Breakfast is the first meal of the day.'], ['🏠', 'What did you have for breakfast?']],   // [build] chips
      [{ question: 'Which meal comes first in the day?', options: tiles(['breakfast', 'lunch', 'dinner']) }]),
    bm('everyday', 'Fruit and vegetables are everyday foods.', row(P('apple'), P('carrot'), P('peas')), [['❓', 'Everyday foods help us grow and play.'], ['🏠', 'Which fruit is in your kitchen today?']],   // [build] chips
      [find('Which one is a vegetable?', pics(['carrot', 'apple', 'bread', 'egg']))]),   // [build]
    bm('wash-hands', 'Wash your hands before you eat.', P('hands'), [['❓', 'Soap and water wash the germs away.'], ['🤸', 'Rub your hands like you are washing!']],   // ❓ [build]
      [find('What do we do before we eat?', [O('hands', true), O('ball'), O('sock'), named(P('cat'), 'stroke the cat')])]),   // [build] picture form of "When do we wash our hands?"
  ],
  stories: [
    { after: 'wash-hands', pic: row(P('dal'), P('hummus'), P('noodles')), text: 'It was Food Day at school. Each child brought a dish from home. Arjun brought dal and rice. Layla brought hummus with bread. Sofia brought noodles with vegetables. Ben brought a big bowl of fruit. They washed their hands, then shared everything. "So many tastes from around the world!" said their teacher.',
      question: { question: 'What did Layla bring?', options: pics(['hummus', 'dal', 'noodles', 'apple']) },   // [build] picture form of "Who brought hummus?"
      challenge: 'At your next meal, name one root, one leaf or one seed!', grownUp: 'Cook something simple together. Let your child wash the vegetables and name the plant part.' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'food', subject: 'Food & Growing', icon: '🍎', colour: '#FCDDC5',
  fallbackChips: [['⭐', 'Yummy learning!']],
  stages: { seedling, sprout, blossom, bloom },
});
