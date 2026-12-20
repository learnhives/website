// js/lessons/move.js — Move & Make, all four stages.
// Content: project files, content/14-move-and-make.md (draft of 14 Dec 2026).
// Every card is a MOVE card: picture, spoken instruction, then a big tick the child taps when back. Nothing is checked or scored.
// Safety: each instruction starts with "Find some space." · scissors, threading and folding say "with a grown-up" (Blossom+) ·
// no balancing on furniture · poses are named after animals and things.
// The draft wants the safety line once, before the first card of a sitting; until the engine has a sitting intro it is said on every card.
// Cards whose picture is not made yet show a plain name card.

import { makeLesson, pic, nopic, shape, row } from './kit.js';

const M = (n) => pic('people/moves/' + n, n.replace(/-/g, ' '));
const T = (n) => pic('things/' + n, n.replace(/-/g, ' '));
const pattern = row(...['red', 'blue', 'red', 'blue'].map(c => shape('square', c)));

// [key, tab, card words, picture, instruction, fun extra]
const ROWS = {
  seedling: [
    ['giraffe-stretch', 'Stretch', 'Stretch', pic('wild-animals/giraffe', 'giraffe'), 'Stretch up tall like a giraffe!', 'Now curl down small!'],
    ['elephant-stomp', 'Stomp', 'Stomp', pic('wild-animals/elephant', 'elephant'), 'Stomp, stomp like an elephant!', 'Now tiptoe like a mouse!'],
    ['clap-two', 'Clap', 'Clap', M('clap-hands'), 'Clap your hands. One, two!', 'Clap above your head!'],
    ['wiggle-fingers', 'Wiggle', 'Wiggle', M('wiggle-fingers'), 'Wiggle, wiggle your fingers!', 'Wiggle your toes too!'],
    ['roll-ball', 'Roll', 'Roll', T('ball'), 'Roll a ball to your grown-up!', 'Now they roll it back!'],
  ],
  sprout: [
    ['rabbit-hop', 'Hop', 'Hop', pic('farm-animals/rabbit', 'rabbit'), 'Hop like a rabbit. Hop, hop, hop!', 'Hop backwards!'],
    ['flamingo-balance', 'Balance', 'Balance', pic('birds/flamingo', 'flamingo'), 'Stand on one leg like a flamingo!', 'Close your eyes and balance!'],
    ['march-beat', 'March', 'March', T('drum'), 'March to the drum: left, right!', 'March fast, then slow!'],
    ['draw-circle', 'Draw', 'Draw', shape('circle', 'orange'), 'Draw a big circle on paper!', 'Draw a small circle inside!'],
    ['block-tower', 'Build', 'Build', T('block-tower'), 'Build a tower of three blocks!', 'Can it be taller?'],
    ['playdough-snake', 'Roll', 'Roll', T('playdough-snake'), 'Roll playdough into a long snake!', 'Make a snail shell from your snake!'],
    ['tear-paper', 'Tear', 'Tear', nopic('Torn paper'), 'Tear paper into little pieces!', 'Stick them on a picture!'],
    ['star-body', 'Star', 'Star', M('star-body'), 'Make a star with your body!', 'Now a tiny star!'],
  ],
  blossom: [
    ['hop-five', 'hop', 'Hop five times on one foot.', M('hop-one-foot'), 'Hop five times on one foot. Then the other!', 'Hop to the door and back!'],
    ['tree-pose', 'tree', 'Tree pose: grow tall.', M('tree-pose'), "Stand on one leg, hands together up high. You're a tree!", 'Sway like a tree in the wind!'],
    ['mountain-pose', 'mountain', 'Mountain pose: stand strong.', M('mountain-pose'), 'Stand tall and still like a mountain.', 'Can you hold it longer?'],
    ['cat-pose', 'cat', 'Cat pose: round your back.', M('cat-pose'), 'On hands and knees, round your back like a cat!', 'Meow softly!'],
    ['butterfly-pose', 'butterfly', 'Butterfly pose: flap your knees.', M('butterfly-pose'), 'Sit, feet together, flap your knees like wings!', 'Flap fast, then slow!'],
    ['draw-face', 'draw', 'Draw a happy face.', pic('people/feelings/happy', 'happy face'), 'Draw a face: two eyes, nose, big smile!', 'Add hair and ears!'],
    ['block-pattern', 'pattern', 'Copy the block pattern.', pattern, 'Copy this pattern with your blocks or toys!', 'Make your own pattern!'],
    ['thread-beads', 'beads', 'Thread five big beads.', T('beads-on-lace'), 'With a grown-up, thread five big beads onto a lace.', 'Can you make a pattern of colours?'],
    ['cut-line', 'cut', 'Cut a straight line.', nopic('Cut along a line'), 'With a grown-up, cut along a straight line.', 'Now cut a wavy line!'],
    ['collage', 'collage', 'Make a leaf collage.', pic('nature/leaves', 'leaves'), 'Stick leaves or paper shapes onto a page!', 'Add a sun!'],
    ['stick-shapes', 'sticks', 'Make a triangle with sticks.', pic('nature/sticks', 'sticks'), 'Make a triangle with three sticks or straws!', 'Make a square with four!'],
  ],
  bloom: [
    ['obstacle', 'course', 'Make an obstacle course with cushions.', nopic('Obstacle course'), 'With a grown-up, make a course: over, under, round!', 'Time yourself with your grown-up!'],
    ['skip', 'skip', 'Skip across the room.', nopic('Skipping'), 'Skip across the room and back!', 'Skip backwards!'],
    ['throw-catch', 'catch', 'Throw and catch a soft ball.', T('ball'), 'Throw a soft ball to your grown-up. Catch it back!', 'Clap before you catch!'],
    ['balance-walk', 'line', 'Walk along a line, heel to toe.', nopic('Walk along a line'), 'Walk along a line, heel to toe, like a tightrope!', 'Try it with eyes up!'],
    ['star-jumps', 'star jumps', 'Do ten star jumps.', M('star-body'), 'Ten star jumps. Count with me!', 'Now five slow ones!'],
    ['draw-map', 'map', 'Draw a map of your room.', T('map'), 'Draw your room from above: bed, door, window!', 'Add a treasure X!'],
    ['paper-boat', 'boat', 'Fold a paper boat.', T('paper-boat'), 'With a grown-up, fold a paper boat. Does it float?', 'Race two boats!'],
    ['hand-spans', 'measure', 'Measure a table with hand spans.', nopic('Hand spans'), 'How many hand spans long is your table?', 'Now measure the door!'],
    ['bridge', 'bridge', 'Build a bridge for a toy car.', T('wooden-block'), 'Build a bridge a toy car can drive under!', 'Can it hold two cars?'],
    ['necklace', 'necklace', 'Make a pattern necklace.', T('beads-on-lace'), 'With a grown-up, thread a pattern necklace: two red, one blue!', 'Make an ABB pattern!'],
    ['dance-freeze', 'dance', 'Dance, then freeze like a statue!', nopic('Dance and freeze'), 'Dance! When the music stops, freeze!', 'Freeze in a funny shape!'],
    ['shadow-puppets', 'shadows', 'Make a shadow animal with hands.', nopic('Shadow bird'), 'With a torch and a wall, make a shadow bird!', 'Make a rabbit!'],
    ['junk-model', 'robot', 'Build a robot from clean boxes.', T('box'), 'Use clean boxes and tubes to build a robot!', 'Give your robot a name!'],
    ['cool-down', 'cool down', 'Breathe slowly and stretch to cool down.', pic('people/scenes/big-breath', 'a big breath'), 'Big stretch, slow breath, and relax.', 'Now wiggle out the last bits!'],
  ],
};
const DONE = { seedling: "Well done! Tap when you're back.", sprout: 'You did it! Tap the tick.', blossom: 'Great moving! Tap the tick.', bloom: "Brilliant! Tap the tick when you're ready." };
const CHEER = { seedling: 'What a lot of moving! Well done!', sprout: 'You moved and made. Super!', blossom: 'Brilliant balancing and making!', bloom: 'Amazing building and moving!' };
const card = (stage) => ([key, tab, word, picHtml, instruction, extra]) => ({ key, tab, word, pic: picHtml, meet: instruction, find: false,
  chips: [['🔊', instruction], ['🤸', extra], ['⭐', CHEER[stage]]],
  quiz: [key === 'march-beat'
    ? { type: 'beat', question: 'Find some space. March to the drum: left, right! Tap the drum as you march.', beats: 8, tempo: 80 }
    : { type: 'move', question: `Find some space. ${instruction} ${DONE[stage]}`, image: picHtml }] });
