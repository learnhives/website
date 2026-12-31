// js/lessons/helpers.js — People Who Help Us. Sprout, Blossom and Bloom only (no Seedling, decided 14 Dec 2026).
// Content: project files, content/13-people-who-help-us.md (draft of 14 Dec 2026).
// Rules: no job is tied to a gender (lines use the job name or "they") · calm pictures only · police are helpers to ask
// when lost · emergency numbers are never taught to the child · every job gets the same warm lines.
// NOT BUILT YET: "Who uses this?" with a picture of the tool (tools are not drawn; the question is spoken instead),
// the places map and the four dentist-visit pictures.
// Lines marked [build] were written while coding to fill a gap in the draft and wait for Abhi's review.

import { makeLesson, pic, named, find, row, wordTile } from './kit.js';

// job: [plural, tool line, how they help, where they work, pretend]   (tool lines are [build] wording around the draft's tool)
const H = {
  'doctor': ['Doctors', 'Doctors use a stethoscope.', "Doctors help us get better when we're ill.", 'Doctors work in clinics and hospitals.', 'Listen to your heart: thump, thump!'],
  'nurse': ['Nurses', 'Nurses use a thermometer.', 'Nurses look after us and help us feel better.', 'Nurses work in hospitals.', 'Put on a pretend plaster!'],
  'teacher': ['Teachers', 'Teachers use books.', 'Teachers help us learn new things.', 'Teachers work in schools.', 'Read a pretend book!'],
  'firefighter': ['Firefighters', 'Firefighters use a hose.', 'Firefighters keep people safe.', 'Firefighters work at the fire station.', 'Spray the pretend hose!'],
  'police officer': ['Police officers', 'Police officers use a radio.', 'Police officers help people who are lost.', 'Police officers work in our town.', 'Wave hello to a helper!'],
  'farmer': ['Farmers', 'Farmers use a watering can.', 'Farmers grow our food.', 'Farmers work on farms.', 'Dig and plant!'],
  'cook': ['Cooks', 'Cooks use a wooden spoon.', 'Cooks make tasty meals.', 'Cooks work in kitchens.', 'Stir a big pot!'],
  'builder': ['Builders', 'Builders use a measuring tape.', 'Builders make houses and schools.', 'Builders work on building sites.', 'Hammer, hammer!'],
  'dentist': ['Dentists', 'Dentists use a small mirror.', 'Dentists help keep our teeth healthy.', 'Dentists work in clinics.', 'Show your toothy smile!'],
  'vet': ['Vets', 'Vets use a stethoscope.', 'Vets help animals get better.', 'Vets work in animal clinics.', 'Gently pat a pretend puppy!'],
  'pilot': ['Pilots', 'Pilots fly an aeroplane.', 'Pilots fly aeroplanes.', 'Pilots work in the sky.', 'Fly with your arms out!'],
  'bus driver': ['Bus drivers', 'Bus drivers use a steering wheel.', 'Bus drivers take us places.', 'Bus drivers work on buses.', 'Drive the bus!'],
  'shopkeeper': ['Shopkeepers', 'Shopkeepers use a shopping basket.', 'Shopkeepers sell food and things we need.', 'Shopkeepers work in shops.', 'Pack a pretend bag!'],
  'delivery driver': ['Delivery drivers', 'Delivery drivers carry parcels.', 'Delivery drivers bring parcels to our door.', 'Delivery drivers work on the road.', 'Carry a pretend parcel!'],
  'librarian': ['Librarians', 'Librarians use a book stamp.', 'Librarians help us find books.', 'Librarians work in libraries.', 'Whisper: shh!'],
  'lifeguard': ['Lifeguards', 'Lifeguards use a float.', 'Lifeguards keep swimmers safe.', 'Lifeguards work at pools and beaches.', 'Look out across the water!'],
  'scientist': ['Scientists', 'Scientists use a magnifying glass.', 'Scientists find out how things work.', 'Scientists work in labs.', 'Look through a pretend magnifier!'],
  'engineer': ['Engineers', 'Engineers use plans.', 'Engineers design bridges and machines.', 'Engineers work in many places.', 'Build a bridge with your arms!'],
  'gardener': ['Gardeners', 'Gardeners use a trowel.', 'Gardeners look after plants.', 'Gardeners work in parks and gardens.', 'Plant a pretend flower!'],
  'mechanic': ['Mechanics', 'Mechanics use a spanner.', 'Mechanics fix cars and bikes.', 'Mechanics work in garages.', 'Turn a pretend spanner!'],
  'cleaner': ['Cleaners', 'Cleaners use a mop.', 'Cleaners keep our places clean and safe.', 'Cleaners work everywhere.', 'Mop the floor!'],
  'carer': ['Carers', 'Carers use kind, helping hands.', 'Carers help people who need extra help.', 'Carers work in homes and care homes.', 'Offer a helping hand!'],
  'astronaut': ['Astronauts', 'Astronauts wear a spacesuit.', 'Astronauts travel into space.', 'Astronauts work in space stations.', "Float like you're in space!"],
  'artist': ['Artists', 'Artists use a paintbrush.', 'Artists make pictures that make us think.', 'Artists work in studios.', 'Paint in the air!'],
};
const STARS = ['Thank you, helpers!', 'Great learning!', 'Keep going!'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const slug = (j) => j.replace(/ /g, '-');
const P = (j) => pic('people/helpers/' + slug(j), j);
const X = { tomato: 'vegetables/tomato', bread: 'food/bread', milk: 'food/glass-of-milk', school: 'places/school', hospital: 'places/hospital', library: 'places/library',
  beach: 'places/beach', pigeon: 'birds/pigeon', duck: 'things/rubber-duck', lost: 'people/scenes/lost-in-shop' };
const O = (n, say = n) => pic(X[n], say);
const who = (jobs) => jobs.map((j, i) => named(P(j), j, i === 0));                 // helper pictures, each spoken when tapped
const things = (list) => list.map(([n, say], i) => named(O(n, say || n), say || n, i === 0));
const heard = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: w, c: i === 0 }));
const words = (list) => list.map((w, i) => ({ e: wordTile(w), l: '', say: false, name: w, c: i === 0 }));
const pretend = (j) => ({ type: 'move', question: `${H[j][4]} Tap the tick when you have done it.`, image: P(j) });
const helper = (j, quiz, i = 0, line = null) => ({ key: slug(j), word: j, pic: P(j), meet: line || `${cap(j)}. ${H[j][2]}`,
  chips: [['🔊', `${cap(j)}. Say it with me!`, j], ['🧰', H[j][1]], ['❓', H[j][2]], ['🏠', H[j][3]], ['🤸', H[j][4]], ['⭐', STARS[i % 3]]], quiz });

