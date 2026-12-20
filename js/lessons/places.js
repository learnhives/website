// js/lessons/places.js — Going Places, all four stages.
// Content: project files, content/07-going-places.md (draft of 14 Dec 2026).
// Rules: British words (aeroplane, lorry, fire engine, motorbike) · local transport (abra, auto-rickshaw, metro, tram) ·
// emergency vehicles shown calmly · road safety is always "with a grown-up", never fear · no brands.
// Seedling: 5 vehicles and their sounds · Sprout: 8 more, land / water / air · Blossom: local transport and road safety ·
// Bloom: places near us, a picture map, fast and slow.
// The two road-crossing illustrations are not drawn yet: those cards show a plain name card until they arrive.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, nopic, opt, named, find, howMany, row, wordTile, shuffle } from './kit.js';

// name: [photo, sound, fact, where it goes, move]
const V = {
  car: ['transport/car', 'Beep beep! Vroom!', 'A car has four wheels.', 'Cars drive on roads.', 'Hold the wheel and drive!', 'Beep beep'],
  bus: ['transport/bus', 'The bus goes beep!', 'A bus carries lots of people.', 'Buses drive on roads.', 'Sit tall like on a bus!', 'Beep'],
  train: ['transport/train', 'Choo choo!', 'Trains run on tracks.', 'Trains go on rails.', 'Chug your arms like a train!', 'Choo choo'],
  boat: ['transport/boat', 'Toot toot!', 'Boats float on water.', 'Boats go on water.', 'Row, row your boat!', 'Toot toot'],
  aeroplane: ['transport/airplane', 'Neeee-owww!', 'Aeroplanes fly high above the clouds.', 'Aeroplanes fly in the air.', 'Arms out wide and fly!', 'Neeee-owww'],
  bicycle: ['transport/bicycle', 'Ring ring!', 'A bicycle has two wheels and pedals.', 'Bicycles go on paths and roads.', 'Lie down and pedal your legs!'],
  'fire engine': ['transport/fire-truck', 'Nee-naw, nee-naw!', 'Fire engines carry water and ladders.', 'Fire engines drive on roads.', 'Climb a pretend ladder!'],
  ambulance: ['transport/ambulance', 'Nee-naw, nee-naw!', 'Ambulances take people to hospital to get better.', 'Ambulances drive on roads.', 'Make way: step to the side!'],
  helicopter: ['transport/helicopter', 'Chop chop chop!', 'Helicopters can fly straight up.', 'Helicopters fly in the air.', 'Spin your arms like blades!'],
  tractor: ['transport/tractor', 'Chug chug chug!', 'Tractors help farmers in the fields.', 'Tractors go on farms.', 'Bump along like a tractor!'],
  lorry: ['transport/truck', 'Rumble rumble!', 'Lorries carry big, heavy loads.', 'Lorries drive on roads.', 'Carry a heavy pretend box!'],
  motorbike: ['transport/motorcycle', 'Vroom vroom!', 'Riders wear helmets to stay safe.', 'Motorbikes drive on roads.', 'Lean like a motorbike!'],
  scooter: ['transport/scooter', 'Whoosh!', 'You push a scooter with one foot.', 'Scooters go on paths.', 'Push off with one foot!'],
  abra: ['transport/abra', 'Putt putt putt!', 'Abras carry people across Dubai Creek.', 'Abras go on water.', 'Sway like a little boat!'],
  'auto-rickshaw': ['transport/auto-rickshaw', 'Tuk tuk tuk!', 'An auto-rickshaw has three wheels.', 'Autos drive on roads.', 'Hold the handlebar and steer!'],
  metro: ['transport/metro', 'Whirrr!', 'Some metros drive without a driver.', 'Metros go on rails, above or below ground.', 'Hold the pretend rail!'],
  tram: ['transport/tram', 'Ding ding!', 'Trams run on tracks in the street.', 'Trams go on rails.', 'Ding the pretend bell!'],
  'hot-air balloon': ['transport/hot-air-balloon', 'Whoosh!', 'Hot air makes the balloon rise.', 'Balloons float in the air.', 'Rise up slowly on tiptoe!'],
  rocket: ['transport/rocket', 'Five, four, three, two, one, blast off!', 'Rockets carry astronauts into space.', 'Rockets fly into space.', 'Crouch down, then blast off!'],
  submarine: ['transport/submarine', 'Bloop bloop!', 'Submarines travel under the sea.', 'Submarines go under water.', 'Dive down low!'],
  taxi: ['transport/taxi', 'Beep beep!', 'A taxi takes you where you need to go.', 'Taxis drive on roads.', 'Wave for a pretend taxi!'],
};
const PIC = { helmet: 'things/bike-helmet', hat: 'things/hat', sunhat: 'things/sun-hat', coat: 'things/coat', seat: 'things/child-car-seat', park: 'places/playground', beach: 'places/beach',
  shop: 'places/shop-front', school: 'places/school', library: 'places/library', hospital: 'places/hospital', airport: 'places/airport', book: 'things/book' };
