// js/lessons/numbers.js — Numbers, all four stages (launch units).
// Content: project files, content/02-numbers.md (draft of 14 Dec 2026). Quantity before symbol: Seedling sees
// amounts, Sprout links amounts and numerals, Blossom builds numbers to 10, Bloom adds and takes away.
// Number words in print appear only at Bloom (rubric). Lines marked [build] were written while coding to fill
// a gap in the draft; they follow the same pattern and wait for Abhi's review with the rest.

import { makeLesson, pic, group, vs, big, plate, dots, dotLine, frame, opt, said, find, howMany, shuffle } from './kit.js';

const OBJ = {
  1: ['fruits/apple', 'apple', 'apples'], 2: ['fruits/banana', 'banana', 'bananas'], 3: ['common/queen-bee', 'bee', 'bees'],
  4: ['farm-animals/duck', 'duck', 'ducks'], 5: ['fruits/mango', 'mango', 'mangoes'], 6: ['fruits/strawberry', 'strawberry', 'strawberries'],
  7: ['fruits/orange', 'orange', 'oranges'], 8: ['fruits/pear', 'pear', 'pears'], 9: ['vegetables/tomato', 'tomato', 'tomatoes'],
  10: ['common/honeypot', 'pot', 'pots'],
};
const P = (n) => pic(OBJ[n][0], OBJ[n][1]);
const pot = pic('common/honeypot', 'pot'), apple = P(1), banana = P(2), bee = P(3), duck = P(4), mango = P(5);
const bird = pic('birds/sparrow', 'bird'), balloon = pic('things/balloon', 'balloon');
const W = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fiveAnd = (n) => group(n, P(n), [5, n - 5]);
const counter = (c) => `<svg viewBox="0 0 100 100" role="img" aria-label="${c} counter"><circle cx="50" cy="50" r="42" fill="${c === 'red' ? '#E0524D' : '#F5B800'}"/></svg>`;

// ── Chips (shared table in the draft) ──
const COUNT = ['Zero means none at all.', 'Count with me: one!', 'Count with me: one, two!', 'One, two, three!', 'One, two, three, four!',
  'One, two, three, four, five!', "Let's count to six!", "Let's count to seven!", "Let's count to eight!", "Let's count to nine!", "Let's count to ten!"];
const FACT = ['An empty plate has zero apples.', 'You have one nose.', 'You have two eyes.', 'A triangle has three sides.', 'A cat has four legs.',
  'One hand has five fingers.', 'An ant has six legs.', 'A week has seven days.', 'An octopus has eight arms.', 'Nine is one less than ten.', 'You have ten fingers.'];
const MOVE = ['Show me zero fingers!', 'Touch your nose one time!', 'Clap two times!', 'Jump three times!', 'Stamp four times!',
  'Wave five fingers!', 'Hop six times!', 'Touch your toes seven times!', 'March eight steps!', 'Nod your head nine times!', 'Wiggle all ten fingers!'];
const MAKE = ['Zero and five make five.', 'One and four make five.', 'One and one make two.', 'Two and one make three.', 'Two and two make four.',
  'Three and two make five.', 'Five and one make six.', 'Five and two make seven.', 'Four and four make eight.', 'Nine and one make ten.', 'Five and five make ten.'];
const CHEER = ['Great counting!', 'You counted carefully!', 'Super number work!', 'Keep going, you can do it!'];
const chips = (n, make = false) => [
  ['🔊', `${cap(W[n])}. Say it with me!`, W[n]], ['🔢', COUNT[n]], ['❓', FACT[n]], ['🤸', MOVE[n]],
  ...(make ? [['🧩', MAKE[n]]] : []), ['⭐', CHEER[n % CHEER.length]],
];