// ── SPROUT ──
const sprout = {
  items: [
    helper('doctor', [find('Who uses a stethoscope?', who(['doctor', 'builder', 'farmer']))], 0),
    helper('nurse', [find('Find the nurse.', who(['nurse', 'cook', 'builder']))], 1),   // [build]
    helper('teacher', [find('Who helps us learn?', who(['teacher', 'cook', 'firefighter']))], 2),
    helper('firefighter', [find('Find the firefighter.', who(['firefighter', 'cook', 'teacher'])), find('Who uses a hose?', who(['firefighter', 'teacher', 'doctor']))], 0),
    helper('police officer', [find('Who helps people who are lost?', who(['police officer', 'cook', 'farmer']))], 1),   // [build]
    helper('farmer', [find('Who grows our food?', who(['farmer', 'nurse', 'police officer'])), pretend('farmer')], 2),
    helper('cook', [find('Who makes meals?', who(['cook', 'builder', 'nurse']))], 0),
    helper('builder', [find('Who makes houses and schools?', who(['builder', 'doctor', 'teacher']))], 1),   // [build]
  ],
  stories: [
    { after: 'firefighter', pic: P('doctor'), text: 'Biscuit feels poorly. The doctor listens with a stethoscope. "Rest and drink water," says the doctor. Soon Biscuit feels better!',
      question: { question: 'Who helped Biscuit?', options: who(['doctor', 'builder', 'farmer']) },
      challenge: 'Play doctors with a teddy!', grownUp: 'When you meet a helper (shop, clinic, bus), say what they do and thank them together.' },
    { after: 'builder', pic: row(P('farmer'), P('cook')), text: 'The farmer grows tomatoes. The cook makes them into soup. The teacher and the children eat it for lunch. "Thank you, farmer and cook!"',
      question: { question: 'What did the farmer grow?', options: things([['tomato', 'tomatoes'], ['bread'], ['milk']]) }, challenge: 'Play doctors with a teddy!' },
  ],
};

