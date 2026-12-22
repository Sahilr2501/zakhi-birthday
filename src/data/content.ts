/**
 * All personal copy for Zakhi's birthday site lives here.
 * Replace the sample lines, photo paths, and letters before you publish.
 */

export const site = {
  recipient: "Zakhi",
  sender: "Sahil",
  celebrationIso: "2027-01-03T00:00:00+05:30",
  celebrationLabel: "3 January 2027",
  timezoneLabel: "midnight IST",
} as const;

export const journey = [
  { id: "welcome", label: "Welcome", short: "Hello" },
  { id: "countdown", label: "Countdown", short: "Time" },
  { id: "celebration", label: "Celebration", short: "Wish" },
  { id: "scratch", label: "Scratch cards", short: "Notes" },
  { id: "memories", label: "Memories", short: "Photos" },
  { id: "quiz", label: "Love quiz", short: "Quiz" },
  { id: "letters", label: "Open when", short: "Letters" },
  { id: "finale", label: "Final letter", short: "Letter" },
] as const;

export type SectionId = (typeof journey)[number]["id"];

export const welcome = {
  kicker: "for you",
  title: site.recipient,
  from: `a birthday made by ${site.sender}`,
  intro:
    "8 chhote-chhote rooms, ek ke baad ek. Ek countdown, ek special wish, kuch notes jinhe scratch karke reveal kar sakte ho, aur sabse end mein tumhara intezaar karta hua ek pyaara sa letter. ❤️",
  enter: "Come in",
};

export const countdownCopy = {
  kicker: "still a little while",
  title: "Until your day",
  lead: `The clock is set for ${site.celebrationLabel}, ${site.timezoneLabel}.`,
  completeKicker: "the day is here",
  completeTitle: "It is your day",
  completeLead: `Midnight has arrived in India. Happy birthday, ${site.recipient}.`,
  units: [
    { key: "days", label: "Days" },
    { key: "hours", label: "Hours" },
    { key: "minutes", label: "Minutes" },
    { key: "seconds", label: "Seconds" },
  ] as const,
};

export const celebration = {
  kicker: "make a wish",
  title: `Happy birthday, ${site.recipient}`,
  lead: "The candles are yours. Blow them out whenever you are ready, and keep the wish.",
  blow: "Blow out the candles",
  again: "Light them again",
  confirmed: "Wish kept. I hope this year feels like you.",
};

export type ScratchCardContent = {
  id: string;
  cover: string;
  message: string;
};

export const scratchCards: ScratchCardContent[] = [
  {
    id: "closer",
    cover: "Look closer",
    message: "Mere din ka sabse best part aaj bhi wahi hota hai, jab mujhe tumse baat karne ka mauka milta hai. ❤️",
  },
  {
    id: "ordinary",
    cover: "An ordinary hour",
    message: "Mujhe humara woh peaceful wala time bahut pasand hai. Ek cup chai, koi achha sa song aur kahin jaane ki jaldi bhi nahi.",
  },
  {
    id: "notice",
    cover: "What I notice",
    message: "Tumhari smile sabse pehle tumhari aankhon mein dikhti hai. Aur main har baar usse notice karta hoon. 🥹",
  },
  {
    id: "promise",
    cover: "A small promise",
    message: "Mushkil dinon mein bhi main hamesha pyaar aur pyaar se samajhne wala raasta hi choose karunga.",
  },
  {
    id: "place",
    cover: "A place for you",
    message: "Mere plans mein, mere khaali waqt mein aur mere aane wale kal mein, tumhare liye hamesha jagah rahegi. ❤️",
  },
  {
    id: "again",
    cover: "Again and again",
    message: "Agar main apni life ki kisi ek achhi cheez ko dobara jee sakta, toh woh tumse milne ka pal hota. 💗",
  },
];

export type Memory = {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  placeholder: boolean;
};