// ── Question makers ──
const count = (n, html, name) => ({ type: 'count', question: n === 1 ? `Tap the ${name}!` : `Tap each ${name}. Let's count!`, count: n, item: html });
const grp = (n, html, ok = false) => ({ ...opt(group(n, html), W[n], ok) });
const findGrp = (q, html, ns) => find(q, ns.map(n => grp(n, html)));
const num = (q, image, ns, extra) => howMany(q, image, ns, extra);
const flashQ = (n, show, ns) => ({ type: 'flash', question: 'How many?', count: n, show, options: shuffle(ns.map((x, i) => said(x, i === 0))) });
const buildQ = (n) => ({ type: 'build', question: `Put ${W[n]} ${n === 1 ? 'pot' : 'pots'} in the jar.`, count: n, item: pot });

// ── SEEDLING: 1, 2, 3, more, lots ──
const seedling = {
  items: [
    { key: '1', word: 'One', tab: '1', showWord: false, back: '1', pic: group(1, apple), meet: 'One. One apple!', chips: chips(1),
      quiz: [count(1, apple, 'apple'), findGrp('Find one apple.', apple, [1, 3])] },
    { key: '2', word: 'Two', tab: '2', showWord: false, back: '2', pic: group(2, banana), meet: 'Two. One, two bananas!', chips: chips(2),
      quiz: [count(2, apple, 'apple'), findGrp('Find the plate with two.', banana, [2, 1])] },
    { key: '3', word: 'Three', tab: '3', showWord: false, back: '3', pic: group(3, bee), meet: 'Three. One, two, three bees!', chips: chips(3),
      quiz: [count(3, bee, 'bee'), findGrp('Find the one with three.', bee, [3, 1])] },
    { key: 'more', word: 'More', pic: vs(group(1, duck), group(3, duck)), meet: 'This side has more!',
      chips: [['🔊', 'More. Say it with me!', 'more'], ['🔢', 'One duck here, three ducks there. Three is more!'], ['🤸', 'Hold up one finger. Now more!'], ['⭐', 'You spotted more!']],
      quiz: [findGrp('Which has more?', duck, [3, 1])] },
    { key: 'lots', word: 'Lots', pic: group(10, pot), meet: 'Lots and lots of pots!',
      chips: [['🔊', 'Lots! Say it with me!', 'lots'], ['❓', 'Lots means a big, big group.'], ['🤸', 'Stretch your arms wide: lots!'], ['⭐', 'Lots of good trying!']],
      quiz: [findGrp('Which has lots?', pot, [10, 1])] },
  ],
  stories: [
    { after: '3', pic: group(3, bee), text: 'One little bee, two little bees, three little bees in the honey trees. Buzz, buzz, buzz!',
      question: { question: 'Where are three bees?', options: [grp(3, bee, true), grp(1, bee)] },
      challenge: 'Count your shoes: one, two!', grownUp: 'Count real things in twos and threes: socks, spoons, steps. Touch each one as you count.' },
    { after: 'lots', pic: group(10, apple), text: '{buddy} has one apple. Then {buddy} finds more apples! Now {buddy} has lots.',
      question: { question: 'Which has lots?', options: [grp(10, apple, true), grp(1, apple)] },
      challenge: 'Count your shoes: one, two!' },
  ],
};

