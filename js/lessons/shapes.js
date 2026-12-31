// js/lessons/shapes.js — Shapes, Patterns & Position, all four stages.
// Content: project files, content/03-shapes-patterns-position.md (draft of 14 Dec 2026).
// A drawn shape always sits beside a real thing. All drawn shapes share one colour, so colour is never the clue
// (patterns are the exception: there the colour is the pattern).
// Seedling: round, pointy, big, small · Sprout: 6 shapes, in/on/under, AB pattern ·
// Blossom: sides and corners, 3D shapes, more position words, ABB pattern, taller · Bloom: properties, symmetry, order, weight.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, shape, opt, named, said, find, howMany, qpic, row, scene, wordTile, big, dots, shuffle } from './kit.js';

const PIC = {
  orange: 'fruits/orange', block: 'things/wooden-block', slice: 'fruits/watermelon-slice', pot: 'common/honeypot', clock: 'things/clock',
  window: 'things/window', door: 'things/door', starfish: 'sea/starfish', egg: 'food/egg', kite: 'things/kite', ball: 'things/ball', tin: 'things/tin',
  book: 'things/book', box: 'things/box', cone: 'things/traffic-cone', pyramid: 'places/pyramid', butterfly: 'minibeasts/butterfly', pencils: 'things/pencils',
  giraffe: 'wild-animals/giraffe', zebra: 'wild-animals/zebra', deer: 'wild-animals/deer', train: 'transport/train', car: 'transport/car', bicycle: 'transport/bicycle',
  honeycomb: 'common/honeycomb-cell', duck: 'farm-animals/duck', watermelon: 'fruits/watermelon', grapes: 'fruits/grapes', strawberry: 'fruits/strawberry',
  cherry: 'fruits/cherry', tower: 'things/block-tower', snail: 'minibeasts/snail', sun: 'nature/sunny-sky', tree: 'nature/tree', elephant: 'wild-animals/elephant',
};
const NAME = { block: 'wooden block', slice: 'watermelon slice', cone: 'traffic cone', tower: 'tower of blocks' };
const P = (n) => pic(PIC[n], NAME[n] || n);
const O = (n, ok = false) => opt(P(n), NAME[n] || n, ok);
const things = (names) => names.map((n, i) => O(n, i === 0));
const SH = (n, c = 'purple', scale = 1) => shape(n, c, scale);
const S = (n, ok = false) => named(SH(n), n, ok);                                // a drawn shape the child can hear named
const shapes = (names) => names.map((n, i) => S(n, i === 0));
const C = (c, ok = false) => named(SH('circle', c), c, ok);                      // a colour counter for patterns
const W = (pos, name, ok = false) => named(scene(pos), name, ok);                // a bee-and-pot scene
const sized = (scale, name, ok = false) => named(`<span class="kit-size" style="--k:${scale}">${P('pot')}</span>`, name, ok);
const pattern = (parts) => row(...parts, '<b>?</b>');
const say = (w) => ['🔊', `${w[0].toUpperCase() + w.slice(1)}. Say it with me!`, w];
const CHEER = ['Great shape spotting!', 'You looked so carefully!', 'Keep going, shape finder!'];
const cheer = (i) => ['⭐', CHEER[i % 3]];

