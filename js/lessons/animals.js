// js/lessons/animals.js — Animals, launch packs for all four stages.
// Content: project files, content/05-animals.md (draft of 14 Dec 2026): one animal sheet, used by every stage.
// Rubric: "baby" below Blossom (calf, cub… from Blossom) · fierce-looking animals only from Blossom ·
// no hunting or "eats other animals" wording · true facts only · pig, turkey, llama, vulture not used.
// Seedling: farm sounds (5) · Sprout: farm + gentle wild (16) · Blossom: wild (12) · Bloom: birds (14).
// Packs marked "after launch" in the draft (pets, sea, minibeasts, habitats) are not built yet.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, opt, named, said, find, wordTile, shuffle } from './kit.js';

// name: [photo, sound line, fact, short fact (Seedling), home, move, baby name, call (Seedling "Moo")]
const A = {
  cow: ['farm-animals/cow', 'The cow says moo!', 'Cows give us milk.', 'Milk!', 'Cows live on farms, in fields.', 'Walk slowly and chew like a cow!', 'calf', 'Moo'],
  sheep: ['farm-animals/sheep', 'The sheep says baa!', 'Sheep have soft, woolly coats.', 'Woolly!', 'Sheep live in fields.', 'Curl up woolly like a sheep!', 'lamb', 'Baa'],
  goat: ['farm-animals/goat', 'The goat says maa!', 'Goats are great climbers.', 'Climb!', 'Goats live on farms and hills.', 'Climb like a goat: up, up!', 'kid'],
  horse: ['farm-animals/horse', 'The horse says neigh!', 'Horses can run very fast.', 'Fast!', 'Horses live in fields and stables.', 'Gallop like a horse!', 'foal', 'Neigh'],
  donkey: ['farm-animals/donkey', 'The donkey says hee-haw!', 'Donkeys have long ears.', 'Long ears!', 'Donkeys live on farms.', 'Wiggle your ears like a donkey!', 'foal'],
  hen: ['farm-animals/hen', 'The hen says cluck cluck!', 'Hens lay eggs.', 'Eggs!', 'Hens live in a hen house.', 'Flap your elbows like a hen!', 'chick', 'Cluck cluck'],
  duck: ['farm-animals/duck', 'The duck says quack quack!', 'Ducks paddle with webbed feet.', 'Splash!', 'Ducks live by ponds.', 'Waddle like a duck!', 'duckling', 'Quack'],
  camel: ['farm-animals/camel', 'The camel makes a deep grumble!', 'Camels can walk far in the hot desert.', 'Desert!', 'Camels live in the desert.', 'Walk tall and slow like a camel!', 'calf'],
  elephant: ['wild-animals/elephant', 'The elephant trumpets loudly!', 'Elephants drink with their trunks.', 'Big!', 'Elephants live in grasslands and forests.', 'Swing your arm like a trunk!', 'calf'],
  giraffe: ['wild-animals/giraffe', 'Giraffes are very quiet animals.', 'Giraffes are the tallest animals.', 'Tall!', 'Giraffes live in grasslands.', 'Stretch up tall!', 'calf'],
  zebra: ['wild-animals/zebra', 'The zebra barks and neighs!', 'Every zebra has its own stripes.', 'Stripes!', 'Zebras live in grasslands.', 'Gallop like a zebra!', 'foal'],
  monkey: ['wild-animals/monkey', 'The monkey says ooh ooh, ah ah!', 'Monkeys swing from tree to tree.', 'Swing!', 'Monkeys live in forests.', 'Swing your arms like a monkey!', 'baby'],
  hippo: ['wild-animals/hippo', 'The hippo grunts and honks!', 'Hippos stay cool in the water.', 'Splash!', 'Hippos live in rivers.', 'Sink down low like a hippo!', 'calf'],
  deer: ['wild-animals/deer', 'Deer are quiet. They listen carefully.', 'Deer have big ears to listen.', '', 'Deer live in forests.', 'Leap like a deer!', 'fawn'],
  panda: ['wild-animals/panda', 'Pandas bleat softly, like a sheep!', 'Pandas munch lots of bamboo.', '', 'Pandas live in bamboo forests.', 'Munch like a panda!', 'cub'],
  rhino: ['wild-animals/rhino', 'The rhino snorts!', 'Rhinos have horns on their noses.', '', 'Rhinos live in grasslands.', 'Stomp like a rhino!', 'calf'],
  lion: ['wild-animals/lion', 'The lion roars!', 'Lions live in family groups called prides.', '', 'Lions live in grasslands.', 'Shake your mane and roar!', 'cub'],
  tiger: ['wild-animals/tiger', 'The tiger growls softly!', 'Tigers like to swim.', '', 'Tigers live in forests.', 'Creep softly like a tiger!', 'cub'],
  leopard: ['wild-animals/leopard', 'The leopard makes a rough cough!', 'Leopards rest high up in trees.', '', 'Leopards live in forests and grasslands.', 'Stretch out on a branch!', 'cub'],
  cheetah: ['wild-animals/cheetah', 'Cheetahs chirp like birds!', 'Cheetahs are the fastest runners on land.', '', 'Cheetahs live in grasslands.', 'Run on the spot, super fast!', 'cub'],
  crocodile: ['wild-animals/crocodile', 'The crocodile hisses!', 'Crocodiles rest in the warm sun.', '', 'Crocodiles live in rivers.', 'Lie flat and still like a crocodile!', 'hatchling'],
  wolf: ['wild-animals/wolf', 'The wolf howls: awoo!', 'Wolves howl to talk to their pack.', '', 'Wolves live in forests.', 'Howl softly like a wolf!', 'pup'],
  bear: ['wild-animals/bear', 'The bear growls!', 'Some bears sleep through winter.', '', 'Bears live in forests and mountains.', 'Lumber like a big bear!', 'cub'],
  gorilla: ['wild-animals/gorilla', 'The gorilla hoots and beats its chest!', 'Gorillas live in family groups.', '', 'Gorillas live in rainforests.', 'Gently pat your chest!', 'baby'],
  fox: ['wild-animals/fox', 'The fox yips!', 'Foxes have big bushy tails.', '', 'Foxes live in dens.', 'Tiptoe like a fox!', 'cub'],
  falcon: ['birds/falcon', 'The falcon calls: kek kek!', "Falcons are the UAE's national bird.", '', 'Falcons live in deserts and on cliffs.', 'Spread your wings and soar!', 'chick'],
  eagle: ['birds/eagle', 'The eagle calls!', 'Eagles can see very far.', '', 'Eagles nest high on cliffs.', 'Glide like an eagle!', 'eaglet'],
  owl: ['birds/owl', 'The owl says hoo hoo!', 'Owls can turn their heads a long way.', '', 'Owls live in trees.', 'Turn your head slowly like an owl!', 'owlet'],
  parrot: ['birds/parrot', 'The parrot squawks!', 'Some parrots can copy words.', '', 'Parrots live in rainforests.', 'Flap your bright wings!', 'chick'],
  peacock: ['birds/peacock', 'The peacock calls loudly!', "The peacock is India's national bird.", '', 'Peacocks live in forests and gardens.', 'Spread your tail feathers!', 'peachick'],
  flamingo: ['birds/flamingo', 'Flamingos honk!', 'Flamingos are pink because of their food.', '', 'Flamingos live by lakes.', 'Stand on one leg!', 'chick'],
  penguin: ['birds/penguin', 'Penguins squawk!', 'Penguins swim but cannot fly.', '', 'Most penguins live in cold places.', 'Waddle like a penguin!', 'chick'],
  ostrich: ['birds/ostrich', 'Ostriches boom!', 'Ostriches are the biggest birds.', '', 'Ostriches live in grasslands.', 'Run with long legs!', 'chick'],
  kingfisher: ['birds/kingfisher', 'Kingfishers whistle!', 'Kingfishers are bright blue and orange.', '', 'Kingfishers live by rivers.', 'Dive your hands down!', 'chick'],
  woodpecker: ['birds/woodpecker', 'The woodpecker taps: tap tap tap!', 'Woodpeckers tap holes in trees.', '', 'Woodpeckers live in forests.', 'Tap your fingers on the table!', 'chick'],
  hummingbird: ['birds/hummingbird', 'Hummingbirds hum with their wings!', 'Hummingbirds can fly backwards.', '', 'Hummingbirds live in gardens and forests.', 'Flap your hands super fast!', 'chick'],
  toucan: ['birds/toucan', 'Toucans croak!', 'Toucans have big, bright beaks.', '', 'Toucans live in rainforests.', 'Show me a big smile!', 'chick'],
  swan: ['birds/swan', 'Swans hiss and trumpet!', 'Swans glide on lakes.', '', 'Swans live on lakes and rivers.', 'Glide smoothly like a swan!', 'cygnet'],
  sparrow: ['birds/sparrow', 'The sparrow says tweet tweet!', 'Sparrows hop and chirp.', '', 'Sparrows live in trees and nests.', 'Flap your wings!', 'chick'],
  crow: ['birds/crow'], lamb: ['farm-animals/lamb'], fish: ['sea/fish'],
};
const NAME = { lamb: 'baby sheep' };
const P = (n) => pic(A[n][0], NAME[n] || n);
const O = (n, ok = false) => opt(P(n), NAME[n] || n, ok);
const pics = (names) => names.map((n, i) => O(n, i === 0));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const CHEER = ['Animals are amazing, and so are you!', 'Great looking!', 'You are a super animal expert!', 'Keep going!'];
const words = (list) => shuffle(list.map((w, i) => said(w, i === 0)));
const tiles = (list) => shuffle(list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 })));