export const memories: Memory[] = [
  {
    id: "favorite-frame",
    src: "/images/memories/favorite-frame.jpg",
    alt: "Soft pink placeholder for a favorite photo of Zakhi and Sahil",
    title: "Our favorite frame",
    caption: "Replace this with a photo you both love.",
    placeholder: true,
  },
  {
    id: "kept-smile",
    src: "/images/memories/kept-smile.jpg",
    alt: "Rose and cream placeholder for a photo of Zakhi smiling",
    title: "A smile I kept",
    caption: "Drop in the picture that still makes Sahil grin.",
    placeholder: true,
  },
  {
    id: "somewhere",
    src: "/images/memories/somewhere.jpg",
    alt: "Blush night-sky placeholder for a photo of a place you shared",
    title: "Somewhere we belong",
    caption: "A street, a room, a trip — any place that feels like yours.",
    placeholder: true,
  },
  {
    id: "little-moments",
    src: "/images/memories/little-moments.jpg",
    alt: "Romantic placeholder for a collection of little moments together",
    title: "Little moments, big memories",
    caption: "The smallest moments with you become my favourite memories.",
    placeholder: true,
  },
  {
    id: "together",
    src: "/images/memories/together.jpg",
    alt: "Blush pink placeholder for a couple's photo together",
    title: "Better together",
    caption: "Every picture feels special because you're in it.",
    placeholder: true,
  },
  {
    id: "forever-us",
    src: "/images/memories/forever-us.jpg",
    alt: "Romantic sunset placeholder for a special memory together",
    title: "A little forever",
    caption: "One more memory to keep close to my heart, Zakhi.",
    placeholder: true,
  },
];

export type QuizOption = {
  id: string;
  label: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  answerId: string;
  response: string;
};

export const quiz = {
  kicker: "three little questions",
  title: "How well do you know us?",
  doneTitle: "You finished the quiz",
  doneBody:
    "There was no score that mattered. Every path still ends with you, Zakhi.",
  replay: "Play again",
  next: "Next question",
  finish: "See the ending",
  questions: [
    {
      id: "where-next",
      prompt: "Agli birthday outing ki shuruaat kahan se honi chahiye?",
      options: [
        { id: "train", label: "Ek long train ride, bina kisi fixed plan ke" },
        { id: "kitchen", label: "Ek kitchen, favourite playlist aur dessert" },
        { id: "wherever", label: "Jahan bhi Zakhi jaana chahe" },
      ],
      answerId: "wherever",
      response: "Sahil ka answer toh pehle se hi ready tha: Tum jahan jaogi, woh wahin chalega. ❤️",
    },
    {
      id: "notice",
      prompt: "Zakhi ki kaunsi baat Sahil hamesha notice karta hai?",
      options: [
        { id: "warmer", label: "Hamesha warmer side par jagah lena" },
        { id: "hums", label: "Bina realize kiye gaane gungunana" },
        { id: "glance", label: "Yeh dekhne ke liye uski taraf dekhna ki woh smile kar raha hai ya nahi" },
      ],
      answerId: "glance",
      response: "Woh chhoti si nazar... Sahil har baar notice karta hai aur bas yahi chahta hai ki tum aise hi hamesha uski taraf dekhti raho. 🥹",
    },
    {
      id: "because",
      prompt: "Is sentence ko complete karo: Sahil Zakhi ka shukraguzaar hai kyunki Zakhi...",
      options: [
        { id: "ordinary", label: "Uske ordinary se moments ko bhi special bana deti hai" },
        { id: "laugh", label: "Dil kholkar apni pyaari si smile ke saath hasti hai" },
        { id: "both", label: "Dono karti hai — aur bhi bahut kuch hai jo woh kehna chahta hai" },
      ],
      answerId: "both",
      response: "Iski wajah kabhi sirf ek nahi thi. Wajah tum ho, Zakhi. ❤️",
    },
  ] satisfies QuizQuestion[],
};

export type Letter = {
  id: string;
  mood: string;
  title: string;
  paragraphs: string[];
};

