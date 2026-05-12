import { useState } from "react";
import "../globals.css";

export default function Card() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const handleSubmit = async () => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await response.json();
      setReply(data.reply);
      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="min-h-screen bg-black text-cyan-400 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.15),transparent_70%)]" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* AI Circle */}
        <div className="relative flex items-center justify-center">
          <div className="w-72 h-72 rounded-full border-4 border-cyan-400 animate-pulse shadow-[0_0_60px_#00ffff]"></div>

          <div className="absolute w-56 h-56 rounded-full border border-cyan-300 animate-spin-slow"></div>

          <div className="absolute w-40 h-40 rounded-full bg-cyan-400/10 backdrop-blur-xl flex items-center justify-center">
            <h1 className="text-5xl font-bold tracking-[8px] text-cyan-300">
              AI
            </h1>
          </div>
        </div>

        {/* Title */}
        <h2 className="mt-10 text-4xl md:text-6xl font-bold tracking-[10px] text-cyan-300">
          ARKMIT
        </h2>

        {/* Subtitle */}
        <p className="mt-4 text-cyan-500 text-center max-w-xl">
          Advanced Artificial Intelligence System
        </p>
        <div className="w-full flex items-center mt-6">
          <div className="w-[80%] flex-grow">
            <input
              type="text"
              placeholder="Ask something..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="border p-2 w-full"
            />
          </div>
          <div className="w-[20%] flex  flex-grow justify-end">
            <button
              onClick={handleSubmit}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold p-2 cursor-pointer"
            >
              Send
            </button>
          </div>
        </div>
        <div className="mt-5">
          <h2 className="font-bold">AI Reply:</h2>
          <p>{reply}</p>
        </div>
        {/* Command Box */}
        <div className="mt-10 w-full max-w-2xl">
          <div className="bg-cyan-500/10 border border-cyan-400 rounded-2xl backdrop-blur-md p-5 shadow-[0_0_25px_rgba(0,255,255,0.25)]">
            <div className="flex items-center justify-between">
              <span className="text-cyan-300 tracking-widest">
                Listening...
              </span>

              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-400 animate-ping"></span>
                <span className="w-3 h-3 rounded-full bg-cyan-300"></span>
              </div>
            </div>

            <div className="mt-4 h-2 bg-cyan-950 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-cyan-400 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14 w-full max-w-6xl">
          {["Voice Recognition", "System Analytics", "AI Assistant"].map(
            (item, index) => (
              <div
                key={index}
                className="bg-cyan-500/10 border border-cyan-400 rounded-2xl p-6 backdrop-blur-lg hover:scale-105 transition duration-300 shadow-[0_0_20px_rgba(0,255,255,0.2)]"
              >
                <h3 className="text-xl font-semibold text-cyan-300">{item}</h3>

                <p className="mt-3 text-cyan-500 text-sm">
                  Futuristic holographic module powered by AI intelligence.
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </main>
  );
}
