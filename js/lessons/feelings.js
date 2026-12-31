// js/lessons/feelings.js — Feelings & Friends, all four stages.
// Content: project files, content/08-feelings-and-friends.md (draft of 14 Dec 2026).
// Principles: every feeling is OK, no feeling is called bad · questions say "might feel" · everyday, mild situations only.
// Seedling: happy, sad, angry, sleepy, a hug · Sprout: 8 feelings, big breath, taking turns ·
// Blossom: more feelings and kind actions · Bloom: wider feeling words, manners, a calm plan.
// Scenes that are not drawn yet show a plain name card. The parent view shows this subject as "Explored", never as right or wrong (practiceOnly).
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, nopic, opt, named, find, row, wordTile, shuffle } from './kit.js';

// feeling: [when we feel it, what helps, body cue]
const F = {
  happy: ['We feel happy when we play with friends.', 'Share your happy smile!', 'Jump for joy!'],
  sad: ['We might feel sad when a toy breaks.', 'A hug or a cuddle can help.', 'Give yourself a hug.'],
  angry: ["We might feel angry when it's not fair.", 'Take a big, slow breath.', 'Squeeze your hands, then let go.'],
  sleepy: ['We feel sleepy at bedtime.', 'Rest and sleep help us grow.', 'Stretch and yawn!'],
  scared: ['We might feel scared of a loud noise.', "Hold a grown-up's hand.", 'Breathe in, breathe out.'],
  excited: ['We feel excited before a party.', 'Jump, then breathe to feel calm.', 'Wiggle with excitement!'],
  calm: ['We feel calm when we rest.', 'Calm feels quiet inside.', 'Sit still and breathe slowly.'],
  shy: ['We might feel shy meeting someone new.', "Wave first. That's brave!", 'Give a little wave.'],
  surprised: ['We feel surprised by something new.', 'Surprises can be fun!', 'Make a surprised face: oh!'],
  worried: ['We might feel worried about something new.', 'Tell a grown-up what you think.', 'Breathe out slowly.'],
  proud: ['We feel proud when we try hard.', 'Say "I did it!"', 'Sit up tall and proud!'],
  lonely: ['We might feel lonely with nobody to play with.', 'Ask someone to play.', 'Wave to a friend.'],
  frustrated: ['We might feel frustrated when something is hard.', 'Take a break, then try again.', 'Shake out your hands.'],
  disappointed: ['We might feel disappointed when plans change.', 'Next time can be better.', 'Shrug, then smile.'],
  embarrassed: ['We might feel embarrassed after a mistake.', 'Everyone makes mistakes.', 'Laugh it off gently.'],
  nervous: ['We might feel nervous before something new.', 'Breathe in for four, out for four.', 'Smell the flower, blow the candle.'],
  jealous: ['We might feel jealous when a friend has something we want.', 'Say how you feel, then take turns.', 'Take a slow breath.'],
};
const SCENE = { hug: 'hug', breath: 'big-breath', turns: 'taking-turns', tower: 'tower-falls', party: 'party', sharing: 'sharing-crayons', asking: 'asking-to-play', spill: 'painting-spill' };
const SNAME = { hug: 'a hug', breath: 'a big breath', turns: 'taking turns', tower: 'the tower fell', party: 'a party', sharing: 'sharing', asking: 'asking to play', spill: 'a spill' };
const P = (n) => F[n] ? pic('people/feelings/' + n, n + ' face') : SCENE[n] ? pic('people/scenes/' + SCENE[n], SNAME[n]) : pic(n, n.split('/').pop());
const face = (n, ok = false) => named(P(n), n, ok);                               // a face the child can hear named
const faces = (names) => names.map((n, i) => face(n, i === 0));
const sc = (n, ok = false) => named(P(n), SNAME[n], ok);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const says = (list) => shuffle(list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 })));
const feelChips = (n) => [['🔊', `${cap(n)}. Say it with me!`, n], ['😊', `Show me ${/^[aeiou]/.test(n) ? 'an' : 'a'} ${n} face!`], ['❓', F[n][0]], ['🤗', F[n][1]], ['🤸', F[n][2]], ['⭐', 'You are a feelings finder!']];

