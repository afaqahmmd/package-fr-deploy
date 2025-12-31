"use client";
import Chatbot from "../icons/chatbot";

export default function ChatbotFab() {
  return (
    <button
      className="
        fixed 
        right-4 
        top-1/2 
        -translate-y-1/2
        z-50
        h-10 
        w-10 
        rounded-full 
        bg-gradient-to-r from-teal-400 to-cyan-500
        text-white
        shadow-lg
        flex 
        items-center 
        justify-center
        hover:scale-105
        transition-transform
      "
      aria-label="Open chatbot"
      onClick={() => {
        console.log("Open chatbot");
      }}
    >
      <Chatbot />
    </button>
  );
}