export const letters: Letter[] = [
  {
    id: "miss-me",
    mood: "Jab meri yaad aaye",
    title: "Main tumse utna door nahi hoon",
    paragraphs: [
      "Agar mera saath na hone se tumhara din thoda khaali lage, toh bas ek minute ke liye yeh letter padh lena.",
      "Mujhe tumhari yaad chhoti-chhoti cheezon mein aati hai: chai ka extra cup, woh song jo tumhe bhejne ka mann karta hai, aur phone check karne se pehle ka woh chhota sa pause.",
      "Jab tak main tumhare saamne aakar yeh sab nahi keh pata, tab tak is note ko apne paas rakhna. Main hamesha tumhare paas lautne ka raasta dhoondh raha hoon."
    ],
  },
  {
    id: "courage",
    mood: "Jab tumhe himmat chahiye",
    title: "Tumhare andar pehle se hi himmat hai",
    paragraphs: [
      "Himmatwala banne ke liye har waqt strong feel karna zaroori nahi hai. Bas ek-ek karke agla sahi kadam uthate rehna.",
      "Maine tumhe mushkil situations ko bhi kitni khamoshi aur himmat se handle karte dekha hai. Mujhe tum par poora bharosa hai, aur main hamesha tumhari side par hoon, chahe us waqt tumhare paas na bhi rahoon."
    ],
  },
  {
    id: "loud-day",
    mood: "Jab din bahut stressful ho",
    title: "Apni saari tension yahin chhod do",
    paragraphs: [
      "Is letter ka jawab dene ki koi zaroorat nahi hai. Tum thaki hui ho toh bhi bilkul theek hai.",
      "Thoda paani pee lo, apne shoulders relax karo aur kuch der ke liye duniya ki saari tension ko side mein rakh do.",
      "Mujhe tum par proud hai ki tumne aaj ka din nikaal liya, chahe tumne bas kisi tarah khud ko sambhala ho."
    ],
  },
  {
    id: "small-win",
    mood: "Jab koi chhoti si khushi mile",
    title: "Chalo, aaj celebrate karte hain!",
    paragraphs: [
      "Yeh bhi matter karta hai. Chai ka achha cup, koi message jisne tumhare face par smile la di, ya koi chhota sa kaam jo tumne complete kiya.",
      "Agar main tumhare paas hota toh is chhoti si khushi ko bhi bahut special bana deta. Filhaal is letter ko meri taraf se ek pyaara sa celebration samajh lena."
    ],
  },
  {
    id: "cannot-sleep",
    mood: "Jab tumhe neend na aaye",
    title: "Ek roshni jo hamesha tumhare liye hai",
    paragraphs: [
      "Agar tumhare thoughts tumhe sone nahi de rahe, toh kuch der ke liye is letter ko apni peaceful si jagah bana lo.",
      "Ek aisi subah imagine karo jahan humein kahin jaane ki jaldi na ho. Jab tum subah utho, toh samajhna main apne pyaar ke saath wahin tumhara intezaar kar raha hoon.",
      "Zakhi, tumse bahut pyaar karta hoon. Aur raat ke is waqt bhi yeh baat utni hi sach hai. ❤️"
    ],
  },
];

export const finale = {
  kicker: "one last page",
  title: `My letter to ${site.recipient}`,
  paragraphs: [
    [
      "Agar tum yeh padh rahi ho, toh iska matlab hai ki tum mere banaye hue har chhote se room ko explore karte hue end tak pahunch gayi ho. Thank you, itna aage tak mere saath rehne ke liye. ❤️",
      "Main chahta tha ki tumhara birthday ek aise gift jaisa feel ho jise tum sambhal kar rakh sako, na ki ek aise card ki tarah jo kuch der baad kho jaaye. Tum meri favourite person ho, jiska birthday celebrate karna mere liye sabse special hai.",
      "Thank you tumhari us pyaari si hasi ke liye, hamesha mere saath rehne ke liye, aur meri ordinary si life ko itna beautiful banane ke liye. Meri wish hai ki yeh saal tumhare liye dher saari khushiyan, sukoon, pyaar aur kuch aise surprises lekar aaye jo tumhari tarah hi special hon.",
      "Happy Birthday, meri Zakhi! ❤️ Main tumse bahut pyaar karta hoon. Hamesha!"
    ]
  ],
  signature: site.sender,
  replay: "Replay the surprise",
};
