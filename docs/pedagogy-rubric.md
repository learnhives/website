# LearnHives Pedagogy Rubric

Status key: **ACCEPTED** = agreed rule. All rules below are ACCEPTED.

## Stages and limits

| Stage | Age | Max words per card | Quiz choices | Cards per lesson | Max minutes per session |
|-------|-----|--------------------|--------------|------------------|-------------------------|
| Seedling | 2–3 | 1 | 2 | 5 | 5 |
| Sprout | 3–4 | 1–2 | 3 | 8 | 7 |
| Blossom | 4–5 | phrase ≤5 | 3 | 10–12 | 10 |
| Bloom | 5–6 | sentence ≤8 | 4 | 12–16 | 12 |

- Stages (ACCEPTED): Seedling 2–3, Sprout 3–4, Blossom 4–5, Bloom 5–6.
- Max words per card (ACCEPTED): 1 / 1–2 / phrase ≤5 / sentence ≤8.
- Quiz choices (ACCEPTED): 2 / 3 / 3 / 4.
- Cards per lesson (ACCEPTED): 5 / 8 / 10–12 / 12–16.
- Max minutes per session (ACCEPTED): 5 / 7 / 10 / 12.

## Sessions (engine-enforced since Dec 2026)

- (ACCEPTED, Abhi 13 Dec 2026) Default daily limit 20 minutes per child; the parent can set 10–60. At the limit the buddy says goodbye; a grown-up can add 10 minutes with the PIN.
- (PROPOSED) One sitting = one warm-up item the child already finished, then new items: Seedling 3, Sprout 4, Blossom 5, Bloom 6 (plus 1 / 1 / 2 / 2 review items). A sitting picks up after the last finished item.
- (ACCEPTED) Quiz choices 2 / 3 / 3 / 4 are enforced by the engine whatever a lesson supplies.
- (PROPOSED) Seedling: after one miss the right choice gently pulses (the child ends on success).
- (PROPOSED) One small "well done" per item; one celebration per sitting. Praise the trying, not the score.
- (PROPOSED) Scenes stay calm (slow, few shapes) on cards, questions and stories; full motion on the Hive and the celebration.

## Non-readers (engine-enforced since Dec 2026)

- (ACCEPTED) Every question is spoken. Every choice can be heard before choosing.
- (ACCEPTED) Stories are read aloud sentence by sentence with the sentence highlighted. The child never has to claim "I read it".
- (ACCEPTED) Emojis and symbols are never read aloud.
- (PROPOSED) No task that needs reading a word below Bloom (number words, labels). Lessons must supply picture or spoken choices.

## Kid Mode lines (Abhi, 13 Dec 2026)

- (ACCEPTED) No live AI in Kid Mode. The buddy and Buzz say fixed, written, tested lines only, from tap chips (4–6 picture chips per card). The child taps, never types or speaks (D8).
- (ACCEPTED) Every line follows Buzz tone below and has a safe fallback. Lines live in `js/i18n/kid-<language>.js` and in each lesson's `getChips`.

## Helper language (Abhi, 13 Dec 2026)

- (ACCEPTED) Lesson cards and their words stay in English. Buddy speech, questions, feedback and stories (later the parent pages) can be in the parent's chosen language: English, Hindi and Bengali first; the engine takes any language and script, including right-to-left.
- (ACCEPTED) Every helper-language line is reviewed by a native speaker (Abhi for Hindi and Bengali) before launch.
- (ACCEPTED) Voice: British English for lesson words. If a device has no voice for the helper language, the English line is spoken.
- (ACCEPTED) Gender-neutral wording for the child in every language.

## Cultural

- (ACCEPTED) No pig as animal or food.
- (ACCEPTED) No pork or beef as food.
- (ACCEPTED) British English.
- (ACCEPTED) No alcohol.
- (ACCEPTED) Modest clothing.
- (ACCEPTED) Mix of Arabic, Indian and international names.
- (ACCEPTED) Festivals neutral, or Eid and Diwali together.

## Never appear (ACCEPTED)

- Scary content
- Weapons or violence
- Brands or junk food
- Gender stereotypes
- Shaming wrong answers
- Ranking children
- Buzz asking personal details
- External links or ads

## Buzz tone (ACCEPTED)

- Warm, playful, brief.
- Maximum 2 short sentences.
- Use words the stage knows.
- End on encouragement.
- Never harsh correction.

## Card backs (ACCEPTED)

- Seedling and Sprout: name and sound only. Facts go to Buzz and the story.

## Story limits (ACCEPTED)

| Stage | Max sentences |
|-------|---------------|
| Seedling | 3 short |
| Sprout | 4 |
| Blossom | 6 |
| Bloom | 8 |

## Animals (ACCEPTED)

- Baby animal names: just "baby" below Blossom.
- Dog is allowed at all stages.
- Predators that look fierce (crocodile, wolf): Blossom and Bloom only.
- No hunting or eating-prey wording for any animal.
