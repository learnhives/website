// js/lessons/lines.js — what Buzz, the host, says around a sitting in each subject and stage.
// welcome + intro: spoken once when a sitting starts · celebrate: when the sitting ends · bye: when the child goes back to the Hive.
// Source: the "Subject lines" table of each content draft (project files, content/01 … 14). Rubric: Buzz says at most 2 short sentences.
// The Animals, Food & Growing and Going Places drafts have no such table: their lines are marked [build] and wait for Abhi's review.
// Hindi and Bengali first drafts of the same lines: js/lessons/lines-hi-bn.js.

export const LINES = {
  sounds: {
    seedling: { welcome: "Listen! What can you hear?", intro: "Ears ready? Let's listen.", celebrate: "Great listening! You did it.", bye: "Bye bye! Listen for sounds at home." },
    sprout: { welcome: "Let's play with sounds!", intro: "Ears ready? Let's listen for sounds.", celebrate: "You found the sounds. Well done!", bye: "Bye! Listen for sounds at home." },
    blossom: { welcome: "Sounds make words. Let's find them!", intro: "Ears and eyes ready! Let's go.", celebrate: "You blended sounds into words. Brilliant trying!", bye: "See you soon! Spot letters at home." },
    bloom: { welcome: "Let's read some words together!", intro: "Reading time! You can do it.", celebrate: "You read words all by yourself. Amazing!", bye: "See you soon! Read with your grown-up." },
  },
  numbers: {
    seedling: { welcome: "Let's count! One, two, three!", intro: "Fingers ready? Let's count.", celebrate: "You counted! Well done.", bye: "Bye! Count your toes at home." },
    sprout: { welcome: "Let's count together!", intro: "Pointing finger ready? Let's count.", celebrate: "Great counting! You did it.", bye: "Bye! Count things at home." },
    blossom: { welcome: "Numbers are everywhere. Let's explore!", intro: "Let's count, build and check!", celebrate: "You built numbers. Brilliant thinking!", bye: "See you soon! Count with your grown-up." },
    bloom: { welcome: "Let's be number detectives!", intro: "Let's add, take away and solve!", celebrate: "You solved them all. Super thinking!", bye: "See you soon! Find numbers at home." },
  },
  shapes: {
    seedling: { welcome: "Round and pointy! Let's look at shapes.", intro: "Eyes ready? Let's find shapes.", celebrate: "You found the shapes. Well done!", bye: "Bye! Look for circles at home." },
    sprout: { welcome: "Shapes are everywhere. Let's find them!", intro: "Let's find shapes and patterns!", celebrate: "Great shape spotting!", bye: "Bye! Find shapes at home." },
    blossom: { welcome: "Let's count sides and corners!", intro: "Let's build and compare!", celebrate: "Brilliant building and thinking!", bye: "See you soon! Make a pattern at home." },
    bloom: { welcome: "Let's be shape detectives!", intro: "Let's solve shape puzzles!", celebrate: "Super shape detective work!", bye: "See you soon! Spot shapes outside." },
  },
  colours: {
    seedling: { welcome: "Colours! Let's find red.", intro: "Eyes ready? Let's look.", celebrate: "You found the colours. Well done!", bye: "Bye! Find red things at home." },
    sprout: { welcome: "A rainbow of colours! Let's play.", intro: "Let's find and sort colours!", celebrate: "Colourful work! You did it.", bye: "Bye! Sort your toys by colour." },
    blossom: { welcome: "Let's mix colours like an artist!", intro: "Let's mix and make new colours!", celebrate: "You mixed new colours. Brilliant!", bye: "See you soon! Paint with your grown-up." },
    bloom: { welcome: "Let's be colour scientists!", intro: "Let's mix, read and describe colours!", celebrate: "Super colour science!", bye: "See you soon! Spot colours outside." },
  },
  animals: {   // [build]
    seedling: { welcome: "Let's meet the animals!", intro: "Look and listen!", celebrate: "You met the animals. Well done!", bye: "Bye! Moo like a cow at home." },
    sprout: { welcome: "Animal time! Who says moo?", intro: "Eyes and ears ready!", celebrate: "You know your animals. Super!", bye: "Bye! Spot an animal today." },
    blossom: { welcome: "Let's find out about animals!", intro: "Look closely. What can you spot?", celebrate: "Brilliant animal spotting!", bye: "See you soon! Look for a bird outside." },
    bloom: { welcome: "Let's explore the animal world!", intro: "Let's read, sort and think!", celebrate: "You are an animal expert!", bye: "See you soon! Tell someone an animal fact." },
  },
  food: {   // [build]
    seedling: { welcome: "Yum! Let's look at food!", intro: "Look! What is it?", celebrate: "You know your food. Well done!", bye: "Bye! Name your snack at home." },
    sprout: { welcome: "Let's find tasty food!", intro: "Eyes ready? Let's find the food!", celebrate: "You found the food. Super!", bye: "Bye! Find a fruit at home." },
    blossom: { welcome: "Let's see how food grows!", intro: "Look, guess and find out!", celebrate: "Brilliant growing and sorting!", bye: "See you soon! Help wash some fruit." },
    bloom: { welcome: "Let's learn where food comes from!", intro: "Let's sort, read and think!", celebrate: "You are a food expert!", bye: "See you soon! Help make a meal." },
  },
  places: {   // [build]
    seedling: { welcome: "Brum, brum! Let's go!", intro: "Look! What goes past?", celebrate: "What a ride! Well done!", bye: "Bye! Spot a car today." },
    sprout: { welcome: "Let's go places!", intro: "Eyes ready? Let's look!", celebrate: "You know how we travel. Super!", bye: "Bye! Spot a bus today." },
    blossom: { welcome: "Where shall we go today?", intro: "Look closely. Where does it go?", celebrate: "Brilliant travelling!", bye: "See you soon! Hold hands by the road." },
    bloom: { welcome: "Let's travel and explore!", intro: "Let's read, sort and think!", celebrate: "You are a travel expert!", bye: "See you soon! Spot a road sign with your grown-up." },
  },
  feelings: {
    seedling: { welcome: "Let's talk about feelings!", intro: "Let's look at faces.", celebrate: "You know feelings. Well done!", bye: "Bye! Give someone a hug." },
    sprout: { welcome: "How do we feel? Let's find out!", intro: "Let's look at faces and find feelings.", celebrate: "You are a feelings finder!", bye: "Bye! Tell a grown-up how you feel." },
    blossom: { welcome: "Feelings and friends. Let's explore!", intro: "Let's think about friends.", celebrate: "You chose kind things. Brilliant!", bye: "See you soon! Be a kind friend today." },
    bloom: { welcome: "Let's learn about feelings and being kind!", intro: "Let's think, feel and help.", celebrate: "You are a kind and thoughtful friend!", bye: "See you soon! Try your calm plan." },
  },
  music: {
    seedling: { welcome: "Let's sing and clap!", intro: "Hands ready? Let's clap.", celebrate: "Lovely singing and clapping!", bye: "Bye! Sing a song at home." },
    sprout: { welcome: "Music time! Clap, tap, rhyme!", intro: "Ears and hands ready!", celebrate: "You found the rhymes. Well done!", bye: "Bye! Clap your name at home." },
    blossom: { welcome: "Let's find the beat!", intro: "Listen, then copy me!", celebrate: "You kept the beat. Brilliant!", bye: "See you soon! Drum on a pot." },
    bloom: { welcome: "Let's make rhymes and rhythms!", intro: "Let's play with words and beats!", celebrate: "You made music and rhymes. Amazing!", bye: "See you soon! Make up a rhyme." },
  },
  stories: {
    seedling: { welcome: "Story time! Snuggle up.", intro: "Look and listen.", celebrate: "You listened so well!", bye: "Bye! Read a book with your grown-up." },
    sprout: { welcome: "Let's listen to a story!", intro: "Listen carefully. Then I'll ask you!", celebrate: "Great listening and thinking!", bye: "Bye! Tell your grown-up the story." },
    blossom: { welcome: "Story time! What will happen?", intro: "Listen, and think: what happens next?", celebrate: "You told the story back. Brilliant!", bye: "See you soon! Tell the story at home." },
    bloom: { welcome: "Let's read a story together!", intro: "Read along with me!", celebrate: "You are a super reader!", bye: "See you soon! Read to someone at home." },
  },
  body: {
    seedling: { welcome: "Where is your nose? Let's play!", intro: "Ready to wiggle?", celebrate: "Great pointing! Well done!", bye: "Bye! Wiggle your toes!" },
    sprout: { welcome: "Let's learn about our bodies!", intro: "Let's point and move!", celebrate: "You know your body!", bye: "Bye! Wash your hands!" },
    blossom: { welcome: "Let's find out how our bodies work!", intro: "Let's use our senses!", celebrate: "Super senses! Brilliant!", bye: "See you soon! Drink some water." },
    bloom: { welcome: "Let's explore the amazing body!", intro: "Let's learn how to stay healthy!", celebrate: "You are a body expert!", bye: "See you soon! Keep moving!" },
  },
  nature: {
    sprout: { welcome: "What's the weather today? Let's look!", intro: "Let's look at the sky!", celebrate: "You know the weather. Well done!", bye: "Bye! Look at the sky today." },
    blossom: { welcome: "Let's be nature scientists!", intro: "Let's look, guess and find out!", celebrate: "Brilliant guessing and checking!", bye: "See you soon! Try a float or sink test." },
    bloom: { welcome: "Let's explore our amazing world!", intro: "Let's sort, explain and care for nature!", celebrate: "You are a nature expert!", bye: "See you soon! Look after nature." },
  },
  helpers: {
    sprout: { welcome: "Let's meet people who help us!", intro: "Who helps us? Let's see!", celebrate: "You know the helpers. Well done!", bye: "Bye! Say thank you to a helper." },
    blossom: { welcome: "So many helpers! Let's find out more.", intro: "Where do they work? Let's find out!", celebrate: "Brilliant helper spotting!", bye: "See you soon! Find a helper today." },
    bloom: { welcome: "Let's learn about jobs in our world!", intro: "Let's read and think about helpers!", celebrate: "You know so much about jobs!", bye: "See you soon! Thank someone who helps." },
  },
  move: {
    seedling: { welcome: "Let's wiggle and move!", intro: "Find some space. Ready, steady, go!", celebrate: "What a lot of moving! Well done!", bye: "Bye! Keep wiggling!" },
    sprout: { welcome: "Time to move and make!", intro: "Find some space. Is a grown-up near?", celebrate: "You moved and made. Super!", bye: "Bye! Show your grown-up your moves." },
    blossom: { welcome: "Let's move, balance and create!", intro: "Space ready? Let's go!", celebrate: "Brilliant balancing and making!", bye: "See you soon! Make something new." },
    bloom: { welcome: "Let's build, move and invent!", intro: "Get your space and your things ready!", celebrate: "Amazing building and moving!", bye: "See you soon! Keep inventing!" },
  },
};