// ── SPROUT: unit 1 (1–5, more, fewer, same) and unit 2 (6–10, ten fingers, one more, count back) ──
const sproutNum = (n, quiz) => ({
  key: String(n), word: String(n), pic: n > 5 ? fiveAnd(n) : group(n, P(n)), chips: chips(n), quiz,
  meet: n > 5 ? `${cap(W[n])}. Five and ${W[n - 5]} more. ${cap(W[n])}!`
    : `${cap(W[n])}. ${n === 1 ? 'One' : "Let's count: " + W.slice(1, n + 1).join(', ')}. ${cap(W[n])} ${OBJ[n][n === 1 ? 1 : 2]}!`,
});
const sprout = {
  items: [
    sproutNum(1, [count(1, apple, 'apple'), findGrp('Find one.', apple, [1, 2, 3])]),
    sproutNum(2, [flashQ(2, dots(2), [2, 1, 3]), num('How many bananas?', group(2, banana), [2, 3, 1])]),
    sproutNum(3, [flashQ(3, dots(3), [3, 2, 4]), buildQ(3)]),
    sproutNum(4, [flashQ(4, dots(4), [4, 3, 5]), { ...findGrp('Find four.', duck, [4, 3, 5]), image: big(4) }]),
    sproutNum(5, [count(5, mango, 'mango'), num('How many mangoes?', group(5, mango), [5, 4, 3]), buildQ(5)]),
    { key: 'more', word: 'More', pic: vs(group(4, mango), group(2, mango)), meet: 'Four is more than two.',
      chips: [['🔊', 'More!', 'more'], ['🔢', 'Count both groups. Which is bigger?'], ['❓', 'More means a bigger group.'], ['🤸', 'Hold up more fingers than me: two!'], ['⭐', CHEER[0]]],
      quiz: [findGrp('Which has more?', mango, [4, 2, 1])] },
    { key: 'fewer', word: 'Fewer', pic: vs(group(1, P(8)), group(3, P(8))), meet: 'One is fewer than three.',
      chips: [['🔊', 'Fewer!', 'fewer'], ['🔢', 'One is fewer than three.'], ['❓', 'Fewer means a smaller group.'], ['🤸', 'Show me fewer fingers!'], ['⭐', CHEER[1]]],
      quiz: [findGrp('Which has fewer?', P(8), [1, 3, 5])] },
    { key: 'same', word: 'Same', pic: vs(group(2, apple), group(2, apple)), meet: 'Two and two. The same!',
      chips: [['🔊', 'The same!', 'same'], ['🔢', 'Two here, two there. The same!'], ['🤸', 'Hold two fingers on each hand!'], ['⭐', CHEER[2]]],
      quiz: [{ ...findGrp('Which is the same as this?', bee, [3, 2, 4]), image: group(3, apple) }] },
    // Unit 2
    sproutNum(6, [flashQ(6, frame(6), [6, 5, 7]), buildQ(6)]),
    sproutNum(7, [count(7, P(7), 'orange'), num('How many oranges?', fiveAnd(7), [7, 6, 8])]),
    sproutNum(8, [flashQ(8, frame(8), [8, 7, 9])]),
    sproutNum(9, [{ ...find('Find nine.', [9, 8, 10].map(n => opt(fiveAnd(n), W[n]))), image: big(9) }]),
    sproutNum(10, [flashQ(10, frame(10), [10, 9, 8])]),
    { key: 'tenfingers', word: 'Ten fingers', tab: '5 + 5', showWord: false, back: '10', pic: frame(10, 5), meet: 'Ten fingers. Five and five!', chips: chips(10),
      quiz: [num('Five and five. How many?', frame(10, 5), [10, 5, 8])] },
    { key: 'onemore', word: 'One more', pic: vs(group(5, pot), group(1, pot)), meet: 'Five, and one more. Six!',
      chips: [['🔊', 'One more!', 'one more'], ['🔢', 'One more makes the next number.'], ['🤸', 'Jump, then one more jump!'], ['⭐', CHEER[3]]],
      quiz: [num('What is one more than five?', group(5, pot), [6, 4, 5])] },
    { key: 'countback', word: 'Count back', pic: group(5, pot), meet: 'Five, four, three, two, one. Zero!',
      chips: [['🔊', 'Count back!', 'count back'], ['🔢', 'Count back with me: five, four, three, two, one!'], ['🤸', 'Crouch down, then blast off!'], ['⭐', CHEER[0]]],
      quiz: [num('Count back: three, two… what comes next?', '', [1, 4, 5])] },
  ],
  stories: [
    { after: '4', pic: vs(group(2, mango), group(2, banana)),
      text: '{buddy} goes to the market. {buddy} gets one mango and two bananas. Then {buddy} gets one more mango. Now there are two mangoes and two bananas!',
      question: { question: 'How many bananas?', options: [said(2, true), said(1), said(3)] },
      challenge: 'Find five spoons in the kitchen!', grownUp: "Ask 'Can you give me three?' rather than 'count to three'. Giving the right amount shows real understanding." },
    { after: 'same', pic: group(5, duck),
      text: 'Five little ducks went swimming one day, over the hill and far away. Mother duck said, "Quack, quack, quack, quack," and all the five little ducks came back.',
      question: { question: 'How many ducks came back?', options: [grp(5, duck, true), grp(3, duck), grp(1, duck)] },
      challenge: 'Find five spoons in the kitchen!' },
    { after: '9', pic: pic('things/block-tower', 'tower of blocks'),
      text: 'Aarav and Mei build a tower. They use eight blocks. One more block goes on top. Now the tower has nine blocks!',
      question: { question: 'How many blocks at the end?', options: [said(9, true), said(8), said(10)] },
      challenge: 'Count ten steps on the stairs or floor!', grownUp: "Count steps, grapes or buttons to ten, and ask 'How many?' at the end." },
    { after: 'countback', pic: pic('nature/sticks', 'sticks'),
      text: 'One, two, buckle my shoe. Three, four, knock at the door. Five, six, pick up sticks. Seven, eight, lay them straight. Nine, ten, a big fat hen.',
      question: { question: 'What did they do at five, six?', options: [opt(pic('nature/sticks', 'sticks'), 'pick up sticks', true), opt(pic('farm-animals/hen', 'hen'), 'hen'), opt(pic('things/door', 'door'), 'door')] },
      challenge: 'Count ten steps on the stairs or floor!' },
  ],
};