// ── SEEDLING ──
const seedling = {
  items: [
    { key: 'happy', word: 'Happy', pic: P('happy'), meet: 'Happy! A big smile.',
      chips: [['🔊', 'Happy. Say it with me!', 'happy'], ['😊', 'Show me a happy face!'], ['🤸', 'Clap your hands!'], ['⭐', 'Big smiles!']], quiz: [find('Find happy.', faces(['happy', 'sad']))] },
    { key: 'sad', word: 'Sad', pic: P('sad'), meet: 'Sad. A sad face.',
      chips: [['🔊', 'Sad. Say it with me!', 'sad'], ['😊', 'Show me a sad face.'], ['🤗', 'A hug helps.'], ['⭐', 'You know sad!']], quiz: [find('Find sad.', faces(['sad', 'happy']))] },
    { key: 'angry', word: 'Angry', pic: P('angry'), meet: 'Angry. A cross face.',
      chips: [['🔊', 'Angry. Say it with me!', 'angry'], ['😊', 'Show me a cross face.'], ['🤗', 'Big breath in. And out.'], ['⭐', 'Well done!']], quiz: [find('Which face is cross?', faces(['angry', 'happy']))] },
    { key: 'sleepy', word: 'Sleepy', pic: P('sleepy'), meet: 'Sleepy. Yawn!',
      chips: [['🔊', 'Sleepy. Say it with me!', 'sleepy'], ['🤸', 'Yawn and stretch!'], ['❓', 'Sleep helps us grow.'], ['⭐', 'Well done!']], quiz: [find('Find sleepy.', faces(['sleepy', 'angry']))] },
    { key: 'hug', word: 'Hug', pic: P('hug'), meet: 'A hug! Hugs help us feel better.',
      chips: [['🔊', 'Hug! Say it with me!', 'hug'], ['🤗', 'Hug yourself tight!'], ['⭐', 'Hugs are lovely!']],
      quiz: [find('A friend is sad. What helps?', [sc('hug', true), named(pic('things/sock', 'a sock'), 'a sock')])] },   // wrong choice [build]: the draft's "ball rolling away" has no picture
  ],
  stories: [
    { after: 'angry', pic: P('happy'), text: "If you're happy and you know it, clap your hands! If you're happy and you know it, clap your hands!",
      question: { question: 'Find the happy face.', options: faces(['happy', 'sad']) },
      challenge: 'Make a happy face and a sad face in the mirror!', grownUp: 'Name feelings out loud during the day: "You look happy!", "I feel a bit tired." Children learn feeling words by hearing them.' },
    { after: 'hug', pic: P('hug'), text: '{buddy} drops a ball and feels sad. Buzz gives {buddy} a hug. Now {buddy} feels happy!',
      question: { question: 'What helped?', options: [sc('hug', true), named(pic('things/bed', 'a nap'), 'a nap')] }, challenge: 'Make a happy face and a sad face in the mirror!' },
  ],
};

