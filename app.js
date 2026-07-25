/* ==========================================================================
   DO THEY LOVE YOU? - LOGIC CONTROLLER (VIRAL EDITION)
   Pure Vanilla JS with Synthesized Web Audio, Custom Confetti,
   and High-Resolution Instagram Story Exporter
   ========================================================================== */

// --- 1. CONFIG & SYSTEM ---
let audioCtx = null;
let isMuted = true;
let attemptsCount = parseInt(localStorage.getItem("love_quiz_attempts") || "0");

// --- 2. DATA POOLS ---
const BADGES = [
  "🤡 Olympic Overthinker",
  "🕵️ FBI Relationship Analyst",
  "📱 Professional Story Viewer",
  "📸 Screenshot Archivist",
  "💬 Paragraph Warrior",
  "🚩 Red Flag Collector",
  "🎭 Delusion Premium Member",
  "🧠 Master of Imaginary Scenarios",
  "🌍 World Champion of Mixed Signals",
  "🏆 CEO of Overthinking",
  "☕ Morning Story Checker",
  "📡 Signal Misinterpreter",
  "🧾 Receipt Collector",
  "🎬 Netflix Romance Director",
  "🛰️ Orbiting Their Profile",
  "🔍 Last Seen Detective",
  "👻 Ghosted Veteran",
  "❤️ Delulu Supreme",
  "🧠 Certified Scenario Generator"
];

const NOTIFICATIONS = [
  "❤️ AI noticed something...",
  "👀 We found another clue...",
  "💬 This one's going to hurt...",
  "⚠️ Reality check incoming...",
  "💀 Brace yourself..."
];

const THOUGHTS = [
  "Reading typing patterns...",
  "Ignoring obvious delusion...",
  "Increasing roast intensity...",
  "Searching for signs...",
  "No signs found...",
  "Generating hope...",
  "Cancelling hope...",
  "Calibrating emotional damage...",
  "Checking horoscope alignment...",
  "Decoding passive aggressive punctuation...",
  "Analyzing response latency variance...",
  "Almost done..."
];

// Savage Roasts Pool (205 Distinct Roasts!)
const ROASTS = [
  "Congratulations. You're in a relationship. They just don't know it.",
  "The only spark between you two is your phone overheating from stalking their profile.",
  "They're giving you 'seen.' You're giving them your emotional stability.",
  "NASA confirmed you're reaching farther than their deepest space missions.",
  "You read 'Good morning 😊.' They meant 'Good morning 😊.'",
  "You have more screenshots than actual conversations.",
  "You're analyzing response times like Bitcoin charts.",
  "They replied 'lol.' You started planning the honeymoon.",
  "Your delusion has stronger Wi-Fi than your relationship.",
  "They're not playing hard to get. They're playing not interested.",
  "The only mixed signals are coming from your imagination.",
  "You call it destiny. They call it coincidence.",
  "Three Instagram likes turned into a five-year relationship in your head.",
  "You checked if they viewed your story before brushing your teeth.",
  "You know their schedule better than your own.",
  "Your biggest rival is their 'Do Not Disturb' mode.",
  "They accidentally liked your post. You accidentally fell in love.",
  "You've refreshed the chat more times than they have texted you.",
  "You think they're soulmate material. They think you're 'that person from class.'",
  "Even Google Maps can't find where this relationship is going.",
  "Your text bubble is a paragraph. Their text bubble is 'K.'",
  "They are looking at you, but only because you've been staring at them for 10 minutes.",
  "You're doing Olympic mental gymnastics to justify a dry text.",
  "They haven't texted because they are busy... living their best life without you.",
  "You planned your kids' names based on their eye color.",
  "They are on 'Active Now' and it isn't with you.",
  "Your compatibility score is lower than your self-esteem after reading this.",
  "You remember the exact date they said 'Hi' to you.",
  "They probably call you by the wrong name in their sleep.",
  "You're paying for Spotify Premium just to listen to their sad playlist.",
  "You're looking for love. They're looking for an exit sign.",
  "If delusion was currency, you'd be a billionaire by now.",
  "They view you as a close... acquaintance.",
  "You checked their online status before reading this sentence.",
  "Your group chat is tired of hearing about them.",
  "They replied with a thumbs-up. You saw a marriage proposal.",
  "They're not shy, they're just silent.",
  "They are in your drafts, but you're not even in their spam folder.",
  "You think they're playing cool. They think you're weird.",
  "The compatibility index shows you are in the friendzone's basement.",
  "They'd rather use dial-up internet than speed-dial you.",
  "They added you to their 'Close Friends' list by mistake.",
  "You're reading emotional depth in a generic birthday greeting.",
  "They bought a ticket to escape your vibes.",
  "You double texted. They double ignored.",
  "Your love life is a series of 'What if' scenarios.",
  "You're studying their body language like a FBI profiler.",
  "They liked your story. That's it. That's the whole relationship.",
  "They would swipe left on your profile even in a parallel universe.",
  "You think about them 24/7. They think about lunch.",
  "Your chat log is basically a monologue.",
  "You are currently in a committed relationship with your own imagination.",
  "They're a 10, but they don't know you exist.",
  "They left you on read and went to sleep. You stayed up writing a paragraph.",
  "You are analyzing punctuation like it's ancient hieroglyphics.",
  "They're not playing hard to get, they're playing 'Restraining Order.'",
  "The chemistry is so chemistry-ing that it's actually toxic waste.",
  "You are their backup plan's backup plan.",
  "They sent a voice note. You listened to it 47 times.",
  "They bought a new jacket. You assumed it was to match yours.",
  "Your love story belongs in the fiction section.",
  "You checked their zodiac compatibility like it's a legal contract.",
  "They think of you as 'that one friend.' You think of them as the one.",
  "You're waiting for a text that's never going to be sent.",
  "They are the storm, and you are the shipwreck.",
  "You have a playlist named after them. They don't even know your middle name.",
  "Your emotional investment has a 0% return rate.",
  "You think they are holding back. They are holding nothing.",
  "They smiled at your joke out of pure pity.",
  "They're a sunflower, and you're just some dirt.",
  "Your compatibility report has been marked as spam by the universe.",
  "You have a dedicated folder for their screenshots.",
  "They're ignoring you in three different languages.",
  "Your messages are blue. Their responses are grey. The vibe is blue.",
  "You're reaching for the stars, but they're in a different galaxy.",
  "They'd rather text their ex than text you back.",
  "You're planning a picnic. They're planning a relocation.",
  "They think you're nice. Just nice. Nothing else.",
  "You call it romance. They call it stalking.",
  "Your relationship is like a ghost town—plenty of spirits, no life.",
  "They are active on TikTok but inactive in your DMs.",
  "You think they are staring. They are actually spacing out.",
  "They are the main character. You are the extra in the background.",
  "You've memorized their work schedule. They don't know your job.",
  "Their typing indicator is your daily source of anxiety.",
  "You think they're playing hard to get. They are hard to look at.",
  "They accidentally touched your shoulder. You planned the wedding venue.",
  "Your relationship status: Orbiting.",
  "They're the wind, and you're the leaf they blew away.",
  "You're analyzing their texts like a crime scene.",
  "They're a firework, and you're the match they burned.",
  "You're writing a novel. They're writing 'cool.'",
  "They're a puzzle, and you're missing all the pieces.",
  "You think they're special. They think you're local.",
  "They're a star, and you're just looking through a telescope.",
  "Your compatibility score is a rounding error.",
  "They'd rather walk on Legos than walk with you.",
  "You're a fan. They're the celebrity.",
  "They're a mystery, and you're a bad detective.",
  "You checked their location on Snapchat before reading this.",
  "They're a lock, and you're a bobby pin.",
  "They're a masterpiece, and you're just a doodle.",
  "Your love life is a series of unfortunate texts.",
  "They're a diamond, and you're just coal.",
  "They're a dream, and you're just tired.",
  "You think they're the one. They think you're okay.",
  "They're a queen/king, and you're a peasant.",
  "Your relationship is like a bad wifi connection—unstable.",
  "They're a treasure, and you're lost.",
  "They're a rainbow, and you're just rain.",
  "They're a melody, and you're tone-deaf.",
  "You're a shadow. They're the sun.",
  "They're a secret, and you're bad at keeping secrets.",
  "They're a mountain, and you're just a pebble.",
  "They're a spark, and you're a puddle.",
  "You're a whisper. They're a shout.",
  "They're a destination. You're a detour.",
  "They're a pilot. You're a passenger.",
  "They're a teacher. You're a student.",
  "They're a chef. You're just hungry.",
  "They're a writer. You're a typo.",
  "They're a lens. You're out of focus.",
  "They're a key. You're a wall.",
  "They're a compass. You're lost.",
  "They're a anchor. You're drifting.",
  "They're a mirror. You're invisible.",
  "They're a bell. You're deaf.",
  "They're a candle. You're a draft.",
  "They're a book. You're illiterate.",
  "They're a map. You're off the grid.",
  "They're a star. You're a cloud.",
  "They're a flower. You're a weed.",
  "They're a bird. You're a cage.",
  "They're a wave. You're a rock.",
  "They're a flame. You're ice.",
  "They're a goldmine. You're bankrupt.",
  "They're a hero. You're a bystander.",
  "They're a painting. You're colorblind.",
  "They're a garden. You're concrete.",
  "They're a ocean. You're a puddle.",
  "They're a castle. You're a tent.",
  "They're a feast. You're a crumb.",
  "They're a mountain. You're a molehill.",
  "They're a crown. You're a jester.",
  "They're a jewel. You're glass.",
  "They're a symphony. You're noise.",
  "They're a path. You're a dead end.",
  "They're a light. You're a shadow.",
  "They're a truth. You're a rumor.",
  "They're a bridge. You're a gap.",
  "They're a shield. You're a target.",
  "They're a guide. You're a tourist.",
  "They're a anchor. You're a sail.",
  "They're a harbor. You're a storm.",
  "They're a prize. You're a ticket.",
  "They're a ticket. You're a line.",
  "They're a home. You're a street.",
  "They're a warmth. You're a chill.",
  "They're a smile. You're a sigh.",
  "They're a spark. You're smoke.",
  "They're a dream. You're a snooze.",
  "They're a giant. You're a dwarf.",
  "They're a wind. You're dust.",
  "They're a rock. You're sand.",
  "They're a tree. You're a twig.",
  "They're a cloud. You're fog.",
  "They're a river. You're a leak.",
  "They're a bell. You're a buzz.",
  "They're a star. You're a spark.",
  "They're a gem. You're a rock.",
  "They're a song. You're a squeak.",
  "They're a gold. You're brass.",
  "They're a sun. You're a match.",
  "They're a rose. You're a thorn.",
  "They're a lion. You're a mouse.",
  "They're a eagle. You're a worm.",
  "They're a dolphin. You're a fish.",
  "They're a whale. You're a shrimp.",
  "They're a tiger. You're a cat.",
  "They're a wolf. You're a dog.",
  "They're a bear. You're a cub.",
  "They're a fox. You're a chicken.",
  "They're a horse. You're a donkey.",
  "They're a deer. You're a snail.",
  "They're a swan. You're a duck.",
  "They're a peacock. You're a crow.",
  "They're a owl. You're a bat.",
  "They're a falcon. You're a sparrow.",
  "They're a shark. You're bait.",
  "They're a cobra. You're a worm.",
  "They're a dragon. You're a lizard.",
  "They're a phoenix. You're ash.",
  "They're a unicorn. You're a mule.",
  "They're a giant. You're a midget.",
  "They're a wizard. You're a muggle.",
  "They're a king. You're a pawn.",
  "They're a knight. You're a horse.",
  "They're a master. You're a novice.",
  "They're a genius. You're a dunce.",
  "They're a champion. You're a loser.",
  "They're a star. You're a black hole.",
  "They're a galaxy. You're a grain of space dust."
];

