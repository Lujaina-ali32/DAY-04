import { useState } from "react";
import Swal from "sweetalert2";
import './App.css';

const compliments = [
  "You are amazing! ✨",
  "Keep shining, superstar! 🌟",
  "Your smile is contagious 😄",
  "You bring so much joy! 💛",
  "Your creativity inspires others! 🎨",
  "You make the world brighter! 🌞",
  "Confidence looks amazing on you! 💫",
  "You are pure magic! 🪄",
];

export default function App() {
  const [compliment, setCompliment] = useState("");

  const generateCompliment = () => {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    setCompliment(compliments[randomIndex]);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(compliment).then(() => {
      Swal.fire({
        title: "Copied! 💛",
        text: "Your compliment is copied to clipboard.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
        background: "#333",
        color: "#fff",
      });
    });
  };

  const handleReset = () => {
    setCompliment("");
    Swal.fire({
      title: "Reset! 🌟",
      text: "Your compliment has been cleared.",
      icon: "info",
      showConfirmButton: false,
      timer: 1200,
      background: "#333",
      color: "#fff",
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center dark-bg p-4 overflow-hidden">
      <div className="bg-black/40 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md text-center border border-gray-700">
        <h1 className="text-3xl font-bold mb-6 text-white drop-shadow-lg">💌 Compliment Generator</h1>

        {compliment && (
          <p className="text-xl font-bold mb-6 text-gradient animate-textGlow hover:scale-105 transition-transform duration-500">
            {compliment}
          </p>
        )}

        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-4">
          <button onClick={generateCompliment} className="bg-gray-700 text-white hover:bg-gray-600 transition-colors px-4 py-2 rounded-lg shadow-md transform hover:-translate-y-1 hover:scale-105">Next</button>
          <button onClick={handleReset} className="bg-gray-700 text-white hover:bg-gray-600 transition-colors px-4 py-2 rounded-lg shadow-md transform hover:-translate-y-1 hover:scale-105">Reset</button>
          {compliment && (
            <button onClick={handleCopy} className="bg-gray-700 text-white hover:bg-gray-600 transition-colors px-4 py-2 rounded-lg shadow-md transform hover:-translate-y-1 hover:scale-105">Copy</button>
          )}
        </div>

        <div className="mt-4 flex justify-center gap-2 flex-wrap">
          {["✨","💛","🌟","💫","🎉"].map((emoji, i) => (
            <span key={i} className="text-xl animate-bounce hover:scale-110 transition-transform">{emoji}</span>
          ))}
        </div>

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <span key={i} className="particle"></span>
        ))}
      </div>
    </div>
  );
}