const NAME = { seat: 'car seat', sunhat: 'sun hat' };
const P = (n) => pic(V[n] ? V[n][0] : PIC[n], NAME[n] || n);
const O = (n, ok = false) => opt(P(n), NAME[n] || n, ok);
const pics = (names) => names.map((n, i) => O(n, i === 0));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const CHEER = ['Off you go, great learning!', 'Beep beep, well done!', 'Keep going!'];
const tiles = (list) => shuffle(list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 })));

// Drawn pictures: the crossing signal and a picture map.
const man = (c) => `<svg class="kit-draw" viewBox="0 0 100 100" role="img" aria-label="${c} man"><rect x="14" y="4" width="72" height="92" rx="12" fill="#2B2B2B"/><g fill="${c === 'green' ? '#35C759' : '#F0453A'}"><circle cx="50" cy="26" r="9"/>${c === 'green'
  ? '<path d="M44 38h12l4 22-6 2-2-10-4 12 8 18-7 3-9-20 2-12-6 8-6-4z"/>' : '<path d="M40 38h20v26h-5v24h-10V64h-5z"/>'}</g></svg>`;
const MAP = '<svg class="kit-draw" viewBox="0 0 200 120" role="img" aria-label="map: the shop is near home, the beach is far away"><rect width="200" height="120" rx="10" fill="#E9F5DC"/><path d="M0 92h200v28H0z" fill="#BFE3F5"/><path d="M20 62h160" stroke="#C9BFAE" stroke-width="8" stroke-linecap="round"/>' +
  [['shop', 44, '#F8C9A0'], ['home', 84, '#FFE08A'], ['school', 124, '#D7C8F3'], ['park', 164, '#BFE5A8']].map(([t, x, c]) => `<rect x="${x - 17}" y="30" width="34" height="26" rx="5" fill="${c}" stroke="#8A7A5C" stroke-width="1.5"/><text x="${x}" y="47" font-size="9.5" font-family="Fredoka,sans-serif" font-weight="600" text-anchor="middle" fill="#2B2111">${t}</text>`).join('') +
  '<text x="100" y="110" font-size="10" font-family="Fredoka,sans-serif" font-weight="600" text-anchor="middle" fill="#1B4F72">beach</text></svg>';
const ARROWS = '<svg class="kit-draw" viewBox="0 0 200 100" role="img" aria-label="left arrow and right arrow"><g fill="#3E95CF"><path d="M90 30v40H50v18L10 50l40-38v18z"/></g><g fill="#E8873F"><path d="M110 30v40h40v18l40-38-40-38v18z"/></g></svg>';

// ── SEEDLING ──
const sd = (n, quiz) => ({ key: n, word: cap(n), pic: P(n), meet: `${cap(n)}. ${V[n][5]}!`,
  chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['👂', V[n][1]], ['🤸', V[n][4]], ['⭐', 'Beep beep, well done!']], quiz });
const seedling = {
  items: [
    sd('car', [find('Beep beep! Find the car.', pics(['car', 'aeroplane']))]),
    sd('bus', [find('Find the bus.', pics(['bus', 'train']))]),
    sd('train', [find('Choo choo! Who says that?', pics(['train', 'car']))]),
    sd('boat', [find('Which one floats?', pics(['boat', 'car']))]),
    sd('aeroplane', [find('Neeee-owww! Who flies?', pics(['aeroplane', 'boat']))]),
  ],
  stories: [
    { after: 'train', pic: P('train'), text: 'The car goes beep, the bus goes beep, the train goes choo choo, choo choo choo!',
      question: { question: 'Where is the train?', options: pics(['train', 'bus']) },
      challenge: 'Count the cars you see today!', grownUp: 'On a walk, point and name: car, bus, bike. Make the sounds together.' },
    { after: 'aeroplane', pic: P('boat'), text: '{buddy} gets on a boat. The boat goes toot toot. Bye bye, boat!',
      question: { question: 'What did {buddy} ride?', options: pics(['boat', 'aeroplane']) }, challenge: 'Count the cars you see today!' },
  ],
};