// --- 3. QUESTIONS DATASET (15 MCQs) ---
const QUESTIONS = [
  {
    text: "How do they react when you walk into the room?",
    options: [
      { text: "Their eyes light up like a Christmas tree.", points: 3 },
      { text: "A casual nod, like they're greeting a coworker.", points: 2 },
      { text: "They suddenly look very interested in their phone.", points: 1 },
      { text: "Wait... who walked in?", points: 0 }
    ]
  },
  {
    text: "What happens when you text them?",
    options: [
      { text: "They reply in 0.2 seconds with 5 emojis.", points: 3 },
      { text: "They reply in a few hours with a thoughtful message.", points: 2 },
      { text: "Left on 'Read' for days, followed by 'Haha nice'.", points: 1 },
      { text: "You are currently typing a double-text to see if they're alive.", points: 0 }
    ]
  },
  {
    text: "If you're sharing a dessert, what do they do?",
    options: [
      { text: "Give you the last, best bite without hesitation.", points: 3 },
      { text: "Propose splitting it exactly down the middle.", points: 2 },
      { text: "Eat it super fast so they don't have to share.", points: 1 },
      { text: "Order their own and shield it with their arm.", points: 0 }
    ]
  },
  {
    text: "When you mention a random hobby you like, do they remember it?",
    options: [
      { text: "Yes, they send you links about it weeks later.", points: 3 },
      { text: "They remember if you bring it up again.", points: 2 },
      { text: "'Oh, you like that? I thought you hated it.'", points: 1 },
      { text: "They nod blankly and ask 'What was that again?'", points: 0 }
    ]
  },
  {
    text: "How do they laugh around you?",
    options: [
      { text: "That genuine, snorting, uncontrollable laugh.", points: 3 },
      { text: "A polite, charming chuckle.", points: 2 },
      { text: "A nervous, fast giggle.", points: 1 },
      { text: "A sigh that sounds vaguely like a laugh.", points: 0 }
    ]
  },
  {
    text: "If they see you shivering, what is their move?",
    options: [
      { text: "Instantly offer their jacket, even if they freeze.", points: 3 },
      { text: "Say 'Yeah, it is pretty cold out here.'", points: 2 },
      { text: "Tell you that you should have checked the weather.", points: 1 },
      { text: "Pull their own jacket tighter around themselves.", points: 0 }
    ]
  },
  {
    text: "What's their eye contact game like?",
    options: [
      { text: "Deep, lingering stares that make you blush.", points: 3 },
      { text: "Friendly, warm, and constant eye contact.", points: 2 },
      { text: "Quick glances when they think you aren't looking.", points: 1 },
      { text: "They are looking at the TV behind you.", points: 0 }
    ]
  },
  {
    text: "How do they talk about the future with you?",
    options: [
      { text: "'We should definitely go to that concert next year!'", points: 3 },
      { text: "'Yeah, that could be fun sometime.'", points: 2 },
      { text: "'We'll see what happens.'", points: 1 },
      { text: "'The future is an illusion.'", points: 0 }
    ]
  },
  {
    text: "If you call them unexpectedly, what happens?",
    options: [
      { text: "They answer immediately, sounding excited.", points: 3 },
      { text: "They text back: 'Can I call you in 10 mins?'", points: 2 },
      { text: "Let it ring, then text: 'What's up?'", points: 1 },
      { text: "'Who is this?'", points: 0 }
    ]
  },
  {
    text: "What's their behavior like in a group setting?",
    options: [
      { text: "They find a way to sit or stand right next to you.", points: 3 },
      { text: "They chat with everyone but check in on you.", points: 2 },
      { text: "They act completely normal, maybe a bit distant.", points: 1 },
      { text: "You spend the night wondering if they forgot you came.", points: 0 }
    ]
  },
  {
    text: "How do they respond to your bad jokes?",
    options: [
      { text: "Laugh anyway because they find you adorable.", points: 3 },
      { text: "Groan dramatically but smile.", points: 2 },
      { text: "A dry 'Wow. Peak comedy.'", points: 1 },
      { text: "Complete, devastating silence.", points: 0 }
    ]
  },
  {
    text: "If you don't message them for a whole day, what happens?",
    options: [
      { text: "They double-text asking how your day is going.", points: 3 },
      { text: "They send a casual meme or check-in.", points: 2 },
      { text: "Nothing, but they reply quickly when you text.", points: 1 },
      { text: "Silence. Day 4: Still silence.", points: 0 }
    ]
  },
  {
    text: "What is their body language when you're close?",
    options: [
      { text: "Leaning in, brushing shoulders, open stance.", points: 3 },
      { text: "Relaxed and comfortable.", points: 2 },
      { text: "Crossing arms, slightly angled away.", points: 1 },
      { text: "Maintaining a strict 2-foot safety bubble.", points: 0 }
    ]
  },
  {
    text: "If you lock yourself out of your flat, what do they do?",
    options: [
      { text: "Drop everything to help or keep you company.", points: 3 },
      { text: "Offer helpful advice and call to check in.", points: 2 },
      { text: "Send a 'damn that sucks 😢' text.", points: 1 },
      { text: "Suggest you call a locksmith and go back to sleep.", points: 0 }
    ]
  },
  {
    text: "When they look at your lips, what's happening?",
    options: [
      { text: "They glance down repeatedly, making tension palpable.", points: 3 },
      { text: "Just normal face-to-face conversation.", points: 2 },
      { text: "They notice you have food on your chin.", points: 1 },
      { text: "They are looking for a way out of the room.", points: 0 }
    ]
  }
];