const SONG = {
  seedling: { text: 'Stretch up high, touch the sky, wiggle down low, and off we go!', grownUp: 'Do the moves with your child. Copying you is how they learn.' },
  sprout: { text: "Hop, hop, hop like a bunny, stand on one leg, isn't it funny!", grownUp: 'Keep playdough, paper and blocks in one box so Move & Make cards are quick to start.' },
};
const GROWN = { blossom: "Cutting and threading need you there. Show once, then let your child try, even if it's wobbly.", bloom: 'Bloom makes take longer. Pick one a day and leave it out so your child can come back to it.' };
const BYE = { seedling: 'Keep wiggling!', sprout: 'Show your grown-up your moves!', blossom: 'Make something new!', bloom: 'Keep inventing!' };
const stage = (s) => { const items = ROWS[s].map(card(s)); const last = items[items.length - 1];
  return { items, stories: SONG[s] ? [{ after: last.key, pic: last.pic, text: SONG[s].text, grownUp: SONG[s].grownUp, challenge: BYE[s] }] : [{ after: last.key, text: '', grownUp: GROWN[s], challenge: BYE[s] }] }; };

export const LESSON_CONFIG = makeLesson({
  key: 'move', subject: 'Move & Make', icon: '🤸', colour: '#FCDDC5',
  fallbackChips: [['⭐', 'Great moving!']],
  stages: { seedling: stage('seedling'), sprout: stage('sprout'), blossom: stage('blossom'), bloom: stage('bloom') },
});
