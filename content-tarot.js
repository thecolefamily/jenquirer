// THE JENQUIRER — Tarot library (Rider–Waite–Smith, 1909, public domain art by Pamela Colman Smith)
// Each card: [name, wikimedia file, upright, reversed, what to look for on the card]
const SUITS = {
  Wands:     {el: "Fire",  theme: "passion, action, ambition, creativity and career", icon: "🔥"},
  Cups:      {el: "Water", theme: "emotions, love, relationships and intuition", icon: "💧"},
  Swords:    {el: "Air",   theme: "thoughts, truth, communication and conflict", icon: "🌬️"},
  Pentacles: {el: "Earth", theme: "money, work, home, health and the physical world", icon: "🌱"}
};
const NUMBERS = {
  1: "Aces are pure beginnings: the seed of the suit's energy.",
  2: "Twos are about balance, partnership and choices.",
  3: "Threes are growth and collaboration: the first results show up.",
  4: "Fours are stability and structure (sometimes too much of it).",
  5: "Fives are conflict, loss or disruption: the midpoint wobble.",
  6: "Sixes are harmony returning, generosity and moving forward.",
  7: "Sevens are reflection, assessment and testing your resolve.",
  8: "Eights are movement, effort and mastery through practice.",
  9: "Nines are 'almost there': the culmination before the finish.",
  10: "Tens are completion: the suit's energy taken as far as it goes.",
  11: "Pages are students and messengers: curious, new, learning.",
  12: "Knights are action and movement: the suit's energy charging forward.",
  13: "Queens are inward mastery: nurturing, intuitive, emotionally wise.",
  14: "Kings are outward mastery: leadership, authority, taking charge."
};
const MAJORS = [
  ["The Fool","RWS_Tarot_00_Fool.jpg","new beginnings, spontaneity, a leap of faith, innocence","recklessness, holding back, fear of the unknown","A young traveler stepping toward a cliff edge with a small white dog at their heels and a white rose in hand."],
  ["The Magician","RWS_Tarot_01_Magician.jpg","willpower, skill, manifesting, having every tool you need","manipulation, untapped talent, scattered focus","One hand points up, one down ('as above, so below'); a wand, cup, sword and pentacle sit on the table; an infinity sign floats overhead."],
  ["The High Priestess","RWS_Tarot_02_High_Priestess.jpg","intuition, inner knowing, mystery, the subconscious","secrets, ignoring your gut, disconnection","She sits between a black pillar (B) and a white pillar (J), with a crescent moon at her feet and a half-hidden scroll."],
  ["The Empress","RWS_Tarot_03_Empress.jpg","abundance, nurturing, creativity, comfort, nature","creative block, smothering, neglecting yourself","A relaxed queen in a ripe wheat field, a heart-shaped shield with the Venus symbol, a crown of twelve stars."],
  ["The Emperor","RWS_Tarot_04_Emperor.jpg","structure, authority, stability, protection","rigidity, control issues, stubbornness","A stern ruler on a stone throne carved with rams' heads, armor peeking out under a red robe, barren mountains behind."],
  ["The Hierophant","RWS_Tarot_05_Hierophant.jpg","tradition, institutions, mentorship, shared beliefs","rebellion, questioning convention, going your own way","A religious figure raising a blessing over two followers, with crossed keys at his feet."],
  ["The Lovers","RWS_Tarot_06_Lovers.jpg","love, union, alignment, choices made from your values","disharmony, misalignment, a hard choice avoided","Two figures under a huge angel; a tree of fruit with a snake behind her, a tree of flames behind him."],
  ["The Chariot","RWS_Tarot_07_Chariot.jpg","determination, willpower, victory, momentum","lack of direction, losing control, scattered energy","An armored driver in a chariot pulled by one black and one white sphinx, steering by willpower, not reins."],
  ["Strength","RWS_Tarot_08_Strength.jpg","courage, gentle strength, patience, compassion","self-doubt, insecurity, raw emotion running the show","A woman calmly closing a lion's jaws with her hands, an infinity sign above her head."],
  ["The Hermit","RWS_Tarot_09_Hermit.jpg","introspection, solitude, seeking inner guidance","isolation, loneliness, withdrawing too far","A cloaked old man on a snowy peak holding up a lantern with a six-pointed star inside."],
  ["Wheel of Fortune","RWS_Tarot_10_Wheel_of_Fortune.jpg","cycles, luck, fate, a turning point","bad luck, resisting change, breaking a cycle","A great wheel in the sky with a sphinx on top and four winged creatures reading books in the corners."],
  ["Justice","RWS_Tarot_11_Justice.jpg","fairness, truth, cause and effect, accountability","unfairness, dishonesty, avoiding accountability","A seated figure holding an upright sword in one hand and balanced scales in the other."],
  ["The Hanged Man","RWS_Tarot_12_Hanged_Man.jpg","pause, surrender, letting go, a new perspective","stalling, indecision, needless sacrifice","A man hanging upside down by one foot from a living tree, calm, with a glowing halo."],
  ["Death","RWS_Tarot_13_Death.jpg","endings, transformation, transition (almost never literal)","resisting change, clinging to what's over","A skeleton knight on a white horse carrying a black banner with a white rose; a sun rises between two towers."],
  ["Temperance","RWS_Tarot_14_Temperance.jpg","balance, moderation, patience, blending","excess, imbalance, impatience","An angel pouring water between two cups, one foot on land and one in a pool."],
  ["The Devil","RWS_Tarot_15_Devil.jpg","attachment, temptation, unhealthy patterns","breaking free, reclaiming power, release","A horned figure above two chained people; look closely and their chains are loose enough to lift off."],
  ["The Tower","RWS_Tarot_16_Tower.jpg","sudden upheaval, revelation, a truth that shakes things up","avoiding disaster, fear of change, delaying the inevitable","Lightning strikes a tall tower, knocking off its crown; two people fall through the dark."],
  ["The Star","RWS_Tarot_17_Star.jpg","hope, renewal, healing, calm after the storm","discouragement, lost faith, disconnection","A woman kneels at a pool pouring water onto land and into the water, beneath one big star and seven small ones."],
  ["The Moon","RWS_Tarot_18_Moon.jpg","illusion, intuition, dreams, uncertainty","confusion lifting, fears released, truth surfacing","A moon between two towers; a dog and a wolf howl at it while a crayfish crawls out of a pool."],
  ["The Sun","RWS_Tarot_19_Sun.jpg","joy, success, warmth, vitality, positivity","temporary gloom, being overly optimistic","A smiling child rides a white horse under a huge beaming sun, sunflowers along the wall."],
  ["Judgement","RWS_Tarot_20_Judgement.jpg","awakening, reckoning, answering a calling","self-doubt, ignoring the call, harsh self-judgment","An angel blows a trumpet as people rise from coffins with arms outstretched."],
  ["The World","RWS_Tarot_21_World.jpg","completion, accomplishment, wholeness, travel","loose ends, seeking closure, shortcuts","A dancer inside a laurel wreath holding two wands, with an angel, eagle, lion and bull in the corners."]
];
const MINOR_DATA = {
  Wands: [
    ["inspiration, a new passion, a creative spark","delays, lack of motivation","A hand reaches out of a cloud holding a wand that's sprouting fresh leaves."],
    ["planning, future vision, big decisions","fear of the unknown, playing it safe","A man on a castle rampart holds a small globe, looking out at the world."],
    ["expansion, foresight, progress","obstacles, delays, frustration","A figure on a cliff watches ships sail out across the sea."],
    ["celebration, home, milestones, community","transition, lack of support at home","Four wands hold up a garland canopy while people celebrate in front of a castle."],
    ["competition, friction, conflict","avoiding conflict, finding resolution","Five young men wave wands at each other in a chaotic scuffle."],
    ["victory, recognition, praise","ego, private success, fear of failure","A rider wearing a laurel wreath parades through a cheering crowd."],
    ["standing your ground, perseverance, defending your position","overwhelm, giving up","A man on high ground fends off six wands coming from below."],
    ["speed, swift movement, news arriving","delays, frustration, waiting","Eight wands fly through the air in parallel over open country. No people at all."],
    ["resilience, persistence, the last stretch","exhaustion, defensiveness","A bandaged man leans on a wand, guarding a fence of eight others."],
    ["burden, responsibility, overwork","letting go, delegating","A man hunches over, carrying a bundle of ten wands toward a town."],
    ["curiosity, enthusiasm, exploration","lack of direction, impatience","A young page gazes at a sprouting wand in the desert."],
    ["energy, adventure, impulsive action","haste, scattered energy","A knight on a rearing horse, his tunic covered in salamanders."],
    ["confidence, warmth, determination, charisma","jealousy, insecurity","A queen holds a sunflower, and a black cat sits at her feet. (A cat card! 🐈‍⬛)"],
    ["vision, leadership, boldness","impulsiveness, being overbearing","A king on a throne decorated with lions and salamanders."]
  ],
  Cups: [
    ["new love, emotional opening, compassion","blocked feelings, emptiness","A hand from a cloud holds an overflowing chalice while a dove drops a wafer into it."],
    ["partnership, mutual attraction, connection","imbalance, a rift","Two people exchange cups beneath a winged lion's head."],
    ["friendship, celebration, community","overindulgence, gossip","Three women dance in a circle, raising their cups."],
    ["apathy, contemplation, missed offers","renewed interest, saying yes again","A man under a tree ignores a cup offered from a cloud."],
    ["loss, grief, regret","acceptance, moving on","A cloaked figure mourns three spilled cups, not noticing the two still standing behind."],
    ["nostalgia, childhood, simple kindness","stuck in the past","Children share cups filled with flowers in a village square."],
    ["choices, illusions, daydreaming","clarity, focus","A figure faces seven cups in the clouds, each holding a different fantasy."],
    ["walking away, seeking deeper meaning","fear of leaving, aimless drifting","A figure walks away from stacked cups toward mountains under the moon."],
    ["contentment, wishes fulfilled (the 'wish card')","smugness, dissatisfaction","A satisfied man sits arms crossed in front of nine cups lined up on a shelf."],
    ["harmony, family happiness, emotional fulfillment","disconnection at home","A family celebrates beneath a rainbow of ten cups."],
    ["creative beginnings, intuitive messages, sweetness","emotional immaturity","A page looks at a fish popping its head out of his cup."],
    ["romance, charm, following your heart","moodiness, unrealistic expectations","A knight on a calm white horse carries a cup like an offering."],
    ["compassion, emotional security, intuition","codependence, emotional overwhelm","A queen at the sea's edge gazes at an ornate, closed cup."],
    ["emotional balance, diplomacy, calm","manipulation, moodiness","A king sits steady on a throne floating on a rough sea."]
  ],
  Swords: [
    ["clarity, breakthrough, truth","confusion, misinformation","A hand from a cloud holds an upright sword topped with a crown."],
    ["stalemate, a hard decision, avoidance","indecision, information overload","A blindfolded woman sits with two swords crossed over her chest."],
    ["heartbreak, grief, painful truth","healing, recovery","A red heart pierced by three swords in a rainstorm."],
    ["rest, recovery, contemplation","restlessness, burnout","A knight's effigy lies on a tomb with hands folded in prayer."],
    ["conflict, winning at a cost","reconciliation, making amends","A smug figure collects swords while two others walk away defeated."],
    ["transition, moving on, calmer waters ahead","unfinished business, resistance","A ferryman rows a woman and child across the water."],
    ["deception, strategy, getting away with something","coming clean, conscience","A man tiptoes away from a camp carrying five swords, glancing back."],
    ["feeling trapped, self-limiting beliefs","release, a new perspective","A bound, blindfolded woman stands among swords. The bindings are loose, and the way out is open."],
    ["anxiety, worry, sleepless nights","hope, reaching out for help","A person sits up in bed with their head in their hands, nine swords on the wall."],
    ["a painful ending, rock bottom","recovery, survival, the worst is over","A figure lies face down with ten swords in their back, but dawn is breaking on the horizon."],
    ["curiosity, new ideas, vigilance","gossip, all talk","A youth holds a sword aloft on windy high ground."],
    ["ambition, fast action, drive","recklessness, rushing in","A knight charges into the wind on a galloping horse."],
    ["clear boundaries, honesty, independence","coldness, bitterness","A queen raises a sword in one hand and extends the other, as if inviting the truth."],
    ["intellect, authority, truth","misuse of power, manipulation","A king faces straight forward holding an upright sword."]
  ],
  Pentacles: [
    ["a new financial opportunity, prosperity","a missed chance, poor planning","A hand from a cloud holds a pentacle over a blooming garden path."],
    ["balance, juggling priorities, adaptability","overwhelm, overcommitting","A juggler keeps two pentacles moving in an infinity loop while ships ride big waves."],
    ["teamwork, craftsmanship, learning","disharmony, sloppy work","A stonemason works in a cathedral while two planners review the design."],
    ["saving, security, control","greed, scarcity mindset","A man clutches a coin, with coins under both feet and one on his head."],
    ["hardship, insecurity, feeling left out","recovery, help arriving","Two struggling figures walk through snow past a glowing church window."],
    ["generosity, giving and receiving","strings attached, debt","A merchant holding scales gives coins to two people kneeling."],
    ["patience, long-term investment, assessment","impatience, poor return","A farmer leans on his hoe, looking at a bush growing pentacles."],
    ["diligence, skill, mastery through practice","perfectionism, cutting corners","A craftsman carves pentacles at his workbench, one after another."],
    ["independence, luxury, self-sufficiency","overwork, overspending","An elegant woman in a vineyard with a hooded falcon on her glove."],
    ["legacy, family, long-term security","family money troubles","An old man with two dogs, and a family under an archway of ten pentacles."],
    ["ambition, studying, manifestation","procrastination, lack of progress","A youth in a green field gazes at the pentacle in his hands."],
    ["hard work, routine, reliability","boredom, feeling stuck","A knight sits on a heavy, stationary horse surveying a plowed field."],
    ["nurturing, practical, homey abundance","work-home imbalance","A queen in a lush garden cradles a pentacle, with a little rabbit at her feet. (A bunny card! 🐇)"],
    ["wealth, business sense, security","greed, materialism","A king on a throne covered in grapevines and bulls' heads."]
  ]
};
const COURT = ["Page", "Knight", "Queen", "King"];
const NUMWORD = ["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];
const FILEPFX = {Wands: "Wands", Cups: "Cups", Swords: "Swords", Pentacles: "Pents"};
const TAROT = MAJORS.map(m => ({name: m[0], file: m[1], up: m[2], rev: m[3], look: m[4], arcana: "Major Arcana"}));
for (const suit of Object.keys(MINOR_DATA)) {
  MINOR_DATA[suit].forEach((c, i) => {
    const n = i + 1;
    const name = (n <= 10 ? NUMWORD[i] : COURT[n - 11]) + " of " + suit;
    TAROT.push({name, file: FILEPFX[suit] + String(n).padStart(2, "0") + ".jpg", up: c[0], rev: c[1], look: c[2],
      arcana: "Minor Arcana", suit, n});
  });
}
// Interleave so the daily draw mixes majors and minors instead of walking the deck in order
const TAROT_ORDER = (() => { const o = [], N = TAROT.length; for (let i = 0; i < N; i++) o.push((i * 29) % N); return o; })();

const TAROT_TIPS = [
  "Learn the four suits by their elements first: Wands = Fire, Cups = Water, Swords = Air, Pentacles = Earth. Once you know a card's suit and number, you can guess most of its meaning.",
  "Numbers repeat across all four suits. Every Five is a struggle, every Ten is a completion. Learn ten number meanings and you've learned the backbone of 40 cards.",
  "The 22 Major Arcana tell 'The Fool's Journey': the Fool (0) meets each Major in order, learning a life lesson from each, until reaching the World (21).",
  "Majors point to big life themes; Minors point to everyday situations. A reading full of Majors means something significant is going on.",
  "Court cards can be a person in your life, a side of your own personality, or a way of approaching the situation.",
  "Before you read the guidebook meaning, look at the picture for 30 seconds. What's the figure doing? How do they feel? Your first impression is part of learning to read.",
  "Reversed cards usually mean the energy is blocked, delayed, turned inward, or overdone. Lots of readers skip reversals entirely while learning, and that's totally fine.",
  "Keep a tarot journal: write today's card, your first impression and what actually happened. Patterns show up fast.",
  "Try a simple three-card spread: Past, Present, Future. Or Situation, Challenge, Advice. Three cards is the sweet spot for practice.",
  "Watch for water on a card: it almost always signals emotion or intuition, even outside the Cups suit.",
  "Mountains in the background often mean challenges or goals in the distance. Cliffs mean risk.",
  "Color tips for the Rider–Waite–Smith deck: yellow skies suggest optimism and clarity, grey skies suggest uncertainty, red signals passion and action.",
  "Notice which way figures face. Looking left often reads as looking to the past; looking right, toward the future.",
  "Pair cards to remember them: the Tower (sudden upheaval) is followed by the Star (hope and healing). Disaster, then renewal.",
  "The Rider–Waite–Smith deck was illustrated by Pamela Colman Smith and published in 1909. She was the first to give every minor card a full scene instead of just a pattern of symbols.",
  "Death almost never means death. It's about one chapter closing so another can open. Same with the Tower: it's change, not doom.",
  "Shuffle however feels good: riffle, overhand, or spread the cards face down on a table and swirl them.",
  "A common daily practice: pull one card in the morning, then check back in the evening. Where did it show up in your day?",
  "Count the suits in a spread. Mostly Cups? The question is emotional. Mostly Pentacles? It's practical or financial.",
  "Aces are gifts or openings: an Ace of Cups is a new emotional start, an Ace of Pentacles a new money or work opportunity.",
  "Pages often bring messages or news. A Page appearing can mean news is coming in that suit's area of life.",
  "Knights show how things are moving: Wands charge, Cups drift, Swords rush, Pentacles plod steadily.",
  "When a card confuses you, ask: what would this person on the card say to me right now?",
  "Learn tarot in small batches. One suit per week is a great pace, and the daily card here will reinforce it.",
  "The Major Arcana are numbered 0 to 21. Try to memorize them in order in groups of seven: 1–7, 8–14, 15–21.",
  "Strength and Justice swapped numbers in the Rider–Waite–Smith deck (8 and 11). Older Marseille decks put Justice at 8.",
  "Animals on cards carry meaning: lions are courage, dogs loyalty, the Queen of Wands' black cat stands for intuition and independence.",
  "Ask open questions ('What should I know about...?') rather than yes-or-no questions. Tarot works best as a reflection tool.",
  "There's no such thing as a 'bad' card. The Three of Swords hurts, but it also tells you the truth so you can heal.",
  "Practice by pulling a card for a character in a show you're watching. It's a low-stakes way to practice reading."
];