// --- 4. RESULT TIERS ---
const TIERS = [
  {
    minScore: 85,
    title: "Secretly Obsessed! ❤️",
    explanation: "They are absolutely, undeniably in love with you. They probably have a folder of memes saved specifically for you and rehearse conversations before they call."
  },
  {
    minScore: 60,
    title: "High-Key Liking You! ✨",
    explanation: "There are major sparks here. They definitely search for your face in a crowded room and spend way too much time crafting text replies to you. The vibe is immaculate."
  },
  {
    minScore: 35,
    title: "In The Danger Zone ⚠️",
    explanation: "The energy is... mixed. One day they are super sweet, the next day they reply with the emotional depth of a microwave manual. They like you as a human, but the romantic radar is spinning."
  },
  {
    minScore: 0,
    title: "Oof... Pure Friendzone 💀",
    explanation: "Yikes. The connection is colder than a left-out cup of tea. They probably view you as a sibling, a reliable coworker, or a human-shaped piece of furniture."
  }
];

// --- 5. STATE ---
let userName = "";
let userGender = "";
let crushName = "";
let crushGender = "";
let relationshipType = "";
let currentQuestionIndex = 0;
let userScore = 0;
let selectedOptionPoints = null;
let selectedRoasts = [];
let selectedBadges = [];
let selectedPointsHistory = [];

// --- 6. DOM ELEMENTS ---
const screens = {
  landing: document.getElementById("landing-screen"),
  quiz: document.getElementById("quiz-screen"),
  analysis: document.getElementById("analysis-screen"),
  result: document.getElementById("result-screen"),
  crash: document.getElementById("crash-screen"),
  plotTwist: document.getElementById("plot-twist-screen")
};

const elements = {
  userInput: document.getElementById("user-name"),
  crushInput: document.getElementById("crush-name"),
  relationshipSelect: document.getElementById("relationship-type"),
  startBtn: document.getElementById("start-analysis-btn"),
  backToLandingBtn: document.getElementById("back-to-landing-btn"),
  progressBar: document.getElementById("quiz-progress-bar"),
  progressText: document.getElementById("quiz-progress-text"),
  questionText: document.getElementById("question-text"),
  optionsContainer: document.getElementById("options-container"),
  analysisProgressBar: document.getElementById("analysis-progress-bar"),
  analysisStatus: document.getElementById("analysis-status"),
  analysisThoughts: document.getElementById("analysis-thoughts"),
  scoreNumber: document.getElementById("score-number"),
  scoreCircleFill: document.getElementById("score-circle-fill"),
  badgesContainer: document.getElementById("badge-container"),
  resultTitle: document.getElementById("result-title"),
  resultExplanation: document.getElementById("result-explanation"),
  roastsContainer: document.getElementById("roasts-container"),
  downloadBtn: document.getElementById("download-card-btn"),
  shareBtn: document.getElementById("share-btn"),
  playAgainBtn: document.getElementById("play-again-btn"),
  toastContainer: document.getElementById("toast-container"),
  storyCanvas: document.getElementById("story-canvas"),
  confettiCanvas: document.getElementById("confetti-canvas"),
  heartsBg: document.getElementById("hearts-bg"),
  soundToggleBtn: document.getElementById("sound-toggle-btn"),
  notifPopupContainer: document.getElementById("notif-popup-container"),
  
  // Love Radar Gauge fills & values
  gaugeHope: document.getElementById("gauge-hope"),
  gaugeHopeVal: document.getElementById("gauge-hope-val"),
  gaugeReality: document.getElementById("gauge-reality"),
  gaugeRealityVal: document.getElementById("gauge-reality-val"),
  gaugeDelusion: document.getElementById("gauge-delusion"),
  gaugeDelusionVal: document.getElementById("gauge-delusion-val"),
  gaugeChemistry: document.getElementById("gauge-chemistry"),
  gaugeChemistryVal: document.getElementById("gauge-chemistry-val"),
  gaugeTexting: document.getElementById("gauge-texting"),
  gaugeTextingVal: document.getElementById("gauge-texting-val"),
  gaugeGreen: document.getElementById("gauge-green"),
  gaugeGreenVal: document.getElementById("gauge-green-val"),
  gaugeRed: document.getElementById("gauge-red"),
  gaugeRedVal: document.getElementById("gauge-red-val"),
  
  // Bento
  bentoDelusion: document.getElementById("report-delusion"),
  bentoOverthinking: document.getElementById("report-overthinking"),
  bentoTextFirst: document.getElementById("report-text-first"),
  bentoDoubleText: document.getElementById("report-double-text"),
  bentoStatus: document.getElementById("report-status"),
  bentoRealityCheck: document.getElementById("report-reality-check"),
  
  // Timeline
  timelineTomorrow: document.getElementById("timeline-tomorrow"),
  timeline3days: document.getElementById("timeline-3days"),
  timelineNextweek: document.getElementById("timeline-nextweek"),
  timelineNextmonth: document.getElementById("timeline-nextmonth"),
  
  // Rank/Unlockable
  userLevel: document.getElementById("user-level"),
  userTitle: document.getElementById("user-title"),
  levelProgress: document.getElementById("level-progress"),
  levelProgressText: document.getElementById("level-progress-text"),
  
  // Easter egg reboot / ok button
  crashRebootBtn: document.getElementById("crash-reboot-btn"),
  plotTwistOkBtn: document.getElementById("plot-twist-ok-btn"),
  
  // Card Preview Modal Elements
  cardPreviewModal: document.getElementById("card-preview-modal"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  modalCardImage: document.getElementById("modal-card-image")
};

// --- 7. INITIALIZATION ---
window.addEventListener("DOMContentLoaded", () => {
  initHearts();
  setupEventListeners();
  loadSavedData();
  setupAutoSave();
});

// --- 8. AUDIO SYNTH ENGINE (Web Audio API) ---
function initAudio() {
  if (audioCtx) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  audioCtx = new AudioContextClass();
}

// Proactively resume Web Audio Context on first user interaction to eliminate autoplay latency
const resumeAudioContext = () => {
  initAudio();
  if (audioCtx) {
    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(() => {
        document.removeEventListener("click", resumeAudioContext);
        document.removeEventListener("touchstart", resumeAudioContext);
      });
    } else if (audioCtx.state === "running") {
      document.removeEventListener("click", resumeAudioContext);
      document.removeEventListener("touchstart", resumeAudioContext);
    }
  }
};
document.addEventListener("click", resumeAudioContext, { passive: true });
document.addEventListener("touchstart", resumeAudioContext, { passive: true });

