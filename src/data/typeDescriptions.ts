export type Accent = "sky" | "blush" | "lilac" | "periwinkle";

export interface TypeInfo {
  kaomoji: string;
  catBreed: string;
  catWhy: string;
  nickname: string;
  vibe: string;
  description: string;
  accent: Accent;
  image: string;
}

export const typeDescriptions: Record<string, TypeInfo> = {
  ISTJ: {
    kaomoji: "(=^-ω-^=)",
    catBreed: "British Shorthair",
    catWhy:
      "British Shorthairs are steady, low-drama, and quietly devoted to their routines — much like you and your color-coded calendar.",
    nickname: "The Dependable Organizer",
    vibe: "has a spreadsheet for that",
    accent: "periwinkle",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Mystica_from_British_Empire_Cattery.jpg/330px-Mystica_from_British_Empire_Cattery.jpg",
    description:
      "You're the human equivalent of a well-labeled filing cabinet. You follow through, keep your word, and chaos quietly rearranges itself around you until it behaves.",
  },
  ISFJ: {
    kaomoji: "(=^･ᆺ･^=) ♡",
    catBreed: "Ragdoll",
    catWhy:
      "Ragdolls go limp with trust the second they're held — that's you, quietly taking care of everyone until someone finally takes care of you.",
    nickname: "The Quiet Protector",
    vibe: "remembers your coffee order and your birthday",
    accent: "periwinkle",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Ragdoll_from_Gatil_Ragbelas.jpg/330px-Ragdoll_from_Gatil_Ragbelas.jpg",
    description:
      "You clock what people need before they say it out loud. Underrated superpower: showing up, every single time, without making it a whole thing.",
  },
  INFJ: {
    kaomoji: "(=^-˕-^=)",
    catBreed: "Russian Blue",
    catWhy: "Russian Blues bond fiercely with a select few and stay wary of everyone else. Sound familiar?",
    nickname: "The Insightful Idealist",
    vibe: "saw the plot twist coming three episodes ago",
    accent: "lilac",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Russian_blue_kitten_%28cropped%29.jpg/330px-Russian_blue_kitten_%28cropped%29.jpg",
    description:
      "You're somehow both the dreamiest person in the room and the one who called it early. People bring you their real problems, not the small talk.",
  },
  INTJ: {
    kaomoji: "(=`•ω•´=)",
    catBreed: "Chartreux",
    catWhy:
      "Chartreux cats watch everything from a comfortable distance, already three moves ahead. Basically you, but with more fur.",
    nickname: "The Strategic Planner",
    vibe: "has a five-year plan for the five-year plan",
    accent: "sky",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/IC_Blue_Melody_Flipper_CHA_male_EX1_CACIB.jpg/330px-IC_Blue_Melody_Flipper_CHA_male_EX1_CACIB.jpg",
    description:
      "You'd rather have a plan that's actually good than a vibe that's merely fine. Not cold — you just think feelings should show their work too.",
  },
  ISTP: {
    kaomoji: "(=ↀωↀ=)",
    catBreed: "Manx",
    catWhy:
      "Manx cats are independent, low-maintenance, and quietly excellent at solving problems nobody asked them to solve.",
    nickname: "The Practical Problem-Solver",
    vibe: "fixed it before you finished explaining what broke",
    accent: "blush",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Manx_cat_by_Karen_Weaver.jpg",
    description:
      "Give you a problem and thirty quiet minutes and it's solved — no drama, no narration. You'd rather do the thing than talk about the thing.",
  },
  ISFP: {
    kaomoji: "(=^･^=) ✿",
    catBreed: "Birman",
    catWhy: "Birmans are soft-spoken and elegant without trying — they just exist beautifully, the same way you do.",
    nickname: "The Gentle Artist",
    vibe: "vibes first, explains later (if ever)",
    accent: "blush",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Birmanstrofe.jpg/330px-Birmanstrofe.jpg",
    description:
      "You feel things at full volume but express them quietly — through a look, a playlist, a small kind gesture. Rules are more like suggestions.",
  },
  INFP: {
    kaomoji: "(=˘ω˘=)",
    catBreed: "Himalayan",
    catWhy: "Himalayans look like they're perpetually daydreaming, and honestly, they probably are. Kindred spirit.",
    nickname: "The Thoughtful Dreamer",
    vibe: "running an entire inner universe, 24/7",
    accent: "lilac",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Sonny_Bunny.jpg/330px-Sonny_Bunny.jpg",
    description:
      "You've got a whole world going on in there, most of it involving meaning, justice, and at least one daydream currently in progress.",
  },
  INTP: {
    kaomoji: "(=￣・ω・￣=)?",
    catBreed: "Abyssinian",
    catWhy: "Abyssinians investigate every open drawer, box, and bag in the house purely because they can. You get it.",
    nickname: "The Curious Analyst",
    vibe: "\"wait, actually...\" is basically a love language",
    accent: "sky",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Gustav_chocolate.jpg/330px-Gustav_chocolate.jpg",
    description:
      "You collect ideas the way other people collect playlists. Precise, skeptical, and quietly delighted whenever a theory falls apart under questioning.",
  },
  ESTJ: {
    kaomoji: "(=`-´=)ノ",
    catBreed: "American Shorthair",
    catWhy:
      "American Shorthairs are no-nonsense, capable, and mildly judgmental of anyone without a plan. Iconic.",
    nickname: "The Decisive Manager",
    vibe: "made the group chat's decision before anyone finished typing",
    accent: "periwinkle",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Jewelkatz_Romeo_Of_Stalker-Bars.jpg/330px-Jewelkatz_Romeo_Of_Stalker-Bars.jpg",
    description:
      "You saw the mess, made a plan, and were three steps into fixing it while everyone else was still discussing it. Efficiency is a personality trait.",
  },
  ESFJ: {
    kaomoji: "(=^ω^=)♡",
    catBreed: "Tonkinese",
    catWhy: "Tonkinese cats follow you room to room narrating the whole time — the ultimate warm, chatty co-host.",
    nickname: "The Warm Host",
    vibe: "certified group-chat glue",
    accent: "periwinkle",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Tonkinese_Cat_-_Leo.jpg/330px-Tonkinese_Cat_-_Leo.jpg",
    description:
      "You remember birthdays, bring snacks nobody asked for, and somehow keep an entire friend group actually in touch with each other.",
  },
  ENFJ: {
    kaomoji: "(=^-ω-^=)ノ",
    catBreed: "Maine Coon",
    catWhy: "Maine Coons are huge, gentle, and somehow everyone's favorite — the unofficial mayor of the house, just like you.",
    nickname: "The Inspiring Mentor",
    vibe: "knew exactly what you needed to hear before you did",
    accent: "lilac",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg/330px-M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg",
    description:
      "You walk into a room and somehow read the whole vibe instantly. Mildly suspicious. Extremely appreciated when it actually matters.",
  },
  ENTJ: {
    kaomoji: "(=`ω´=)ノ",
    catBreed: "Savannah",
    catWhy: "Savannahs are bold, athletic, and built to run things. Subtlety was never really the plan.",
    nickname: "The Bold Leader",
    vibe: "has main-character energy and the itinerary to prove it",
    accent: "sky",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Savannah_Cat_portrait.jpg/330px-Savannah_Cat_portrait.jpg",
    description:
      "You've got a plan, a backup plan, and very little patience for indecision — including your own. Ambition looks good on you.",
  },
  ESTP: {
    kaomoji: "(=ↀ_ↀ=)",
    catBreed: "Bengal",
    catWhy: "Bengals are all motion, all the time — allergic to sitting still, just like you mid-spontaneous-plan.",
    nickname: "The Energetic Doer",
    vibe: "said \"let's just go\" and somehow it worked out",
    accent: "blush",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Paintedcats_Red_Star_standing.jpg/330px-Paintedcats_Red_Star_standing.jpg",
    description:
      "You're allergic to overthinking. See it, do it, laugh about it later — probably while already doing the next thing.",
  },
  ESFP: {
    kaomoji: "ᕙ(=^‥^=)ᕗ",
    catBreed: "Devon Rex",
    catWhy: "Devon Rexes are mischievous little performers who thrive on an audience. You'd fit right in.",
    nickname: "The Spontaneous Entertainer",
    vibe: "is the party, not just at it",
    accent: "blush",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Devon_Rex_Cassini.jpeg/330px-Devon_Rex_Cassini.jpeg",
    description:
      "You turn a boring errand into the best part of someone's day without even trying. Life's more fun with you in the room and you know it.",
  },
  ENFP: {
    kaomoji: "٩(=^‥^=)۶",
    catBreed: "Turkish Van",
    catWhy:
      "Turkish Vans famously love water and chaos in equal measure — a fitting metaphor for your whole personality.",
    nickname: "The Enthusiastic Explorer",
    vibe: "three new obsessions since breakfast, all of them very serious",
    accent: "lilac",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Turkish_Van_cat_transparent_%28cropped%29.png/330px-Turkish_Van_cat_transparent_%28cropped%29.png",
    description:
      "New idea, new obsession, new best friend — all before lunch. Somehow it all makes complete sense inside your head.",
  },
  ENTP: {
    kaomoji: "(=^‥^=)?!",
    catBreed: "Oriental Shorthair",
    catWhy: "Oriental Shorthairs will not stop talking back, and honestly, neither will you. Iconic energy.",
    nickname: "The Inventive Debater",
    vibe: "will argue a side they don't even believe, just to see what happens",
    accent: "sky",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Fatale_de_la_l%C3%A9gende_d%27ali.jpg/330px-Fatale_de_la_l%C3%A9gende_d%27ali.jpg",
    description:
      "Debate isn't conflict to you, it's basically a sport. You're energized by a good \"actually, hear me out\" more than almost anything else.",
  },
};