// ── SEEDLING ──
const seedling = {
  items: [
    { key: 'circle', word: 'Circle', pic: row(SH('circle'), P('orange')), meet: 'Circle. Round and round!',
      chips: [say('circle'), ['🎨', 'A circle is round, round, round.'], ['❓', 'An orange is round like a circle.'], ['🤸', 'Draw a circle in the air!'], ['⭐', 'Round and round, well done!']],
      quiz: [find('Find the circle.', shapes(['circle', 'triangle'])), find('Which is round?', things(['orange', 'block']))] },
    { key: 'square', word: 'Square', pic: row(SH('square'), P('block')), meet: 'Square. Like a block!',
      chips: [say('square'), ['🎨', 'A square has straight sides.'], ['❓', 'This block is a square.'], ['🤸', 'Draw a square in the air!'], ['⭐', 'Super looking!']],
      quiz: [find('Find the square.', shapes(['square', 'circle']))] },
    { key: 'triangle', word: 'Triangle', pic: row(SH('triangle'), P('slice')), meet: 'Triangle. Pointy, pointy, pointy!',
      chips: [say('triangle'), ['🎨', 'A triangle has pointy corners.'], ['❓', 'This slice looks like a triangle.'], ['🤸', 'Make a point with your hands!'], ['⭐', 'Great finding!']],
      quiz: [find('Find the triangle.', shapes(['triangle', 'square']))] },
    { key: 'big', word: 'Big', pic: `<span class="kit-size" style="--k:1">${P('pot')}</span>`, meet: 'Big! A big pot.',
      chips: [['🔊', 'Big! Say it with me!', 'big'], ['❓', 'An elephant is big.'], ['🤸', 'Stretch up big and tall!'], ['⭐', 'Big, big trying!']],
      quiz: [find('Which is big?', [sized(1, 'the big pot'), sized(.45, 'the small pot')])] },
    { key: 'small', word: 'Small', pic: `<span class="kit-size" style="--k:.45">${P('pot')}</span>`, meet: 'Small! A small pot.',
      chips: [['🔊', 'Small! Say it with me!', 'small'], ['❓', 'A ladybird is small.'], ['🤸', 'Curl up small like a ball!'], ['⭐', 'Small steps, big learning!']],
      quiz: [find('Which is small?', [sized(.45, 'the small pot'), sized(1, 'the big pot')])] },
  ],
  stories: [
    { after: 'triangle', pic: row(SH('circle'), SH('triangle')), text: "Round, round, a circle goes round. Point, point, a triangle's found!",
      question: { question: 'Where is the circle?', options: shapes(['circle', 'triangle']) },
      challenge: 'Find something round at home!',
      grownUp: 'Name shapes as you play: "round plate", "square cushion". Let your child trace the edge with a finger.' },
    { after: 'small', pic: P('ball'), text: '{buddy} has a big ball. {buddy} has a small ball too. Roll, roll, roll!',
      question: { question: 'Which ball is small?', options: [named(`<span class="kit-size" style="--k:.45">${P('ball')}</span>`, 'the small ball', true), named(`<span class="kit-size" style="--k:1">${P('ball')}</span>`, 'the big ball')] },
      challenge: 'Find something round at home!' },
  ],
};