function playSound(type) {
  if (isMuted) return;
  try {
    initAudio();
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    
    const time = audioCtx.currentTime;
    
    switch (type) {
      case "pop": // Heart/Option click pop
        {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(150, time);
          osc.frequency.exponentialRampToValueAtTime(650, time + 0.12);
          
          gain.gain.setValueAtTime(0.25, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.12);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(time);
          osc.stop(time + 0.13);
        }
        break;
        
      case "unlock": // Achievement badge unlock
        {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          
          const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Triumphant arpeggio)
          notes.forEach((freq, i) => {
            osc.frequency.setValueAtTime(freq, time + i * 0.08);
          });
          
          gain.gain.setValueAtTime(0.2, time);
          gain.gain.setValueAtTime(0.2, time + 0.28);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.35);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(time);
          osc.stop(time + 0.36);
        }
        break;
        
      case "drumroll": // Drum roll prior to reveal
        {
          const bufferSize = audioCtx.sampleRate * 1.5; // 1.5s drum roll
          const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }
          
          const noise = audioCtx.createBufferSource();
          noise.buffer = buffer;
          
          // Lowpass filter to make noise sound like a roll
          const filter = audioCtx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(250, time);
          filter.frequency.linearRampToValueAtTime(400, time + 1.2);
          
          const gain = audioCtx.createGain();
          gain.gain.setValueAtTime(0.01, time);
          gain.gain.linearRampToValueAtTime(0.12, time + 1.2);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 1.4);
          
          noise.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          noise.start(time);
          noise.stop(time + 1.5);
          
          // Synthesize rimshot at the end
          setTimeout(() => {
            if (isMuted) return;
            const shot = audioCtx.createOscillator();
            const shotGain = audioCtx.createGain();
            shot.type = "sine";
            shot.frequency.setValueAtTime(180, audioCtx.currentTime);
            shot.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.1);
            
            shotGain.gain.setValueAtTime(0.3, audioCtx.currentTime);
            shotGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
            
            shot.connect(shotGain);
            shotGain.connect(audioCtx.destination);
            shot.start();
            shot.stop(audioCtx.currentTime + 0.11);
          }, 1200);
        }
        break;
        
      case "roast": // Descent comic slide
        {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sawtooth";
          
          // Descending slide
          osc.frequency.setValueAtTime(400, time);
          osc.frequency.linearRampToValueAtTime(150, time + 0.6);
          
          // Lowpass filter sweep
          const filter = audioCtx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(600, time);
          filter.frequency.linearRampToValueAtTime(200, time + 0.6);
          
          gain.gain.setValueAtTime(0.12, time);
          gain.gain.linearRampToValueAtTime(0.12, time + 0.4);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.6);
          
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(time);
          osc.stop(time + 0.61);
        }
        break;
        
      case "reveal": // Result reveal chord chime
        {
          const freqs = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5
          const oscs = [];
          const masterGain = audioCtx.createGain();
          masterGain.gain.setValueAtTime(0.05, time);
          masterGain.gain.exponentialRampToValueAtTime(0.001, time + 1.6);
          masterGain.connect(audioCtx.destination);
          
          freqs.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, time + idx * 0.05); // slightly staggered chord
            
            const delayGain = audioCtx.createGain();
            delayGain.gain.setValueAtTime(0.2, time + idx * 0.05);
            delayGain.gain.exponentialRampToValueAtTime(0.001, time + 1.2 + idx * 0.05);
            
            osc.connect(delayGain);
            delayGain.connect(masterGain);
            osc.start(time + idx * 0.05);
            osc.stop(time + 1.7);
          });
        }
        break;
        
      case "reset": // Descending swoosh
        {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(600, time);
          osc.frequency.exponentialRampToValueAtTime(150, time + 0.35);
          
          gain.gain.setValueAtTime(0.18, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.35);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(time);
          osc.stop(time + 0.36);
        }
        break;
    }
  } catch (e) {
    console.error("Audio synthesiser issue: ", e);
  }
}

// --- 9. EVENT LISTENERS ---
function setupEventListeners() {
  // Sound Toggle Button
  elements.soundToggleBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (isMuted) {
      elements.soundToggleBtn.innerHTML = '<span class="sound-icon">🔇</span>';
      elements.soundToggleBtn.setAttribute("aria-label", "Toggle Sound (Muted)");
    } else {
      elements.soundToggleBtn.innerHTML = '<span class="sound-icon">🔊</span>';
      elements.soundToggleBtn.setAttribute("aria-label", "Toggle Sound (Unmuted)");
      // Play a quick test sound to verify context
      playSound("pop");
    }
  });

  // Start Quiz
  elements.startBtn.addEventListener("click", () => {
    userName = elements.userInput.value.trim();
    crushName = elements.crushInput.value.trim();
    
    if (!userName) {
      showToast("💖 Enter your name first!");
      elements.userInput.focus();
      return;
    }
    if (!crushName) {
      showToast("💖 Enter their name to start analysis!");
      elements.crushInput.focus();
      return;
    }
    
    // Genders selection
    const uGenderRadio = document.querySelector('input[name="user-gender"]:checked');
    userGender = uGenderRadio ? uGenderRadio.value : "other";
    
    const cGenderRadio = document.querySelector('input[name="crush-gender"]:checked');
    crushGender = cGenderRadio ? cGenderRadio.value : "other";
    
    relationshipType = elements.relationshipSelect.value;
    
    playSound("pop");
    // Animate button push
    elements.startBtn.style.transform = "scale(0.95)";
    setTimeout(() => {
      elements.startBtn.style.transform = "";
      goToScreen("quiz");
      startQuiz();
    }, 150);
  });

  // Handle enter key on inputs
  elements.userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      elements.startBtn.click();
    }
  });
  elements.crushInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      elements.startBtn.click();
    }
  });

  // Back to Landing or Previous Question
  elements.backToLandingBtn.addEventListener("click", () => {
    playSound("reset");
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      const prevPoints = selectedPointsHistory.pop() || 0;
      userScore -= prevPoints;
      loadQuestion();
    } else {
      goToScreen("landing");
    }
  });

  // Play Again
  elements.playAgainBtn.addEventListener("click", () => {
    playSound("reset");
    resetState();
    goToScreen("landing");
  });

  // Share Link
  elements.shareBtn.addEventListener("click", handleShare);

  // Download Social Card
  elements.downloadBtn.addEventListener("click", downloadSocialCard);

  // Reboot terminal button (Easter Egg restart)
  elements.crashRebootBtn.addEventListener("click", () => {
    playSound("reset");
    resetState();
    goToScreen("landing");
  });

  // Plot twist restart
  elements.plotTwistOkBtn.addEventListener("click", () => {
    playSound("reset");
    resetState();
    goToScreen("landing");
  });

  // Card Preview Modal Close listeners
  elements.closeModalBtn.addEventListener("click", () => {
    elements.cardPreviewModal.classList.remove("active");
  });
  elements.cardPreviewModal.addEventListener("click", (e) => {
    if (e.target === elements.cardPreviewModal) {
      elements.cardPreviewModal.classList.remove("active");
    }
  });
}

// --- 10. FLOW CONTROL ---
function goToScreen(screenName) {
  Object.values(screens).forEach(screen => {
    screen.classList.remove("active");
  });
  screens[screenName].classList.add("active");
}

function startQuiz() {
  currentQuestionIndex = 0;
  userScore = 0;
  selectedPointsHistory = [];
  loadQuestion();
}

function loadQuestion() {
  selectedOptionPoints = null;
  const q = QUESTIONS[currentQuestionIndex];
  
  // Update Header progress
  const progressPercent = Math.round((currentQuestionIndex / QUESTIONS.length) * 100);
  elements.progressBar.style.width = `${progressPercent}%`;
  elements.progressBar.setAttribute("aria-valuenow", progressPercent);
  elements.progressText.textContent = `Q ${currentQuestionIndex + 1}/${QUESTIONS.length}`;
  
  // Render question text
  elements.questionText.textContent = q.text;
  
  // Render options
  elements.optionsContainer.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt.text;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");
    
    btn.addEventListener("click", () => {
      playSound("pop");
      const previouslySelected = elements.optionsContainer.querySelector(".selected");
      if (previouslySelected) {
        previouslySelected.classList.remove("selected");
        previouslySelected.setAttribute("aria-checked", "false");
      }
      btn.classList.add("selected");
      btn.setAttribute("aria-checked", "true");
      selectedOptionPoints = opt.points;
      
      // Delay transition for micro-interaction feel
      setTimeout(() => {
        userScore += selectedOptionPoints;
        selectedPointsHistory.push(selectedOptionPoints);
        currentQuestionIndex++;
        if (currentQuestionIndex < QUESTIONS.length) {
          loadQuestion();
        } else {
          elements.progressBar.style.width = "100%";
          elements.progressBar.setAttribute("aria-valuenow", 100);
          setTimeout(() => {
            goToScreen("analysis");
            runAIAnalysis();
          }, 300);
        }
      }, 350);
    });
    
    elements.optionsContainer.appendChild(btn);
  });
}

