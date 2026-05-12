// lib/commands.ts

export const commands = [
  // YOUTUBE
  {
    trigger: ["open youtube", "youtube kholo"],
    reply: "Opening YouTube",
    action: () => {
      window.open("https://youtube.com");
    },
  },

  // GOOGLE
  {
    trigger: ["open google", "google kholo"],
    reply: "Opening Google",
    action: () => {
      window.open("https://google.com");
    },
  },

  // GMAIL
  {
    trigger: ["open gmail", "gmail kholo"],
    reply: "Opening Gmail",
    action: () => {
      window.open("https://mail.google.com");
    },
  },

  // WHATSAPP
  {
    trigger: ["open whatsapp", "whatsapp kholo"],
    reply: "Opening WhatsApp",
    action: () => {
      window.open("https://web.whatsapp.com");
    },
  },

  // SPOTIFY
  {
    trigger: ["open spotify", "spotify kholo"],
    reply: "Opening Spotify",
    action: () => {
      window.open("https://spotify.com");
    },
  },

  // INSTAGRAM
  {
    trigger: ["open instagram", "instagram kholo"],
    reply: "Opening Instagram",
    action: () => {
      window.open("https://instagram.com");
    },
  },

  // CHATGPT
  {
    trigger: ["open chatgpt", "chatgpt kholo"],
    reply: "Opening ChatGPT",
    action: () => {
      window.open("https://chatgpt.com");
    },
  },

  // GITHUB
  {
    trigger: ["open github", "github kholo"],
    reply: "Opening GitHub",
    action: () => {
      window.open("https://github.com");
    },
  },

  // LINKEDIN
  {
    trigger: ["open linkedin", "linkedin kholo"],
    reply: "Opening LinkedIn",
    action: () => {
      window.open("https://linkedin.com");
    },
  },

  // NETFLIX
  {
    trigger: ["open netflix", "netflix kholo"],
    reply: "Opening Netflix",
    action: () => {
      window.open("https://netflix.com");
    },
  },

  // PRIME VIDEO
  {
    trigger: ["open prime", "open amazon prime"],
    reply: "Opening Prime Video",
    action: () => {
      window.open("https://primevideo.com");
    },
  },

  // MAPS
  {
    trigger: ["open maps", "maps kholo"],
    reply: "Opening Google Maps",
    action: () => {
      window.open("https://maps.google.com");
    },
  },

  // WEATHER
  {
    trigger: ["weather", "mausam"],
    reply: "Searching weather",
    action: (text: string) => {
      const query = encodeURIComponent(text);

      window.open(`https://www.google.com/search?q=${query}`);
    },
  },

  // PLAY SONGS
  {
    trigger: ["play", "song"],

    reply: (text: string) => {
      const cleanedText = text.replace("play", "").replace("song", "").trim();
      console.log(cleanedText);
      return `Sure, playing ${cleanedText}`;
    },

    action: async (text: string) => {
      const cleanedText = text.replace("play", "").replace("song", "").trim();

      const response = await fetch("/api/youtube", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          query: cleanedText,
        }),
      });

      const data = await response.json();

      window.open(data.url);
    },
  },

  // SEARCH GOOGLE
  {
    trigger: [
      "search",
      "batao",
      "information",
      "about",
      "kaun hai",
      "kya hai",
      "ke baare me",
      "tell me",
      "who is",
      "what is",
    ],

    reply: (text: string) => {
      const triggerWords = [
        "search",
        "batao",
        "information",
        "about",
        "kaun hai",
        "kya hai",
        "ke baare me",
        "tell me",
        "who is",
        "what is",
      ];

      const regex = new RegExp(triggerWords.join("|"), "gi");

      const cleanedText = text.replace(regex, "").trim();

      return `Searching for ${cleanedText}`;
    },

    action: (text: string) => {
      const query = encodeURIComponent(text);

      window.open(`https://www.google.com/search?q=${query}`);
    },
  },

  // TRAIN BOOKING
  {
    trigger: ["book train", "train booking"],
    reply: "Opening IRCTC",
    action: () => {
      window.open("https://www.irctc.co.in");
    },
  },

  // YOUTUBE SEARCH
  {
    trigger: ["search youtube"],
    reply: "Searching on YouTube",
    action: (text: string) => {
      const query = encodeURIComponent(text);

      window.open(`https://www.youtube.com/results?search_query=${query}`);
    },
  },
];
