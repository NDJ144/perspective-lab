/**
 * Full scripture text for each verse chip, shown in the verse popup window.
 *
 * Source: World English Bible (WEB) — Public Domain. The text is fetched once
 * and bundled here so the deck works offline during a service. Keys match the
 * chip labels in slides.ts exactly (including the en-dash in ranges).
 */

export interface VerseLine {
  num: number;
  text: string;
}

export interface VersePassage {
  reference: string;
  translation: string;
  lines: VerseLine[];
}

export const VERSE_TRANSLATION = "World English Bible";

export const verses: Record<string, VersePassage> = {
  "Luke 18:9–10": {
    reference: "Luke 18:9–10",
    translation: "World English Bible",
    lines: [
      { num: 9, text: "He spoke also this parable to certain people who were convinced of their own righteousness, and who despised all others." },
      { num: 10, text: "“Two men went up into the temple to pray; one was a Pharisee, and the other was a tax collector." },
    ],
  },
  "Luke 18:11–14": {
    reference: "Luke 18:11–14",
    translation: "World English Bible",
    lines: [
      { num: 11, text: "The Pharisee stood and prayed to himself like this: ‘God, I thank you, that I am not like the rest of men, extortionists, unrighteous, adulterers, or even like this tax collector." },
      { num: 12, text: "I fast twice a week. I give tithes of all that I get.’" },
      { num: 13, text: "But the tax collector, standing far away, wouldn’t even lift up his eyes to heaven, but beat his breast, saying, ‘God, be merciful to me, a sinner!’" },
      { num: 14, text: "I tell you, this man went down to his house justified rather than the other; for everyone who exalts himself will be humbled, but he who humbles himself will be exalted.”" },
    ],
  },
  "John 15:5": {
    reference: "John 15:5",
    translation: "World English Bible",
    lines: [
      { num: 5, text: "I am the vine. You are the branches. He who remains in me, and I in him, the same bears much fruit, for apart from me you can do nothing." },
    ],
  },
  "Matthew 22:37–38": {
    reference: "Matthew 22:37–38",
    translation: "World English Bible",
    lines: [
      { num: 37, text: "Jesus said to him, “‘You shall love the Lord your God with all your heart, with all your soul, and with all your mind.’" },
      { num: 38, text: "This is the first and great commandment." },
    ],
  },
  "1 Peter 2:9": {
    reference: "1 Peter 2:9",
    translation: "World English Bible",
    lines: [
      { num: 9, text: "But you are a chosen race, a royal priesthood, a holy nation, a people for God’s own possession, that you may proclaim the excellence of him who called you out of darkness into his marvelous light:" },
    ],
  },
  "2 Timothy 2:3": {
    reference: "2 Timothy 2:3",
    translation: "World English Bible",
    lines: [
      { num: 3, text: "You therefore must endure hardship, as a good soldier of Christ Jesus." },
    ],
  },
  "Exodus 19:14": {
    reference: "Exodus 19:14",
    translation: "World English Bible",
    lines: [
      { num: 14, text: "Moses went down from the mountain to the people, and sanctified the people; and they washed their clothes." },
    ],
  },
  "2 Chronicles 20:21–22": {
    reference: "2 Chronicles 20:21–22",
    translation: "World English Bible",
    lines: [
      { num: 21, text: "When he had taken counsel with the people, he appointed those who were to sing to Yahweh, and give praise in holy array, as they go out before the army, and say, “Give thanks to Yahweh; for his loving kindness endures forever.”" },
      { num: 22, text: "When they began to sing and to praise, Yahweh set ambushers against the children of Ammon, Moab, and Mount Seir, who had come against Judah; and they were struck." },
    ],
  },
  "Psalm 27:6": {
    reference: "Psalm 27:6",
    translation: "World English Bible",
    lines: [
      { num: 6, text: "Now my head will be lifted up above my enemies around me; I will offer sacrifices of joy in his tent. I will sing, yes, I will sing praises to Yahweh." },
    ],
  },
  "Mark 12:41–44": {
    reference: "Mark 12:41–44",
    translation: "World English Bible",
    lines: [
      { num: 41, text: "Jesus sat down opposite the treasury, and saw how the multitude cast money into the treasury. Many who were rich cast in much." },
      { num: 42, text: "A poor widow came, and she cast in two small brass coins, which equal a quadrans coin." },
      { num: 43, text: "He called his disciples to himself, and said to them, “Most certainly I tell you, this poor widow gave more than all those who are giving into the treasury," },
      { num: 44, text: "for they all gave out of their abundance, but she, out of her poverty, gave all that she had to live on.”" },
    ],
  },
  "Romans 12:1": {
    reference: "Romans 12:1",
    translation: "World English Bible",
    lines: [
      { num: 1, text: "Therefore I urge you, brothers, by the mercies of God, to present your bodies a living sacrifice, holy, acceptable to God, which is your spiritual service." },
    ],
  },
  "Matthew 26:40–41": {
    reference: "Matthew 26:40–41",
    translation: "World English Bible",
    lines: [
      { num: 40, text: "He came to the disciples, and found them sleeping, and said to Peter, “What, couldn’t you watch with me for one hour?" },
      { num: 41, text: "Watch and pray, that you don’t enter into temptation. The spirit indeed is willing, but the flesh is weak.”" },
    ],
  },
  "Matthew 26:40–43": {
    reference: "Matthew 26:40–43",
    translation: "World English Bible",
    lines: [
      { num: 40, text: "He came to the disciples, and found them sleeping, and said to Peter, “What, couldn’t you watch with me for one hour?" },
      { num: 41, text: "Watch and pray, that you don’t enter into temptation. The spirit indeed is willing, but the flesh is weak.”" },
      { num: 42, text: "Again, a second time he went away, and prayed, saying, “My Father, if this cup can’t pass away from me unless I drink it, your desire be done.”" },
      { num: 43, text: "He came again and found them sleeping, for their eyes were heavy." },
    ],
  },
  "Psalm 150:6": {
    reference: "Psalm 150:6",
    translation: "World English Bible",
    lines: [
      { num: 6, text: "Let everything that has breath praise Yah! Praise Yah!" },
    ],
  },
  "Acts 16:25–26": {
    reference: "Acts 16:25–26",
    translation: "World English Bible",
    lines: [
      { num: 25, text: "But about midnight Paul and Silas were praying and singing hymns to God, and the prisoners were listening to them." },
      { num: 26, text: "Suddenly there was a great earthquake, so that the foundations of the prison were shaken; and immediately all the doors were opened, and everyone’s bonds were loosened." },
    ],
  },
  "Luke 19:10": {
    reference: "Luke 19:10",
    translation: "World English Bible",
    lines: [
      { num: 10, text: "For the Son of Man came to seek and to save that which was lost.”" },
    ],
  },
  "Luke 7:47": {
    reference: "Luke 7:47",
    translation: "World English Bible",
    lines: [
      { num: 47, text: "Therefore I tell you, her sins, which are many, are forgiven, for she loved much. But to whom little is forgiven, the same loves little.”" },
    ],
  },
  "John 21:15–16": {
    reference: "John 21:15–16",
    translation: "World English Bible",
    lines: [
      { num: 15, text: "So when they had eaten their breakfast, Jesus said to Simon Peter, “Simon, son of Jonah, do you love me more than these?” He said to him, “Yes, Lord; you know that I have affection for you.” He said to him, “Feed my lambs.”" },
      { num: 16, text: "He said to him again a second time, “Simon, son of Jonah, do you love me?” He said to him, “Yes, Lord; you know that I have affection for you.” He said to him, “Tend my sheep.”" },
    ],
  },
  "John 21:15–17": {
    reference: "John 21:15–17",
    translation: "World English Bible",
    lines: [
      { num: 15, text: "So when they had eaten their breakfast, Jesus said to Simon Peter, “Simon, son of Jonah, do you love me more than these?” He said to him, “Yes, Lord; you know that I have affection for you.” He said to him, “Feed my lambs.”" },
      { num: 16, text: "He said to him again a second time, “Simon, son of Jonah, do you love me?” He said to him, “Yes, Lord; you know that I have affection for you.” He said to him, “Tend my sheep.”" },
      { num: 17, text: "He said to him the third time, “Simon, son of Jonah, do you have affection for me?” Peter was grieved because he asked him the third time, “Do you have affection for me?” He said to him, “Lord, you know everything. You know that I have affection for you.” Jesus said to him, “Feed my sheep." },
    ],
  },
  "Matthew 28:19": {
    reference: "Matthew 28:19",
    translation: "World English Bible",
    lines: [
      { num: 19, text: "Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit," },
    ],
  },
  "Matthew 3:12": {
    reference: "Matthew 3:12",
    translation: "World English Bible",
    lines: [
      { num: 12, text: "His winnowing fork is in his hand, and he will thoroughly cleanse his threshing floor. He will gather his wheat into the barn, but the chaff he will burn up with unquenchable fire.”" },
    ],
  },
  "Hebrews 12:6": {
    reference: "Hebrews 12:6",
    translation: "World English Bible",
    lines: [
      { num: 6, text: "For whom the Lord loves, he chastens, and scourges every son whom he receives.”" },
    ],
  },
  "2 Corinthians 1:20": {
    reference: "2 Corinthians 1:20",
    translation: "World English Bible",
    lines: [
      { num: 20, text: "For however many are the promises of God, in him is the “Yes.” Therefore also through him is the “Amen”, to the glory of God through us." },
    ],
  },
};

/** Look up a passage by its chip label. */
export function getPassage(reference: string): VersePassage | undefined {
  return verses[reference];
}