// ── SEEDLING: farm sounds ──
const baby = (n, wrong, extra = []) => { const [, sound, , short, , move, , call] = A[n];
  return { key: n, word: cap(n), pic: P(n), meet: `${cap(n)}. ${call}!`,
    chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['👂', sound], ['❓', short], ['🤸', move], ['⭐', 'Great looking!']],
    quiz: [find(`${call}! Who says ${call.toLowerCase()}?`, pics([n, wrong])), ...extra] }; };
const seedling = {
  items: [baby('cow', 'duck'), baby('duck', 'sheep', [find('Find the duck.', pics(['duck', 'hen']))]), baby('sheep', 'hen'), baby('hen', 'horse'), baby('horse', 'cow')],
  stories: [
    { after: 'sheep', pic: P('cow'), text: 'Old MacDonald had a farm, E-I-E-I-O. And on that farm he had a cow, E-I-E-I-O. With a moo moo here and a moo moo there!',
      question: { question: 'Who said moo?', options: pics(['cow', 'duck']) },
      challenge: 'Can you moo like a cow?', grownUp: 'Look at a picture book and make the animal sounds together. Pause and let your child fill in the sound.' },
    { after: 'horse', pic: P('horse'), text: 'A hen says cluck. A horse says neigh. They are friends on the farm!',
      question: { question: 'Where is the horse?', options: pics(['horse', 'hen']) }, challenge: 'Can you moo like a cow?' },
  ],
};