// ── BLOSSOM ──
const blossom = {
  items: [
    helper('dentist', [find('Who helps keep our teeth healthy?', who(['dentist', 'pilot', 'shopkeeper']))], 0),   // [build]
    helper('vet', [find('Where does a vet work?', heard(['an animal clinic', 'a school', 'a library'])), find('Which one does not help animals?', who(['pilot', 'vet', 'farmer']))], 1),
    helper('pilot', [find('Who flies an aeroplane?', who(['pilot', 'librarian', 'dentist']))], 2),
    helper('bus driver', [find('Who takes us places on a bus?', who(['bus driver', 'lifeguard', 'vet']))], 0),   // [build]
    helper('shopkeeper', [find('Who sells food and things we need?', who(['shopkeeper', 'pilot', 'dentist']))], 1),   // [build]
    helper('delivery driver', [find('Who brings parcels to our door?', who(['delivery driver', 'librarian', 'lifeguard']))], 2),   // [build]
    helper('librarian', [find('Who helps you find books?', who(['librarian', 'vet', 'lifeguard']))], 0),
    helper('lifeguard', [find('Who keeps swimmers safe?', who(['lifeguard', 'shopkeeper', 'bus driver']))], 1),
    { key: 'lost', tab: 'if you are lost', word: 'If you are lost', pic: O('lost', 'a child with a shop worker'), find: false, meet: 'If you are lost: stay still. Find a helper.',
      chips: [['🔊', 'Stay still and find a helper. Say it with me!'], ['❓', 'Look for someone in a uniform or a shop worker.'], ['🤸', 'Practise: stand still and wave!'], ['⭐', 'You know how to stay safe!']],
      quiz: [find('If you are lost in a shop, who could help?', [named(P('shopkeeper'), 'a shop worker', true), named(O('pigeon', 'a pigeon'), 'a pigeon'), named(O('duck', 'a toy duck'), 'a toy duck')]),   // "a toy duck" [build] for "nobody"
        { type: 'move', question: 'Practise: stand still and wave! Tap the tick when you have done it.', image: O('lost', 'a child with a shop worker') }] },
    { key: 'where', tab: 'who works where', word: 'Who works where?', pic: row(O('school'), O('hospital'), O('library')), find: false, meet: 'Who works where? Each helper has a place.',
      chips: [['🔊', 'Each helper has a place. Say it with me!'], ['❓', 'Teachers work in schools. Doctors work in hospitals.'], ['🏠', 'Librarians work in libraries.'], ['⭐', 'Brilliant helper spotting!']],   // [build] from the helper sheet
      quiz: [find('Where does a teacher work?', things([['school', 'a school'], ['hospital', 'a hospital'], ['library', 'a library']])),   // [build]
        find('Where does a doctor work?', things([['hospital', 'a hospital'], ['school', 'a school'], ['beach', 'a beach']]))] },   // [build]
    { key: 'thank-you', tab: 'thank you', word: 'Thank you, helpers', pic: row(P('cleaner'), P('nurse'), P('bus driver')), find: false, meet: 'Thank you, helpers! Saying thank you is kind.',
      chips: [['🔊', 'Thank you, helpers! Say it with me!'], ['❓', 'Saying thank you is kind.'], ['🤸', 'Wave and say thank you!'], ['⭐', 'Thank you, helpers!']],
      quiz: [{ type: 'move', question: 'Wave and say thank you! Tap the tick when you have done it.', image: row(P('cleaner'), P('nurse')) }] },   // [build]
  ],
  stories: [
    { after: 'shopkeeper', pic: P('vet'), text: 'Sam\'s puppy had a sore paw. The vet looked at it gently and made it better. Then Sam and the puppy took the bus home. "Thank you, vet! Thank you, driver!" said Sam.',   // [build]
      question: { question: 'Who helped the puppy?', options: who(['vet', 'pilot', 'dentist']) },
      challenge: 'Talk with your grown-up about what to do if you get lost!',
      grownUp: "Agree a plan for busy places: stand still, find a shop worker or a helper in uniform, say your grown-up's name. Practise it as a game." },
    { after: 'thank-you', pic: O('lost', 'a child with a shop worker'), text: "At the supermarket, Noor let go of her mum's hand. Suddenly she couldn't see her mum. Noor remembered: stand still and find a helper. She saw a shop worker with a name badge. \"I'm lost,\" said Noor. The worker called her mum, and soon they were hugging again.",
      question: { question: 'What did Noor do?', options: heard(['found a helper', 'ran outside', 'hid under a table']) },   // third choice [build]
      challenge: 'Talk with your grown-up about what to do if you get lost!' },
  ],
};

// ── BLOOM ──
const caption = (text, jobs) => ({ ...find('Read the words. Tap the helper.', jobs.map((j, i) => ({ ...named(P(j), j, i === 0), say: false, name: j }))), image: wordTile(text), read: true, speak: [text] });
const readCard = (j, list) => ({ key: 'read-' + slug(j), tab: j, word: j, pic: P(j), find: false, meet: `${cap(j)}. Read it with me!`,
  chips: [['🔊', `${cap(j)}. Say it with me!`, j], ['📖', `Read it with me: ${j}.`], ['❓', H[j][2]], ['🧰', H[j][1]], ['⭐', 'Great reading!']],
  quiz: [{ ...find(`Find the word ${j}.`, words(list)), read: true, speak: [`Find the word ${j}.`] }] });
