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
    kaomoji: "₍^-⩊-^₎",
    catBreed: "British Shorthair",
    catWhy:
      "British Shorthairs are steady, low-drama, and quietly devoted to their routines - much like you and your color-coded calendar.",
    nickname: "The Dependable Organizer",
    vibe: "has a spreadsheet for that",
    accent: "periwinkle",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Mystica_from_British_Empire_Cattery.jpg/330px-Mystica_from_British_Empire_Cattery.jpg",
    description:
      "You're the human equivalent of a well-labeled filing cabinet. You follow through, keep your word, and chaos quietly rearranges itself around you until it behaves.",
  },
  ISFJ: {
    kaomoji: "ᓚ₍^⌒ᴗ⌒^₎♡",
    catBreed: "Ragdoll",
    catWhy:
      "Ragdolls go limp with trust the second they're held - that's you, quietly taking care of everyone until someone finally takes care of you.",
    nickname: "The Quiet Protector",
    vibe: "remembers your coffee order and your birthday",
    accent: "periwinkle",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Ragdoll_from_Gatil_Ragbelas.jpg/330px-Ragdoll_from_Gatil_Ragbelas.jpg",
    description:
      "You clock what people need before they say it out loud. Underrated superpower: showing up, every single time, without making it a whole thing.",
  },
  INFJ: {
    kaomoji: "𐔌՞˙‿˙՞𐦯 ✩",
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
    kaomoji: "≽^¬ ¬^≼",
    catBreed: "Scottish Fold",
    catWhy:
      "Scottish Folds watch you with that permanently pensive, folded-ear stare - like they're already three moves ahead and waiting for you to catch up.",
    nickname: "The Strategic Planner",
    vibe: "has a five-year plan for the five-year plan",
    accent: "sky",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Scottish_Fold_-_CFF_cat_show_Heinola_2008-05-03_IMG_7882.JPG/500px-Scottish_Fold_-_CFF_cat_show_Heinola_2008-05-03_IMG_7882.JPG",
    description:
      "You'd rather have a plan that's actually good than a vibe that's merely fine. Not cold - you just think feelings should show their work too.",
  },
  ISTP: {
    kaomoji: "≽^•ヘ•^≼",
    catBreed: "Norwegian Forest Cat",
    catWhy:
      "Norwegian Forest Cats are self-sufficient and built to handle themselves - unbothered by weather or drama, quietly capable of anything.",
    nickname: "The Practical Problem-Solver",
    vibe: "fixed it before you finished explaining what broke",
    accent: "blush",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Dalaja-Doll-norv%C3%A9gien-ambre-blotched-tabby_avec-blanc_2008_%28cropped%29.jpg/500px-Dalaja-Doll-norv%C3%A9gien-ambre-blotched-tabby_avec-blanc_2008_%28cropped%29.jpg",
    description:
      "Give you a problem and thirty quiet minutes and it's solved - no drama, no narration. You'd rather do the thing than talk about the thing.",
  },
  ISFP: {
    kaomoji: "₍^ㅇㅅㅇ^₎ ❀",
    catBreed: "Himalayan",
    catWhy:
      "Himalayans are soft, plush, and effortlessly beautiful - no styling required, they just exist like that, the same way you do.",
    nickname: "The Gentle Artist",
    vibe: "vibes first, explains later (if ever)",
    accent: "blush",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Sonny_Bunny.jpg/330px-Sonny_Bunny.jpg",
    description:
      "You feel things at full volume but express them quietly - through a look, a playlist, a small kind gesture. Rules are more like suggestions.",
  },
  INFP: {
    kaomoji: "૮ ‿ ‿ ა ⋆⭒˚",
    catBreed: "Persian",
    catWhy:
      "Persians would rather lounge in a sunbeam and think their private thoughts than deal with, well, any of this. Deeply relatable.",
    nickname: "The Thoughtful Dreamer",
    vibe: "running an entire inner universe, 24/7",
    accent: "lilac",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/81/Persialainen.jpg",
    description:
      "You've got a whole world going on in there, most of it involving meaning, justice, and at least one daydream currently in progress.",
  },
  INTP: {
    kaomoji: "₍^°⩊°^₎ ?",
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
    kaomoji: "₍^•̀ᴗ•́^₎Ⳋ",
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
    kaomoji: "₍^♡ᴗ♡^₎",
    catBreed: "Burmese",
    catWhy: "Burmese cats follow you room to room narrating the whole time - the ultimate warm, chatty co-host.",
    nickname: "The Warm Host",
    vibe: "certified group-chat glue",
    accent: "periwinkle",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/British_burmese_-_Andel_Alois_at_Cat_show.JPG/500px-British_burmese_-_Andel_Alois_at_Cat_show.JPG",
    description:
      "You remember birthdays, bring snacks nobody asked for, and somehow keep an entire friend group actually in touch with each other.",
  },
  ENFJ: {
    kaomoji: "≽^✧ᴗ✧^≼",
    catBreed: "Maine Coon",
    catWhy: "Maine Coons are huge, gentle, and somehow everyone's favorite - the unofficial mayor of the house, just like you.",
    nickname: "The Inspiring Mentor",
    vibe: "knew exactly what you needed to hear before you did",
    accent: "lilac",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg/330px-M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg",
    description:
      "You walk into a room and somehow read the whole vibe instantly. Mildly suspicious. Extremely appreciated when it actually matters.",
  },
  ENTJ: {
    kaomoji: "𐔌՞ó⩊ò՞𐦯 ⟡",
    catBreed: "Bengal",
    catWhy: "Bengals are bold, athletic, and built to run things. Subtlety was never really the plan.",
    nickname: "The Bold Leader",
    vibe: "has main-character energy and the itinerary to prove it",
    accent: "sky",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Paintedcats_Red_Star_standing.jpg/330px-Paintedcats_Red_Star_standing.jpg",
    description:
      "You've got a plan, a backup plan, and very little patience for indecision - including your own. Ambition looks good on you.",
  },
  ESTP: {
    kaomoji: "ᓚ₍^≧⩊≦^₎",
    catBreed: "Munchkin",
    catWhy:
      "Munchkins are short-legged chaos agents who refuse to sit still - allergic to sitting still, just like you mid-spontaneous-plan.",
    nickname: "The Energetic Doer",
    vibe: "said \"let's just go\" and somehow it worked out",
    accent: "blush",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Longhairedmunchkin.jpg",
    description:
      "You're allergic to overthinking. See it, do it, laugh about it later - probably while already doing the next thing.",
  },
  ESFP: {
    kaomoji: "☆*:･₍^＊ᴗ＊^₎･:*☆",
    catBreed: "Sphynx",
    catWhy: "Sphynxes are dramatic, hairless little performers who thrive on an audience. You'd fit right in.",
    nickname: "The Spontaneous Entertainer",
    vibe: "is the party, not just at it",
    accent: "blush",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Sphynx_-_cat._img_031.jpg/500px-Sphynx_-_cat._img_031.jpg",
    description:
      "You turn a boring errand into the best part of someone's day without even trying. Life's more fun with you in the room and you know it.",
  },
  ENFP: {
    kaomoji: "૮ ᗒ⩊ᗕ ა ☆",
    catBreed: "Siberian",
    catWhy:
      "Siberians famously love water, climbing, and chasing whatever's new - a fitting metaphor for your whole personality.",
    nickname: "The Enthusiastic Explorer",
    vibe: "three new obsessions since breakfast, all of them very serious",
    accent: "lilac",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Samiha%27s_Siberian_cat_Moon_Pie.jpg/500px-Samiha%27s_Siberian_cat_Moon_Pie.jpg",
    description:
      "New idea, new obsession, new best friend - all before lunch. Somehow it all makes complete sense inside your head.",
  },
  ENTP: {
    kaomoji: "₍^•ᗝ•^₎ ?!",
    catBreed: "Siamese",
    catWhy: "Siamese cats will not stop talking back, and honestly, neither will you. Iconic energy.",
    nickname: "The Inventive Debater",
    vibe: "will argue a side they don't even believe, just to see what happens",
    accent: "sky",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/16/Siamese_cat_Vaillante.JPG",
    description:
      "Debate isn't conflict to you, it's basically a sport. You're energized by a good \"actually, hear me out\" more than almost anything else.",
  },
};