// ── BLOSSOM: unit 1 (0–5 in depth) and unit 2 (6–10 with the ten-frame) ──
const BOND5 = { 1: [1, 0], 2: [1, 1], 3: [2, 1], 4: [3, 1], 5: [3, 2] };
const blossomNum = (n, quiz) => {
  const [a, b] = n <= 5 ? BOND5[n] : [5, n - 5];
  return { key: String(n), word: `${cap(W[n])} is ${W[a]} and ${W[b]}.`, tab: String(n), pic: frame(n, a), chips: chips(n, true), quiz,
    meet: n <= 5 ? `${cap(W[n])}. ${cap(W[a])} red and ${W[b]} yellow make ${W[n]}.` : `${cap(W[n])}. Five and ${W[b]} make ${W[n]}.` };
};
const bond = (key, tab, total, a, quiz) => ({ key, tab, word: `${cap(W[total])} is ${W[a]} and ${W[total - a]}.`, pic: frame(total, a),
  meet: `${cap(W[a])} and ${W[total - a]} make ${W[total]}.`, chips: chips(total, true), quiz });
const blossom = {
  items: [
    { key: '0', word: 'Zero means none.', tab: '0', pic: plate(), meet: 'Zero. No apples at all.', chips: chips(0, true),
      quiz: [find('Which plate has zero?', [opt(plate(), 'zero'), grp(1, apple), grp(2, apple)])] },
    blossomNum(1, [buildQ(1)]),
    blossomNum(2, [num('One and one make…?', frame(2, 1), [2, 1, 3])]),
    blossomNum(3, [num('Here are three pots. How many more to make five?', group(3, pot), [2, 1, 3])]),
    blossomNum(4, [find('Which is more, two or four?', [grp(4, pot), grp(2, pot)])]),
    blossomNum(5, [flashQ(5, dots(5), [5, 4, 6]), flashQ(5, dotLine(5), [5, 4, 6])]),
    bond('5a', '4 + 1', 5, 4, [num('Four and one make…?', frame(5, 4), [5, 4, 3])]),
    bond('5b', '5 + 0', 5, 5, [{ type: 'build', question: 'Make five with red and yellow counters.', count: 5, items: [counter('red'), counter('yellow')] }]),
    { key: 'onemore', word: 'One more than three is four.', tab: '+1', pic: vs(group(3, pot), group(1, pot)), meet: 'Three, and one more. Four!',
      chips: [['🔊', 'One more!', 'one more'], ['🧩', 'One more goes up. One less goes down.'], ['🤸', 'Step forward for one more!'], ['⭐', CHEER[1]]],
      quiz: [num('What is one more than four?', group(4, pot), [5, 3, 4])] },
    { key: 'oneless', word: 'One less than four is three.', tab: '−1', pic: group(4, pot), meet: 'Four, take one away. Three!',
      chips: [['🔊', 'One less!', 'one less'], ['🧩', 'One more goes up. One less goes down.'], ['🤸', 'Step back for one less!'], ['⭐', CHEER[2]]],
      quiz: [num('What is one less than three?', group(3, pot), [2, 4, 1])] },
    // Unit 2
    blossomNum(6, [buildQ(6)]),
    blossomNum(7, [flashQ(7, frame(7), [7, 6, 8])]),
    blossomNum(8, [num('How many empty spaces?', frame(8), [2, 3, 1]), buildQ(8)]),
    blossomNum(9, [flashQ(9, frame(9), [9, 8, 10])]),
    blossomNum(10, [find('Which is fewer, six or nine?', [opt(frame(6), 'six'), opt(frame(9), 'nine')])]),
    bond('10a', '5 + 5', 10, 5, [num('Five and five make…?', frame(10, 5), [10, 5, 9])]),
    bond('10b', '9 + 1', 10, 9, [num('Nine and one make…?', frame(10, 9), [10, 9, 8])]),
    bond('10c', '8 + 2', 10, 8, [num('Eight and two make…?', frame(10, 8), [10, 8, 9])]),
    { key: 'onemore10', word: 'One more than nine is ten.', tab: '9 + 1', pic: frame(10, 9), meet: 'Nine, and one more. Ten!',
      chips: [['🔊', 'One more!', 'one more'], ['🧩', 'One more goes up. One less goes down.'], ['🤸', 'Step forward for one more!'], ['⭐', CHEER[3]]],
      quiz: [num('What is one more than nine?', frame(9), [10, 8, 9])] },
    { key: 'oneless10', word: 'One less than ten is nine.', tab: '10 − 1', pic: frame(9), meet: 'Ten, take one away. Nine!',
      chips: [['🔊', 'One less!', 'one less'], ['🧩', 'One more goes up. One less goes down.'], ['🤸', 'Step back for one less!'], ['⭐', CHEER[0]]],
      quiz: [num('What is one less than seven?', frame(7), [6, 8, 5])] },
  ],
  stories: [
    { after: '4', pic: group(5, P(6)),
      text: "Zara has five strawberries. She gives two to Omar. 'Thank you!' says Omar. How many does Zara have now? She counts: one, two, three. Three strawberries left!",
      question: { question: 'How many does Zara have now?', options: [said(3, true), said(5), said(2)] },
      challenge: 'Hide some spoons under a cup. Can your grown-up guess how many?', grownUp: "Play 'hide and count': show 5 objects, hide some under a cup, ask how many are hiding." },
    { after: 'oneless', pic: group(5, bird),
      text: 'Five birds sit on a branch. One bird flies away. Now there are four. Then one more bird flies back. Now there are five again. The birds sing a happy song.',
      question: { question: 'How many birds at the end?', options: [said(5, true), said(4), said(3)] },
      challenge: 'Hide some spoons under a cup. Can your grown-up guess how many?' },
    { after: 'oneless10', pic: group(10, balloon, [5, 5]),
      text: "Kabir has ten balloons. The wind takes one away. 'Oh!' says Kabir. Now he has nine. His friend Priya gives him one more. Now he has ten again!",
      question: { question: 'How many balloons at the end?', options: [said(10, true), said(9), said(8)] },
      challenge: 'Hold up ten fingers. Fold one down. How many are up?' },
  ],
};