// ── SPROUT ──
const sp = (key, thing, meet, chips, quiz, i) => ({ key, word: key, pic: row(SH(key), P(thing)), meet, chips: [say(key), ...chips, cheer(i)], quiz });
const sprout = {
  items: [
    sp('circle', 'clock', 'Circle. A clock is a circle.',
      [['🎨', 'A circle has no corners at all.'], ['❓', 'Wheels are circles so they can roll.'], ['🏠', 'Can you find a circle near you?'], ['🤸', 'Make a circle with your arms!']],
      [find('Which one is a circle?', things(['clock', 'window', 'door']))], 0),
    sp('square', 'window', 'Square. This window is a square.',
      [['🎨', 'A square has four sides, all the same.'], ['❓', 'Some windows are squares.'], ['🏠', 'Can you find a square near you?'], ['🤸', 'Walk in a square: step, turn!']],
      [find('Find the square.', shapes(['square', 'circle', 'triangle']))], 1),
    sp('triangle', 'slice', 'Triangle. Three pointy corners.',
      [['🎨', 'A triangle has three sides.'], ['❓', 'Some sandwiches are cut into triangles.'], ['🤸', 'Make a triangle with your fingers!']],
      [find('Which one is not a triangle?', [S('circle'), named(SH('triangle'), 'triangle'), named(SH('triangle', 'purple', .7), 'triangle')])], 2),
    sp('rectangle', 'door', 'Rectangle. A door is a rectangle.',
      [['🎨', 'Two long sides, two short sides.'], ['❓', 'Doors and books are rectangles.'], ['🏠', 'Can you see a rectangle?'], ['🤸', 'Stand straight like a door!']],
      [find('Find the rectangle.', shapes(['rectangle', 'square', 'circle']))], 0),
    sp('star', 'starfish', 'Star. Five points, like a starfish.',
      [['🎨', 'A star has five points.'], ['❓', 'A starfish is shaped like a star.'], ['🤸', 'Make a star with your body!']],
      [find('Find the star.', shapes(['star', 'heart', 'triangle']))], 1),
    { key: 'heart', word: 'heart', pic: SH('heart'), meet: 'Heart. A heart shape means love.',
      chips: [say('heart'), ['🎨', 'A heart has two round bumps and a point.'], ['❓', 'We draw hearts to show love.'], ['🤸', 'Make a heart with your hands!'], cheer(2)],
      quiz: [find('Find the heart.', shapes(['heart', 'star', 'circle']))] },   // [build] question
    { key: 'in-on-under', tab: 'in, on', word: 'in, on, under', pic: row(scene('in'), scene('on'), scene('under')), backPic: scene('under'),
      meet: 'The bee is in the pot. On the pot. Under the pot!',
      chips: [['🔊', 'In, on, under. Say it with me!'], ['❓', 'In means inside.'], ['🤸', 'Put your hand on your head!'], ['🏠', 'Can you sit under a table?'], cheer(0)],
      quiz: [find('Where is the bee? Find the bee under the pot.', [W('under', 'under'), W('on', 'on'), W('in', 'in')]),
        find('Find the bee on the pot.', [W('on', 'on'), W('in', 'in'), W('under', 'under')])] },
    { key: 'pattern', word: 'pattern', pic: row(SH('circle', 'red'), SH('circle', 'blue'), SH('circle', 'red'), SH('circle', 'blue')), meet: 'Red, blue, red, blue. A pattern!',
      chips: [say('pattern'), ['❓', 'A pattern goes again and again.'], ['🤸', 'Clap, stamp, clap, stamp!'], cheer(1)],
      quiz: [find('Red, blue, red, blue. What comes next?', [C('red'), C('blue'), C('yellow')], { image: pattern(['red', 'blue', 'red', 'blue'].map(c => SH('circle', c))) }),
        find('Circle, square, circle, square. What comes next?', shapes(['circle', 'square', 'star']), { image: pattern(['circle', 'square', 'circle', 'square'].map(n => SH(n))) })] },
  ],
  stories: [
    { after: 'rectangle', pic: P('window'), text: '{buddy} looks out of the square window. {buddy} sees a round sun. There is a tree shaped like a triangle. What a lot of shapes!',
      question: { question: 'What shape was the window?', options: shapes(['square', 'circle', 'triangle']) },
      challenge: 'Make a pattern with spoons and forks!', grownUp: 'Play "Where is teddy?" Hide a toy in, on or under things and ask your child to say where.' },
    { after: 'pattern', pic: scene('under'), text: 'Buzz is playing hide and seek. Is Buzz in the pot? No! Buzz is under the pot! Peekaboo, Buzz!',
      question: { question: 'Where was Buzz?', options: [W('under', 'under the pot', true), W('in', 'in the pot'), W('on', 'on the pot')] },
      challenge: 'Make a pattern with spoons and forks!' },
  ],
};

// ── BLOSSOM ──
const bl = (key, tab, word, picHtml, meet, chips, quiz, i, sayWord) => ({ key, tab, word, pic: picHtml, meet,
  chips: [['🔊', sayWord ? `${sayWord[0].toUpperCase() + sayWord.slice(1)}. Say it with me!` : word, sayWord], ...chips, cheer(i)], quiz });