// --- 11. AI ANALYSIS SCANNER WITH NOTIFICATIONS ---
function runAIAnalysis() {
  const duration = 5000; // 5 seconds analysis
  const start = performance.now();
  
  // Play initial drumroll
  playSound("drumroll");

  // Notifications Intervals (1s, 2s, 3s, 4s)
  const notifTimes = [1000, 2200, 3400, 4400];
  const activeNotifs = [...NOTIFICATIONS];
  shuffleArray(activeNotifs);

  notifTimes.forEach((delayTime, idx) => {
    setTimeout(() => {
      if (screens.analysis.classList.contains("active")) {
        spawnFakePopup(activeNotifs[idx]);
        playSound("pop");
      }
    }, delayTime);
  });

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const percent = Math.floor(progress * 100);
    
    elements.analysisProgressBar.style.width = `${percent}%`;
    
    // Status text update
    const statusIndex = Math.min(Math.floor((percent / 100) * THOUGHTS.length), THOUGHTS.length - 1);
    elements.analysisStatus.textContent = THOUGHTS[statusIndex];
    elements.analysisThoughts.textContent = `[CPU_CORE]: ${THOUGHTS[(statusIndex + 2) % THOUGHTS.length]}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      setTimeout(() => {
        // Trigger results OR low-probability Easter Eggs!
        evalResultsTrigger();
      }, 600);
    }
  }
  
  requestAnimationFrame(update);
}

function spawnFakePopup(message) {
  const notif = document.createElement("div");
  notif.className = "notif-popup";
  
  const icon = document.createElement("span");
  icon.className = "notif-icon";
  icon.textContent = "🤖";
  
  const text = document.createElement("span");
  text.textContent = message;
  
  notif.appendChild(icon);
  notif.appendChild(text);
  elements.notifPopupContainer.appendChild(notif);
  
  setTimeout(() => {
    notif.remove();
  }, 2900);
}

// --- 12. EASTER EGGS EVALUATION ---
function evalResultsTrigger() {
  const dice = Math.random(); // Range: 0 to 1

  if (dice < 0.001) { // 0.1% chance: Text Them Now (Plot twist override)
    goToPlotTwistScreen("IMPOSSIBLE MOMENT! 📲", "Go text them right now.", "The algorithm has computed that you are wasting your time. There is a 99.9% chance they want to hear from you. Stop hiding behind this quiz and send a message.");
  } else if (dice < 0.006) { // 0.5% chance: AI Crash Screen
    goToCrashScreen();
  } else if (dice < 0.016) { // 1.0% chance: They actually like you Plot Twist
    goToPlotTwistScreen("PLOT TWIST! ✨", "They actually like you.", "Impossible. The AI scanners computed a genuine raw connection. There is literally no reason for you to be taking this quiz. We detected 0% friendzone resistance.");
  } else {
    // Normal results screen
    goToScreen("result");
    revealResults();
  }
}

function goToCrashScreen() {
  goToScreen("crash");
  playSound("roast");
}

function goToPlotTwistScreen(title, subtitle, explanation) {
  document.getElementById("plot-twist-title").textContent = title;
  document.getElementById("plot-twist-subtitle").textContent = subtitle;
  document.getElementById("plot-twist-explanation").textContent = explanation;
  
  goToScreen("plotTwist");
  playSound("reveal");
}

// --- 13. REVEAL RESULTS (SCORE, GAUGES, REPORT) ---
function revealResults() {
  // Increment attempt rank count
  attemptsCount++;
  localStorage.setItem("love_quiz_attempts", attemptsCount);

  // Calculate score percentage
  const maxScore = QUESTIONS.length * 3;
  let percent = Math.round((userScore / maxScore) * 100);
  const variance = Math.floor(Math.random() * 7) - 3; // organic variance +/- 3%
  percent = Math.max(0, Math.min(100, percent + variance));
  
  const tier = TIERS.find(t => percent >= t.minScore) || TIERS[TIERS.length - 1];

  // Pick random 3 roasts from pool
  const roastsPool = [...ROASTS];
  shuffleArray(roastsPool);
  selectedRoasts = roastsPool.slice(0, 3);
  
  // Pick random 2 badges
  const badgesPool = [...BADGES];
  shuffleArray(badgesPool);
  selectedBadges = badgesPool.slice(0, 2);

  // Populate HTML Title & texts
  elements.resultTitle.textContent = tier.title.replace("They", crushName);
  elements.resultExplanation.textContent = tier.explanation;

  // Append Badges
  elements.badgesContainer.innerHTML = "";
  selectedBadges.forEach((badge, idx) => {
    const badgeSpan = document.createElement("span");
    badgeSpan.className = "badge-item";
    badgeSpan.textContent = badge;
    badgeSpan.style.animationDelay = `${idx * 0.15}s`;
    elements.badgesContainer.appendChild(badgeSpan);
  });

  // Append Roasts
  elements.roastsContainer.innerHTML = "";
  selectedRoasts.forEach(roast => {
    const roastLine = document.createElement("div");
    roastLine.className = "roast-card-line";
    roastLine.textContent = `💀 ${roast}`;
    elements.roastsContainer.appendChild(roastLine);
  });

  // Reset circle fill & score text
  elements.scoreNumber.textContent = "0%";
  elements.scoreCircleFill.style.strokeDashoffset = "440";

  // Stagger anim for compatibility reveal
  setTimeout(() => {
    playSound("reveal");
    
    // Circle offset animation
    const circleCircumference = 440;
    const offset = circleCircumference - (percent / 100) * circleCircumference;
    elements.scoreCircleFill.style.strokeDashoffset = offset;
    
    // Text count-up animation
    let count = 0;
    const countDuration = 2000;
    const countStart = performance.now();
    
    function countUpdate(time) {
      const elapsed = time - countStart;
      const progress = Math.min(elapsed / countDuration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // Decelerating count
      count = Math.floor(easeProgress * percent);
      elements.scoreNumber.textContent = `${count}%`;
      
      if (progress < 1) {
        requestAnimationFrame(countUpdate);
      } else {
        elements.scoreNumber.textContent = `${percent}%`;
        startConfetti();
        // Animate radar gauges after score settles
        setTimeout(() => {
          animateLoveRadar(percent);
          animateBentoReport(percent);
          animateTimeline(percent);
          animateLevelWidget();
        }, 300);
      }
    }
    
    requestAnimationFrame(countUpdate);
  }, 400);
}

// --- 14. LOVE RADAR ANIMATOR ---
function animateLoveRadar(percent) {
  // Generate customized values for meters driven by compatibility score
  let hope, reality, delusion, chemistry, texting, green, red;
  
  if (percent >= 85) { // Obsessed
    hope = clampValue(percent + Math.floor(Math.random() * 5), 100);
    reality = clampValue(100 - percent + Math.floor(Math.random() * 8), 100);
    delusion = clampValue(100 - reality, 100);
    chemistry = clampValue(percent - Math.floor(Math.random() * 5), 100);
    texting = Math.floor(Math.random() * 20) + 75; // Balanced / Them first
    green = Math.floor(Math.random() * 15) + 80;
    red = Math.floor(Math.random() * 10) + 5;
  } else if (percent >= 60) { // Crushing
    hope = Math.floor(Math.random() * 15) + 75;
    reality = Math.floor(Math.random() * 20) + 40;
    delusion = Math.floor(Math.random() * 20) + 50;
    chemistry = Math.floor(Math.random() * 15) + 65;
    texting = Math.floor(Math.random() * 20) + 55;
    green = Math.floor(Math.random() * 20) + 60;
    red = Math.floor(Math.random() * 20) + 20;
  } else if (percent >= 35) { // Danger Zone
    hope = Math.floor(Math.random() * 25) + 50;
    reality = Math.floor(Math.random() * 20) + 60;
    delusion = Math.floor(Math.random() * 25) + 65;
    chemistry = Math.floor(Math.random() * 20) + 35;
    texting = Math.floor(Math.random() * 25) + 25; // Mostly you first
    green = Math.floor(Math.random() * 25) + 30;
    red = Math.floor(Math.random() * 25) + 55;
  } else { // Friendzone / Colder
    hope = Math.floor(Math.random() * 25) + 20;
    reality = Math.floor(Math.random() * 10) + 85;
    delusion = Math.floor(Math.random() * 20) + 10;
    chemistry = Math.floor(Math.random() * 15) + 5;
    texting = Math.floor(Math.random() * 15) + 5; // 100% you double-texting
    green = Math.floor(Math.random() * 15) + 10;
    red = Math.floor(Math.random() * 15) + 80;
  }

  const meters = [
    { fill: elements.gaugeHope, text: elements.gaugeHopeVal, val: hope },
    { fill: elements.gaugeReality, text: elements.gaugeRealityVal, val: reality },
    { fill: elements.gaugeDelusion, text: elements.gaugeDelusionVal, val: delusion },
    { fill: elements.gaugeChemistry, text: elements.gaugeChemistryVal, val: chemistry },
    { fill: elements.gaugeTexting, text: elements.gaugeTextingVal, val: texting },
    { fill: elements.gaugeGreen, text: elements.gaugeGreenVal, val: green },
    { fill: elements.gaugeRed, text: elements.gaugeRedVal, val: red }
  ];

  // Staggered gauges animation
  meters.forEach((m, idx) => {
    setTimeout(() => {
      m.fill.style.width = `${m.val}%`;
      countUpGaugeText(m.text, m.val);
      playSound("pop");
    }, idx * 180);
  });
}

function countUpGaugeText(targetEl, finalVal) {
  let count = 0;
  const dur = 800;
  const start = performance.now();
  
  function step(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / dur, 1);
    count = Math.floor(progress * finalVal);
    targetEl.textContent = `${count}%`;
    
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      targetEl.textContent = `${finalVal}%`;
    }
  }
  requestAnimationFrame(step);
}

// --- 15. AI PERSONALITY REPORT BENTO ANIMATOR ---
function animateBentoReport(percent) {
  let status, delusion, overthinking, textFirst, doubleText, checkBadge;
  
  if (percent >= 85) {
    status = "Highly Compliant (obsessed)";
    delusion = "98%";
    overthinking = "Extreme";
    textFirst = "94%";
    doubleText = "3%";
    checkBadge = "LOW RISK";
  } else if (percent >= 60) {
    status = "Optimistic connection sparks";
    delusion = "75%";
    overthinking = "High";
    textFirst = "62%";
    doubleText = "35%";
    checkBadge = "MODERATE";
  } else if (percent >= 35) {
    status = "Complicated (mostly by you)";
    delusion = "97%";
    overthinking = "Extreme";
    textFirst = "12%";
    doubleText = "99%";
    checkBadge = "URGENT";
  } else {
    status = "Severe Friendzone Dead-lock";
    delusion = "15%";
    overthinking = "Devastating";
    textFirst = "0.5%";
    doubleText = "100%";
    checkBadge = "CRITICAL";
  }

  // Populate bento texts
  elements.bentoStatus.textContent = status;
  elements.bentoDelusion.textContent = delusion;
  elements.bentoOverthinking.textContent = overthinking;
  elements.bentoTextFirst.textContent = textFirst;
  elements.bentoDoubleText.textContent = doubleText;
  
  elements.bentoRealityCheck.textContent = checkBadge;
  elements.bentoRealityCheck.className = `bento-status-badge badge-urgent`;
  
  // Custom badges color tint
  if (checkBadge === "LOW RISK") {
    elements.bentoRealityCheck.style.background = "rgba(76, 175, 80, 0.15)";
    elements.bentoRealityCheck.style.borderColor = "rgba(76, 175, 80, 0.4)";
    elements.bentoRealityCheck.style.color = "#4caf50";
  } else if (checkBadge === "MODERATE") {
    elements.bentoRealityCheck.style.background = "rgba(255, 152, 0, 0.15)";
    elements.bentoRealityCheck.style.borderColor = "rgba(255, 152, 0, 0.4)";
    elements.bentoRealityCheck.style.color = "#ff9800";
  } else {
    elements.bentoRealityCheck.style.background = "";
    elements.bentoRealityCheck.style.borderColor = "";
    elements.bentoRealityCheck.style.color = "";
  }
}

// --- 16. TIMELINE GENERATOR ---
function animateTimeline(percent) {
  let tomorrow, threeDays, nextWeek, nextMonth;
  
  if (percent >= 85) {
    tomorrow = "You'll look at your chat window, see 'Typing...', and drop your phone.";
    threeDays = "You'll reread their paragraphs, checking for secret micro-messages.";
    nextWeek = "They will ask you out, and you will proceed to try on 47 different outfits.";
    nextMonth = "You will both take this quiz together, and double your level.";
  } else if (percent >= 60) {
    tomorrow = "You'll check if they viewed your story before brushing your teeth.";
    threeDays = "You'll craft a text reply, delete it, rewrite it, and ask 3 friends to review.";
    nextWeek = "You will run into them 'by accident' at their favorite coffee shop.";
    nextMonth = "You'll make your move, or risk watching them start dating their coworker.";
  } else if (percent >= 35) {
    tomorrow = "You'll stare at their avatar, hoping for a green 'active' status indicator.";
    threeDays = "You'll analyze a 'lol' reply like it's a code key from a spy mission.";
    nextWeek = "You will compose a 600-word paragraph declaration of love, then delete it.";
    nextMonth = "You'll retake this quiz hoping the algorithm updates your score.";
  } else {
    tomorrow = "You will check their location on Snapchat and feel a sudden chilling draft.";
    threeDays = "They'll tell you about their new crush, and you'll say 'wow so happy for you!'.";
    nextWeek = "You'll text them, and get a dry 'thanks for the homework help' text back.";
    nextMonth = "You'll finally delete their contact name, only to add it back 4 hours later.";
  }

  elements.timelineTomorrow.textContent = tomorrow;
  elements.timeline3days.textContent = threeDays;
  elements.timelineNextweek.textContent = nextWeek;
  elements.timelineNextmonth.textContent = nextMonth;
}

// --- 17. UNLOCKABLE RANKS PROGRESS ---
function animateLevelWidget() {
  const attempts = attemptsCount;
  const level = Math.floor((attempts - 1) / 5) + 1;
  const rankTitles = [
    { minLevel: 1, title: "Hopeless Romantic" },
    { minLevel: 5, title: "Professional Delulu" },
    { minLevel: 10, title: "Relationship Detective" },
    { minLevel: 20, title: "Master Overthinker" },
    { minLevel: 50, title: "Love Scientist" }
  ];
  
  const currentRank = [...rankTitles].reverse().find(r => level >= r.minLevel) || rankTitles[0];
  
  elements.userLevel.textContent = `Lvl ${level}`;
  elements.userTitle.textContent = currentRank.title;
  
  const runsInLevel = (attempts - 1) % 5;
  const levelPercent = Math.round((runsInLevel / 5) * 100);
  
  elements.levelProgress.style.width = `${levelPercent}%`;
  elements.levelProgressText.textContent = `${runsInLevel}/5 Runs to Level Up`;
  
  // Custom sounds for leveling benchmarks
  if (runsInLevel === 0 && attempts > 1) {
    setTimeout(() => {
      playSound("unlock");
      showToast(`🎉 Level Up! You are now Level ${level}!`);
    }, 1500);
  }
}

// --- 18. CONFETTI CANVAS PARTICLE SYSTEM ---
let confettiAnimationId = null;
function startConfetti() {
  const canvas = elements.confettiCanvas;
  canvas.classList.add("active");
  const ctx = canvas.getContext("2d");
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  const colors = ["#ff3b70", "#ff8da9", "#9c27b0", "#ba68c8", "#e91e63", "#ffd700"];
  const particles = [];
  const particleCount = 120;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height - height,
      r: Math.random() * 6 + 4,
      d: Math.random() * particleCount,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }

  let duration = 4000; // 4 seconds confetti burst
  let start = performance.now();

  function draw() {
    ctx.clearRect(0, 0, width, height);
    let elapsed = performance.now() - start;

    particles.forEach((p, idx) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x += Math.sin(p.tiltAngle);
      p.tilt = Math.sin(p.tiltAngle - idx/3) * 15;

      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();

      if (p.y > height && elapsed < duration) {
        particles[idx] = {
          x: Math.random() * width,
          y: -20,
          r: p.r,
          d: p.d,
          color: p.color,
          tilt: p.tilt,
          tiltAngleIncremental: p.tiltAngleIncremental,
          tiltAngle: p.tiltAngle
        };
      }
    });

    if (elapsed < duration + 2000) {
      confettiAnimationId = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, width, height);
      canvas.classList.remove("active");
    }
  }

  if (confettiAnimationId) {
    cancelAnimationFrame(confettiAnimationId);
  }
  confettiAnimationId = requestAnimationFrame(draw);
}

// --- 19. SHARING UTILITIES ---
function handleShare() {
  const shareText = `Are they obsessed or friendzoned? I roasted our ${relationshipType.toLowerCase()} connection (${userName} + ${crushName}) and got ${elements.scoreNumber.textContent} compatibility! Reveal yours now:`;
  const shareUrl = window.location.href;

  if (navigator.share) {
    navigator.share({
      title: "Do They Love You? | Relationship Roaster",
      text: shareText,
      url: shareUrl
    })
    .then(() => showToast("✨ Shared successfully!"))
    .catch((err) => {
      if (err.name !== "AbortError") {
        copyToClipboard(shareUrl);
      }
    });
  } else {
    copyToClipboard(shareUrl);
  }
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text)
    .then(() => showToast("🔗 Link copied to clipboard!"))
    .catch(() => showToast("❌ Failed to copy link"));
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  elements.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2900);
}

// --- 20. SPOTIFY WRAPPED STORIES EXPORTER (CANVAS CARD) ---
function downloadSocialCard() {
  const canvas = elements.storyCanvas;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  
  // Audio chime
  playSound("pop");

  const finalScore = elements.scoreNumber.textContent;
  const badgeText = selectedBadges[0].toUpperCase();
  const targetName = (crushName || "MY CRUSH").toUpperCase();
  const primaryRoast = selectedRoasts[0];

  // Draw Background Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, "#100322");
  bgGrad.addColorStop(0.5, "#06020c");
  bgGrad.addColorStop(1, "#1c010d");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Mesh Glows
  const glow1 = ctx.createRadialGradient(width/2, 250, 0, width/2, 250, 600);
  glow1.addColorStop(0, "rgba(255, 59, 112, 0.16)");
  glow1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow1;
  ctx.beginPath();
  ctx.arc(width/2, 250, 600, 0, Math.PI * 2);
  ctx.fill();

  const glow2 = ctx.createRadialGradient(width/2, height - 350, 0, width/2, height - 350, 700);
  glow2.addColorStop(0, "rgba(156, 39, 176, 0.2)");
  glow2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow2;
  ctx.beginPath();
  ctx.arc(width/2, height - 350, 700, 0, Math.PI * 2);
  ctx.fill();

  // Fine Border Frame
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 14;
  ctx.strokeRect(35, 35, width - 70, height - 70);

  // SVG decorative elements
  ctx.fillStyle = "rgba(255, 59, 112, 0.22)";
  drawHeart(ctx, 180, 240, 45);
  ctx.fillStyle = "rgba(156, 39, 176, 0.25)";
  drawHeart(ctx, width - 220, height - 360, 65);
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  drawSparkle(ctx, 280, height - 420, 22);
  drawSparkle(ctx, width - 260, 310, 25);

  document.fonts.ready.then(() => {
    // Header
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    ctx.font = "800 24px 'Outfit', sans-serif";
    ctx.fillText("DO THEY LOVE ME?", width / 2, 130);
    
    ctx.fillStyle = "#ff5280";
    ctx.font = "800 20px 'Outfit', sans-serif";
    ctx.fillText("🔥 VIRAL DECODER REPORT", width / 2, 175);

    // Target name
    const nameY = 300;
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.font = "700 36px 'Quicksand', sans-serif";
    ctx.fillText(`${relationshipType.toUpperCase()} REPORT`, width / 2, nameY);
    
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 60px 'Outfit', sans-serif";
    const combinedNames = `${userName.toUpperCase()} + ${targetName}`;
    const cleanNames = combinedNames.length > 24 ? combinedNames.substring(0, 22) + "..." : combinedNames;
    ctx.fillText(cleanNames, width / 2, nameY + 75);

    // Double Bezel Score Card
    const cardY = 480;
    const cardW = 680;
    const cardH = 340;
    const cardX = (width - cardW) / 2;

    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 2;
    roundRect(ctx, cardX, cardY, cardW, cardH, 40, true, true);

    ctx.fillStyle = "rgba(14, 6, 22, 0.85)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    roundRect(ctx, cardX + 12, cardY + 12, cardW - 24, cardH - 24, 30, true, true);

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 135px 'Outfit', sans-serif";
    ctx.fillText(finalScore, width / 2, cardY + 190);

    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.font = "700 24px 'Outfit', sans-serif";
    ctx.fillText("COMPATIBILITY SCORE", width / 2, cardY + 240);
    
    // Badge pill
    const badgeY = 920;
    ctx.fillStyle = "rgba(255, 215, 0, 0.15)";
    ctx.strokeStyle = "rgba(255, 215, 0, 0.4)";
    ctx.lineWidth = 3;
    const badgeW = 540;
    const badgeH = 75;
    const badgeX = (width - badgeW) / 2;
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 100, true, true);
    
    ctx.fillStyle = "#ffd700";
    ctx.font = "800 24px 'Outfit', sans-serif";
    ctx.fillText(badgeText, width / 2, badgeY + 47);

    // Roast heading
    ctx.fillStyle = "#ff5280";
    ctx.font = "900 36px 'Outfit', sans-serif";
    ctx.fillText("Savage Roast", width / 2, 1080);

    // Draw wrapped Roast Paragraph
    ctx.fillStyle = "#ff9fb4";
    ctx.font = "600 32px 'Quicksand', sans-serif";
    wrapText(ctx, `"${primaryRoast}"`, width / 2, 1150, 720, 48);

    // Draw Mock QR code to drive virality
    const qrSize = 180;
    const qrX = (width - qrSize) / 2;
    const qrY = height - 380;
    
    // QR container card
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    roundRect(ctx, qrX - 20, qrY - 20, qrSize + 40, qrSize + 40, 24, true, true);
    
    // QR outer boundary
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrX, qrY, qrSize, qrSize);
    
    // Draw some mock QR patterns (corners & centers)
    ctx.fillStyle = "#000000";
    // Top-Left corner block
    ctx.fillRect(qrX + 15, qrY + 15, 45, 45);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrX + 25, qrY + 25, 25, 25);
    ctx.fillStyle = "#000000";
    ctx.fillRect(qrX + 30, qrY + 30, 15, 15);
    
    // Top-Right corner block
    ctx.fillRect(qrX + qrSize - 60, qrY + 15, 45, 45);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrX + qrSize - 50, qrY + 25, 25, 25);
    ctx.fillStyle = "#000000";
    ctx.fillRect(qrX + qrSize - 45, qrY + 30, 15, 15);

    // Bottom-Left corner block
    ctx.fillRect(qrX + 15, qrY + qrSize - 60, 45, 45);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrX + 25, qrY + qrSize - 50, 25, 25);
    ctx.fillStyle = "#000000";
    ctx.fillRect(qrX + 30, qrY + qrSize - 45, 15, 15);

    // Random scattered noise patterns
    ctx.fillStyle = "#000000";
    ctx.fillRect(qrX + 80, qrY + 20, 20, 10);
    ctx.fillRect(qrX + 70, qrY + 40, 15, 20);
    ctx.fillRect(qrX + 100, qrY + 60, 25, 15);
    ctx.fillRect(qrX + 20, qrY + 80, 40, 10);
    ctx.fillRect(qrX + 80, qrY + 90, 15, 30);
    ctx.fillRect(qrX + 110, qrY + 110, 30, 20);
    ctx.fillRect(qrX + 130, qrY + 40, 15, 15);
    ctx.fillRect(qrX + 50, qrY + 130, 40, 15);
    ctx.fillRect(qrX + 100, qrY + 140, 40, 20);

    // QR Label
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    ctx.font = "800 20px 'Outfit', sans-serif";
    ctx.fillText("SCAN TO ROAST YOURSELF", width / 2, height - 140);

    // Footer
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    ctx.font = "700 24px 'Outfit', sans-serif";
    ctx.fillText("PLAY AT: DOTHEYLOVEME.COM", width / 2, height - 85);

    // Set image source and show modal
    const image = canvas.toDataURL("image/png");
    elements.modalCardImage.src = image;
    elements.cardPreviewModal.classList.add("active");
    elements.cardPreviewModal.setAttribute("aria-hidden", "false");
    
    // Fallback: Try direct download on desktop browsers
    if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      const link = document.createElement("a");
      link.download = `love_analyzer_${targetName.toLowerCase()}.png`;
      link.href = image;
      link.click();
      showToast("💾 Share card downloaded!");
    } else {
      showToast("📸 Tap & hold to save image!");
    }
  });
}

// Canvas Drawings Helpers
function roundRect(ctx, x, y, width, height, radius = 5, fill = false, stroke = true) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function drawHeart(ctx, fromx, fromy, lw) {
  const x = fromx;
  const y = fromy;
  const width = lw;
  const height = lw;
  ctx.beginPath();
  ctx.moveTo(x, y + height / 4);
  ctx.quadraticCurveTo(x, y, x + width / 2, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + height / 4);
  ctx.quadraticCurveTo(x + width, y + height / 2, x + width / 2, y + height * 0.85);
  ctx.quadraticCurveTo(x, y + height / 2, x, y + height / 4);
  ctx.closePath();
  ctx.fill();
}

function drawSparkle(ctx, x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.closePath();
  ctx.fill();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  
  for (let n = 0; n < words.length; n++) {
    let testLine = line + words[n] + " ";
    let metrics = ctx.measureText(testLine);
    let testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
}

// --- 21. FLOATING HEARTS SYSTEM ---
function initHearts() {
  const heartCount = 12;
  const colors = ["#ff3b70", "#ff4b72", "#e91e63", "#9c27b0", "#8e24aa"];
  
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    heart.setAttribute("viewBox", "0 0 24 24");
    heart.setAttribute("class", "floating-heart");
    
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z");
    heart.appendChild(path);
    
    resetHeartStyle(heart, colors);
    elements.heartsBg.appendChild(heart);
  }
}

function resetHeartStyle(heart, colors) {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const randomSize = Math.floor(Math.random() * 24) + 12;
  const randomLeft = Math.floor(Math.random() * 100);
  const randomDelay = Math.random() * 8;
  const randomDrift = Math.floor(Math.random() * 120) - 60;
  const randomRotation = Math.floor(Math.random() * 360) + 180;
  const randomScale = (Math.random() * 0.8) + 0.6;
  const randomDuration = (Math.random() * 4) + 6;
  
  heart.style.fill = randomColor;
  heart.style.width = `${randomSize}px`;
  heart.style.height = `${randomSize}px`;
  heart.style.left = `${randomLeft}%`;
  heart.style.animationDelay = `${randomDelay}s`;
  heart.style.animationDuration = `${randomDuration}s`;
  heart.style.setProperty("--drift", `${randomDrift}px`);
  heart.style.setProperty("--rotation", `${randomRotation}deg`);
  heart.style.setProperty("--scale", `${randomScale}`);
  
  heart.addEventListener("animationiteration", () => {
    const rDelay = Math.random() * 2;
    const rLeft = Math.floor(Math.random() * 100);
    const rDrift = Math.floor(Math.random() * 120) - 60;
    heart.style.left = `${rLeft}%`;
    heart.style.animationDelay = `${rDelay}s`;
    heart.style.setProperty("--drift", `${rDrift}px`);
  }, { once: false });
}

// --- 22. UTILITIES ---
function resetState() {
  userName = "";
  crushName = "";
  userGender = "";
  crushGender = "";
  relationshipType = "";
  currentQuestionIndex = 0;
  userScore = 0;
  selectedOptionPoints = null;
  selectedRoasts = [];
  selectedBadges = [];
  selectedPointsHistory = [];
  
  elements.userInput.value = "";
  elements.crushInput.value = "";
  elements.progressBar.style.width = "0%";
  elements.progressBar.setAttribute("aria-valuenow", 0);
  elements.progressText.textContent = "Q 1/15";
  
  // Clear gauges widths and text values
  const fills = [
    elements.gaugeHope, elements.gaugeReality, elements.gaugeDelusion,
    elements.gaugeChemistry, elements.gaugeTexting, elements.gaugeGreen,
    elements.gaugeRed
  ];
  fills.forEach(fill => fill.style.width = "0%");
  
  const texts = [
    elements.gaugeHopeVal, elements.gaugeRealityVal, elements.gaugeDelusionVal,
    elements.gaugeChemistryVal, elements.gaugeTextingVal, elements.gaugeGreenVal,
    elements.gaugeRedVal
  ];
  texts.forEach(text => text.textContent = "0%");

  // Cancel animations
  if (confettiAnimationId) {
    cancelAnimationFrame(confettiAnimationId);
    confettiAnimationId = null;
  }
  const canvas = elements.confettiCanvas;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  canvas.classList.remove("active");

  elements.cardPreviewModal.classList.remove("active");
  elements.cardPreviewModal.setAttribute("aria-hidden", "true");
}

function clampValue(val, max) {
  return Math.max(0, Math.min(max, val));
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Console developer overrides to force trigger Easter Eggs for testing
window.triggerCrash = () => {
  goToCrashScreen();
};

window.triggerPlotTwist = () => {
  goToPlotTwistScreen("PLOT TWIST! ✨", "They actually like you.", "Forced testing plot twist simulation.");
};

// --- 23. AUTO SAVE DETAILS SYSTEM ---
function loadSavedData() {
  const savedUserName = localStorage.getItem("love_quiz_user_name");
  if (savedUserName) {
    elements.userInput.value = savedUserName;
  }
  
  const savedCrushName = localStorage.getItem("love_quiz_crush_name");
  if (savedCrushName) {
    elements.crushInput.value = savedCrushName;
  }
  
  const savedUserGender = localStorage.getItem("love_quiz_user_gender");
  if (savedUserGender) {
    const radio = document.querySelector(`input[name="user-gender"][value="${savedUserGender}"]`);
    if (radio) radio.checked = true;
  }
  
  const savedCrushGender = localStorage.getItem("love_quiz_crush_gender");
  if (savedCrushGender) {
    const radio = document.querySelector(`input[name="crush-gender"][value="${savedCrushGender}"]`);
    if (radio) radio.checked = true;
  }
  
  const savedRelationshipType = localStorage.getItem("love_quiz_relationship_type");
  if (savedRelationshipType) {
    elements.relationshipSelect.value = savedRelationshipType;
  }
}

function setupAutoSave() {
  elements.userInput.addEventListener("input", () => {
    localStorage.setItem("love_quiz_user_name", elements.userInput.value);
  });
  
  elements.crushInput.addEventListener("input", () => {
    localStorage.setItem("love_quiz_crush_name", elements.crushInput.value);
  });
  
  document.querySelectorAll('input[name="user-gender"]').forEach(radio => {
    radio.addEventListener("change", () => {
      localStorage.setItem("love_quiz_user_gender", radio.value);
    });
  });
  
  document.querySelectorAll('input[name="crush-gender"]').forEach(radio => {
    radio.addEventListener("change", () => {
      localStorage.setItem("love_quiz_crush_gender", radio.value);
    });
  });
  
  elements.relationshipSelect.addEventListener("change", () => {
    localStorage.setItem("love_quiz_relationship_type", elements.relationshipSelect.value);
  });
}