// ── BLOOM: unit 1 (bonds to 10 and doubles) and unit 2 (add and take away within 10) ──
const near = (n, also = []) => [n, ...new Set([...also, n - 1, n + 1, n + 2, n - 2].filter(x => x >= 0 && x !== n))].slice(0, 4);
const bond10 = (a) => {
  const b = 10 - a;
  return { key: `b${a}`, tab: `${a} + ${b}`, word: `${cap(W[a])} and ${W[b]} make ten.`, pic: frame(10, a), meet: `${cap(W[a])} and ${W[b]} make ten.`,
    chips: [['🔊', `${cap(W[a])} and ${W[b]} make ten.`], ['🧩', `Turn it round: ${W[b]} and ${W[a]} make ten too!`], ['🤸', `Hold up ${W[a]} fingers. How many are down?`], ['⭐', CHEER[a % 4]]],
    quiz: [a === 6 ? num('How many more to make ten?', frame(6), [4, 3, 5, 6])
      : a === 5 ? num('Five add five equals…?', big('5 + 5'), [10, 9, 11, 5])
      : num(`${cap(W[a])} and what make ten?`, frame(a), near(b, [a]))] };
};
const dbl = (n) => ({ key: `d${n}`, tab: `${n} + ${n}`, word: `Double ${W[n]} is ${W[2 * n]}.`, pic: vs(dots(n), dots(n)), meet: `Double ${W[n]} is ${W[2 * n]}.`,
  chips: [['🔊', `Double ${W[n]} is ${W[2 * n]}.`], ['❓', 'Doubles are the same number twice.'], ['🤸', `Show ${W[n]} fingers on each hand!`], ['⭐', CHEER[n % 4]]],
  quiz: [num(`Double ${W[n]} is…?`, vs(dots(n), dots(n)), n === 3 ? [6, 5, 3, 7] : n === 5 ? [10, 5, 8, 9] : near(2 * n, [n]))] });