// ── SPROUT ──
const sp = (n, quiz) => ({ key: n, word: n, pic: P(n), meet: `${cap(n)}. ${F[n][0]}`, chips: feelChips(n), quiz });
const sprout = {
  items: [
    sp('happy', [find('Find happy.', faces(['happy', 'angry', 'scared']))]),   // [build]
    sp('sad', [find('The tower fell down. How might Leo feel?', faces(['sad', 'happy', 'sleepy']), { image: `<span class="kit-qpic">${P('tower')}</span>` })]),
    sp('angry', [find('Someone took the ball. How might Omar feel?', faces(['angry', 'excited', 'calm']))]),
    sp('scared', [find('A loud bang! How might she feel?', faces(['scared', 'happy', 'sleepy']))]),
    sp('excited', [find("It's a party! How might they feel?", faces(['excited', 'sad', 'sleepy']), { image: `<span class="kit-qpic">${P('party')}</span>` })]),
    sp('calm', [find('Find calm.', faces(['calm', 'angry', 'excited']))]),
    { key: 'big-breath', tab: 'big breath', word: 'big breath', pic: P('breath'), meet: 'Smell the flower, blow out the candle.',
      chips: [['🔊', 'Big breath. Say it with me!'], ['🤸', 'Smell the flower… blow out the candle!'], ['❓', 'Slow breaths help us feel calm.'], ['⭐', 'Calm and clever!']],
      quiz: [find('Which helps you feel calm?', [sc('breath', true), sc('tower'), sc('party')]),   // wrong choices [build] from the pictures we have
        { type: 'move', question: 'Smell the flower. Blow out the candle. Tap the tick when you have done it.', image: P('breath') }] },   // move [build]
    { key: 'taking-turns', tab: 'turns', word: 'taking turns', pic: P('turns'), meet: 'My turn, your turn.',
      chips: [['🔊', 'Taking turns!'], ['❓', 'Taking turns is fair and fun.'], ['🤸', 'Clap: my turn, your turn!'], ['⭐', 'You are a fair friend!']],
      quiz: [find('Two friends want the swing. What can they do?', [sc('turns', true), sc('tower'), sc('spill')])] },   // wrong choices [build]
  ],
  stories: [
    { after: 'scared', pic: P('tower'), text: 'Mia builds a tall tower. Crash! It falls down. Mia feels sad, then takes a big breath. "Let\'s build it again!"',
      question: { question: 'How did Mia feel?', options: faces(['sad', 'excited', 'sleepy']) },
      challenge: 'Play a game where you take turns!', grownUp: 'When your child is upset, name it ("You feel angry") before solving it. Then try a big breath together.' },
    { after: 'taking-turns', pic: P('turns'), text: 'Ali and Sara both want the red car. "My turn first," says Ali. "Then your turn," he says to Sara. They both smile and play.',
      question: { question: 'What did they do?', options: [sc('turns', true), sc('spill'), sc('tower')] }, challenge: 'Play a game where you take turns!' },
  ],
};

// ── BLOSSOM ──
const bf = (n, quiz, word) => ({ key: n, tab: n, word: word || `${cap(n)}: ${F[n][0].replace(/^We (might )?feel \w+ /, '')}`, pic: P(n), meet: `${cap(n)}. ${F[n][0]}`, chips: feelChips(n), quiz });
const friend = (key, tab, word, picHtml, fact, sayIt, quiz) => ({ key, tab, word, pic: picHtml, meet: word,
  chips: [['🔊', word], ['❓', fact], ...(sayIt ? [['🗣️', sayIt]] : []), ['⭐', 'You are a kind friend!']], quiz });
