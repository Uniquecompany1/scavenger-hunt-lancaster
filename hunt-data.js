/* ============================================================
   HUNT DATA — this is the ONLY file you edit to set up an event.
   Change the event name, passwords, and missions below.
   The app (index.html) reads everything from here.
   ------------------------------------------------------------
   Items marked  >>> DRAFT <<<  are replacement content written
   for the Nov 28, 2026 public hunt because the original Base44
   wording lived in app code and could not be recovered (Show Me
   the Dough questions, Sabotage wording, BINGO squares 1/2/9),
   or because the original wording was Fulton Bank-specific
   (missions #8 and #13 openings). Kendra: approve or replace
   them — they are listed word-for-word in the build report.
   ============================================================ */

window.HUNT = {

  /* ---- Event settings ---- */
  eventName: "Lancaster City Scavenger Hunt",
  /* No date labels here on purpose (Kendra, Dec 3, 2026): the only
     date shown anywhere is derived live from the event start time,
     which is set per hunt day in Admin → Start & End. */
  startTimeISO: "2026-12-05T12:00:00",   // default hunt start (Eastern) — the live date is set in Admin
  durationMinutes: 100,
  password: "120526",              // guest access code teams type to enter (tip: event date, MMDDYY)
  adminPassword: "Ule$2027!",      // host password for the Admin button — set by Kendra Nov 26, 2026
  welcomeMessage: "Welcome to your Lancaster City Scavenger Hunt! Get your team ready to explore, earn, and discover.",
  hostPhoneDisplay: "(717) 925-0891",
  hostPhoneText: "17179250891",    // number teams text for check-in (country code + number, no spaces)

  /* Announcements teams see as a full-screen pop-up after sign-in.
     You can also send new ones live from Admin → Announce. */
  seedAnnouncements: [
    { type: "Reminder",    text: "Don't forget: enthusiasm = bonus points", fullscreen: true }
  ],

  /* ---- Missions ----
     type (pill shown to players): "Text" | "Photo" | "Video"
     control (how the mission is completed):
       "info"    — read, then tap the submit button (Mission 1)
       "photo"   — upload 1 photo, points on submit (self-reported)
       "photo2"  — upload 2 photos, points on submit (self-reported)
       "video"   — upload 1 video, points on submit (self-reported)
       "quiz"    — Show Me the Dough: questions below, points per correct answer
       "bingo"   — Juice Box BINGO board below
       "pizza"   — Golden Pizza Pass slices below
       "nocap"   — video first, then answers revealed, team self-scores 0–3
       "checkin" — tap WE'VE ARRIVED, then upload a photo, points on submit
     restroom: true shows a "Restroom" tag on the mission card.
     enabled: set to false to hide a mission from teams (or use the
       On/Off toggle in Admin → Missions). Leave it out = mission is on.
       "report"  — team types an answer (e.g. minutes taken), points on submit
       "reward"  — upload a photo, then a reward screen appears with a
                   Redeem button and a "how many did you receive?" count
       "royal"   — Prince Charming flow: WE'VE ARRIVED, story reveal,
                   outfit photo, then the team picks its royal verdict
  */
  missions: [

    {
      id: "m1", type: "Text", control: "info",
      title: "Before You Begin", points: 5,
      body: [
        "Assign your team roles before starting the hunt. Then text your team name to your host at (717) 925-0891 — that's your check-in, and that number is your help line for the whole hunt if you get stuck.",
        "One of those roles matters most: your team's BOOKWORM. Pick your most detail-oriented reader — their one job is to read every mission out loud, word for word, before your team starts it. No skimming, no paraphrasing. Everything your team needs is in the mission text."
      ],
      submitText: "Team roles assigned and team name texted to our host. Ready to begin!"
    },

    {
      id: "m2", type: "Photo", control: "photo",
      title: "A Regular Picasso", points: 50,
      hostBonus: { points: 100, label: "Best drawing bonus (+100, host-awarded at the end)" },
      body: [
        "Lancaster City was home to a world-renowned artist! Visit his childhood home for a fun communication challenge.",
        "1. Decide who is the LEAST artistic in your group.",
        "2. Go to the back room on the first floor of the museum.",
        "3. Give them paper and drawing supplies. But don't let them see the image.",
        "4. Everyone else takes turns providing 1 specific detail to help them draw the bowl of fruit on the table.",
        "5. Submit a photo of the artist with their handiwork.",
        "Submit a group photo with your drawing. Best drawing wins 100 bonus points!"
      ]
    },

    {
      id: "m3", type: "Video", control: "video",
      title: "🥊 The Rocky Steps — Eye of the Tiger!", points: 50,
      body: [
        "Lancaster has its own Rocky steps! Head to the top of the iconic steps at the Fulton Theatre, blast 'Eye of the Tiger', and recreate a training montage with the whole team.",
        "1. Head to the steps at the Fulton Theatre.",
        "2. Play 'Eye of the Tiger' on a speaker.",
        "3. Film your team running to the top and raising their arms in victory.",
        "Bonus points if you make the film in slow motion and add dramatic yelling. Submit your video."
      ]
    },

    {
      id: "m4", type: "Text", control: "quiz",
      title: "Show Me the Dough", points: 60,
      body: [
        "Time to earn a sweet prize! Answer all six fun questions correctly and every person on your team earns 1 FREE Stroop Waffle at The Lancaster Sweet Shoppe.",
        "Play from wherever you are; there is nowhere to go for this one.",
        "To claim your prize, show your completed mission screen at The Lancaster Sweet Shoppe."
      ]
      /* questions live in doughQuestions below (10 pts each) */
    },

    {
      id: "m5", type: "Text", control: "pizza",
      title: "🍕 Slice of the Action!", points: 50,
      body: [
        "Somewhere in downtown Lancaster, a delicious slice of pizza is waiting for you. But first, you've got to earn your slice of the action! We've got six slices of the pie scattered throughout the city. Find all six and your Golden Pizza Pass unlocks. Then head to Two Cousins on King Street, show your pass code, and redeem it at the counter. That's when the points land: 5 points for every slice you collected, plus a 20-point bonus the moment you redeem. Keep your eyes peeled as you explore downtown. You never know when your next slice might appear!"
      ]
      /* slices live in pizzaSlices below */
    },

    {
      id: "m6", type: "Video", control: "video",
      title: "Stay on Beat", points: 30,
      body: [
        "Rock, Paper, Scissors — loser does the Macarena while singing a patriotic song. Record a video to earn your points!"
      ]
    },

    {
      id: "m7", type: "Text", control: "bingo",
      title: "Juice Box BINGO", points: 10,
      body: [
        "Play BINGO with your team to earn a cocktail at Jimmy Juice. Complete any line to unlock your drink — redeem it right away, or keep playing for 10 bonus points on every extra correct square."
      ]
      /* squares live in bingoSquares below */
    },

    {
      id: "m8", type: "Video", control: "nocap",
      title: "No Cap: Ask a Gen Z", points: 30,
      /* >>> DRAFT <<< opening reworded without the banking framing.
         The 3 questions, the correct answers, and the self-scoring
         flow below are IDENTICAL to the original. */
      body: [
        "Time to test the generation gap! Today, your points depend on a Gen Z. Find a Gen Z out in the real world. Can't find one? Try a coffee shop. Ask permission to record them, then ask all three questions on one video:",
        "1. In the movie Home Alone, Kevin's family flies to which city for Christmas, leaving him behind?",
        "2. In the classic Rudolph the Red-Nosed Reindeer TV special, what job does Hermey the elf actually want instead of making toys?",
        "3. What is Santa's last name?",
        "RULES:",
        "- One volunteer answers all three questions.",
        "- Record their answers exactly as they give them — no helping, no hints, no coaching.",
        "- If someone declines to be recorded, ask someone else.",
        "- One video per team.",
        "HOW SCORING WORKS:",
        "1. Submit the video first.",
        "2. Only after the video is submitted, the app reveals the correct answers.",
        "3. Your team then selects how many questions your volunteer answered correctly (0, 1, 2, or 3) and the app awards 10 points per correct answer, up to 30 points.",
        "4. The video stays saved with your submission. There is no review queue for this mission — your team scores itself."
      ],
      nocap: {
        questions: [
          "In the movie Home Alone, Kevin's family flies to which city for Christmas, leaving him behind?",
          "In the classic Rudolph the Red-Nosed Reindeer TV special, what job does Hermey the elf actually want instead of making toys?",
          "What is Santa's last name?"
        ],
        answers: [
          "Paris",
          "A dentist",
          "Claus"
        ],
        pointsPerCorrect: 10
      }
    },

    {
      id: "m9", type: "Photo", control: "photo", restroom: true,
      title: "Kellogg Creation", points: 30,
      /* Updated by Kendra Dec 2, 2026 — replaces the earlier
         "The Next Big Flavor" version of this same Seasons stop.
         Free olive oil is now earned with a social post (below),
         not at check-in. */
      body: [
        "Visit Seasons Olive Oil on King Street.",
        "In addition to Pop-Tarts, Rice Krispies, and Froot Loops, Kellogg is branching into the popcorn business. You've been chosen to help create the company's next big hit flavor!",
        "1. Ask the staff for a bag of popcorn for each person in your group.",
        "2. Use infused oil, seasoning, and salts to create an amazing product.",
        "Share with each other to see who has the winning flavor.",
        "Submit a group photo to complete.",
        "Want FREE INFUSED OLIVE OIL per person?",
        "1. Find your favorite infused flavor.",
        "2. Take a photo and post it on social media tagging Seasons Lancaster on Facebook OR @seasonstaproomlancaster on Instagram.",
        "3. Show staff your post and redeem your free 60ml olive oil!",
        "Be mindful of any allergies.",
        "The restroom is in the back."
      ]
    },

    {
      id: "m10", type: "Photo", control: "photo",
      title: "The LinkedIn Look", points: 30,
      hostBonus: { points: 70, label: "Best Effort bonus (+70 to one team, host-announced at the end)" },
      body: [
        "Mayhem Cafe is your supplies pickup. Everyone draws their LinkedIn self-portrait — name and dream job title underneath — then one team photo with the portraits held up next to your faces. 30 points the moment you submit.",
        "🏆 70-point Best Effort bonus goes to one team, announced by the host at the end."
      ]
    },

    {
      id: "m11", type: "Photo", control: "photo2",
      title: "📸 Iconic IRL", points: 100,
      photoLabels: ["Photo 1 — the icon in real life", "Photo 2 — its artistic match at Lancaster Art Vault"],
      body: [
        "Lancaster's icons aren't just on the streets—they're in the artwork, too. Find one in real life, then track down its artistic match at Lancaster Art Vault.",
        "Submit TWO photos: one of the icon in real life, and one of its artistic match at Lancaster Art Vault."
      ]
    },

    {
      id: "m12", type: "Video", control: "video",
      title: "By Royal Decree", points: 50,
      body: [
        "Hear ye, hear ye! There's a secret underground market in Lancaster City.",
        "STEP 1: Find the hidden kingdom on MARKET STREET. Read the remaining instructions upon arrival.",
        "STEP 2: As you arrive, have everyone sign the King's honored guest list.",
        "STEP 3: The shortest and tallest person must take the stage! Put on the wardrobe provided. (Skip if you can't find them.)",         "STEP 4: As a group, decide on one of the performances below — or choose your own:",         "• Preparing a peanut butter & jelly sandwich with no hands",         "• Folding laundry that's soaking wet",         "• Sweeping a floor made of lava",         "• Walking 2 dogs — one tiny and one humungous",         "• Cleaning the royal chamber pot",         "STEP 5: Film your performance and submit the video.",         "📸 Bonus points if the lead actor uses a dramatic medieval accent!",         "Cell service is very poor underground. Take the video on your phone and upload it once you leave the troll market."
      ]
    },

    {
      id: "m13", type: "Photo", control: "royal",
      title: "👑 Prince Charming Is Missing!", points: 50,
      /* Restored to the original Prince Charming version at Kendra's
         direction Dec 2, 2026 (replaces the "Dressed to Decline"
         rewrite). Flow: WE'VE ARRIVED check-in → story reveal →
         outfit photo → PRESENT TO THE ROYAL COURT → the team scores
         itself against the court's verdicts (same self-score model
         as No Cap); the host sees the photo in Admin → Review and
         can override points in Admin → Points. */
      body: [
        "PRINCE CHARMING IS MISSING! 👑",
        "Location: People & Things, 17 N. Prince Street, 2nd Floor, Lancaster",
        "Duration: 7–10 minutes · Points: up to 50 · Submission: outfit photo",
        "Style: Interactive fairy tale meets Project Runway",
        "Head to People & Things and tap WE'VE ARRIVED when your team gets there. The royal challenge stays secret until you arrive!"
      ],
      royal: {
        story: [
          "PRINCE CHARMING IS MISSING! 👑",
          "Once upon a time, in a magical kingdom called Lancaster, Prince Charming was imprisoned in an enchanted tower.",
          "His only crime? A tragically outdated wardrobe.",
          "Legend says a mysterious gentleman watches over the kingdom from the nearby Fulton Opera House.",
          "That's Robert Fulton, by the way. He's not actually the prince. But he has been watching over Prince Street for quite some time!",
          "To break the spell and rescue Prince Charming, your team must prove you've got what it takes to dress for royalty.",
          "And where better to begin than Prince Street?",
          "Welcome to your royal fashion challenge!"
        ],
        selection: [
          "THE ROYAL SELECTION 👑",
          "First, determine which person on your team has visited the most countries.",
          "Congratulations! Today is THEIR lucky day!",
          "They have officially been crowned your team's Royal Fashion Ambassador."
        ],
        challenge: [
          "YOUR MISSION: DRESS TO IMPRESS!",
          "Enter People & Things and work together to create an unforgettable royal outfit for your chosen teammate.",
          "Your outfit must include:",
          "• At least three clothing items or accessories",
          "• One statement piece worthy of royalty",
          "• A little personality!",
          "Try on the outfit and capture a fabulous photo. If trying on clothes isn't possible, assemble the outfit and hold it up for the photo instead.",
          "No purchases necessary. The goal is creative teamwork, not expensive clothing or designer labels.",
          "Please be respectful of the store, merchandise, and other customers. Request permission before taking photos, and return everything neatly when finished."
        ],
        submitButton: "PRESENT TO THE ROYAL COURT!",
        verdicts: [
          { key: "queen", points: 50,
            title: "👑 YASSS, QUEEN! — 50 POINTS",
            text: "The kingdom has never seen such elegance! The spell is broken, Prince Charming is FREE!",
            criteria: "Complete outfit, visible creativity, strong team effort." },
          { key: "mid", points: 25,
            title: "💅 EH... MID. — 25 POINTS",
            text: "We see the vision. The royal stylist, however, has some notes.",
            criteria: "An attempt was made, but the outfit lacks creativity or required elements." },
          { key: "miss", points: 0,
            title: "🚨 STRAIGHT MISS! — 0 POINTS",
            text: "Oh no. The fashion police have entered the kingdom!",
            criteria: "Missing required outfit elements, invalid submission, or no actual outfit photo." }
        ]
      }
    },

    {
      id: "m14", type: "Photo", control: "photo",
      title: "Beignet and a One Horse Open Sleigh", points: 50,
      body: [
        "⏰ YOU MUST ARRIVE BEFORE 2PM",
        "Visit Lancaster Beignet on Prince Street (you must arrive before 2pm).",
        "Upon arrival, go to the front counter. Regale the staff with a Christmas Carol to earn an order of Beignet Bites for your group:",
        "1 order for 3–4 people in a group",
        "2 orders for 5–7 people in a group",
        "3 orders for 8–12 people in a group",
        "Enjoy them inside or in their secret back courtyard.",
        "Complete with a group photo."
      ]
    },

    {
      id: "m15", type: "Photo", control: "photo",
      title: "Extra, Extra! Read All About It", points: 50,
      body: [
        "Lancaster's most well-read man sits at the corner of Steinman Park. This statue is partially made from equipment used to print papers for over 100 years. For that reason, you can read the words written on these newspaper replicas.",
        "Take a creative photo with this iconic Lancaster City statue.",
        "TIP: The more creative, the more bonus points!"
      ]
    },

    {
      id: "m16", type: "Text", control: "report",
      title: "Say My Name", points: 50,
      body: [
        "Destiny's Child had one simple request. Now it's your turn!",
        "Gather your team, stand shoulder to shoulder, and link hands or pinkies. Your mission is to convince a friendly stranger to correctly guess at least three teammates' real first names!",
        "THE RULES:",
        "1. Politely invite a stranger to play.",
        "2. Stay linked together throughout the challenge.",
        "3. Give the stranger creative clues about each person's first name. Think pop culture, famous people, songs, movies, or historical figures.",
        "4. You CANNOT say the name, spell it, show it on your phone, or use words that rhyme with it.",
        "5. The stranger must actually SAY each name out loud.",
        "For example — trying to get someone to guess Stacy? 🎵 \"His mom has got it going on!\" Trying to get someone to guess Billie? 🎵 \"The singer who made 'Bad Guy' famous!\"",
        "To complete the mission: record how many minutes it took to get someone to guess correctly!"
      ],
      reportLabel: "How many minutes did it take your team?",
      reportButton: "We did it — claim 50 pts"
    },

    {
      id: "m17", type: "Photo", control: "reward",
      title: "I Spy Architecture", points: 50,
      body: [
        "Complete this mission to earn a delicious reward for your team!",
        "Historically there were once 5 farmers markets in Lancaster City. Only 2 of them still stand today. Visit the Southern Market and find the city's historic farm animals.",
        "🎯 Your task: Find both terra cotta heads.",
        "💡 Pro Tip: Look above eye-level — these livestock legends aren't grazing at ground level.",
        "Take a photo to complete. Then show the Mekatos reward image on the next screen at Mekatos inside Southern Market."
      ],
      reward: {
        image: "img/mekatos-badge.webp",
        text: "Congrats — you earned empanadas from Mekatos inside Southern Market! Show this screen at Mekatos to redeem.",
        countQuestion: "How many empanadas did your team receive?"
      }
    },

    {
      id: "m18", type: "Photo", control: "photo",
      title: "Central Market is the GOAT", points: 30,
      body: [
        "Since 1730, farmers have been bringing their livestock and produce here to sell. Follow the smell of falafel to find Omar's goats. Snap a group selfie with them.",
        "Look out for goat 💩!"
      ]
    },

    {
      id: "m19", type: "Video", control: "video",
      title: "A,E,I,O,U", points: 50,
      body: [
        "Visit the local Swedish Candy Shop — Sweetish.",
        "STEP 1: Find and enjoy ONE piece of WRAPPED candy from the candy bar or the candy wall.",
        "STEP 2: Google the candy's name to find out its Swedish name.",
        "STEP 3: Record one person on your team saying the English name, then the Swedish name — to the best of your ability!",
        "Submit the video to complete this mission."
      ]
    },

    {
      id: "m20", type: "Photo", control: "photo",
      title: "Keep Lancaster Weird", points: 50,
      body: [
        "Go inside Madcap. Find the saints of Queen Street.",
        "Submit a photo of the closest resemblance to someone on your team."
      ]
    },

    {
      id: "m21", type: "Text", control: "report",
      title: "Lancaster is such a Dill-light!", points: 50,
      body: [
        "I'm a popular side, a snack in a crunch,",
        "Some say I'm an acquired taste, but many a lunch.",
        "You'll find me in a deli, in a sandwich, or more,",
        "What am I that some people adore?",
        "Find the local shop on the 300 block of Queen to redeem a treat.",
        "Type your favorite flavor to complete the mission."
      ],
      reportLabel: "Your favorite flavor",
      reportButton: "We did it — claim 50 pts"
    },

    {
      id: "m22", type: "Photo", control: "reward",
      title: "Going Back Decades — All You Can Play", points: 50,
      body: [
        "Congrats on making it to the end of your hunt!",
        "Head to Decades and snap a team photo to unlock your token.",
        "Show the token on the next screen at Decades to redeem it.",
        "Have a great time — and please leave a 5 STAR review!"
      ],
      reward: {
        image: "img/decades-token.jpg",
        text: "Show this token at Decades: 1 coin for every 4 people in your group (one per customer).",
        countQuestion: "How many token coins did your group receive?"
      }
    }

  ],

  /* ---- Show Me the Dough quiz ----
     >>> DRAFT <<< all six questions are replacements (originals
     were in Base44 app code and could not be recovered).
     Money-themed, general-public friendly. 10 points each. */
  doughQuestions: [
    { q: "In 'A Christmas Carol,' what is Scrooge's first name?",
      answers: ["ebenezer"] },
    { q: "What plant do people traditionally kiss under at Christmas?",
      answers: ["mistletoe", "the mistletoe"] },
    { q: "In 'The Twelve Days of Christmas,' what gift arrives on the first day?",
      answers: ["a partridge in a pear tree", "partridge in a pear tree", "partridge"] },
    { q: "What color is Rudolph's nose?",
      answers: ["red"] },
    { q: "Which country is credited with starting the tradition of the decorated Christmas tree?",
      answers: ["germany"] },
    { q: "Counting Rudolph, how many reindeer pull Santa's sleigh?",
      answers: ["9", "nine"] }
  ],

  /* ---- Juice Box BINGO squares (3x3, in order 1–9) ----
     Squares 3–8 are the originals. Squares 1, 2 and 9 are
     >>> DRAFT <<< generic Lancaster replacements (originals
     were Fulton Bank-specific). */
  bingoSquares: [
    /* >>> DRAFT <<< square 1 */
    { label: "Red Rose City",
      question: "Lancaster is known as the Red Rose City. The red rose was the symbol of which English royal house?",
      answers: ["house of lancaster", "the house of lancaster", "lancaster"],
      hint: "It shares its name with our city — and its rival house flew a white rose." },
    /* >>> DRAFT <<< square 2 */
    { label: "Wagon Wheel",
      question: "What Lancaster County wagon got people from place to place on the Great Wagon Road?",
      answers: ["conestoga wagon", "the conestoga wagon", "conestoga"],
      hint: "It shares its name with a river that winds through Lancaster County." },
    { label: "City Status",
      question: "What year did Lancaster officially become a city?",
      answers: ["1730"],
      hint: "As old as Central Market" },
    { label: "Jimmy Juice Map",
      question: "Go to Juice Box and scan the QR code. Use the map. What is the furthest North state where you can get a Jimmy Juice?",
      answers: ["new york", "ny"],
      hint: "The map shows every state where Jimmy Juice is sold — look at the top edge." },
    { label: "Lancaster Skyline",
      question: "How many stories tall is the tallest building in Lancaster?",
      answers: ["19", "nineteen"],
      hint: "No 13th floor on this one!" },
    { label: "Back in 1880",
      question: "If you're standing inside Juice Box today, what historic building would you have been standing in around 1880? Hint: The Lancaster Parking Authority might have ticketed your horse!",
      answers: ["city hall"],
      hint: "Look for signage inside Juice Box about the building's history." },
    { label: "Farmers Market",
      question: "Which downtown Lancaster market has connected local farmers and small businesses with shoppers since 1730, the oldest continuously operating farmers market in America?",
      answers: ["lancaster central market", "central market"],
      hint: "It's a short walk from where your hunt starts." },
    { label: "Oldest in Lancaster",
      question: "Lancaster is home to which oldest thing?",
      answers: ["all the above"],
      choices: ["Opera House", "Cigar Shop", "Hardware store", "All the above"],
      hint: "It isn't a trick — the city holds bragging rights on more than one of these." },
    /* >>> DRAFT <<< square 9 */
    { label: "Penn Square Monument",
      question: "At the very center of Lancaster stands the Soldiers and Sailors Monument in Penn Square. Which war does it honor Lancaster's soldiers from?",
      answers: ["civil war", "the civil war", "american civil war"],
      hint: "It was dedicated in 1874, less than ten years after that war ended." }
  ],

  /* ---- Golden Pizza Pass slices (mission #5) ----
     5 pts per slice, collected when the pass is redeemed at
     Two Cousins on King Street, plus a 20-pt bonus on redemption. */
  pizzaSlices: [
    { emoji: "🐶", title: "A cute dog",
      description: "Find a cute dog somewhere along your adventure!" },
    { emoji: "💍", title: "A long-married couple",
      description: "Find a couple who has been married for at least 20 years." },
    { emoji: "🗽", title: "A statue or sculpture",
      description: "Find a public statue or sculpture in downtown Lancaster." },
    { emoji: "🎅", title: "Santa Claus",
      description: "Find Santa! The real one isn't required — a decoration, painting, ornament, window display, or figurine counts." },
    { emoji: "📖", title: "The FIG Magazine logo",
      description: "Find the FIG Magazine logo somewhere downtown — a sticker, magazine, sign, or business display." },
    { emoji: "🔢", title: "A business starting with a number",
      description: "Find a local business whose name begins with a number — written as a digit or spelled out." }
  ],
  pizzaPointsPerSlice: 5,
  pizzaBonusPoints: 20,
  pizzaRewardVenue: "Two Cousins on King Street",

  /* ---- Sabotage challenges ("Close Mouths Don't Get Fed") ----
     Admin-triggered from Admin → Live. The target team gets all
     three challenges, one upload each, and their missions stay
     locked until all three proofs are submitted.
     >>> DRAFT <<< wording for all three (originals were in
     Base44 app code and could not be recovered). */
  sabotageChallenges: [
    { key: "thriller", label: "Thriller Dance", proofType: "video",
      text: "SABOTAGE — THRILLER TIME! Your whole team must perform 30 seconds of the Thriller dance — zombie arms, claw hands, dramatic head turns. Film it and upload the video as proof to unlock your missions." },
    { key: "christmas", label: "Christmas Carol Chaos", proofType: "video",
      text: "SABOTAGE — CHRISTMAS CAROL CHAOS! Your whole team must sing one full chorus of 'Jingle Bells' in your loudest, most dramatic opera voices. Film it and upload the video as proof to unlock your missions." },
    { key: "jumping_jacks", label: "Jumping Jack Attack", proofType: "photo",
      text: "SABOTAGE — JUMPING JACK ATTACK! Get one photo of your ENTIRE team caught mid-air doing jumping jacks at the same time — every pair of feet off the ground. Upload the photo as proof to unlock your missions." }
  ]

};