const story = (key, tab, word, picture, q, ns) => ({ key, tab, word, pic: picture, meet: word, find: false,
  chips: [['🔊', word], ['🧩', /take|away|−/.test(word) ? 'Take away makes it smaller.' : 'Add makes it bigger.'], ['⭐', CHEER[tab.length % 4]]],
  quiz: [num(q, picture, ns)] });
const bloom = {
  items: [
    bond10(10), bond10(9), bond10(8), bond10(7), bond10(6), bond10(5),
    dbl(1), dbl(2), dbl(3), dbl(4), dbl(5),
    { key: 'double', tab: 'Double', word: 'Double means two the same.', pic: vs(dots(3), dots(3)), meet: 'Double means two the same.',
      chips: [['🔊', 'Double means two the same.'], ['❓', 'Doubles are the same number twice.'], ['⭐', CHEER[0]]],
      quiz: [find('Which one shows a double?', [opt(vs(dots(4), dots(4)), 'double four'), opt(vs(dots(2), dots(3)), 'two and three'), opt(vs(dots(5), dots(1)), 'five and one'), opt(vs(dots(4), dots(3)), 'four and three')])] },
    { key: 'bonds', tab: 'Bonds', word: 'Bonds make ten.', pic: frame(10, 6), meet: 'Bonds make ten.',
      chips: [['🔊', 'Bonds make ten.'], ['🧩', 'Turn it round: four and six make ten too!'], ['⭐', CHEER[1]]],
      quiz: [find('Which pair makes ten?', [said('6 and 4'), said('5 and 4'), said('7 and 2'), said('8 and 1')])] },
    { key: 'full', tab: 'Full', word: 'Ten-frame full!', pic: frame(10), meet: 'Ten-frame full!',
      chips: [['🔊', 'Ten-frame full!'], ['❓', 'A full ten-frame holds ten.'], ['⭐', CHEER[2]]],
      quiz: [num('How many in a full ten-frame?', frame(10), [10, 5, 9, 8])] },
    // Unit 2: picture problems, then the same with symbols. Problems 5–8 and the symbol cards 11–12 are [build].
    story('p1', '3 + 2', 'Three ducks. Two more come. Five ducks.', vs(group(3, duck), group(2, duck)), 'Three ducks, and two more come. How many ducks?', [5, 4, 6, 3]),
    story('p2', '6 − 1', 'Six birds. One flies away. Five birds.', group(6, bird), 'Six birds. One flies away. How many are left?', [5, 6, 7, 4]),
    story('p3', '4 + 4', 'Four apples and four apples make eight.', vs(group(4, apple), group(4, apple)), 'Four apples and four apples. How many?', [8, 4, 7, 9]),
    story('p4', '7 − 3', 'Seven pots, take three away. Four left.', group(7, pot), 'Seven pots, take three away. How many are left?', [4, 3, 5, 10]),
    story('p5', '2 + 3', 'Two bananas and three bananas make five.', vs(group(2, banana), group(3, banana)), 'Two bananas and three bananas. How many?', [5, 4, 6, 3]),
    story('p6', '5 − 2', 'Five balloons. Two float away. Three left.', group(5, balloon), 'Five balloons. Two float away. How many are left?', [3, 2, 7, 4]),
    story('p7', '6 + 2', 'Six pots and two pots make eight.', vs(group(6, pot), group(2, pot)), 'Six pots and two pots. How many?', [8, 7, 4, 9]),
    story('p8', '9 − 4', 'Nine apples, take four away. Five left.', group(9, apple), 'Nine apples, take four away. How many are left?', [5, 4, 6, 13]),
    story('s1', '3 + 2 =', 'Three add two equals five.', big('3 + 2 = 5'), 'Four add three equals…?', [7, 6, 8, 1]),
    story('s2', '6 − 1 =', 'Six take away one equals five.', big('6 − 1 = 5'), 'Nine take away two equals…?', [7, 11, 6, 8]),
    story('s3', '4 + 4 =', 'Four add four equals eight.', big('4 + 4 = 8'), 'Start at five, jump three. Where do you land?', [8, 7, 2, 9]),
    story('s4', '7 − 3 =', 'Seven take away three equals four.', big('7 − 3 = 4'), 'Eight take away three equals…?', [5, 11, 4, 6]),
  ],
  stories: [
    { after: 'full', pic: vs(group(6, pic('fruits/grapes', 'grapes')), group(4, P(6))),
      text: "Leo and Aisha make a fruit plate. Leo puts on six grapes. Aisha puts on four strawberries. 'How many fruits now?' asks Leo. They count together. Six and four make ten! 'A full ten!' says Aisha. They share the plate with their friends.",
      question: { question: 'How many fruits?', options: [said(10, true), said(6), said(4), said(9)] },
      challenge: 'Hold up ten fingers. Fold some down. How many are up?', grownUp: "Play 'bonds to ten' with fingers: you show 3, your child shows the 7 that make ten." },
    { after: 's4', pic: group(9, balloon),
      text: 'Omar has seven balloons for the party. Mia brings two more. Now there are nine! One balloon floats up to the ceiling. Now eight are left to share. Everyone gets one balloon. Everyone smiles. What a happy party!',
      question: { question: 'How many balloons did Mia bring?', options: [said(2, true), said(7), said(9), said(1)] },
      challenge: 'Share ten grapes between two plates. How many on each?' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'numbers', subject: 'Numbers', icon: '🔢', colour: '#CFE6FA',
  fallbackChips: [['🔢', "Let's count it together!"], ['🔊', 'Say the number with me!'], ['⭐', 'Good counting! Keep going.']],
  stages: { seedling, sprout, blossom, bloom },
});