const blossom = {
  items: [
    bf('surprised', [find('Find surprised.', faces(['surprised', 'calm', 'sad']))], 'Surprised: something new!'),   // [build]
    bf('worried', [find('Find worried.', faces(['worried', 'happy', 'excited']))], 'Worried: tell a grown-up.'),   // [build]
    bf('proud', [find('Aarav finished his puzzle all by himself. How might he feel?', faces(['proud', 'lonely', 'angry']))], 'Proud: I did it!'),
    bf('lonely', [find('Zara is new and stands alone. How might she feel?', faces(['lonely', 'excited', 'proud']))], 'Lonely: ask someone to play.'),
    bf('shy', [find('Find shy.', faces(['shy', 'angry', 'excited']))], 'Shy: wave first.'),   // [build]
    friend('sharing', 'sharing', 'Sharing makes friends happy.', P('sharing'), 'Sharing means we both get some.', null,
      [find('Which picture shows sharing?', [sc('sharing', true), sc('tower'), sc('spill')])]),   // [build]
    friend('sorry', 'sorry', 'Say sorry and mean it.', P('spill'), 'Saying sorry helps fix things.', 'Say it: "I\'m sorry."',
      [{ question: 'You bumped into a friend. What could you say?', options: says(['Sorry!', 'Go away!', 'Nothing']) }]),
    friend('helping', 'helping', 'Can I help you?', nopic('Helping a friend'), 'Helping makes people feel good.', 'Say it: "Can I help you?"',
      [{ question: 'Your friend dropped her crayons. What could you do?', options: says(['Help pick them up', 'Laugh', 'Walk away']) }]),
    friend('kind-words', 'kind words', 'Kind words feel warm.', P('hug'), 'Kind words: please, thank you, well done.', 'Say it: "Well done!"',
      [{ question: 'Which words are kind?', options: says(['Thank you!', 'Go away!', 'No!']) }]),   // [build]
    friend('asking', 'can I play?', 'Can I play too?', P('asking'), 'Asking to play is brave.', 'Say it: "Can I play too?"',
      [find('Which picture shows asking to play?', [sc('asking', true), sc('spill'), sc('breath')])]),   // [build]
    friend('including', 'come and play', 'Come and play with us!', P('party'), 'Everyone likes to be included.', 'Say it: "Come and play with us!"',
      [{ question: 'Someone is playing alone. What could you say?', options: says(['Come and play!', 'No.', 'Nothing']) }]),
  ],
  stories: [
    { after: 'shy', pic: P('asking'), text: "It was Priya's first day at the park group. She stood by the fence, feeling shy. Sam saw her and walked over. \"Do you want to play with us?\" asked Sam. Priya smiled and nodded. Soon they were laughing on the slide together.",
      question: { question: 'How did Priya feel at first?', options: faces(['shy', 'angry', 'sleepy']) },
      challenge: 'Say something kind to someone today!', grownUp: 'Notice and name kindness: "You shared your crayons. Your friend looks happy." Praise the action, not the child.' },
    { after: 'including', pic: P('spill'), text: 'Kai and Noor were painting. Kai\'s elbow knocked over the water. Noor\'s painting got wet. "I\'m sorry, Noor," said Kai. He helped her dry it with a cloth. "Thank you," said Noor, and they painted a new one together.',
      question: { question: 'What did Kai say?', options: says(['I\'m sorry', 'Go away', 'Nothing']) },   // [build] in place of the ORDER retell
      challenge: 'Say something kind to someone today!' },
  ],
};

// ── BLOOM ──
const bw = (n, word, quiz) => ({ key: n, tab: n, word, pic: P(n), meet: word,
  chips: [['🔊', word], ['📖', `Read it with me: ${n}.`], ['❓', F[n][0]], ['🤗', F[n][1]], ['🤸', F[n][2]], ['⭐', 'You are thoughtful and kind!']], quiz });
const social = (key, tab, word, picHtml, sayIt, quiz) => ({ key, tab, word, pic: picHtml, meet: word,
  chips: [['🔊', word], ...(sayIt ? [['🗣️', sayIt]] : []), ['⭐', 'You are thoughtful and kind!']], quiz });