// ── SPROUT: farm, then gentle wild animals ──
const sp = (n, quiz, i) => { const [, sound, fact, , home, move] = A[n];
  return { key: n, word: n, pic: P(n), meet: `${cap(n)}. ${sound}`,
    chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['👂', sound], ['❓', fact], ['🏠', home], ['🤸', move], ['⭐', CHEER[i % 4]]], quiz }; };
const sprout = {
  items: [
    sp('cow', [find('Which one gives us milk?', pics(['cow', 'hen', 'camel']))], 0),
    sp('sheep', [find('Find the baby sheep.', pics(['lamb', 'sheep', 'goat']))], 1),
    sp('goat', undefined, 2),
    sp('horse', undefined, 3),
    sp('donkey', [find('Hee-haw! Who says that?', pics(['donkey', 'horse', 'goat']))], 0),
    sp('hen', [find('Which one lays eggs?', pics(['hen', 'sheep', 'goat']))], 1),
    sp('duck', [find('Which one does not live on a farm?', pics(['giraffe', 'cow', 'sheep']))], 2),
    sp('camel', [find('Which one lives in the desert?', pics(['camel', 'duck', 'cow'])), find('Find the camel.', pics(['camel', 'horse', 'donkey']))], 3),
    sp('elephant', [find('Which is bigger?', pics(['elephant', 'monkey', 'deer']))], 0),
    sp('giraffe', [find('Which one is the tallest?', pics(['giraffe', 'zebra', 'hippo']))], 1),
    sp('zebra', [find('Which one has stripes?', pics(['zebra', 'panda', 'rhino']))], 2),
    sp('monkey', [find('Who swings in trees?', pics(['monkey', 'hippo', 'elephant']))], 3),
    sp('hippo', [find('Who loves the water?', pics(['hippo', 'giraffe', 'deer']))], 0),
    sp('deer', undefined, 1),
    sp('panda', [find('Find the panda.', pics(['panda', 'monkey', 'rhino']))], 2),
    sp('rhino', undefined, 3),
  ],
  stories: [
    { after: 'camel', pic: P('hen'), text: 'Early in the morning, the rooster crows. The hen lays an egg. The cow says moo, and the sheep says baa. Good morning, farm!',
      question: { question: 'Who laid an egg?', options: pics(['hen', 'cow', 'sheep']) },
      challenge: 'Move like your favourite animal!', grownUp: 'Ask "Where does it live?" when you see animals in books: farm, water, trees or home.' },
    { after: 'rhino', pic: P('elephant'), text: 'The elephant goes to the river. She sucks up water with her trunk. Splash! The baby elephant laughs. They play all day.',
      question: { question: 'Who went to the river?', options: pics(['elephant', 'giraffe', 'monkey']) },   // [build] picture question; the draft asks "What did the elephant use?"
      challenge: 'Move like your favourite animal!' },
  ],
};

