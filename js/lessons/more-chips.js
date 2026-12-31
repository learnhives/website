// Extra tap chips so that every card has 4 to 6 (docs/pedagogy-rubric.md, "tap chips").
// The kit adds these before the card's last (cheer) chip. All lines here are [build]: written during
// the build, not in the content drafts, and listed for Abhi's review in the project files.
// MORE_CHIPS[subject][stage][item key] = [[icon, line], …]
const fingers = (a, b) => `Show ${a} fingers. Fold ${b} down!`;
const SIGN = { add: [['❓', 'The plus sign means add.'], ['🤸', 'Draw a plus sign in the air!']], take: [['❓', 'The take-away sign means take away.'], ['🤸', 'Draw a take-away line in the air!']] };
const read = (fact, colour) => [['❓', fact], ['🎨', `Can you find something ${colour} near you?`]];

export const MORE_CHIPS = {
  numbers: { bloom: {
    double: [['🔢', 'Two and two make four. That is a double!'], ['🤸', 'Show the same number on both hands!']],
    bonds: [['🔢', 'Six and four make ten.'], ['🤸', fingers('ten', 'four')]],
    full: [['🔢', 'Five on top and five below make ten.'], ['🤸', 'Clap ten times!']],
    p1: [['🔢', 'Count them all: one, two, three, four, five!'], ['🤸', 'Show three fingers, then two more!']],
    p2: [['🔢', 'Count back one from six. Five!'], ['🤸', fingers('six', 'one')]],
    p3: [['🔢', 'Count them all, up to eight!'], ['🤸', 'Show four fingers on each hand!']],
    p4: [['🔢', 'Count back from seven: six, five, four!'], ['🤸', fingers('seven', 'three')]],
    p5: [['🔢', 'Count on from two: three, four, five!'], ['🤸', 'Show two fingers, then three more!']],
    p6: [['🔢', 'Count back from five: four, three!'], ['🤸', fingers('five', 'two')]],
    p7: [['🔢', 'Count on from six: seven, eight!'], ['🤸', 'Jump six times, then two more!']],
    p8: [['🔢', 'Count back four from nine. Five are left!'], ['🤸', fingers('nine', 'four')]],
    s1: SIGN.add, s2: SIGN.take, s3: SIGN.add, s4: SIGN.take,
  } },
  colours: { bloom: {
    'read-red': read('Strawberries and tomatoes are red.', 'red'),
    'read-blue': read('The sky is blue on a sunny day.', 'blue'),
    'read-green': read('Leaves and grass are green.', 'green'),
    'read-yellow': read('Bananas and lemons are yellow.', 'yellow'),
    'read-black': read('The night sky is black.', 'black'),
    'read-white': read('Milk and snow are white.', 'white'),
    warm: [['🎨', 'Can you find something red, orange or yellow?'], ['🤸', 'Rub your hands together. Warm!']],
    cool: [['🎨', 'Can you find something blue, green or purple?'], ['🤸', 'Pretend to shiver. Brrr, cool!']],
    describe: [['❓', 'Describing words tell us more about a thing.'], ['🤸', 'Point to something and say its colour!']],
    artist: [['🎨', 'Which colour feels happy to you?'], ['🤸', 'Paint a big picture in the air!']],
  } },
  feelings: {
    seedling: { hug: [['❓', 'A hug can help us feel safe.'], ['🗣️', 'Ask first: "Would you like a hug?"']] },
    blossom: { sharing: [['🤸', 'Pretend to pass a toy to a friend!']] },
    bloom: {
      please: [['❓', 'Kind words make people smile.'], ['🤸', 'Say thank you with a big smile!']],
      'excuse-me': [['❓', 'Excuse me is a kind way to ask for space.']],
      listening: [['❓', 'Listening shows that we care.'], ['🤸', 'Cup your ears. Listening ears on!'], ['🗣️', 'Say: "I am listening."']],
      empathy: [['❓', 'Thinking about how others feel is kind.']],
      'calm-plan': [['❓', 'A slow breath helps a busy head.'], ['🤸', 'Breathe in slowly. Breathe out slowly.']],
      'ask-help': [['❓', 'Everyone needs help sometimes, even grown-ups.']],
      'win-lose': [['❓', 'Games are fun, win or lose.']],
      different: [['❓', 'We all like different things, and that is fine.'], ['🗣️', 'Say: "I like you as you are."']],
      'make-up': [['❓', 'Saying sorry helps friends feel better.']],
    },
  },
  music: { bloom: { compose: [['❓', 'A rest is a quiet beat.']] } },
  body: {
    blossom: { different: [['🤸', 'Give yourself a big hug. You are special!']] },
    bloom: { unwell: [['❓', 'Tell a grown-up if you feel unwell.']] },
  },
  nature: { sprout: {
    cloud: [['🤸', 'Float like a fluffy cloud!']],
    rainbow: [['🤸', 'Draw a big rainbow in the air!']],
    day: [['🤸', 'Stretch up and say good morning!']],
  } },
  // Move & Make: what each move or make is good for, in a child's words.
  move: {
    seedling: {
      'giraffe-stretch': [['❓', 'Stretching wakes up your body.']],
      'elephant-stomp': [['❓', 'Stomping makes your legs strong.']],
      'clap-two': [['❓', 'Clapping helps your hands work together.']],
      'wiggle-fingers': [['❓', 'Wiggling makes your fingers strong.']],
      'roll-ball': [['❓', 'Rolling a ball helps your eyes and hands work together.']],
    },
    sprout: {
      'rabbit-hop': [['❓', 'Hopping makes your legs strong.']],
      'flamingo-balance': [['❓', 'Balancing helps you stand steady.']],
      'march-beat': [['❓', 'Marching helps you feel the beat.']],
      'draw-circle': [['❓', 'Drawing circles gets your hand ready for writing.']],
      'block-tower': [['❓', 'Building needs careful, gentle hands.']],
      'playdough-snake': [['❓', 'Rolling playdough makes your hands strong.']],
      'tear-paper': [['❓', 'Tearing paper makes your fingers strong.']],
      'star-body': [['❓', 'A big star shape stretches your whole body.']],
    },
    blossom: {
      'hop-five': [['❓', 'Hopping on one foot helps your balance.']],
      'tree-pose': [['❓', 'Tree pose helps you balance and feel calm.']],
      'mountain-pose': [['❓', 'Standing still and tall helps you feel calm.']],
      'cat-pose': [['❓', 'Cat pose gives your back a lovely stretch.']],
      'butterfly-pose': [['❓', 'Butterfly pose stretches your legs.']],
      'draw-face': [['❓', 'Drawing faces helps you notice feelings.']],
      'block-pattern': [['❓', 'A pattern repeats again and again.']],
      'thread-beads': [['❓', 'Threading helps your eyes and fingers work together.']],
      'cut-line': [['❓', 'Scissors are for paper, with a grown-up close by.']],
      collage: [['❓', 'A collage is a picture made by sticking things on.']],
      'stick-shapes': [['❓', 'A triangle has three sides.']],
    },
    bloom: {
      obstacle: [['❓', 'An obstacle course uses your whole body.']],
      skip: [['❓', 'Skipping is a step and a hop.']],
      'throw-catch': [['❓', 'Watch the ball all the way into your hands.']],
      'balance-walk': [['❓', 'Arms out wide help you balance.']],
      'star-jumps': [['❓', 'Star jumps make your heart beat faster.']],
      'draw-map': [['❓', 'A map shows a place from above.']],
      'paper-boat': [['❓', 'Folding needs careful fingers.']],
      'hand-spans': [['❓', 'A hand span is from your thumb to your little finger.']],
      bridge: [['❓', 'A bridge needs strong sides to hold it up.']],
      necklace: [['❓', 'A pattern repeats again and again.']],
      'dance-freeze': [['❓', 'Freezing still is good practice for listening.']],
      'shadow-puppets': [['❓', 'A shadow comes when your hands block the light.']],
      'junk-model': [['❓', 'Old boxes can become something new.']],
      'cool-down': [['❓', 'Slow breaths help your body rest after moving.']],
    },
  },
};

// Safe lines for any card, used only if a card still has fewer than four chips.
export const SAFE_CHIPS = [['👀', 'Look closely. What can you see?'], ['🔊', 'Say it with me!'], ['🤸', 'Can you show your grown-up?'], ['⭐', 'You are doing so well. Keep going!']];
