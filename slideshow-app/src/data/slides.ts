/**
 * Slide content for the worship reflection deck.
 *
 * To edit the deck, change the objects below. Each `verses` label must have a
 * matching entry in `verseVisuals`, and every `visual` value must be a key that
 * exists in the visual registry (src/components/visuals/index.tsx).
 */

export type AccentColor = "gold" | "blue" | "lavender";

export type VisualKey =
  | "quietRoom"
  | "vineBranches"
  | "kneelingLight"
  | "atomUniverse"
  | "childThrone"
  | "royalRobe"
  | "soldierArmor"
  | "washingClothes"
  | "quietPreparation"
  | "phoneFading"
  | "worshipFlame"
  | "notesToLight"
  | "fourPillars"
  | "widowCoins"
  | "lambToHeart"
  | "offeringScale"
  | "seedSeasons"
  | "wakingLight"
  | "warmNest"
  | "fightingSleep"
  | "protectiveBeam"
  | "eyesUpDown"
  | "praiseWaves"
  | "seatsFilling"
  | "shadowsPushed"
  | "livingSacrifice"
  | "shepherdSeeking"
  | "calendarAvailable"
  | "heartForgiven"
  | "peterByWater"
  | "loveFlame"
  | "shepherdFeeding"
  | "glowingBooks"
  | "seekSaveSeal"
  | "wheatChaffWind"
  | "mirrorCorrection"
  | "handGuiding"
  | "amenRising"
  | "relationshipLine"
  | "worthyCrown";

export interface VerseVisual {
  visual: VisualKey;
  caption: string;
}

export interface Slide {
  id: string;
  kind: "cover" | "content" | "closing";
  title: string;
  /** Short intro lines for cover/closing; teaching bullets for content slides. */
  points: string[];
  verses: string[];
  defaultVisual: VisualKey;
  defaultCaption: string;
  heroPrompt?: string;
  verseVisuals: Record<string, VerseVisual>;
  reflection: string;
  accentColor: AccentColor;
}

