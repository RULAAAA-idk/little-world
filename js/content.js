/* =====================================================================
   THE LITTLE WORLD OF KUNJ — CONTENT FILE
   ---------------------------------------------------------------------
   Everything she reads lives here. Edit freely — no other file needs
   to change. Keep the quotes and commas tidy and it'll all just work.
   ===================================================================== */

window.KUNJ = {

  /* ---------------------------------------------------------------
     LINKS & MEDIA  (use the exact URLs — they're already correct)
     --------------------------------------------------------------- */
  links: {
    instagramPost: "https://www.instagram.com/p/DfMxUL-E3qT/",
    youtubeShortId: "IXoeO72G3TE",
    youtubeShortUrl: "https://youtube.com/shorts/IXoeO72G3TE",

    // Her Instagram profile. Leave "" to hide the button.
    // e.g. "https://www.instagram.com/her_username/"
    instagramProfile: "",

    // Her YouTube channel. Leave "" to hide the button.
    youtubeChannel: ""
  },

  /* More videos for the Creator's Corner.
     Add as many as you like. Two kinds are supported:
       { type: "youtube",   id: "VIDEO_ID",  title: "a little caption" }
       { type: "instagram", url: "https://www.instagram.com/reel/XXXX/", title: "a little caption" }
     Empty frames say "saving a spot for the next one". */
  moreVideos: [
    // { type: "youtube", id: "IXoeO72G3TE", title: "the first little adventure" },
  ],

  /* Optional photos. Drop images into /assets/photos/ and put the path here.
     Leave "" and the hand-drawn illustration shows instead. */
  photos: {
    chapter1: "",   // e.g. "assets/photos/little-kunj.jpg"
    chapter4: "",   // e.g. a hamper she made
    ending:   ""
  },

  /* Optional background music. Put an mp3 in /assets/music/ and set the path.
     Leave "" to use the built-in soft music-box tune (generated in the browser). */
  music: "",

  /* ---------------------------------------------------------------
     ENTRANCE
     --------------------------------------------------------------- */
  entrance: [
    "Hey, Kunjjj.",
    "How are we feeling today?",
    "Whatever happened today, you can leave it outside for a little while.",
    "There's a little world waiting for you."
  ],
  entranceButton: "Come on in ♡",

  /* ---------------------------------------------------------------
     HER STORY
     --------------------------------------------------------------- */
  story: [
    {
      id: "ch1", number: "Chapter one", title: "Her Beginning",
      lines: [
        "Once upon a time, there was a girl who hadn't quite discovered how much she was capable of.",
        "She had doubts, little fears and a lot of things to figure out.",
        "But she kept going."
      ],
      note: "she was always more than she thought ♡"
    },
    {
      id: "ch2", number: "Chapter two", title: "Finding Her Voice",
      lines: [
        "Somewhere along the way, she started doing things that the younger version of herself might have been afraid to do.",
        "She said yes to responsibilities. She spoke up. She stayed when it was hard.",
        "She started finding her voice."
      ],
      note: "the scary things got a little less scary"
    },
    {
      id: "ch3", number: "Chapter three", title: "The Vice Chairperson",
      lines: [
        "Remember the girl who was once scared?",
        "Look at her now.",
        "Vice Chairperson.",
        "An entire college. A responsibility she once might not have imagined herself taking on.",
        "Somewhere between all those little moments, she became a leader."
      ],
      note: "I hope you remember how proud you should be of yourself."
    },
    {
      id: "ch4", number: "Chapter four", title: "The Little Business Owner",
      lines: [
        "Then she opened a little shop of her own — gift hampers, put together by hand.",
        "She didn't simply sell gift hampers. She created little experiences that made other people happy.",
        "Someone opened a box she had carefully put together and smiled.",
        "Someone received a gift that made their day.",
        "Maybe she doesn't always get to see every smile her work creates, but it matters."
      ],
      note: "every ribbon tied by a very good pair of hands"
    },
    {
      id: "ch5", number: "Chapter five", title: "The Creator",
      lines: [
        "Then came another little adventure.",
        "Recording little moments. Creating things. Editing. Sharing.",
        "Putting your work out there means allowing the world to see a little piece of you.",
        "And that's something worth appreciating."
      ],
      note: "pressing 'post' takes guts. you did it."
    },
    {
      id: "ch6", number: "Chapter six", title: "Still Becoming",
      lines: [
        "From an uncertain beginning to becoming a college leader.",
        "From an idea to a little business that makes people happy.",
        "From experimenting with creativity to sharing her work with the world.",
        "And she's still discovering what else she's capable of."
      ],
      ending: "Kunj, please don't forget to appreciate the girl who got you here.",
      note: "to be continued…"
    }
  ],

  /* ---------------------------------------------------------------
     YOU ARE MORE THAN EVERYTHING YOU DO
     A gentle back-and-forth. Each reminder has its own replies she can
     pick, and each reply gets its own answer.
       { text: "the reminder",
         replies: [ { say: "what she taps", answer: "what the room says back" }, ... ] }
     --------------------------------------------------------------- */
  moreThan: {
    title: "You are more than everything you do.",
    intro: "Come sit for a minute. No tasks here. Nothing to finish. Just a few things I want you to hear — and you can talk back.",
    reminders: [
      { text: "You don't have to achieve something today to deserve a good day.",
        replies: [
          { say: "but i didn't do anything today", answer: "Then today was a rest day. Those are allowed to be good days too." },
          { say: "what if i feel lazy?", answer: "Resting isn't being lazy. And even the laziest days get to be nice ones." },
          { say: "okay. good day it is.", answer: "That's the spirit. Go and have it." }
        ] },
      { text: "You are allowed to rest without feeling guilty.",
        replies: [
          { say: "even when there's so much to do?", answer: "Especially then. A tired you does everything the hard way. A rested you is still you — just kinder to yourself." },
          { say: "easier said than done", answer: "True. So start small: ten guilt-free minutes. That counts. It really does." },
          { say: "okay, nap time", answer: "Excellent decision. Highly recommended by cats everywhere." }
        ] },
      { text: "Not everyone needs something from you all the time.",
        replies: [
          { say: "it kinda feels like they do", answer: "It can. But the people who really care about you also just like having you around — no task attached." },
          { say: "but i like helping people", answer: "I know. It's one of the loveliest things about you. Just keep a little bit of you for you." },
          { say: "that's actually a relief", answer: "Good. Hold on to that one." }
        ] },
      { text: "You can be strong and still need someone to support you.",
        replies: [
          { say: "i don't like asking for help", answer: "Most strong people don't. But letting someone in isn't weakness. It's trust." },
          { say: "who would i even ask?", answer: "Someone who's already rooting for you. There are more of them than you think. (Hi. 👋)" },
          { say: "okay. i'll remember that", answer: "Please do. Leaning on people is allowed." }
        ] },
      { text: "You don't have to be the happiest person in the room.",
        replies: [
          { say: "but people expect me to be", answer: "The people who matter would rather you be real than perform being okay." },
          { say: "some days i'm just not", answer: "That's alright. Quiet days are still yours, and you're welcome here exactly as you are." },
          { say: "phew. okay.", answer: "Exactly. Breathe out. No performance needed here." }
        ] },
      { text: "Your worth doesn't disappear on the days you accomplish nothing.",
        replies: [
          { say: "it feels like it does", answer: "Feelings aren't always facts. You're worth exactly as much on a slow Sunday as on your biggest day." },
          { say: "even on lazy sundays?", answer: "Especially on lazy Sundays. Those are elite days." },
          { say: "i needed to hear that", answer: "I know. That's why it's here." }
        ] },
      { text: "You deserve kindness, especially from yourself.",
        replies: [
          { say: "i'm kinda hard on myself", answer: "I've noticed. Try talking to yourself the way you'd talk to a friend who's having a rough day." },
          { say: "how do i even start?", answer: "Next time something goes wrong, try \"that's okay, I'm learning\" instead of the usual. That's it. That's the start." },
          { say: "i'll try", answer: "That's all anyone can do. Trying counts." }
        ] },
      { text: "You are allowed to change your mind, make mistakes and begin again.",
        replies: [
          { say: "what if i keep messing up?", answer: "Then you keep beginning again. There's no limit on fresh starts. None at all." },
          { say: "even big mistakes?", answer: "Even big ones. You're a person, not a finished product." },
          { say: "okay, fresh start", answer: "Fresh page. Fresh start. Go on." }
        ] },
      { text: "Please don't measure your entire life by one difficult week.",
        replies: [
          { say: "it's been a really bad week", answer: "I'm sorry. That's real, and it's hard. But it's one week out of a whole life — and it will pass." },
          { say: "what if it's more than a week?", answer: "Then be extra gentle with yourself, and please talk to someone you trust. You don't have to carry it alone." },
          { say: "one week isn't everything", answer: "Exactly. Zoom out a little. Look how far you've come." }
        ] },
      { text: "You are not falling behind. You're living your own life.",
        replies: [
          { say: "everyone else seems so ahead", answer: "You're comparing their highlights with your behind-the-scenes. That's never a fair fight." },
          { say: "but what if i am behind?", answer: "Behind who? There's no single timeline everyone's on. Yours is allowed to look like yours." },
          { say: "my own pace. got it.", answer: "Your own pace. Your own life. It suits you." }
        ] }
    ],
    closing: "That's all. You can stay here as long as you like. The chair's comfy and the sun isn't going anywhere."
  },

  /* ---------------------------------------------------------------
     THE HAPPINESS GARDEN
     --------------------------------------------------------------- */
  garden: {
    flowerMessages: [
      "You grew this. Just like everything else you've grown.",
      "Flowers don't rush. You don't have to either.",
      "Some days are for blooming. Some are for roots. Both count.",
      "This one's for the version of you who kept going when it was hard.",
      "A little sunshine, a little water, a lot of patience. Works on people too.",
      "Even the prettiest flowers spend a long time underground first.",
      "This flower is named after you now. It had no say in the matter.",
      "You deserve good things you didn't have to earn.",
      "Not every seed needs to become a tree. Some just get to be a flower.",
      "You look after a lot of people's happiness. This little patch is just yours.",
      "Quietly proud of you. The flower is too.",
      "Growth is weird and uneven and still very real.",
      "You're allowed to take up space. Spread those petals.",
      "Every hamper you've wrapped was a little garden of somebody's happiness.",
      "Rain counts. Grey days help things grow too.",
      "This one smells like a really good day. Use your imagination.",
      "You're allowed to bloom late, early, or whenever you like.",
      "A butterfly asked me to pass this on: nice job, Kunj.",
      "Look at that. Something lovely happened because you showed up.",
      "Plot twist: the gardener was the prettiest thing in the garden all along.",
      "Some things take time. You're worth the wait.",
      "This one bloomed just to say hi."
    ],
    hidden: {
      snail: "I'm very slow, and I'm still getting where I'm going. Just saying.",
      stone: "Under this stone: a reminder that you're doing better than you think.",
      ladybug: "Ladybugs are supposed to be good luck. Consider yourself lucked.",
      bee: "bzz. (translation: you're doing great. bees are not very articulate.)"
    },
    milestones: {
      1: "Your first flower! A butterfly has noticed.",
      3: "The garden's waking up. More friends are coming.",
      5: "Look how much it's grown. Kind of like someone I know.",
      9: "A whole garden. You did that, one little bloom at a time."
    }
  },

  /* ---------------------------------------------------------------
     THE LITTLE HAPPINESS BUTTON — 100+ messages, no repeats until
     she's seen them all. Kinds: funny, compliment, fact, hug, joke,
     reminder, challenge, encourage
     --------------------------------------------------------------- */
  smiles: [
    // ---------- funny ----------
    { kind: "funny", text: "Somewhere right now a duck is walking around with total confidence and absolutely no plan. Be the duck." },
    { kind: "funny", text: "This button has been pressed. The council of tiny frogs has been informed. They approve." },
    { kind: "funny", text: "Good news: you are currently 0% potato. Excellent work. Keep it up." },
    { kind: "funny", text: "If you were a vegetable you'd be a cute-cumber. I'm sorry. I'm not sorry." },
    { kind: "funny", text: "A small crab has been assigned to guard your snacks today. His name is Kevin. He takes this very seriously." },
    { kind: "funny", text: "Breaking news: local girl presses smile button. Witnesses describe her as \"kind of adorable about it\"." },
    { kind: "funny", text: "You've unlocked one (1) imaginary cupcake. Calories: none. Sprinkles: excessive." },
    { kind: "funny", text: "Pigeons walk like they're late for a meeting they weren't invited to. You're already doing better than that." },
    { kind: "funny", text: "If anyone bothers you today, I've arranged for a goose to handle it. Geese fear nothing." },
    { kind: "funny", text: "Your vibe has been rated 11/10 by an independent panel of cats. They don't give out tens. Ever." },
    { kind: "funny", text: "The moon called. It said \"hi\". It's shy, so it hung up immediately." },
    { kind: "funny", text: "Emergency hamper delivered. Contents: one hug, two biscuits, unlimited patience, and a slightly confused hamster." },
    { kind: "funny", text: "Plot twist: you're the main character and the background music just got really good." },
    { kind: "funny", text: "A tiny snail has started a fan club for you. Meetings are very slow, but very sincere." },
    { kind: "funny", text: "Scientists confirm: pressing this button makes you 3% more powerful. Do not let this go to your head." },
    { kind: "funny", text: "Your houseplants are proud of you. They just express it very, very slowly." },
    { kind: "funny", text: "Today's horoscope: you will press a button and receive a horoscope. Wow. Accurate." },
    { kind: "funny", text: "A raccoon somewhere just found a whole sandwich. Today is a good day for underdogs." },
    { kind: "funny", text: "This message was hand-delivered by a sleepy owl. He'd like you to know he's off to bed now." },

    // ---------- compliments ----------
    { kind: "compliment", text: "You put care into details — the ribbon, the card, the little extra. That kind of care is rare." },
    { kind: "compliment", text: "Somewhere, there's a gift on someone's shelf that you put together. That's a little piece of you in their home." },
    { kind: "compliment", text: "You're braver than your overthinking gives you credit for." },
    { kind: "compliment", text: "You took on responsibility for an entire college. That's not small. Not even a little bit." },
    { kind: "compliment", text: "You turn \"I'll try\" into \"I did\" more often than you notice." },
    { kind: "compliment", text: "You have taste. Real taste. Any well-wrapped box would agree." },
    { kind: "compliment", text: "You make things that make people happy. Not everyone can say that about their work." },
    { kind: "compliment", text: "You're the kind of person people feel lucky to know, even when they forget to say it." },
    { kind: "compliment", text: "You lead, you create, you build. And you still worry you're not doing enough. Kunj. Come on." },
    { kind: "compliment", text: "The world got a little more colourful when you started sharing your stuff in it." },
    { kind: "compliment", text: "You're good company. Including — or especially — to yourself. Try it sometime." },
    { kind: "compliment", text: "You are, objectively, one of the good ones. This has been peer-reviewed." },
    { kind: "compliment", text: "You've got the rare combination of soft heart and stubborn spirit. Great combo." },

    // ---------- facts (all real) ----------
    { kind: "fact", text: "Sea otters hold hands while they sleep so they don't drift away from each other." },
    { kind: "fact", text: "A group of flamingos is called a 'flamboyance'. Honestly, fair." },
    { kind: "fact", text: "Octopuses have three hearts. Imagine having three hearts and still being that chill." },
    { kind: "fact", text: "Wombats make cube-shaped poop. Nature is creative. So are you. (Differently.)" },
    { kind: "fact", text: "Botanically, bananas are berries, but strawberries aren't. Nothing is what it seems." },
    { kind: "fact", text: "Butterflies taste with their feet. Imagine stepping on a mango and going 'mm, nice'." },
    { kind: "fact", text: "Squirrels forget where they bury some of their nuts — and those forgotten nuts grow into trees. Forgetting things sometimes helps the world." },
    { kind: "fact", text: "Gentoo penguins give pebbles to the penguin they like. The best pebble wins." },
    { kind: "fact", text: "A day on Venus is longer than a year on Venus. So if your day feels long — could be worse." },
    { kind: "fact", text: "Rats giggle when they're tickled. It's too high-pitched for us to hear, but scientists recorded it." },
    { kind: "fact", text: "The Eiffel Tower grows by up to about 15 cm in summer because the metal expands in the heat." },
    { kind: "fact", text: "Dolphins use signature whistles that work a lot like names." },
    { kind: "fact", text: "Crows can recognise individual human faces and remember them for years." },
    { kind: "fact", text: "Scotland's national animal is the unicorn. Officially." },
    { kind: "fact", text: "Sloths can hold their breath longer than dolphins can — up to around 40 minutes." },
    { kind: "fact", text: "Honeybees tell each other where the flowers are by dancing. The 'waggle dance'. Respect." },
    { kind: "fact", text: "Cats spend roughly two-thirds of their lives asleep. Role models, honestly." },
    { kind: "fact", text: "Koalas have fingerprints so similar to ours that they can be hard to tell apart under a microscope." },

    // ---------- hugs ----------
    { kind: "hug", text: "(っ˘̩╭╮˘̩)っ  virtual hug incoming. Brace yourself. …Okay. Received." },
    { kind: "hug", text: "This is a hug. It's a long one. The kind where nobody lets go first." },
    { kind: "hug", text: "Hug delivered. Optional add-on: one head pat. Added anyway." },
    { kind: "hug", text: "Sending the kind of hug that squeezes a little stress out of you." },
    { kind: "hug", text: "A tiny bear has been sent with a hug for you. He's slow, but he's determined." },
    { kind: "hug", text: "Hug, gift-wrapped. With a ribbon. You'd approve of the ribbon." },
    { kind: "hug", text: "Imagine the biggest blanket hug. Now add a warm drink. That's the one." },
    { kind: "hug", text: "Group hug from: the garden, the cat, the clouds, and me. Everyone's here." },

    // ---------- jokes ----------
    { kind: "joke", text: "Why did the scarecrow win an award? Because he was outstanding in his field." },
    { kind: "joke", text: "What do you call a sleeping bull? A bulldozer." },
    { kind: "joke", text: "Why don't eggs tell jokes? They'd crack each other up." },
    { kind: "joke", text: "What do you call a fake noodle? An impasta." },
    { kind: "joke", text: "What did the ocean say to the beach? Nothing. It just waved." },
    { kind: "joke", text: "Why are frogs always so happy? They eat whatever bugs them." },
    { kind: "joke", text: "Why did the cookie go to the doctor? It was feeling crummy." },
    { kind: "joke", text: "What's a cat's favourite colour? Purr-ple." },
    { kind: "joke", text: "Why did the gift box blush? It saw the ribbon undress. (Okay, that one was bad. You're welcome.)" },
    { kind: "joke", text: "What do you call a bear with no teeth? A gummy bear." },
    { kind: "joke", text: "I told my plant a joke. It didn't laugh, but it did grow a little. Probably a coincidence. Probably." },
    { kind: "joke", text: "How do you organise a space party? You planet." },
    { kind: "joke", text: "What do you call a dinosaur that's sleeping? A dino-snore." },
    { kind: "joke", text: "Why did the bicycle fall over? It was two tired. (Unlike you. You are the correct amount of tired. Probably.)" },

    // ---------- reminders ----------
    { kind: "reminder", text: "Drink some water. Your brain is basically a houseplant with opinions." },
    { kind: "reminder", text: "Unclench your jaw. Drop your shoulders. There. Better." },
    { kind: "reminder", text: "You've made it through every hard day so far. That's a perfect record." },
    { kind: "reminder", text: "It's okay if today is a 'just get through it' kind of day." },
    { kind: "reminder", text: "Rest counts as doing something." },
    { kind: "reminder", text: "You only have to do the next small thing. Just the next one." },
    { kind: "reminder", text: "Have you eaten something nice today? If not, this is your sign." },
    { kind: "reminder", text: "Not every thought you have is true. Especially the 2 a.m. ones." },
    { kind: "reminder", text: "You're allowed to say no. You're allowed to say 'not today'." },
    { kind: "reminder", text: "Your phone can wait five minutes. Your eyes would like a little break." },
    { kind: "reminder", text: "You don't owe anyone a perfect version of you." },

    // ---------- mini challenges ----------
    { kind: "challenge", text: "Mini challenge: find the softest thing near you and hold it for three seconds. It's science." },
    { kind: "challenge", text: "Mini challenge: send a silly sticker to someone you haven't talked to in a while." },
    { kind: "challenge", text: "Mini challenge: stretch like a cat who just woke up from a nap. Full commitment." },
    { kind: "challenge", text: "Mini challenge: name three things you did this week. Small ones count. Especially small ones." },
    { kind: "challenge", text: "Mini challenge: look out of a window for twenty seconds. Just look. That's it." },
    { kind: "challenge", text: "Mini challenge: say one kind thing to yourself out loud. Nobody's judging. Except the plant, and it's supportive." },
    { kind: "challenge", text: "Mini challenge: play a song you loved when you were younger. Sing at least one line." },
    { kind: "challenge", text: "Mini challenge: write one thing you're proud of on a sticky note and stick it somewhere you'll see it." },
    { kind: "challenge", text: "Mini challenge: do a tiny happy dance. Five seconds. Go. Nobody's watching. (I'm watching. It was great.)" },
    { kind: "challenge", text: "Mini challenge: take three slow breaths, the kind where your belly moves. Done? Nice." },
    { kind: "challenge", text: "Mini challenge: tidy one small thing. One. A drawer, a desk corner, a single sock. Victory." },
    { kind: "challenge", text: "Mini challenge: think of a moment this year that made you laugh until it hurt." },

    // ---------- encouraging ----------
    { kind: "encourage", text: "You don't need to have it all figured out. Nobody does. Most people are just better at pretending." },
    { kind: "encourage", text: "One messy day doesn't undo all the good ones." },
    { kind: "encourage", text: "Whatever you're worried about right now, you've handled harder." },
    { kind: "encourage", text: "Slow progress is still progress. Ask any plant." },
    { kind: "encourage", text: "The version of you from a few years ago would be amazed by you." },
    { kind: "encourage", text: "It's okay to be proud and tired at the same time." },
    { kind: "encourage", text: "You're not behind. There's no single timeline everyone's supposed to be on." },
    { kind: "encourage", text: "You can start again as many times as you need. There's no limit on fresh starts." },
    { kind: "encourage", text: "Being unsure isn't the same as being unable." },
    { kind: "encourage", text: "Hard things are hard because they matter. You're allowed to find them hard." },
    { kind: "encourage", text: "You've grown in ways you can't see yet. Other people can, though." },
    { kind: "encourage", text: "Today doesn't have to be impressive. It just has to be lived." }
  ],
  smilesDone: "That's every single one. You pressed the button over a hundred times. That's… honestly very you. They'll shuffle and start again ♡",

  /* ---------------------------------------------------------------
     THE LETTER LIBRARY
     --------------------------------------------------------------- */
  letters: [
    {
      id: "sad", label: "Open when you're sad", colour: "#bcd6e8",
      body: [
        "Hey Kunj,",
        "If you've opened this one, today's probably heavy. I'm not going to tell you to cheer up — that's annoying advice and you know it.",
        "You're allowed to be sad. You don't have to explain it, justify it, or shrink it so it's easier for other people to handle. Sometimes things just hurt, and that isn't a sign you're doing life wrong.",
        "Here's what I'd like you to do, if you can: get some water. Get comfortable. Wrap up in something soft. Put on something familiar — a show you've seen a hundred times, a song that feels like home. You don't have to fix anything tonight.",
        "And if it would help to talk, talk to someone. Me, or anyone you trust. You're not a burden for needing people. That's just what people are for.",
        "This feeling is real, but it isn't permanent. It'll loosen. Not all at once, but it will.",
        "I'm on your side. Always have been."
      ],
      sign: "— someone who's rooting for you ♡"
    },
    {
      id: "overthinking", label: "Open when you're overthinking", colour: "#cfc2e8",
      body: [
        "Okay. Deep breath. Let's slow that brain down a little.",
        "I know how it goes. One thought turns into ten, ten turn into a whole imaginary conversation, and suddenly something small feels like it means something huge.",
        "Try this. Pick the loudest thought and ask it three questions. Is this actually true, or does it just feel true right now? Will it matter in a month? And — if a friend came to me with this exact worry, what would I tell her?",
        "You'd be kind to her. You'd tell her she's reading too much into it. You'd tell her she hasn't done anything wrong. Give yourself that same answer.",
        "Most of what we overthink never happens. And the few things that do, you handle. You always do.",
        "Now put the phone down for a bit (after this letter, obviously). Your brain has worked hard enough today. It's allowed to clock out."
      ],
      sign: "— someone who thinks you think beautifully, just a bit too much sometimes"
    },
    {
      id: "doubt", label: "Open when you doubt yourself", colour: "#f3dd9b",
      body: [
        "Kunj, look at the evidence for a second.",
        "The girl who doubted herself became Vice Chairperson of an entire college. She started a business and put together gifts that made people smile. She made videos and actually put them out there, which most people are far too scared to do.",
        "Doubt is loud, but it's a terrible judge. It ignores everything you've done and only shows you what might go wrong.",
        "You don't have to feel confident to be capable. Most capable people feel unsure half the time. They just keep showing up anyway — which, by the way, is exactly what you've been doing.",
        "If you can't believe in yourself today, that's okay. Borrow my belief for a while. I've got plenty."
      ],
      sign: "— someone who never doubted you"
    },
    {
      id: "confidence", label: "Open when you need confidence", colour: "#f2c4ce",
      body: [
        "This is your pep talk. Sit up straight. (I'm serious. Do it.)",
        "You've already done things that once scared you. You walked into rooms you weren't sure you belonged in, and it turned out you did. You've led people. You've built something from an idea. You've let the internet see your work.",
        "So whatever's in front of you right now — the presentation, the conversation, the post, the first step — you've had more practice at this than you think.",
        "You don't have to be perfect. Just be yourself, a little louder than usual.",
        "Go in like you belong there. Because you do.",
        "And afterwards, whatever happens, come back and be proud that you went."
      ],
      sign: "— someone already clapping for you"
    },
    {
      id: "sleep", label: "Open when you can't sleep", colour: "#a9b6d8",
      body: [
        "Hi, night owl.",
        "Can't sleep? That's alright. Let's not fight it too hard — fighting sleep only makes it run away faster.",
        "Dim the screen after this. Flip the pillow to the cool side. Let your shoulders drop.",
        "If your head is busy, imagine putting every thought into one of your hampers. Fold each one in neatly, tie a ribbon on top, and put the box on a shelf. It'll still be there tomorrow. You don't have to carry it tonight.",
        "Now breathe in for four, hold for a moment, and out for six. A few times. Slowly.",
        "Nothing needs solving right now. The world is quiet, and you're allowed to be quiet too.",
        "Goodnight, Kunj. Tomorrow can wait."
      ],
      sign: "— someone who hopes your dreams are silly and nice"
    },
    {
      id: "lonely", label: "Open when you feel lonely", colour: "#b9cfae",
      body: [
        "Hey. You're not as alone as it feels right now.",
        "Loneliness is sneaky. It can show up even when people care about you — it just makes them harder to feel.",
        "So let me say it plainly: you matter to people. More than you probably know. People think about you when you're not around. You're remembered, appreciated, and missed when you go quiet.",
        "If you can, reach out to one person tonight. It doesn't have to be a big conversation. A random meme counts. A 'hey' counts. People like hearing from you — that's true even when your brain insists it isn't.",
        "Until then, think of this letter as a little bit of company.",
        "I'm glad you exist. Genuinely."
      ],
      sign: "— someone who's always just a message away"
    },
    {
      id: "journey", label: "Open when you need to remember your journey", colour: "#f6d9b8",
      body: [
        "Do you remember where this started?",
        "A girl who wasn't sure what she was capable of. Who had doubts, and fears, and a lot of things to figure out.",
        "Look at everything that happened after that. Vice Chairperson. A gift hamper business that's put smiles on people's faces. Videos made and shared with the world. Each of those started with you being a little bit scared and doing it anyway.",
        "It's easy to rush past your own milestones. You reach one and immediately start looking at the next. So I'm asking you to pause, just for the length of this letter, and look back.",
        "That's a lot of growing. That's a lot of courage. And you did all of it while staying kind, and thoughtful, and very much you.",
        "I'm proud of you. I hope you are too."
      ],
      sign: "— someone who's enjoyed every chapter so far"
    }
  ],

  /* ---------------------------------------------------------------
     THE SECRET CONSTELLATION
     --------------------------------------------------------------- */
  constellation: {
    lines: [
      "Well, look who found all the stars.",
      "Here's a little reminder.",
      "You don't need to become someone extraordinary to deserve love, appreciation and happiness.",
      "You already deserve those things.",
      "Keep growing, keep creating, keep exploring.",
      "And please remember to enjoy being yourself along the way."
    ],
    sign: "Someone who's always rooting for you. ♡",
    starHints: [
      "a star is hiding in her first chapter's sky",
      "one is tucked among the hampers",
      "one is resting by the bedroom window",
      "one fell into the garden",
      "one is shelved with the letters",
      "one is in the creator's studio",
      "one is waiting in the night sky at the very end"
    ]
  },

  /* ---------------------------------------------------------------
     THE STAR MONTAGE — plays after she finds all 7 stars.
     Photos live in assets/photos/montage/ (01.jpg … 19.jpg). Captions are
     optional — leave "" for none. The last photo is the big finale.
     --------------------------------------------------------------- */
  montage: {
    song: "assets/music/stars-song.mp3",   // already trimmed to the 0:30–0:50 part
    button: "one more thing… ♡",
    intro: "a few of my favourite pictures of you",
    photos: [
      { src: "assets/photos/montage/01.jpg", caption: "once upon a time…" },
      { src: "assets/photos/montage/02.jpg", caption: "" },
      { src: "assets/photos/montage/03.jpg", caption: "that smile" },
      { src: "assets/photos/montage/04.jpg", caption: "" },
      { src: "assets/photos/montage/05.jpg", caption: "pretty in pink" },
      { src: "assets/photos/montage/06.jpg", caption: "" },
      { src: "assets/photos/montage/07.jpg", caption: "selfie queen" },
      { src: "assets/photos/montage/08.jpg", caption: "up in the clouds" },
      { src: "assets/photos/montage/09.jpg", caption: "" },
      { src: "assets/photos/montage/10.jpg", caption: "elegant, obviously" },
      { src: "assets/photos/montage/11.jpg", caption: "" },
      { src: "assets/photos/montage/12.jpg", caption: "golden hour" },
      { src: "assets/photos/montage/13.jpg", caption: "this one. just look." },
      { src: "assets/photos/montage/14.jpg", caption: "" },
      { src: "assets/photos/montage/15.jpg", caption: "too cool" },
      { src: "assets/photos/montage/16.jpg", caption: "" },
      { src: "assets/photos/montage/17.jpg", caption: "finding her voice" },
      { src: "assets/photos/montage/18.jpg", caption: "Madam Vice Chairperson ✦" },
      { src: "assets/photos/montage/19.jpg", caption: "" }
    ],
    finale: ["You, exactly as you are.", "Always worth celebrating ♡"]
  },

  /* ---------------------------------------------------------------
     DAILY SURPRISES — a different one each day, chosen by the date.
     No streaks. No counting. Just something new when she drops by.
     --------------------------------------------------------------- */
  daily: {
    messages: [
      "Today doesn't need to be productive to be a good day.",
      "Hope something small and lovely happens to you today. A good song on shuffle. A perfect cup of chai. Something.",
      "You're allowed to have a slow morning. And a slow afternoon. Honestly, take the whole day slow if you like.",
      "Whatever today brings, you're the right person to handle it.",
      "Hi. Just checking in. That's the whole message.",
      "Today's forecast: 90% chance of you being lovely, 10% chance of snacks.",
      "If today's a hard one, you only need to get to tonight. That's it.",
      "Do one thing today purely because it's fun.",
      "You've been carrying a lot. Put something down today, even if it's just for an hour.",
      "Be the person you'd want to bump into today. (You already are, but still.)",
      "Somebody out there is glad you exist. Several somebodies, actually.",
      "Today is a fresh page. Doodle on it if you like.",
      "Go easy on yourself today. You're the only you there is.",
      "Here's a small wish for your day: no awkward silences, no cold chai, and at least one good laugh.",
      "You don't have to earn rest. You just have to take it.",
      "It's a good day to wear something that makes you feel nice.",
      "Pick one thing today and do it really, really slowly. Enjoy it.",
      "Reminder: you're somebody's favourite notification.",
      "Even if nobody tells you today — well done for showing up.",
      "Today, try being as patient with yourself as you are with everyone else.",
      "Small joys count double today. House rules.",
      "You're allowed to be a work in progress and a masterpiece at the same time.",
      "Treat yourself to something tiny today. A chocolate. A walk. A nap. Approved.",
      "Hope you get the window seat today, metaphorically and literally.",
      "If nobody's said it yet today: you're doing a good job.",
      "Today, notice one thing that's beautiful. Just notice it. That's the whole task.",
      "Rainy-day rule: everything is allowed to be cosy.",
      "Your energy is precious. Spend it on things that give some back.",
      "Today is a nice day to be proud of something you did ages ago.",
      "May your tea be warm and your inbox be quiet.",
      "Not every day needs a highlight. Some days are just nice and ordinary. Those count."
    ],
    jokes: [
      "What do you call a dog magician? A labracadabrador.",
      "Why did the tomato blush? It saw the salad dressing.",
      "What do clouds wear under their clothes? Thunderwear.",
      "Why can't you trust atoms? They make up everything.",
      "What do you call a snowman with a six-pack? An abdominal snowman.",
      "Why did the math book look sad? It had too many problems.",
      "What do you call an alligator in a vest? An investigator.",
      "Why did the golfer bring two pairs of trousers? In case he got a hole in one.",
      "What did one wall say to the other? I'll meet you at the corner.",
      "What do you call a pig that does karate? A pork chop.",
      "How do you make a tissue dance? Put a little boogie in it.",
      "What's orange and sounds like a parrot? A carrot.",
      "Why did the banana go to the doctor? It wasn't peeling well.",
      "What kind of tree fits in your hand? A palm tree."
    ],
    activities: [
      "Take a photo of something pretty you'd normally walk past.",
      "Write down three things that went okay today.",
      "Drink a glass of water slowly, like it's fancy.",
      "Go outside for five minutes, even if it's just the doorstep.",
      "Make a tiny playlist of five songs that feel like sunshine.",
      "Doodle a flower in the corner of something.",
      "Text someone a compliment out of nowhere.",
      "Stretch for one whole song.",
      "Plan one small thing to look forward to this week.",
      "Wrap something up nicely — even if it's just your own snack.",
      "Write a two-line note to future you.",
      "Spend ten minutes doing absolutely nothing. Officially.",
      "Re-watch something that always makes you laugh.",
      "Tidy the one corner that's been bugging you."
    ],
    doodles: ["teacup", "moon", "sun", "cloud", "cat", "boat", "envelope"],
    animations: ["plane", "snail", "shootingstar", "catpeek", "balloon"],
    note: "A new little thing appears here every day. No pressure to visit — it'll be here whenever you are."
  },

  /* ---------------------------------------------------------------
     THE ENDING
     --------------------------------------------------------------- */
  ending: [
    "Hey, Kunj.",
    "I don't know what kind of day you had before opening this.",
    "But I hope this little place made it a little lighter.",
    "Remember to celebrate yourself.",
    "Not just when you achieve something.",
    "Not just when someone congratulates you.",
    "Not just when everything goes right.",
    "Celebrate yourself on ordinary days, too.",
    "Because the girl behind all those achievements deserves happiness just as much as the achievements themselves.",
    "Take care of yourself, okay?",
    "See you on your next little adventure. ♡"
  ]
};