const bloom = {
  items: [
    bw('frustrated', "Frustrated: this is hard, I'll keep trying.", [find("Mia's puzzle is very hard. How might she feel?", faces(['frustrated', 'sleepy', 'jealous', 'calm']))]),
    bw('disappointed', 'Disappointed: the trip was cancelled.', [find('Rain stopped the picnic. How might Leo feel?', faces(['disappointed', 'proud', 'excited', 'surprised']))]),
    bw('embarrassed', 'Embarrassed: oops, I spilled my drink.', [find('Find embarrassed.', faces(['embarrassed', 'proud', 'calm', 'angry']))]),   // [build]
    bw('nervous', 'Nervous: my first swimming lesson.', [{ question: 'Find the word: proud.', options: says(['proud', 'sad', 'shy', 'calm']) }]),
    bw('jealous', 'Jealous: I wish I had that.', [find('Find jealous.', faces(['jealous', 'happy', 'sleepy', 'surprised']))]),   // [build]
    social('please', 'please', 'Please and thank you are kind words.', P('sharing'), 'Say: "Please" and "Thank you."',
      [{ question: 'Someone gives you a drink. What do you say?', options: says(['Thank you', 'Go away', 'Nothing', 'Mine!']) }]),   // [build]
    social('excuse-me', 'excuse me', 'Say "excuse me" to get past.', nopic('Excuse me'), 'Say: "Excuse me, please."',
      [{ question: 'You want to get past. What do you say?', options: says(['Excuse me', 'Move!', 'Nothing', 'Sorry']) }]),
    social('listening', 'listening', 'Look at the person who is talking.', pic('people/body/sense-hear', 'listening'), null,
      [{ question: 'A friend looks worried. What could you do?', options: says(['Ask: are you OK?', 'Laugh', 'Ignore', 'Run away']) }]),
    social('empathy', 'how would you feel?', 'How would you feel if that was you?', P('tower'), 'Say: "Are you OK?"',
      [find('The tower fell down. How might your friend feel?', faces(['sad', 'proud', 'excited', 'sleepy']), { image: `<span class="kit-qpic">${P('tower')}</span>` })]),   // [build]
    social('calm-plan', 'calm plan', 'Stop. Breathe. Then think.', P('breath'), 'Say: "Stop. Breathe. Think."',
      [{ question: 'Calm plan: what comes first?', options: says(['Stop', 'Think', 'Breathe']) },
        { type: 'order', question: 'Make the calm plan. Tap the words in order.', items: ['Stop', 'Breathe', 'Think'].map(w => ({ e: wordTile(w), l: w })) }]),
    social('ask-help', 'asking for help', "It's OK to ask for help.", nopic('Asking for help'), 'Say: "Can you help me, please?"',
      [{ question: 'Something is too hard. What could you say?', options: says(['Can you help me, please?', 'I give up', 'Nothing', 'Go away']) }]),   // [build]
    social('win-lose', 'well done', 'Say "well done" when your friend wins.', P('party'), 'Say: "Well done!"',
      [{ question: 'Your friend won the race. What could you say?', options: says(['Well done!', 'Not fair!', 'Nothing', "I'm going home."]) }]),
    social('different', 'different', "Everyone is different, and that's good.", row(P('happy'), P('proud'), P('calm')), null,
      [{ question: 'Is everyone the same?', options: says(['No, everyone is different', 'Yes, all the same']) }]),   // [build]
    social('make-up', 'making up', 'Friends can make up after a quarrel.', P('hug'), 'Say: "Sorry. Friends again?"',
      [{ question: 'You had a quarrel with a friend. What could you say?', options: says(['Sorry. Friends again?', 'Go away', 'Nothing', 'Not fair!']) }]),   // [build]
  ],
  stories: [
    { after: 'make-up', pic: P('nervous'), text: 'Today was sports day, and Arjun felt nervous. His tummy felt fluttery before the race. He remembered his calm plan: stop, breathe, think. He ran as fast as he could. He came third, and Layla came first. For a moment, Arjun felt disappointed. Then he said, "Well done, Layla!" Layla smiled and said, "You ran really fast too!"',
      question: { question: 'How did Arjun feel before the race?', options: faces(['nervous', 'proud', 'sleepy', 'angry']) },
      challenge: 'Teach your grown-up your calm plan: stop, breathe, think!', grownUp: 'Share your own feelings and what you do with them: "I felt frustrated, so I took a break." Children copy what they see.' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'feelings', subject: 'Feelings & Friends', icon: '😊', colour: '#FAD1DB', practiceOnly: true,
  fallbackChips: [['🤗', 'All feelings are OK.'], ['⭐', 'You are learning so much. Keep going!']],
  stages: { seedling, sprout, blossom, bloom },
});
