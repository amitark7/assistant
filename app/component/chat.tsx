import { useRef, useState } from "react";
import { Mic, Volume2 } from "lucide-react";
import { commands } from "../lib/commands";

export default function Home() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    [],
  );
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [isActivated, setIsActivated] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Start Voice Recognition
  const timeoutRef = useRef<any>(null);

  // AUTO SLEEP TIMER
  const resetInactivityTimer = () => {
    // CLEAR OLD TIMER
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // START NEW TIMER
    timeoutRef.current = setTimeout(
      () => {
        setIsActivated(false);

        speak("Going to sleep");

        console.log("Assistant deactivated due to inactivity");
      },
      10 * 60 * 1000,
    ); // 10 minutes
  };

  // START LISTENING
  const startListening = () => {
    setIsListening(true);

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");

      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "hi-IN";

    recognition.continuous = true;

    recognition.interimResults = true;

    recognition.start();

    recognition.onstart = () => {
      console.log("Voice recognition started");
    };

    recognition.onresult = async (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript
        .toLowerCase()
        .trim();

      console.log("User Said:", transcript);

      // SHOW TEXT
      setMessage(transcript);

      // WAKE WORD
      if (transcript.includes("hey ak") || transcript.includes("ak")) {
        setIsActivated(true);

        speak("Yes Boss");

        // RESET TIMER
        resetInactivityTimer();

        return;
      }

      // IGNORE IF NOT ACTIVATED
      if (!isActivated) return;

      // RESET TIMER AGAIN
      resetInactivityTimer();

      // PROCESS COMMAND
      sendMessage(transcript);
    };

    recognition.onerror = (error: any) => {
      console.log(error);

      setIsListening(false);
    };

    recognition.onend = () => {
      console.log("Recognition ended");

      // RESTART LISTENING
      recognition.start();
    };
  };

  const listening = () => {
    setIsListening(true);
    setMessage("Hello , How are you ?");
    sendMessage("Delhi ka weather kya hai");
    setIsListening(false);
  };

  // Send Message API
  const sendMessage = async (text: string) => {
    try {
      const updatedMessages = [
        ...messages,
        {
          role: "user",
          content: text,
        },
      ];

      setMessages(updatedMessages);

      const lowerText = text.toLowerCase();

      // CHECK COMMANDS
      for (const command of commands) {
        const matched = command.trigger.some((trigger: string) =>
          lowerText.includes(trigger),
        );

        if (matched) {
          const replyText =
            typeof command.reply === "function"
              ? command.reply(text)
              : command.reply;

          speak(replyText);

          command.action(text);

          return;
        }
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: updatedMessages,
        }),
      });

      const data = await response.json();

      setReply(data.reply);
      console.log(data.reply);
      speak(data.reply);
    } catch (error) {
      console.log(error);
    }
  };

  // AI Voice Speak
  const speak = (text: string) => {
    setIsSpeaking(true);

    const speech = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();

    // Try to find Hindi voice
    const hindiVoice = voices.find((voice) => voice.name.includes("हिन्दी"));

    if (hindiVoice) {
      speech.voice = hindiVoice;
    }

    speech.lang = "hi-IN";

    speech.onend = () => {
      setIsSpeaking(false);
    };
    speech.rate = 0.95;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
  };

  // const speak = async (text: string) => {
  //   try {
  //     const response = await fetch("/api/voice", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ text }),
  //     });

  //     if (!response.ok) {
  //       const errorText = await response.text();

  //       console.log(errorText);

  //       return;
  //     }

  //     const audioBlob = await response.blob();

  //     console.log(audioBlob);

  //     const audioUrl = URL.createObjectURL(audioBlob);

  //     const audio = new Audio(audioUrl);

  //     audio.play();
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  return (
    <main className="w-full min-h-screen bg-black text-cyan-400 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.15),transparent_70%)]" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* AI Core */}
        <div className="relative flex items-center justify-center">
          {/* Outer Ring */}
          <div
            className={`w-72 h-72 rounded-full border-4 border-cyan-400 shadow-[0_0_60px_#00ffff]
            ${isListening || isSpeaking ? "animate-pulse" : ""}
          `}
          ></div>

          {/* Rotating Ring */}
          <div className="absolute w-56 h-56 rounded-full border border-cyan-300 animate-spin-slow"></div>

          {/* Center */}
          <div className="absolute w-40 h-40 rounded-full bg-cyan-400/10 backdrop-blur-xl flex items-center justify-center">
            <h1 className="text-5xl font-bold tracking-[8px] text-cyan-300">
              AI
            </h1>
          </div>

          {/* Animated Waves */}
          {(isListening || isSpeaking) && (
            <>
              <div className="absolute w-80 h-80 border border-cyan-400 rounded-full animate-ping opacity-30"></div>

              <div className="absolute w-96 h-96 border border-cyan-300 rounded-full animate-ping opacity-20"></div>
            </>
          )}
        </div>

        {/* Assistant Name */}
        <h1 className="mt-10 text-5xl md:text-7xl font-bold tracking-[10px] text-cyan-300">
          ASSISTANT
        </h1>

        {/* Status */}
        <div className="mt-5 h-8">
          {isListening && (
            <p className="tracking-[4px] text-cyan-300 animate-pulse">
              LISTENING...
            </p>
          )}

          {isSpeaking && (
            <p className="tracking-[4px] text-cyan-300 animate-pulse">
              AI SPEAKING...
            </p>
          )}

          {!isListening && !isSpeaking && (
            <p className="tracking-[4px] text-cyan-700">READY</p>
          )}
        </div>

        {/* Sound Wave Animation */}
        {(isListening || isSpeaking) && (
          <div className="flex items-end gap-2 mt-8 h-16">
            {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
              <span
                key={bar}
                className="w-2 rounded-full bg-cyan-400 animate-wave"
                style={{
                  height: `${20 + bar * 5}px`,
                  animationDelay: `${bar * 0.1}s`,
                }}
              ></span>
            ))}
          </div>
        )}

        {/* Mic Button */}
        <button
          onClick={listening}
          disabled={isListening}
          className="mt-10 w-24 h-24 rounded-full border border-cyan-400 bg-cyan-500/10 backdrop-blur-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-[0_0_30px_rgba(0,255,255,0.5)]"
        >
          {isSpeaking ? (
            <Volume2 className="w-10 h-10 text-cyan-300 animate-pulse" />
          ) : (
            <Mic className="w-10 h-10 text-cyan-300" />
          )}
        </button>

        {/* User Message
        {message && (
          <div className="mt-10 w-full max-w-2xl bg-cyan-500/10 border border-cyan-400 rounded-2xl p-5 backdrop-blur-lg">
            <p className="text-cyan-300 text-sm mb-2">YOU SAID</p>

            <p className="text-white text-lg">{message}</p>
          </div>
        )}

        {/* AI Reply */}
        {/* {reply && (
          <div className="mt-5 w-full max-w-2xl bg-cyan-500/10 border border-cyan-400 rounded-2xl p-5 backdrop-blur-lg shadow-[0_0_20px_rgba(0,255,255,0.2)]">
            <p className="text-cyan-300 text-sm mb-2">ARKMIT RESPONSE</p>

            <p className="text-white text-lg">{reply}</p>
          </div>
        )} */}
      </div>
    </main>
  );
}
