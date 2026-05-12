"use client";

import Card from "@/app/component/card"
import Chat from "@/app/component/chat";

export default function Home() {
  return (
      <div className="flex justify-center items-start h-screen">
        {/* <Card /> */}
        <Chat />
      </div>
  );
}