// ── BLOSSOM: wild animals, baby names, body covering ──
const bl = (n, quiz, i, phrase) => { const [, sound, fact, , home, move, young] = A[n];
  const word = phrase || `A baby ${n} is a ${young}.`;
  return { key: n, tab: n, word, pic: P(n), meet: `${cap(n)}. ${sound}`, findQ: `Find the ${n}.`,
    chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['👂', sound], ['❓', fact], ['🏠', home], ['🤸', move], ['🍼', `A baby ${n} is called a ${young}.`], ['⭐', CHEER[i % 4]]], quiz }; };
const blossom = {
  items: [
    bl('lion', [find('Which one lives in a pride?', pics(['lion', 'tiger', 'fox'])), { question: 'A baby lion is a…?', image: P('lion'), options: words(['cub', 'calf', 'foal']) }], 0, 'A lion lives in a pride.'),
    bl('tiger', [find('Which one likes to swim?', pics(['tiger', 'cheetah', 'giraffe']))], 1),
    bl('cheetah', [find('Which one is the fastest runner?', pics(['cheetah', 'bear', 'gorilla']))], 2),
    bl('leopard', undefined, 3),
    bl('bear', [find('Which one has fur?', pics(['bear', 'crocodile', 'fish']))], 0),
    bl('gorilla', [find('Find the gorilla.', pics(['gorilla', 'bear', 'wolf'])),
      () => ({ type: 'sort', question: 'Fur or feathers? Tap the group.', groups: [{ key: 'fur', e: P('bear'), l: 'fur' }, { key: 'feathers', e: P('parrot'), l: 'feathers' }],
        items: shuffle([{ e: P('fox'), l: 'fox', g: 'fur' }, { e: P('owl'), l: 'owl', g: 'feathers' }, { e: P('gorilla'), l: 'gorilla', g: 'fur' }, { e: P('swan'), l: 'swan', g: 'feathers' }]) })], 1),   // sort [build] from the Blossom goal "groups by body covering"
    bl('crocodile', [find('Which one has scales?', pics(['crocodile', 'lion', 'wolf']))], 2),
    bl('wolf', undefined, 3),
    bl('fox', undefined, 0),
    bl('zebra', [{ question: 'A baby zebra is a…?', image: P('zebra'), options: words(['foal', 'cub', 'chick']) }], 1),   // [build] from the baby column
    bl('elephant', [{ question: 'A baby elephant is a…?', image: P('elephant'), options: words(['calf', 'cub', 'pup']) }], 2),   // [build]
    bl('giraffe', [find('Which one is the tallest?', pics(['giraffe', 'bear', 'fox']))], 3),   // [build]
  ],
  stories: [
    { after: 'giraffe', pic: P('lion'), text: 'In the grassland, the lion cubs wake up. They roll and play in the warm sun. Mother lion keeps watch nearby. A giraffe walks past, very tall. The cubs try to stretch up too. Then they curl up for a long nap.',
      question: { question: 'Who walked past the cubs?', options: pics(['giraffe', 'elephant', 'zebra']) },   // [build] picture question; the draft asks "What did the cubs do at the end?"
      challenge: 'Look for a minibeast outside with a grown-up. Look, don\'t touch!', grownUp: 'Ask "What covers its body: fur, feathers or scales?" when you see animals.' },
  ],
};