// ── SPROUT ──
const sp = (n, quiz, i) => ({ key: n, word: n, pic: P(n), meet: `${cap(n)}. ${V[n][1]}`,
  chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['👂', V[n][1]], ['❓', V[n][2]], ['🏠', V[n][3]], ['🤸', V[n][4]], ['⭐', CHEER[i % 3]]], quiz });
const sprout = {
  items: [
    sp('bicycle', [find('Ring ring! Which one has pedals?', pics(['bicycle', 'scooter', 'lorry']))], 0),
    sp('fire engine', [find('Nee-naw! Which one carries ladders?', pics(['fire engine', 'ambulance', 'lorry']))], 1),
    sp('ambulance', [find('Find the ambulance.', pics(['ambulance', 'fire engine', 'tractor']))], 2),   // [build]
    sp('helicopter', [find('Which one flies?', pics(['helicopter', 'lorry', 'tractor']))], 0),
    sp('tractor', [find('Which one helps on the farm?', pics(['tractor', 'bicycle', 'scooter']))], 1),
    sp('lorry', [find('Which carries big loads?', pics(['lorry', 'scooter', 'bicycle']))], 2),
    sp('motorbike', [find('Which rider wears a helmet?', pics(['motorbike', 'train', 'boat']))], 0),
    sp('scooter', [find('Which one goes on water?', pics(['boat', 'bicycle', 'motorbike'])),
      () => ({ type: 'sort', question: 'Road or sky? Tap the group.', groups: [{ key: 'road', e: P('car'), l: 'road' }, { key: 'sky', e: P('aeroplane'), l: 'sky' }],
        items: shuffle([{ e: P('lorry'), l: 'lorry', g: 'road' }, { e: P('helicopter'), l: 'helicopter', g: 'sky' }, { e: P('bus'), l: 'bus', g: 'road' }]) })], 1),   // sort [build] from the goal "land, water, air"
  ],
  stories: [
    { after: 'helicopter', pic: P('bicycle'), text: 'Leo rides his bicycle to the park. He wears his helmet. Ring ring, says the bell! A fire engine drives past, nee-naw.',
      question: { question: 'What did Leo wear?', options: pics(['helmet', 'hat', 'coat']) },
      challenge: 'Be a vehicle: drive, fly or float!', grownUp: 'Ask "Does it go on land, water or in the air?" about toys and vehicles you see.' },
    { after: 'scooter', pic: P('helicopter'), text: 'The tractor chugs in the field. A helicopter flies up high. A lorry rumbles down the road. Everyone is busy today!',
      question: { question: 'What flew up high?', options: pics(['helicopter', 'tractor', 'lorry']) }, challenge: 'Be a vehicle: drive, fly or float!' },
  ],
};

// ── BLOSSOM ──
const bv = (n, word, quiz, i) => ({ key: n, tab: n, word, pic: P(n), meet: `${cap(n)}. ${V[n][1]}`, findQ: `Find the ${n}.`,
  chips: [['🔊', `${cap(n)}. Say it with me!`, n], ['👂', V[n][1]], ['❓', V[n][2]], ['🏠', V[n][3]], ['🤸', V[n][4]], ['⭐', CHEER[i % 3]]], quiz });
const safe = (key, tab, word, picHtml, fact, quiz) => ({ key, tab, word, pic: picHtml, meet: word,
  chips: [['🔊', word], ['❓', fact], ['🤸', 'Stop! Look left, look right, listen!'], ['⭐', 'You know how to stay safe!']], quiz });