const blossom = {
  items: [
    bl('oval', 'oval', 'An egg is an oval.', row(SH('oval'), P('egg')), 'Oval. Like a circle, but stretched.',
      [['🎨', 'An oval has no corners.'], ['❓', 'Eggs are oval so they roll in a circle.'], ['🏠', 'Can you find an oval?'], ['🤸', 'Make an oval with your arms!']],
      [find('Find the oval.', shapes(['oval', 'circle', 'rectangle']))], 0, 'oval'),   // [build] question
    bl('diamond', 'diamond', 'A diamond has four sides.', row(SH('diamond'), P('kite')), 'Diamond. A kite can be a diamond.',
      [['🎨', 'Four sides, standing on a point.'], ['❓', 'Many kites are diamond shapes.'], ['🤸', 'Make a diamond with your fingers!']],
      [find('Find the diamond.', shapes(['diamond', 'square', 'triangle']))], 1, 'diamond'),   // [build] question
    bl('triangle-sides', '3 sides', 'Three sides, three corners.', SH('triangle'), 'A triangle has three sides and three corners.',
      [['🎨', 'Count the sides with me: one, two, three!'], ['❓', 'Every triangle has three sides.'], ['🤸', 'Draw a triangle on your hand!']],
      [howMany('How many sides does a triangle have?', SH('triangle'), [3, 4, 2])], 2),
    bl('square-sides', '4 sides', 'Four sides, four corners.', SH('square'), 'A square has four sides and four corners.',
      [['🎨', 'Count the corners: one, two, three, four!'], ['❓', 'Every square has four corners.'], ['🏠', 'Can you find a corner in the room?']],
      [howMany('How many corners does a square have?', SH('square'), [4, 3, 5])], 0),
    bl('cube', 'cube', 'A block is a cube.', P('block'), 'Cube. Six flat square faces.',
      [['🎨', 'A cube has six square faces.'], ['❓', 'Cubes stack well to build towers.'], ['🏠', 'Can you find a box?'], ['🤸', 'Pretend to stack blocks up high!']],
      [find('Which one is a cube?', things(['block', 'ball', 'tin']))], 1, 'cube'),   // [build] question
    bl('sphere', 'sphere', 'A ball is a sphere.', P('ball'), 'Sphere. A round ball shape.',
      [['🎨', 'A sphere is round all over.'], ['❓', 'Spheres roll in any direction.'], ['🏠', 'Can you find a ball?'], ['🤸', 'Roll like a ball!']],
      [find('Which one is a sphere?', things(['ball', 'block', 'tin'])), find('Which one can roll?', things(['ball', 'block', 'book']))], 2, 'sphere'),
    bl('cylinder', 'cylinder', 'A tin is a cylinder.', P('tin'), 'Cylinder. It can roll and stand.',
      [['🎨', 'Flat circles at the ends, round in the middle.'], ['❓', 'A cylinder can roll on its side.'], ['🏠', 'Can you find a cup?']],
      [find('Which one is a cylinder?', things(['tin', 'ball', 'egg'])),
        () => ({ type: 'sort', question: 'Does it roll or does it stack? Tap the group.', groups: [{ key: 'roll', e: P('ball'), l: 'rolls' }, { key: 'stack', e: P('block'), l: 'stacks' }],
          items: shuffle([{ e: P('orange'), l: 'orange', g: 'roll' }, { e: P('box'), l: 'box', g: 'stack' }, { e: P('egg'), l: 'egg', g: 'roll' }, { e: P('book'), l: 'book', g: 'stack' }]) })], 0, 'cylinder'),   // sort [build]
    bl('next-between', 'between', 'The bee is between pots.', row(scene('next'), scene('between')), 'Next to. Between. The bee is between two pots.',
      [['❓', 'Between means in the middle.'], ['🤸', 'Stand between two chairs!']],
      [find('Find the bee between the pots.', [W('between', 'between'), W('next', 'next to'), W('front', 'in front')])], 1),
    bl('behind-front', 'behind', 'Behind and in front.', row(scene('behind'), scene('front')), 'Behind the pot. In front of the pot.',
      [['❓', 'Behind means at the back.'], ['🤸', 'Put your hands behind your back!']],
      [find('Where is the bee? Find the bee behind the pot.', [W('behind', 'behind'), W('front', 'in front'), W('on', 'on')])], 2),
    bl('abb-pattern', 'pattern', 'Red, blue, blue, again!', row(...['red', 'blue', 'blue', 'red', 'blue', 'blue'].map(c => SH('circle', c))), 'Red, blue, blue. Red, blue, blue. Can you hear it?',
      [['❓', 'A pattern repeats the same way.'], ['🤸', 'Clap, stamp, stamp. Clap, stamp, stamp!']],
      [find('Red, blue, blue, red, blue. What comes next?', [C('blue'), C('red'), C('yellow')], { image: pattern(['red', 'blue', 'blue', 'red', 'blue'].map(c => SH('circle', c))) })], 0),
    bl('taller-shorter', 'taller', 'The giraffe is taller.', row(P('giraffe'), `<span class="kit-size" style="--k:.6">${P('zebra')}</span>`), 'The giraffe is taller than the zebra.',
      [['❓', 'Giraffes are the tallest animals.'], ['🤸', 'Stand tall. Now be short!']],
      [find('Which is taller?', things(['giraffe', 'zebra', 'deer'])), find('Which is longer?', things(['train', 'car', 'bicycle']))], 1),
  ],
  stories: [
    { after: 'cube', pic: P('tower'), text: 'Aisha builds a tower. She uses cubes and a cylinder. The tower gets taller and taller. Wobble, wobble! She puts the biggest cube at the bottom. Now the tower stands tall and strong.',
      question: { question: 'What did Aisha build?', options: things(['tower', 'ball', 'door']) },   // [build] picture question in place of the draft's predict question
      challenge: 'Build a tower with cubes or boxes. How tall can it go?', grownUp: 'Go on a shape search: find a sphere, a cube and a cylinder in the kitchen.' },
    { after: 'taller-shorter', pic: scene('between'), text: 'Buzz hides from {buddy}. Is Buzz behind the tree? No. Is Buzz in front of the flower? No. Buzz is between two pots! {buddy} laughs. "Found you!"',
      question: { question: 'Where was Buzz?', options: [W('between', 'between the pots', true), W('behind', 'behind the pot'), W('front', 'in front of the pot')] },
      challenge: 'Build a tower with cubes or boxes. How tall can it go?' },
  ],
};