// ── BLOOM: birds ──
const bm = (n, quiz, i) => { const [, sound, fact, , home, move] = A[n];
  return { key: n, tab: n, word: fact, pic: P(n), meet: fact, findQ: `Find the ${n}.`,
    chips: [['🔊', fact], ['👂', sound], ['🏠', home], ['🤸', move], ['📖', `Read it with me: ${n.split('').join('-')}, ${n}.`], ['⭐', CHEER[i % 4]]], quiz }; };
const bloom = {
  items: [
    bm('falcon', [find("Which is the UAE's national bird?", pics(['falcon', 'ostrich', 'flamingo', 'penguin']))], 0),
    bm('eagle', undefined, 1),
    bm('owl', [{ question: 'Find the word: owl.', options: tiles(['owl', 'egg', 'cow', 'ant']) }], 2),
    bm('parrot', undefined, 3),
    bm('peacock', [find("Which is India's national bird?", pics(['peacock', 'parrot', 'falcon', 'eagle']))], 0),
    bm('flamingo', [{ ...find('Read the words. Tap the picture.', pics(['flamingo', 'swan', 'parrot', 'owl'])), image: wordTile('a pink bird on one leg'), read: true, speak: ['a pink bird on one leg'] }], 1),
    bm('penguin', [find('Which bird cannot fly?', pics(['penguin', 'eagle', 'sparrow', 'swan']))], 2),
    bm('ostrich', [find('Which is the biggest bird?', pics(['ostrich', 'sparrow', 'owl', 'parrot']))], 3),   // [build] from the fact
    bm('kingfisher', undefined, 0),
    bm('woodpecker', [find('Tap tap tap! Which bird taps on trees?', pics(['woodpecker', 'swan', 'penguin', 'flamingo']))], 1),   // [build] from the fact
    bm('hummingbird', [find('Which bird can fly backwards?', pics(['hummingbird', 'owl', 'toucan', 'crow']))], 2),
    bm('toucan', undefined, 3),
    bm('swan', undefined, 0),
    bm('sparrow', undefined, 1),
  ],
  stories: [
    { after: 'sparrow', pic: P('sparrow'), text: 'Every morning, Zara feeds the birds with her grown-up. They put seeds and water in the garden. First, the sparrows come, hopping and chirping. Then a pair of crows arrives, very clever and bold. A parrot from next door squawks, "Hello!" Zara laughs and counts the birds: seven today! She writes the number in her bird book. Tomorrow she will count again.',
      question: { question: 'Which birds came first?', options: pics(['sparrow', 'crow', 'parrot', 'owl']) },   // [build] picture question; the draft asks "What did they put out?"
      challenge: 'Count the birds you see today!', grownUp: 'Put out a shallow dish of water for birds and watch together. Name the birds you see.' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'animals', subject: 'Animals', icon: '🐄', colour: '#CFEBC4',
  fallbackChips: [['⭐', 'Animals are amazing, and so are you!']],
  stages: { seedling, sprout, blossom, bloom },
});