export const slides: Slide[] = [
  {
    id: "cover",
    kind: "cover",
    title: "Worship",
    points: [
      "A vertical reflection on preparation, praise, prayer, and participation.",
      "Scroll from section to section and tap scripture chips to read together.",
      "Let every part of worship point back to God.",
    ],
    verses: [],
    defaultVisual: "quietRoom",
    defaultCaption: "A quiet room slowly filling with light. Come and reflect.",
    heroPrompt: "Pure white editorial Bible reflection scene, quiet room filled with warm light, symbolic doorway, no symbol imagery.",
    verseVisuals: {},
    reflection: "Before we begin, how is my heart before God?",
    accentColor: "gold",
  },
  {
    id: "1",
    kind: "content",
    title: "The Foundation of Faith",
    points: [
      "The most important thing in our life of faith is God.",
      "The most important thing is our relationship with God.",
      "Example: God is the vine, and we are connected to Him.",
      "Who are we? Sinners.",
      "We should come to God begging for forgiveness.",
      "In the past, we had no chairs — because we should come earnestly.",
      "Luke 18: \u201cThat is not even a prayer. He is just telling God what he did.\u201d",
      "If a speck of dust is a planet, what are we? Imagine an atom crying out to God.",
      "Fundamental truth: Number 1 is God.",
    ],
    verses: ["Luke 18:9\u201310", "Luke 18:11\u201314", "John 15:5"],
    defaultVisual: "vineBranches",
    defaultCaption: "Christ is the vine; we are branches drawing life from Him.",
    heroPrompt: "Human-like Bible teaching scene about humility, prayer, and vine imagery, soft white editorial lighting, no symbol imagery.",
    verseVisuals: {
      "Luke 18:9\u201310": {
        visual: "kneelingLight",
        caption: "Two men went up to the temple to pray.",
      },
      "Luke 18:11\u201314": {
        visual: "atomUniverse",
        caption: "The tax collector would not lift his eyes, but begged for mercy.",
      },
      "John 15:5": {
        visual: "vineBranches",
        caption: "Apart from the vine, the branch can do nothing.",
      },
    },
    reflection: "How small am I before God, and how earnestly do I come to Him?",
    accentColor: "blue",
  },
  {
    id: "2",
    kind: "content",
    title: "Fundamental: The Number 1 Is God",
    points: [
      "God is our Parent, but God is also King and Judge.",
      "There is one thing we must never forget, or our faith will fail.",
      "Matthew 22: love God with all your heart and mind.",
      "Because we are royal family, we must carry ourselves a certain way.",
      "1 Peter 2:9: a chosen people, a royal priesthood, a holy nation.",
      "We are holy — meaning set apart.",
      "Praises means worship.",
      "The Bible calls us soldiers.",
      "2 Timothy 2:3: we are soldiers of Christ.",
      "There is a misunderstanding: \u201cCome to God as you are.\u201d",
    ],
    verses: ["Matthew 22:37\u201338", "1 Peter 2:9", "2 Timothy 2:3"],
    defaultVisual: "royalRobe",
    defaultCaption: "Set apart as a royal priesthood — remember who you are.",
    heroPrompt: "Realistic royal priesthood Bible scene with reverent people in white robes and warm light, no symbol imagery.",
    verseVisuals: {
      "Matthew 22:37\u201338": {
        visual: "childThrone",
        caption: "Love God with all your heart, soul, and mind.",
      },
      "1 Peter 2:9": {
        visual: "royalRobe",
        caption: "A chosen people, a royal priesthood, a holy nation.",
      },
      "2 Timothy 2:3": {
        visual: "soldierArmor",
        caption: "Endure hardship like a good soldier of Christ.",
      },
    },
    reflection: "Do I remember who I am when I come before God?",
    accentColor: "gold",
  },
  {
    id: "3",
    kind: "content",
    title: "Mannerism and Preparation",
    points: [
      "The way you carry yourself shows your mannerism toward God.",
      "Exodus 19:14: consecrate means make them holy.",
      "To make them holy, they washed their clothes.",
      "The only thing they could do was bathe and wash their clothes.",
      "They had a sense of reverence before God.",
      "You can know who people are by what they wear.",
      "The way we come before God matters.",
      "Realization: preparation is important.",
      "Mother prepares for us; before God we should have holy pride.",
      "Do NOT use your phone during service.",
    ],
    verses: ["Exodus 19:14"],
    defaultVisual: "phoneFading",
    defaultCaption: "No phones during service.",
    heroPrompt: "Reverent preparation before worship, washed garments and focused heart, pure white futuristic Bible presentation style, no symbol imagery.",
    verseVisuals: {
      "Exodus 19:14": {
        visual: "washingClothes",
        caption: "They washed their clothes to stand before God in reverence.",
      },
    },
    reflection: "Does my preparation show reverence before God?",
    accentColor: "lavender",
  },
  {
    id: "4",
    kind: "content",
    title: "Worship",
    points: [
      "Have the same fire before God that we show our physical parents.",
      "If they worship well, everything goes well.",
      "David prepared music before going to war.",
      "Hezekiah also prepared worship before war.",
      "By the way we worship, people can see this is the truth.",
      "Worship is what we can all do well.",
      "Key elements: Preparation, Praise, Prayer, and Participation.",
    ],
    verses: ["2 Chronicles 20:21\u201322", "Psalm 27:6"],
    defaultVisual: "fourPillars",
    defaultCaption: "Four pillars: Preparation, Praise, Prayer, Participation.",
    heroPrompt: "Joyful worship gathering with singers and prayerful people before battle, soft white scene, no symbol imagery.",
    verseVisuals: {
      "2 Chronicles 20:21\u201322": {
        visual: "notesToLight",
        caption: "The singers went before the army, giving thanks to God.",
      },
      "Psalm 27:6": {
        visual: "worshipFlame",
        caption: "In His tent, I will offer sacrifices of joy and sing praises.",
      },
    },
    reflection: "Is there fire in my worship, or am I only present physically?",
    accentColor: "gold",
  },
  {
    id: "5",
    kind: "content",
    title: "Rewards and Situations",
    points: [
      "Worship is at the center.",
      "Mark 12:41\u201344 — the widow's offering.",
      "God blesses according to the situation we are in.",
      "God considers our situation.",
      "God rewards according to what we have done.",
      "You can worship God according to your faith — that is the point.",
      "It is not the service time that matters; it is the habit.",
      "Old Testament worship required a lamb with no defect, one year old.",
      "In the New Testament, it is by faith.",
      "We must see what we offer God.",
    ],
    verses: ["Mark 12:41\u201344", "Romans 12:1"],
    defaultVisual: "offeringScale",
    defaultCaption: "God weighs the heart, not the amount.",
    heroPrompt: "Widow offering two small coins in a temple treasury scene, human-like and reverent, no symbol imagery.",
    verseVisuals: {
      "Mark 12:41\u201344": {
        visual: "widowCoins",
        caption: "The widow's two coins — she gave all she had.",
      },
      "Romans 12:1": {
        visual: "lambToHeart",
        caption: "The spotless lamb becomes a willing heart — worship by faith.",
      },
    },
    reflection: "What am I really offering God?",
    accentColor: "lavender",
  },
  {
    id: "6",
    kind: "content",
    title: "Conditions for Growth",
    points: [
      "Prayer is the soil.",
      "\u201cYou get sleepy in afternoon service because you don't love God enough.\u201d",
      "God's words are true.",
      "By making a warm nest, they received the words well.",
      "\u201cNo matter how great the seed, it cannot grow in winter. It needs good conditions.\u201d",
      "Matthew 26: the Father called sleeping a temptation.",
      "If you are sleeping, the words cannot come in.",
      "If the words cannot come in, how can you obey?",
    ],
    verses: ["Matthew 26:40\u201341"],
    defaultVisual: "seedSeasons",
    defaultCaption: "No seed grows in winter — make warm soil for the Word.",
    heroPrompt: "Garden prayer scene about watchfulness and growth, human-like disciples under soft moonlight, no symbol imagery.",
    verseVisuals: {
      "Matthew 26:40\u201341": {
        visual: "wakingLight",
        caption: "Watch and pray — do not sleep in the hour of need.",
      },
    },
    reflection: "Am I creating the conditions for God's word to grow in me?",
    accentColor: "blue",
  },
  {
    id: "7",
    kind: "content",
    title: "Spiritual Battles in Service",
    points: [
      "When you are most sleepy, that may be the message your flesh needs.",
      "Pray at that time, because that is what your flesh needs.",
      "Matthew 26: sleeping during service is spiritual.",
      "Evil spirits asked, \u201cLet me replace them; I would worship better.\u201d",
      "God said to the evil spirit, \u201cNo!\u201d",
      "We must believe we are not worshipping men.",
      "The one who looks up will look up from hell.",
      "The one who looks down will look down from heaven.",
    ],
    verses: ["Matthew 26:40\u201343"],
    defaultVisual: "protectiveBeam",
    defaultCaption: "A beam of light guards the worshipper.",
    heroPrompt: "Garden at night with disciples fighting sleep while light protects worshippers, realistic Bible mood, no symbol imagery.",
    verseVisuals: {
      "Matthew 26:40\u201343": {
        visual: "fightingSleep",
        caption: "When sleep is heaviest, the spirit must fight to stay awake.",
      },
    },
    reflection: "When my body is weak, will my spirit still fight to worship God?",
    accentColor: "lavender",
  },
  {
    id: "8",
    kind: "content",
    title: "Sing New Songs",
    points: [
      "To climb up or down, you first have to step down — this connects to praise.",
      "A Zion's strength can be measured by the way they praise God.",
      "Do not be concerned about the ears of humans.",
      "Members in China said: \u201cI never heard us sing so loudly.\u201d",
      "David was famous for his psalms.",
      "When family faith increases, they sing.",
      "When they do not sing, faith decreases.",
      "Praising God is the way to beat Satan.",
      "Every seat will be filled if we worship well.",
    ],
    verses: ["Psalm 150:6", "Acts 16:25\u201326"],
    defaultVisual: "praiseWaves",
    defaultCaption: "Praise rises like golden light.",
    heroPrompt: "People praising with breath and song, prison doors opening through worship, cinematic white and teal lighting, no symbol imagery.",
    verseVisuals: {
      "Psalm 150:6": {
        visual: "seatsFilling",
        caption: "Let everything that has breath praise God.",
      },
      "Acts 16:25\u201326": {
        visual: "shadowsPushed",
        caption: "Paul and Silas sang in prison; doors opened and chains loosened.",
      },
    },
    reflection: "Do I praise God with my whole heart, or fear human ears?",
    accentColor: "gold",
  },
  {
    id: "9",
    kind: "content",
    title: "Leadership and Availability",
    points: [
      "Romans 12:1: in the Old Testament they brought a dead lamb.",
      "In the New Testament, the lamb has to be willing.",
      "If someone is bothered, wait until their faith grows.",
      "Who is a leader? A leader is a shepherd.",
      "Without sheep, there is no shepherd.",
      "A shepherd's mission is Seek, Save, and Seal.",
      "Luke 19:10: \u201cI came to seek and save the lost.\u201d",
      "The best ability is availability.",
      "Even though we love, we might not be available.",
      "Use your availability to gain blessings.",
    ],
    verses: ["Romans 12:1", "Luke 19:10"],
    defaultVisual: "calendarAvailable",
    defaultCaption: "The best ability is availability — open your time to God.",
    heroPrompt: "Shepherd seeking a lost lamb along a soft hill path, human-like Bible scene, no symbol imagery.",
    verseVisuals: {
      "Romans 12:1": {
        visual: "livingSacrifice",
        caption: "Offer yourself as a living sacrifice — willing, not forced.",
      },
      "Luke 19:10": {
        visual: "shepherdSeeking",
        caption: "The Son of Man came to seek and to save the lost.",
      },
    },
    reflection: "Am I available when God wants to use me?",
    accentColor: "blue",
  },
  {
    id: "10",
    kind: "content",
    title: "Love and Realization",
    points: [
      "If knowledge remains but love leaves, you become arrogant.",
      "Luke 7:47: the one forgiven much loves much.",
      "The more you realize, the more you have God.",
      "You cannot love the members if you do not love God.",
      "Love is the only thing that can keep you in Zion.",
      "When you first come to Zion, you worship well.",
      "When your faith cools down, you worship poorly.",
      "John 21: the Father asked not how they obeyed, but whether they loved.",
    ],
    verses: ["Luke 7:47", "John 21:15\u201316"],
    defaultVisual: "loveFlame",
    defaultCaption: "Love keeps the flame alive in Zion.",
    heroPrompt: "Peter near water hearing a loving call, realistic human figures and gentle sea light, no symbol imagery.",
    verseVisuals: {
      "Luke 7:47": {
        visual: "heartForgiven",
        caption: "She loved much because she was forgiven much.",
      },
      "John 21:15\u201316": {
        visual: "peterByWater",
        caption: "Peter by the water — love calls him forward.",
      },
    },
    reflection: "Has my knowledge grown without my love growing?",
    accentColor: "gold",
  },
  {
    id: "four-practices",
    kind: "content",
    title: "Preparation, Praise, Pray, Participation",
    points: [
      "Preparation: come before God intentionally, not casually.",
      "Praise: sing without worrying about the ears of people.",
      "Pray: fight the flesh when the message is what your spirit needs.",
      "Participation: receive the sermon actively and answer with faith.",
      "These are not just service habits; they show our relationship with God.",
      "When worship becomes sincere, Zion becomes stronger.",
    ],
    verses: ["Psalm 150:6", "Matthew 26:40–41", "Romans 12:1"],
    defaultVisual: "fourPillars",
    defaultCaption: "Four living practices hold the worship life together.",
    heroPrompt: "Four worship practices shown as preparation, praise, prayer, and participation in one clean Bible teaching scene, no symbol imagery.",
    verseVisuals: {
      "Psalm 150:6": {
        visual: "praiseWaves",
        caption: "Let everything that has breath praise God.",
      },
      "Matthew 26:40–41": {
        visual: "wakingLight",
        caption: "Watch and pray when the flesh grows weak.",
      },
      "Romans 12:1": {
        visual: "livingSacrifice",
        caption: "Offer your body as a living sacrifice.",
      },
    },
    reflection: "Which part of worship do I need to strengthen first?",
    accentColor: "lavender",
  },
  {
    id: "11",
    kind: "content",
    title: "Feeding and Discipline",
    points: [
      "Feed my lambs means feed the babies in faith.",
      "Take care of my sheep means care for the mature.",
      "Feed my sheep means keep feeding the mature.",
      "Feed the lambs through: 50 subjects, Truth book, Sermon book, and videos.",
      "Availability connects to Luke 19:10.",
      "God's children follow if they can be fed.",
      "If many do not follow, maybe we are not armed well.",
      "Take care of the sheep with purpose.",
      "Matthew 28:19: make disciples.",
      "Discipline is necessary.",
    ],
    verses: ["John 21:15\u201317", "Luke 19:10", "Matthew 28:19"],
    defaultVisual: "shepherdFeeding",
    defaultCaption: "Feed my lambs; tend my sheep.",
    heroPrompt: "Shepherd feeding lambs and guiding mature sheep, human-like Bible teaching scene, no symbol imagery.",
    verseVisuals: {
      "John 21:15\u201317": {
        visual: "shepherdFeeding",
        caption: "Feed the young, care for the mature, keep on feeding.",
      },
      "Luke 19:10": {
        visual: "seekSaveSeal",
        caption: "Seek, save, and seal — the shepherd's mission.",
      },
      "Matthew 28:19": {
        visual: "glowingBooks",
        caption: "Go and make disciples of all nations.",
      },
    },
    reflection: "Am I spiritually armed enough to feed God's children?",
    accentColor: "blue",
  },
  {
    id: "12",
    kind: "content",
    title: "Wheat and Chaff",
    points: [
      "You can distinguish wheat from chaff by discipline.",
      "Matthew 3:12: wheat is gathered, but chaff is burned.",
      "We have all been gathered from the world to Zion.",
      "All are disciplined in Zion.",
      "If we are wheat, we will stay. If we are chaff, we will not.",
      "Do not rebuke if you have not fulfilled it yourself.",
      "Gandhi said, \u201cCome back in two weeks\u201d — he first had to stop eating sugar.",
      "Ask: is this for them, or am I just annoyed?",
      "If it hurts God's glory, faith, or truth, discipline may be needed.",
    ],
    verses: ["Matthew 3:12", "Hebrews 12:6"],
    defaultVisual: "handGuiding",
    defaultCaption: "A gentle hand guides the wheat toward the light.",
    heroPrompt: "Wheat and chaff separated by wind with a loving guide nearby, soft realistic Bible scene, no symbol imagery.",
    verseVisuals: {
      "Matthew 3:12": {
        visual: "wheatChaffWind",
        caption: "Wheat gathered to the barn; chaff carried away by the wind.",
      },
      "Hebrews 12:6": {
        visual: "mirrorCorrection",
        caption: "Before correcting others, look honestly in the mirror.",
      },
    },
    reflection: "Before I correct others, have I corrected myself?",
    accentColor: "lavender",
  },
  {
    id: "13",
    kind: "content",
    title: "The Meaning of Worship",
    points: [
      "You have to say something.",
      "Hebrews 12:6: God disciplines His children.",
      "The worst thing you can hear is, \u201cDo whatever you want.\u201d",
      "Worship = Wor (Worthy) + Ship (Relationship).",
      "Worship means giving honor to the One who is worthy.",
      "When you agree or understand, you should say Amen.",
      "2 Corinthians 1:20: Amen gives glory to God.",
    ],
    verses: ["Hebrews 12:6", "2 Corinthians 1:20"],
    defaultVisual: "worthyCrown",
    defaultCaption: "Worship = Worthy + Relationship.",
    heroPrompt: "People responding Amen with reverence and glory in a pure white Bible teaching scene, no symbol imagery.",
    verseVisuals: {
      "Hebrews 12:6": {
        visual: "handGuiding",
        caption: "The Lord disciplines the ones He loves.",
      },
      "2 Corinthians 1:20": {
        visual: "amenRising",
        caption: "Through Him we say \u201cAmen\u201d to the glory of God.",
      },
    },
    reflection: "When I say Amen, do I mean it with faith?",
    accentColor: "gold",
  },
  {
    id: "amen",
    kind: "closing",
    title: "Amen",
    points: [
      "Worship is giving honor to the One who is Worthy.",
      "When you agree, say Amen — and mean it.",
      "To God be the glory.",
    ],
    verses: [],
    defaultVisual: "amenRising",
    defaultCaption: "Amen — to the glory of God.",
    heroPrompt: "Closing Amen scene with worshippers giving glory in clean white light, no symbol imagery.",
    verseVisuals: {},
    reflection: "When I say Amen, do I mean it with faith?",
    accentColor: "gold",
  },
];