const blossom = {
  items: [
    bv('abra', 'An abra crosses the creek.', [find('Which goes on water?', pics(['abra', 'metro', 'taxi']))], 0),
    bv('auto-rickshaw', 'An auto has three wheels.', [howMany('How many wheels does an auto-rickshaw have?', `<span class="kit-qpic">${P('auto-rickshaw')}</span>`, [3, 2, 4])], 1),
    bv('metro', 'The metro is a fast train.', undefined, 2),
    bv('tram', 'A tram runs on rails.', undefined, 0),
    bv('hot-air balloon', 'Hot air lifts the balloon.', undefined, 1),
    bv('rocket', 'Rockets go to space.', [find('Which goes to space?', pics(['rocket', 'aeroplane', 'helicopter']))], 2),
    bv('submarine', 'Submarines go under water.', [find('Which goes under the sea?', pics(['submarine', 'abra', 'tram']))], 0),
    bv('taxi', 'A taxi takes you places.', [() => ({ type: 'sort', question: 'Water or rails? Tap the group.', groups: [{ key: 'water', e: P('boat'), l: 'water' }, { key: 'rails', e: P('train'), l: 'rails' }],
      items: shuffle([{ e: P('abra'), l: 'abra', g: 'water' }, { e: P('metro'), l: 'metro', g: 'rails' }, { e: P('submarine'), l: 'submarine', g: 'water' }, { e: P('tram'), l: 'tram', g: 'rails' }]) })], 1),
    safe('hold-hands', 'hold hands', "Hold a grown-up's hand.", nopic('Hold hands to cross'), 'We cross the road with a grown-up.',
      [{ question: 'Who do we cross the road with?', options: shuffle([{ e: wordTile('a grown-up'), l: '', say: 'a grown-up', c: true }, { e: wordTile('by ourselves'), l: '', say: 'by ourselves', c: false }]) }]),
    safe('stop-look-listen', 'stop, look', 'Stop, look and listen.', nopic('Stop, look and listen'), 'We stop at the kerb before we cross.',   // ❓ [build]
      [{ type: 'move', question: 'Stand up. Stop! Look left, look right, and listen. Tap the tick when you have done it.' }]),   // move [build]
    safe('green-red-man', 'green man', 'Green man means walk.', row(man('red'), man('green')), 'Red man means wait. Green man means walk.',
      [find('Which one means walk?', [named(man('green'), 'the green man', true), named(man('red'), 'the red man')]),
        find('Which one means wait?', [named(man('red'), 'the red man', true), named(man('green'), 'the green man')])]),
    safe('seatbelt-helmet', 'helmet', 'Seatbelt and helmet keep us safe.', row(P('seat'), P('helmet')), 'A seatbelt holds you safely.',
      [find('What do we wear on a bike?', pics(['helmet', 'sunhat', 'coat']))]),
  ],
  stories: [
    { after: 'hot-air balloon', pic: P('abra'), text: 'Aisha and her grandad go to the creek. They wait for the little abra. Putt putt putt, here it comes! They sit down and hold on. The water sparkles in the sun. On the other side, they wave goodbye to the abra.',
      question: { question: 'What did they ride?', options: pics(['abra', 'rocket', 'taxi']) },   // [build] picture form of the draft's questions
      challenge: 'Play "stop, look, listen" with your grown-up!', grownUp: 'Every time you cross a road, say the steps out loud together: stop, look, listen, cross.' },
    { after: 'seatbelt-helmet', pic: row(man('red'), man('green')), text: 'Ravi and his mum walk to the shop. They stop at the kerb. They look left and right, and listen. The red man shows, so they wait. Then the green man shows. They cross together, holding hands.',
      question: { question: 'When did they cross?', options: [named(man('green'), 'when the green man showed', true), named(man('red'), 'when the red man showed')] },   // [build]
      challenge: 'Play "stop, look, listen" with your grown-up!' },
  ],
};

