// js/lessons/stories.js — Stories, all four stages. Each card is one story.
// Content: project files, content/10-stories.md (draft of 14 Dec 2026). Sentence limits 3 / 4 / 6 / 8 as in the rubric.
// How it works (storyFirst): a title card, then the story told one sentence at a time with the sentence highlighted,
// then one question on the story screen, then any other questions. Blossom stories stop in the middle for
// "What happens next?" (any guess is accepted, then the story carries on). Bloom is read-along: after the telling,
// a tap on a word says it. Each story has ONE picture for now; `story.pics` (one picture per sentence) is ready in the
// engine: to add scene pictures, save them as assets/images/people/stories/story-<key>-<sentence number>.png and list the
// sentence numbers in SCENES below; a sentence with no scene keeps the story's one picture. Blossom stories end with a
// picture retell (three pictures in order), made from pictures that already exist until scene pictures arrive.
// Seedling and Sprout stories star the six buddies (drawings from js/kid-world.js) beside a photo.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, named, find, row, wordTile, plate } from './kit.js';
import { buddySVG } from '../kid-world.js';

const PATH = {
  bath: 'things/bath', ball: 'things/ball', apple: 'fruits/apple', moon: 'nature/moon', sun: 'nature/sunny-sky', boots: 'things/wellies', hat: 'things/hat',
  banana: 'fruits/banana', carrot: 'vegetables/carrot', sock: 'things/sock', box: 'things/box', bed: 'things/bed', grapes: 'fruits/grapes', beach: 'places/beach',
  pumpkin: 'vegetables/pumpkin', truck: 'transport/truck', tractor: 'transport/tractor', duck: 'farm-animals/duck', eagle: 'birds/eagle',
  tower: 'people/scenes/tower-falls', kite: 'things/kite', sprout: 'growing/sprout', flower: 'common/flower', butterfly: 'minibeasts/butterfly', bird: 'birds/sparrow',
  turns: 'people/scenes/taking-turns', door: 'things/door', potato: 'vegetables/potato', tomato: 'vegetables/tomato', mango: 'fruits/mango',
  owl: 'birds/owl', cow: 'farm-animals/cow', crow: 'birds/crow',
};
const P = (n, alt = n) => pic(PATH[n], alt);
const B = (name) => buddySVG(name);
const S = (n) => pic('people/stories/story-' + n, 'story picture');
const pics = (list) => list.map(([n, say], i) => named(P(n, say || n), say || n, i === 0));            // [picture, spoken name]
const faces = (list) => list.map((n, i) => named(pic('people/feelings/' + n, n + ' face'), n, i === 0));
const heard = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 }));            // spoken word choices
// Scene pictures per story: key -> the sentence numbers that have a file story-<key>-<n>.png (1 = first sentence).
// Example: 'lost-kite': [1, 2, 3, 4, 5, 6]. Empty = every story shows its one picture.
const SCENES = {};
// One picture for each piece the engine tells (a quoted line and its "he shouts." count as one sentence).
const scenePics = (key, text, fallback) => { const have = SCENES[key]; if (!have || !have.length) return null;
  const spans = (text.match(/[^.!?…]+[.!?…]+["'”’)]*|[^.!?…]+$/g) || []).map(x => x.trim()).filter(Boolean); let n = 0;
  return spans.map((x, i) => { if (!(i && /^[a-z]/.test(x) && /["'”’]$/.test(spans[i - 1]))) n++; return have.includes(n) ? pic(`people/stories/story-${key}-${n}`, 'story picture') : fallback; }); };
// Blossom: tell the story again with three pictures. [picture, what happened] in story order.
const retellPics = (steps) => ({ type: 'order', question: 'Tell the story again. Tap the pictures in order.', items: steps.map(([e, tell]) => ({ e, l: tell, tell })) });
const retell = (list) => ({ type: 'order', question: 'Tell the story again. Tap the words in order.', items: list.map(w => ({ e: wordTile(w), l: w })) });
const chips = (text, see, ask, action, star = 'Lovely listening!') =>
  [['📖', text], ['👀', see], ['🤔', ask], ...(action ? [['🤸', action]] : []), ['⭐', star]];
// quiz[0] is asked on the story screen, the rest afterwards. predict = [last words before the stop, question, right guess, other guess].
const story = (key, title, picture, text, c, quiz, predict = null) => ({ key, tab: title, word: title, pic: picture, find: false, meet: `Story time! ${title}.`, chips: chips(text, ...c),
  story: { text, pic: picture, pics: scenePics(key, text, picture), question: quiz[0], predict: predict ? { afterText: predict[0], question: predict[1], options: heard([predict[2], predict[3]]) } : null }, quiz: quiz.slice(1) });
const end = (after, challenge, grownUp) => [{ after, text: '', challenge, grownUp }];   // no extra story at the end of a sitting, only the goodbye idea

// ── SEEDLING ── 3 short sentences, one question with 2 pictures
const seedling = {
  items: [
    story('splash', 'Splash!', row(B('Puddles'), P('bath')), 'Puddles gets in the bath. Splash, splash, splash! Now Puddles is clean.',
      ['I can see a bath!', 'What do you play with in the bath?', 'Splash your hands!'],
      [find('Who is in the bath?', [named(B('Puddles'), 'Puddles', true), named(B('Biscuit'), 'Biscuit')])]),
    story('red-ball', 'The Red Ball', row(B('Biscuit'), P('ball')), 'Biscuit runs in the park. Biscuit finds a red ball. Biscuit plays and plays!',
      ['I can see a red ball!', 'What do you like at the park?', 'Throw a pretend ball!'],
      [find('What did Biscuit find?', pics([['ball'], ['apple']]))]),
    story('goodnight', 'Goodnight', row(B('Mittens'), P('moon')), 'The moon is up. Mittens gives a big yawn. Goodnight, Mittens!',
      ['I can see the moon!', 'What do you take to bed?', 'Give a big yawn!'],
      [find('What is in the sky?', pics([['moon'], ['sun']]))]),
    story('rain-boots', 'Rain Boots', row(B('Clover'), P('boots')), 'Drip, drop, it is raining. Clover puts on red boots. Jump in the puddle!',
      ['I can see boots!', 'What do you wear in the rain?', 'Jump in a pretend puddle!'],
      [find('What did Clover put on?', pics([['boots'], ['hat']]))]),
    story('banana-snack', 'Banana Snack', row(B('Coco'), P('banana')), 'Coco is hungry. Coco has a yellow banana. Yum, yum, yum!',
      ['I can see a yellow banana!', 'What snack do you like?', 'Peel a pretend banana!'],
      [find('What did Coco have?', pics([['banana'], ['carrot']]))]),
  ],
  stories: end('banana-snack', 'Read a book with your grown-up!', "Read a real picture book together and point: 'Where's the duck?' Let your child turn the pages."),
};

// ── SPROUT ── 4 sentences, "what happened?" (3 pictures) and "how did … feel?"
const feel = (q, list) => find(q, faces(list));
const sprout = {
  items: [
    story('lost-sock', 'The Lost Sock', row(B('Mittens'), P('sock')), "Mittens can't find one sock. She looks under the bed. She looks in the toy box. There it is, and Mittens feels happy!",
      ['I can see a sock!', 'Where do you keep your socks?', 'Look under your hands. Peep!'],   // question and action [build]
      [find('Where was the sock?', pics([['box', 'the toy box'], ['bed', 'the bed'], ['bath', 'the bath']])), feel('How did Mittens feel at the end?', ['happy', 'sad', 'angry'])]),
    story('picnic', 'The Picnic', row(B('Biscuit'), P('grapes', 'fruit')), "It is Biscuit's birthday. His friends come to the park. They have a picnic with fruit and play games. \"Best day ever!\" says Biscuit.",
      ['I can see fruit!', 'What would you take on a picnic?', 'Clap for the birthday!'],   // [build]
      [find('What did they eat?', [named(P('grapes', 'fruit'), 'fruit', true), named(plate(), 'nothing'), named(P('beach', 'sand'), 'sand')]), feel('How did Biscuit feel?', ['happy', 'scared', 'sleepy'])]),
    story('big-pumpkin', 'The Big Pumpkin', row(B('Clover'), P('pumpkin')), 'Clover grows a big pumpkin. It is too heavy to lift! Her friends all help to push. Together they roll it home.',
      ['I can see a big pumpkin!', 'Who helps you?', 'Push, push, push!'],   // [build]
      [find('Who helped?', [named(row(B('Coco'), B('Puddles')), 'her friends', true), named(P('truck', 'a lorry'), 'a lorry'), named(P('tractor', 'a tractor'), 'a tractor')]),   // "a tractor" [build] for "nobody"
        feel('How did Clover feel?', ['happy', 'lonely', 'angry'])]),
    story('puddles-swims', 'Puddles Swims', row(B('Puddles'), P('duck', 'Mum Duck')), 'Puddles is nervous about the pond. Mum Duck says, "Paddle your feet." Puddles tries and floats! Puddles feels proud.',
      ['I can see Mum Duck!', 'What did you try that was new?', 'Paddle your feet!'],   // [build]
      [find('What did Puddles do?', pics([['duck', 'swim'], ['eagle', 'fly'], ['bed', 'sleep']])), feel('How did Puddles feel at the end?', ['proud', 'sad', 'angry'])]),
    story('cocos-tower', "Coco's Tower", row(B('Coco'), P('tower', 'a tower falling')), 'Coco builds a tall tower. Crash, it falls down! Coco takes a big breath. Coco builds it again, even taller.',
      ['I can see a tower!', 'What do you like to build?', 'Take a big breath!'],   // [build]
      [find('What happened to the tower?', pics([['tower', 'it fell down'], ['kite', 'it flew away'], ['sprout', 'it grew']])), feel('When it fell, how might Coco feel?', ['sad', 'excited', 'sleepy'])]),
    story('bamboos-walk', "Bamboo's Walk", row(B('Bamboo'), P('flower')), 'Bamboo goes for a walk. He sees a butterfly and a bird. He smells a pretty flower. "What a lovely walk!" says Bamboo.',
      ['I can see a flower!', 'What do you see on a walk?', 'Smell a pretend flower!'],   // [build]
      [find('What did Bamboo smell?', pics([['flower'], ['butterfly'], ['bird']])), feel('How did Bamboo feel?', ['calm', 'angry', 'scared'])]),
    story('one-swing', 'One Swing', row(B('Biscuit'), B('Mittens')), 'Biscuit and Mittens both want the swing. "You go first," says Biscuit. Then they swap. Taking turns is fun!',
      ['I can see two friends!', 'When do you take turns?', 'Swing your arms!'],   // [build]
      [find('What did they do?', pics([['turns', 'take turns'], ['tower', 'fall'], ['door', 'go home']])), feel('How did they feel?', ['happy', 'angry', 'sad'])]),
    story('windy-day', 'The Windy Day', row(B('Clover'), P('hat')), "Whoosh, the wind blows Clover's hat away. Coco and Puddles chase it. The hat lands on a bush. Everyone laughs!",
      ['I can see a hat!', 'What does the wind blow?', 'Blow like the wind!'],   // [build]
      [find('What blew away?', pics([['hat'], ['sock'], ['ball']])), feel('At the end, how did they feel?', ['happy', 'scared', 'sleepy'])]),   // question [build]: no pictures of a bush, pond or roof
  ],
  stories: end('windy-day', 'Tell your grown-up the story!', "After a story, ask 'What happened?' and 'How did … feel?' There is no wrong answer; just talk."),
};

// ── BLOSSOM ── 6 sentences, one "what happened" question
const F = (n) => pic('people/feelings/' + n, n + ' face'), X = (path, alt) => pic(path, alt);
// The three retell pictures of each story, in order [build]. They use pictures that already exist.
const RETELL = {
  'lost-kite': [[P('kite'), 'They fly the kite.'], [X('nature/tree', 'tree'), 'The kite lands in a tree.'], [F('happy'), 'The kite comes down and everyone cheers.']],
  'baking-nani': [[X('things/wooden-spoon', 'spoon'), 'They mix the dough.'], [S('baking-nani'), 'Omar squishes the dough.'], [X('food/bread', 'bread'), 'The bread is baked.']],
  'rainy-den': [[X('nature/rain', 'rain'), 'It is raining.'], [F('sad'), 'Mei feels a bit sad.'], [S('rainy-den'), 'Mei makes a cosy den.']],
  'leos-bike': [[X('things/bike-helmet', 'helmet'), 'Leo puts on his helmet.'], [X('transport/bicycle', 'bicycle'), 'Leo pushes the pedals.'], [F('proud'), 'Leo rides by himself.']],
  'carrots': [[X('growing/seeds', 'seeds'), 'Clover plants the seeds.'], [X('growing/sprout', 'leaves'), 'Green leaves pop up.'], [P('carrot'), 'Clover pulls up a carrot.']],
  'market-day': [[X('places/shop-front', 'shop'), 'They go to the market.'], [P('tomato'), 'Kabir counts the tomatoes.'], [P('mango'), 'They get two mangoes.']],
  'vet': [[F('sad'), 'Biscuit has a sore paw.'], [X('people/helpers/vet', 'vet'), 'The vet helps the paw.'], [F('happy'), 'Biscuit feels better.']],
  'sandcastle': [[X('places/beach', 'beach'), 'They go to the beach.'], [X('sea/shell', 'shell'), 'Sam adds shells.'], [X('nature/sea', 'sea'), 'A wave splashes the castle.']],
  'festival-lights': [[X('things/lamp', 'lamp'), 'They hang bright lights.'], [X('food/rice', 'food'), 'They share food.'], [F('happy'), 'Everyone is happy.']],
  'friendly-owl': [[X('nature/night-sky', 'night'), 'Mittens hears a sound at night.'], [X('things/window', 'window'), 'She looks out of the window.'], [P('owl'), 'It is an owl.']],
};
const bl = (key, title, text, ask, q, opts, predict) => story(key, title, S(key), text, ['Look at the picture. What can you see?', ask, null, 'You told the story back. Brilliant!'], [find(q, opts), retellPics(RETELL[key])], predict);
const blossom = {
  items: [
    bl('lost-kite', 'The Lost Kite', 'Ravi and Aisha fly a red kite. The wind pulls it higher and higher. Snap, the string breaks! The kite lands in a tall tree. A park helper brings a long ladder. Down comes the kite, and everyone cheers!',
      'Have you ever lost something?', 'How did they get the kite down?', heard(['with a ladder', 'they cried', 'they jumped']),
      ['tall tree.', 'How will they get the kite?', 'with a ladder', 'they cry']),
    bl('baking-nani', 'Baking with Nani', "Omar bakes bread with his nani. They mix flour, water and yeast. Omar squishes and pushes the dough. They leave it to grow big and puffy. Then it goes in the hot oven, with Nani's help. The kitchen smells wonderful!",
      'What would you like to bake?', 'What did they do with the dough?', heard(['baked it', 'threw it away', 'painted it']),
      ['big and puffy.', 'What will they do next?', 'bake it', 'throw it away']),
    bl('rainy-den', 'The Rainy Day Den', 'It is raining, so Mei cannot go out. She feels a bit sad. Then she has an idea! She puts a blanket over two chairs. Now she has a cosy den. She reads her book inside, warm and happy.',
      'What would you put in a den?', "What was Mei's idea?", heard(['make a den', 'go to sleep', 'play in the rain']),
      ['has an idea!', 'What is her idea?', 'make a den', 'go to sleep']),
    bl('leos-bike', "Leo's Bike", 'Leo has a new bike and an orange helmet. He wobbles at first. His grown-up holds the back of the seat. Leo pushes the pedals round and round. Then his grown-up lets go, and Leo keeps going! "I did it!" he shouts.',
      'What is something you learned to do?', 'What happened at the end?', heard(['Leo rode by himself', 'the bike flew', 'Leo went home']),
      ['back of the seat.', 'What will happen?', 'Leo rides', 'the bike flies']),
    bl('carrots', "Clover's Carrots", 'Clover plants carrot seeds in spring. She waters them every day. Green leaves pop up from the soil. Clover waits and waits. At last she pulls one up: a big orange carrot! She shares the carrots with all her friends.',
      'What would you like to grow?', 'What did Clover pull up?', pics([['carrot', 'a carrot'], ['boots', 'a boot'], ['potato', 'a potato']]),
      ['waits and waits.', 'What will she find?', 'a carrot', 'a shoe']),
    bl('market-day', 'Market Day', 'Kabir goes to the market with his auntie. They need five tomatoes. Kabir counts them into the bag. The shopkeeper gives them two mangoes too. "Thank you!" says Kabir. They walk home with a heavy, happy bag.',
      'What do you buy at the market?', 'What did Kabir count?', pics([['tomato', 'tomatoes'], ['mango', 'mangoes'], ['apple', 'apples']]),
      ['five tomatoes.', 'What will Kabir do?', 'count tomatoes', 'sleep']),
    bl('vet', 'Biscuit Visits the Vet', 'Biscuit has a sore paw. Zara takes him to the vet. The vet looks gently at the paw. She finds a little thorn and takes it out. She puts on a soft bandage. Soon Biscuit is wagging his tail again!',
      'Who helps animals get better?', 'What did the vet do?', heard(['helped the paw', 'went home', 'had a nap']),
      ['at the paw.', 'What will the vet do?', 'help the paw', 'go home']),
    bl('sandcastle', 'The Sandcastle', 'Layla and Sam go to the beach. They build a big sandcastle with a bucket. Sam adds shells for windows. Then a wave comes closer and closer. Whoosh, the wave splashes the castle! They laugh and start a new one further up the beach.',
      'What would you build at the beach?', 'What did the wave do?', heard(['splashed the castle', 'built a castle', 'flew away']),
      ['closer and closer.', 'What will the wave do?', 'splash the castle', 'build a castle']),
    bl('festival-lights', 'Festival of Lights', "In Aisha's street, it is a time for lights. Aisha's family is getting ready for Eid. Next door, Arjun's family is getting ready for Diwali. Both families hang bright lights outside. They share plates of food over the wall. \"Happy Eid and happy Diwali!\" they call.",
      'Which celebrations do you know?', 'What did the families share?', heard(['food', 'toys', 'hats']),
      ['lights outside.', 'What will the families do?', 'share food', 'go to sleep']),
    bl('friendly-owl', 'The Friendly Owl', 'At night, Mittens hears a sound: hoo, hoo. She feels a little scared. She looks out of the window. It is just an owl sitting on a branch! "Goodnight, owl," says Mittens. She snuggles down and falls asleep.',
      'What sounds do you hear at night?', 'What made the sound?', pics([['owl', 'an owl'], ['cow', 'a cow'], ['crow', 'a crow']]),
      ['out of the window.', 'What made the sound?', 'an owl', 'a cow']),
  ],
  stories: end('friendly-owl', 'Tell the story at home!', "Stop halfway through a book and ask 'What do you think will happen?' Any guess is a good guess."),
};

// ── BLOOM ── 8 sentences, a who / where / why question (4 choices) and a retell in order
const bm = (key, title, text, ask, q, opts, order) => story(key, title, S(key), text, ['Look at the picture. What can you see?', ask, null, 'You are a super reader!'], [find(q, heard(opts)), retell(order)]);
const bloom = {
  items: [
    bm('thirsty-crow', 'The Thirsty Crow', 'It was a hot day, and a crow was thirsty. She found a jug with a little water at the bottom. Her beak could not reach it. The crow had a clever idea. She dropped a pebble into the jug. Then another pebble, and another. The water came up higher and higher. At last, the crow had a cool drink!',
      'What clever idea have you had?', 'Why did the crow drop pebbles?', ['to make the water come up', 'to play', 'to build a nest', 'to sleep'], ['thirsty', 'jug', 'pebbles', 'drink']),
    bm('tortoise-hare', 'The Tortoise and the Hare', 'Hare was fast and liked to show off. "Let\'s race!" said Tortoise. Hare zoomed ahead and was soon far in front. "I have time for a nap," said Hare. Tortoise kept going, slow and steady. When Hare woke up, Tortoise was near the finish! Tortoise won the race. Hare said, "Well done, Tortoise, you taught me something!"',
      'Is it better to be fast or steady?', 'Who won?', ['Tortoise', 'Hare', 'nobody', 'Owl'], ['race', 'nap', 'steady', 'finish']),
    bm('enormous-turnip', 'The Enormous Turnip', 'Grandpa grew a turnip, and it grew enormous. He pulled and pulled, but it would not come up. Grandma came to help, but it still stuck. Then a girl came, and a dog, and a cat. They all pulled together, but it still stuck. Last came a tiny mouse. One more big pull, and up came the turnip! They all shared turnip soup.',
      'When did teamwork help you?', 'Who helped last?', ['the mouse', 'the cat', 'the dog', 'the girl'], ['Grandpa', 'Grandma', 'animals', 'mouse']),
    bm('lion-mouse', 'The Lion and the Mouse', 'A little mouse ran across a sleeping lion\'s paw. The lion woke up. "Please let me go," said the mouse. "One day I will help you." The lion smiled and let her go. Later, the lion got stuck in some thick vines. The mouse nibbled the vines until the lion was free. "Little friends can be great friends," said the lion.',
      'How can small people help?', 'How did the mouse help?', ['nibbled the vines', 'roared', 'ran away', 'slept'], ['paw', 'let go', 'stuck', 'free']),
    bm('ant-grasshopper', 'The Ant and the Grasshopper', 'All summer, the ant carried seeds to her nest. The grasshopper played music and sang. "Come and play!" he said. "I am getting ready for winter," said the ant. When winter came, the grasshopper had no food. The ant shared her seeds with him. "Thank you," he said. "Next summer, I will help you, and we can both play music."',
      'Why is sharing kind?', 'What did the ant do in winter?', ['shared her seeds', 'played music', 'slept all day', 'ran away'], ['seeds', 'music', 'winter', 'sharing']),
    bm('little-red-hen', 'The Little Red Hen', 'The Little Red Hen found some wheat seeds. "Who will help me plant them?" she asked. "Not I," said the duck, the cat and the dog. So she planted them herself, and she cut the wheat herself. She made flour and baked a loaf of bread. It smelled so good that everyone came running. "Next time, will you help?" asked the hen. "Yes!" they said, and they all shared the bread.',
      'How do you help at home?', 'What did the hen make?', ['bread', 'soup', 'a cake', 'juice'], ['seeds', 'planting', 'baking', 'sharing']),
    bm('moon-trip', 'Trip to the Moon', 'Mei wanted to be an astronaut. She built a rocket from a big box. She drew buttons and a round window. "Five, four, three, two, one, blast off!" she shouted. In her mind, she flew past the stars. She landed on the moon and bounced softly. Then she flew back home for dinner. "Tomorrow, Mars!" she said.',
      'Where would you fly?', 'What did Mei build the rocket from?', ['a box', 'a bed', 'a car', 'a bus'], ['box', 'buttons', 'blast off', 'moon']),
    bm('desert-walk', 'The Desert Walk', 'Hamad and his grandma went for an early walk in the desert. The sand was cool and soft. They saw tracks from a camel. Far away, an oryx stood very still. A falcon flew high in the sky. Grandma told him how desert animals find shade at noon. They walked home before the sun got hot. Hamad drew the animals in his book.',
      'What animals live near you?', 'Why did they walk home early?', ['before the sun got hot', 'it was raining', 'it was night', 'they were tired'], ['sand', 'tracks', 'oryx', 'falcon']),
    bm('mias-glasses', "Mia's Glasses", 'Mia got new glasses with green frames. At first, she felt shy about them. At school, her friend Ben said, "Wow, you look great!" Mia could see the board clearly now. She could read her book without squinting. Her teacher wears glasses too. "Lots of people wear glasses," said her teacher. Mia smiled all day.',
      'What makes you special?', 'How did Mia feel at first?', ['shy', 'angry', 'sleepy', 'proud'], ['glasses', 'shy', 'kind words', 'smiling']),
    bm('library-book', 'The Library Book', 'On Saturday, Yusuf and his dad went to the library. There were books about trains, space and animals. Yusuf chose a big book about whales. The librarian stamped the date inside. "Please bring it back in two weeks," she said. At home, Yusuf read about the blue whale. It is the biggest animal ever! He told his whole family.',
      'What book would you borrow?', "What did Yusuf's book tell him about?", ['whales', 'trains', 'space', 'bikes'], ['library', 'choosing', 'stamp', 'reading']),
    bm('grey-cloud', 'The Big Grey Cloud', 'One morning, a big grey cloud filled the sky. Rumble, went the thunder, far away. Priya held her grandpa\'s hand at the window. "Thunder is just a big noise," said Grandpa. Then the rain came down, splish, splash. The garden plants drank the water. When the rain stopped, a rainbow came out. "The plants say thank you!" laughed Priya.',
      'What do you do in a storm?', 'What came after the rain?', ['a rainbow', 'snow', 'the moon', 'a rocket'], ['cloud', 'thunder', 'rain', 'rainbow']),
    bm('grandads-garden', "Grandad's Garden", 'Every Sunday, Sami helps in Grandad\'s garden. Grandad walks slowly with his stick. Sami carries the watering can. Together they water the beans and the roses. Grandad shows Sami a tiny snail on a leaf. "Let\'s leave it there," says Sami gently. They sit on the bench and rest in the shade. "You are a great gardener," says Grandad.',
      'What can you do with a grandparent?', 'What did Sami carry?', ['the watering can', 'a stick', 'a snail', 'a rose'], ['arriving', 'watering', 'snail', 'resting']),
  ],
  stories: end('grandads-garden', 'Read a story to someone at home!', "Let your child read the story to you, even if they read from memory. Ask 'Why did…?' questions."),
};

export const LESSON_CONFIG = makeLesson({
  key: 'stories', subject: 'Stories', icon: '📖', colour: '#E4D7F5', storyFirst: true, tapWords: ['bloom'],
  fallbackChips: [['👀', 'Look at the picture. What can you see?'], ['⭐', 'Lovely listening!']],
  stages: { seedling, sprout, blossom, bloom },
});