const bloom = {
  items: [
    helper('scientist', [find('Who asks questions and tests ideas?', who(['scientist', 'artist', 'gardener', 'cleaner']))], 0, 'A scientist asks questions and tests ideas.'),   // question [build]
    helper('engineer', [find('Who designs bridges?', who(['engineer', 'artist', 'cook', 'carer']))], 1, 'Engineers design bridges, roads and machines.'),
    helper('gardener', [find('Who looks after parks and gardens?', who(['gardener', 'mechanic', 'astronaut', 'scientist']))], 2, 'Gardeners look after parks and gardens.'),   // question [build]
    helper('mechanic', [caption('this helper fixes cars', ['mechanic', 'gardener', 'artist', 'nurse'])], 0, 'Mechanics fix cars when they break.'),
    helper('cleaner', [caption('this helper keeps places clean', ['cleaner', 'engineer', 'astronaut', 'artist'])], 1, 'Cleaners keep our schools clean and safe.'),   // question [build]
    helper('carer', [find('Who helps people with everyday things?', who(['carer', 'mechanic', 'scientist', 'gardener']))], 2, 'Carers help people with everyday things.'),   // question [build]
    helper('astronaut', [find('Who works on a space station?', who(['astronaut', 'pilot', 'scientist', 'lifeguard']))], 0, 'Astronauts live on a space station.'),
    helper('artist', [find('Who makes paintings and statues?', who(['artist', 'engineer', 'cleaner', 'carer']))], 1, 'Artists make paintings, statues and more.'),   // question [build]
    readCard('doctor', ['doctor', 'dentist', 'driver', 'dog']),   // word choices [build]
    readCard('nurse', ['nurse', 'nest', 'nose', 'net']),          // word choices [build]
    readCard('vet', ['vet', 'van', 'pet', 'net']),
    readCard('pilot', ['pilot', 'plant', 'paint', 'pillow']),     // word choices [build]
    { key: 'dentist-visit', tab: 'dentist visit', word: 'A visit to the dentist', pic: P('dentist'), find: false, meet: 'A visit to the dentist. First we wait. Then the dentist checks our teeth.',   // meet line [build]
      chips: [['🔊', 'A visit to the dentist. Say it with me!'], ['❓', H.dentist[2]], ['🧰', H.dentist[1]], ['🤸', H.dentist[4]], ['⭐', 'Great learning!']],
      quiz: [{ type: 'order', question: 'A visit to the dentist. Tap the words in order.', items: ['wait', 'sit in the chair', 'teeth check', 'sticker'].map(w => ({ e: wordTile(w), l: w })) }] },
    { key: 'every-job', tab: 'every job', word: 'Every job helps someone.', pic: row(P('cleaner'), P('carer'), P('cook')), find: false, meet: 'Every job helps someone.',
      chips: [['🔊', 'Every job helps someone. Say it with me!'], ['❓', 'Cleaners, carers and cooks all help us every day.'], ['🤸', 'Clap for all the helpers!'], ['⭐', 'Thank you, helpers!']],   // [build]
      quiz: [find('Which job helps someone?', heard(['all of them', 'only doctors', 'only teachers', 'none']))] },
  ],
  stories: [
    { after: 'carer', pic: row(P('scientist'), P('engineer')), text: 'Yusuf\'s school had a Helpers Day. A scientist showed how seeds grow in jars. An engineer built a bridge from paper and it held a toy car. A gardener brought a pot of mint to smell. A carer talked about helping older people at home. A cleaner showed how they keep the hall sparkling. "Every job helps someone," said the teacher. Yusuf drew all the helpers in his book.',
      question: { question: 'What did the engineer build?', options: heard(['a paper bridge', 'a rocket', 'a garden', 'a house']) },
      challenge: 'Draw a helper and what they use!', grownUp: "Talk about the jobs of people your child knows. Ask 'How does that job help people?'" },
    { after: 'every-job', pic: P('dentist'), text: 'Mia went to the dentist. First she waited in the waiting room. Then she sat in the big chair. The dentist counted her teeth with a little mirror. "Lovely clean teeth!" said the dentist. Mia got a sticker.',   // [build]
      question: { question: 'What did Mia get?', options: heard(['a sticker', 'a book', 'a ball', 'a hat']) }, challenge: 'Draw a helper and what they use!' },
  ],
};

export const LESSON_CONFIG = makeLesson({
  key: 'helpers', subject: 'People Who Help Us', icon: '👩‍🚒', colour: '#CFE6F7',
  fallbackChips: [['🤝', 'Helpers make our world better!'], ['⭐', 'Great learning! Keep going.']],
  stages: { sprout, blossom, bloom },
});