// ── BLOOM ──
const word = (w, ok = false) => ({ e: wordTile(w), l: '', say: w, c: ok });
const hand = (side) => `<svg viewBox="0 0 100 100" role="img" aria-label="${side} hand" style="${side === 'left' ? 'transform:scaleX(-1)' : ''}"><path d="M30 92V48c0-6 9-6 9 0V18c0-7 10-7 10 0v26V12c0-7 10-7 10 0v32V18c0-7 10-7 10 0v36l6-12c4-7 13-2 10 5L72 78c-3 8-8 14-18 14Z" fill="#F2C29B" stroke="#B9835A" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
const ducks = (mark) => row(...[1, 2, 3, 4].map(i => `<span class="kit-mark${i === mark ? ' on' : ''}">${P('duck')}</span>`));
const bm = (key, tab, word_, picHtml, chips, quiz) => ({ key, tab, word: word_, pic: picHtml, meet: word_,
  chips: [['🔊', word_], ...chips, ['⭐', 'Super shape detective!']], quiz });
const bloom = {
  items: [
    bm('pentagon', 'pentagon', 'A pentagon has five sides.', SH('pentagon'), [['🎨', 'Count the sides: five!'], ['🏠', 'Can you draw a pentagon?']],   // 🏠 [build]
      [howMany('How many sides does a pentagon have?', SH('pentagon'), [5, 4, 6, 8])]),   // [build]
    bm('hexagon', 'hexagon', 'Honeycomb cells are hexagons.', row(SH('hexagon'), P('honeycomb')), [['🎨', 'Count the sides: six!'], ['❓', 'Bees build hexagon cells to store honey.']],
      [find('Which shape has six sides?', shapes(['hexagon', 'pentagon', 'square', 'octagon']))]),
    bm('octagon', 'octagon', 'An octagon has eight sides.', SH('octagon'), [['🎨', 'Count the sides: eight!'], ['❓', 'An octopus has eight arms. An octagon has eight sides.']],   // ❓ [build]
      [find('Which shape has eight sides?', shapes(['octagon', 'hexagon', 'pentagon', 'triangle']))]),   // [build]
    bm('cube', 'cube', 'A cube has six square faces.', P('block'), [['🎨', 'Every face is a square.'], ['🏠', 'Can you find a cube at home?']],   // [build] chips
      [{ question: 'Find the word: circle.', options: shuffle([word('circle', true), word('square'), word('cube'), word('star')]) }]),
    bm('cuboid', 'cuboid', 'A box is a cuboid.', P('box'), [['🎨', 'A cuboid has six faces. Some are long.'], ['🏠', 'Can you find a box?']],   // [build] chips
      [find('Which one is a cuboid?', things(['box', 'block', 'tin', 'ball']))]),
    bm('sphere', 'sphere', 'A sphere is round all over.', P('ball'), [['❓', 'Spheres roll in any direction.'], ['🤸', 'Roll like a ball!']],
      [find('Which one is a sphere?', things(['ball', 'box', 'cone', 'tin']))]),   // [build]
    bm('cylinder', 'cylinder', 'A cylinder has two circle faces.', P('tin'), [['🎨', 'Look: a circle at the top and at the bottom.'], ['🏠', 'Can you find a cylinder in the kitchen?']],   // [build] chips
      [find('Which one is a cylinder?', things(['tin', 'box', 'ball', 'cone']))]),   // [build]
    bm('cone', 'cone', 'A cone has one point.', P('cone'), [['🎨', 'Look: one point at the top.'], ['❓', 'Cones are often used to show safe paths.']],
      [find('Which one is a cone?', things(['cone', 'ball', 'box', 'tin']))]),
    bm('pyramid', 'pyramid', 'A pyramid has triangle faces.', P('pyramid'), [['🎨', 'Its sides are triangles.'], ['❓', 'Some very old buildings are pyramids.']],
      [find('Which one is a pyramid?', things(['pyramid', 'cone', 'block', 'ball']))]),   // [build]
    bm('symmetry', 'symmetry', 'Both halves match like a mirror.', P('butterfly'), [['❓', "A butterfly's wings match on both sides."], ['🤸', 'Hold up both hands. They match!']],   // 🤸 [build]
      [find('Which picture is symmetrical?', things(['butterfly', 'snail', 'train', 'slice']))]),   // [build] wrong choices from the pictures we have
    bm('left-right', 'left, right', 'Wave your right hand!', row(hand('left'), hand('right')), [['🤸', 'Turn right. Now turn left!'], ['❓', 'You have a left hand and a right hand.']],   // ❓ [build]
      [find('Which hand is the right hand?', [named(hand('right'), 'the right hand', true), named(hand('left'), 'the left hand')])]),
    bm('first-third', 'first, third', 'First, second, third in the line.', row(P('duck'), P('duck'), P('duck')), [['❓', 'First means at the front of the line.'], ['🤸', 'Line up your toys. Who is first?']],   // [build] chips
      [find('Which duck is third?', [named(ducks(3), 'the third duck', true), named(ducks(1), 'the first duck'), named(ducks(2), 'the second duck'), named(ducks(4), 'the fourth duck')])]),
    bm('growing-pattern', 'growing', 'Each row grows by one.', row(dots(1), dots(2), dots(3)), [['❓', 'A growing pattern gets bigger each time.'], ['🤸', 'Clap once, then twice. Then clap three times!']],   // [build] chips
      [find('One dot, two dots, three dots. What comes next?', [4, 3, 5, 2].map((n, i) => named(dots(n), `${n} dots`, i === 0)), { image: pattern([dots(1), dots(2), dots(3)]) })]),
    bm('heavier-lighter', 'heavier', 'The melon is heavier than the grape.', row(P('watermelon'), `<span class="kit-size" style="--k:.5">${P('grapes')}</span>`), [['❓', 'Heavy things are hard to lift.'], ['🏠', 'Hold two things. Which is heavier?']],   // [build] chips
      [find('Which is heavier?', things(['watermelon', 'grapes', 'strawberry', 'cherry']))]),
    bm('longest-shortest', 'longest', 'Put them from shortest to longest.', P('pencils'), [['❓', 'Line things up at one end to compare them.'], ['🏠', 'Find three things. Which is longest?']],   // [build] chips
      [{ type: 'order', question: 'Smallest to biggest. Tap the smallest first.', items: [.4, .65, 1].map((k, i) => ({ e: `<span class="kit-size" style="--k:${k}">${P('pot')}</span>`, l: ['small', 'middle', 'big'][i] })) }]),   // [build] pots stand in for the three pencils
  ],
  stories: [
    { after: 'sphere', pic: P('ball'), text: 'Kabir and Mei go to the park. They see a slide shaped like a triangle. The sandpit is a big rectangle. Mei finds a ball, a perfect sphere. Kabir finds a pine cone. "Is a pine cone a cone?" asks Kabir. "Nearly!" laughs Mei. They count the shapes all the way home.',
      question: { question: 'What did Mei find?', options: things(['ball', 'cone', 'box', 'door']) },
      challenge: 'Find three things and line them up from shortest to longest!', grownUp: 'Ask "Which is heavier?" while carrying shopping. Let your child feel two items and guess first.' },
    { after: 'longest-shortest', pic: P('honeycomb'), text: 'The bees are busy in the hive. Each bee makes a little hexagon cell. The cells fit together with no gaps. First, one cell. Then two cells. Then a whole honeycomb! Buzz counts the sides: one to six. "Hexagons are the best!" says Buzz.',
      question: { question: 'What shape are the cells?', options: shapes(['hexagon', 'circle', 'square', 'triangle']) },
      challenge: 'Find three things and line them up from shortest to longest!' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'shapes', subject: 'Shapes, Patterns & Position', icon: '🔷', colour: '#DDD0F5',
  fallbackChips: [['🔷', 'Look at the shape carefully!'], ['⭐', 'Good looking! Keep going.']],
  stages: { seedling, sprout, blossom, bloom },
});