// ── BLOOM ──
const bm = (key, word, picHtml, chips, quiz) => ({ key, tab: key, word, pic: picHtml, meet: word, chips: [['🔊', word], ...chips, ['⭐', CHEER[key.length % 3]]], quiz });
const bloom = {
  items: [
    bm('park', 'We play on the swings at the park.', P('park'), [['📖', 'Read it with me: p-ar-k.'], ['🗺️', 'Is there a park near your home?']],
      [{ question: 'Find the word: park.', options: tiles(['park', 'shop', 'bus', 'beach']) }]),
    bm('beach', 'The beach has sand and waves.', P('beach'), [['📖', 'Read it with me: b-ea-ch.'], ['🤸', 'Dig a pretend sandcastle!']],   // [build] chips
      [{ ...find('Read the words. Tap the picture.', pics(['beach', 'park', 'school', 'library'])), image: wordTile('sand and waves'), read: true, speak: ['a place with sand and waves'] }]),
    bm('shop', 'We buy food at the shop.', P('shop'), [['📖', 'Read it with me: sh-o-p.'], ['🏠', 'What do you buy at the shop?']],   // [build] chips
      [find('Where do we buy food?', pics(['shop', 'library', 'airport', 'beach']))]),   // [build]
    bm('school', 'Children learn and play at school.', P('school'), [['❓', 'Teachers work at a school.'], ['🤸', 'Put up your hand like at school!']],   // [build] chips
      [find('Where do children learn and play?', pics(['school', 'airport', 'hospital', 'shop']))]),   // [build]
    bm('library', 'We borrow books from the library.', P('library'), [['❓', 'Libraries let everyone borrow books for free.'], ['🤸', 'Open a pretend book!']],
      [find('Where do we borrow books?', pics(['library', 'hospital', 'airport', 'shop']))]),
    bm('hospital', 'Doctors and nurses work at the hospital.', P('hospital'), [['❓', 'A hospital helps people get better.'], ['🤸', 'Listen to your heart: thump, thump!']],   // [build] chips
      [find('Where do doctors and nurses work?', pics(['hospital', 'school', 'beach', 'park']))]),   // [build]
    bm('airport', 'Aeroplanes take off from the airport.', P('airport'), [['❓', 'Airports have long runways.'], ['🤸', 'Arms out wide and fly!']],
      [find('Where do aeroplanes take off?', pics(['airport', 'library', 'park', 'shop']))]),   // [build]
    bm('map', 'A map shows us the way.', MAP, [['🗺️', 'Where is the park on the map?'], ['❓', 'A map is a picture of a place from above.']],   // ❓ [build]
      [{ question: 'Look at the map. Which is nearer to home?', image: MAP, options: tiles(['shop', 'beach']) }]),
    bm('left-right', 'Turn left, then turn right.', ARROWS, [['🤸', 'Turn left. Now turn right!'], ['❓', 'Left and right tell us which way to turn.']],   // [build] chips
      [{ question: 'Look at the map. Start at home. Go left. Where are you?', image: MAP, options: tiles(['shop', 'school', 'park', 'beach']) }]),   // on this map the shop is on the left (the draft's map had the park there)
    bm('near-far', 'The shop is near. The beach is far.', MAP, [['❓', 'Near means close. Far means a long way.'], ['🏠', 'What is near your home?']],   // [build] chips
      [{ question: 'Look at the map. Which place is far away?', image: MAP, options: tiles(['beach', 'shop', 'school']) }]),   // [build]
    bm('fastest', 'A rocket is faster than a car.', row(P('rocket'), P('car')), [['❓', 'Rockets are the fastest vehicles of all.'], ['🤸', 'Run on the spot, super fast!']],   // [build] chips
      [find('Which is fastest?', pics(['aeroplane', 'car', 'bicycle', 'scooter'])),
        { type: 'order', question: 'Fastest to slowest. Tap the fastest first.', items: ['aeroplane', 'car', 'bicycle'].map(n => ({ e: P(n), l: n })) }]),
    bm('slowest', 'Walking is slower than cycling.', P('bicycle'), [['❓', 'Walking is slow, but good for you.'], ['🤸', 'Walk very, very slowly!']],   // [build] chips
      [find('Which is slowest?', pics(['bicycle', 'car', 'train', 'aeroplane']))]),   // [build]
    bm('helpers', 'Some vehicles help people every day.', row(P('fire engine'), P('ambulance')), [['❓', 'Ambulances take people to hospital to get better.'], ['🤸', 'Make way: step to the side!']],
      [find('Which one takes people to hospital?', pics(['ambulance', 'tractor', 'taxi', 'tram']))]),   // [build]
  ],
  stories: [
    { after: 'helpers', pic: MAP, text: 'Zayn and his auntie made a map. They drew their home in the middle. The shop was near, just to the left. The park was further, past the school. The beach was far away, by the sea. "Let\'s walk to the park," said Auntie. They followed the map: past the shop, past the school. "We found it!" laughed Zayn.',
      question: { question: 'Which place was far away?', options: pics(['beach', 'shop', 'school', 'park']) },
      challenge: 'Draw a map of your room!', grownUp: 'On a walk, let your child lead with "left" and "right". Draw the route together at home.' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'places', subject: 'Going Places', icon: '🚗', colour: '#CFE6F7',
  fallbackChips: [['⭐', 'Off you go, great learning!']],
  stages: { seedling, sprout, blossom, bloom },
});
