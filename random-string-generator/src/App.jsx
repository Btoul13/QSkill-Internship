import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState, useCallback, useEffect } from "react";




const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

export default function RandomStringGenerator() {
  const [length, setLength] = useState(2);
  const [generated, setGenerated] = useState("");
  const [mounted, setMounted] = useState(false);


  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    setMounted(true);
  }, []);

  const generateString = useCallback(() => {
    let result = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * CHARSET.length);
      result += CHARSET[index];
    }
    setGenerated(result);
  }, [length]);

  const increment = () => {
    setLength((l) => {
      if (l >= 15) {
        alert("Max length of string is 15");
        return 15;
      }
      return l + 1;
    });
  };

  const decrement = () => {
    setLength((l) => {
      if (l <= 2) {
        alert("Min length of string is two");
        return 2;
      }
      return l - 1;
    });
  };

  if (!mounted) return null;

  return (
    <div
      className="min-h-screen w-screen flex items-center justify-center bg-pink-300"
      style={{ fontFamily: "'Patrick Hand', cursive" }}
    >
      <div className="bg-pink-200 w-[95%] max-w-4xl p-12 rounded-3xl shadow-2xl">
        <h1 className="text-5xl text-center mb-10">
          Random String Generator
        </h1>

        <p className="text-center text-gray-700 mb-10 text-2xl">
          Choose the length of the string then press generate
        </p>

        <div className="flex items-center gap-6 mb-10">
          <input
            type="text"
            readOnly
            value={generated}
            placeholder="(generated string)"
            className="flex-1 p-6 rounded-2xl border  bg-yellow-200 text-center text-2xl"
          />

          <div className="flex items-center border rounded-2xl overflow-hidden bg-pink-700 text-2xl text-yellow-200">
            <button
              onClick={increment}
              className="px-5 py-4  hover:bg-yellow-200 text-black"
            >
              ▲
            </button>
            <div className="px-6 py-4">{length}</div>
            <button
              onClick={decrement}
              className="px-5 py-4  hover:bg-yellow-200 text-black"
            >
              ▼
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={generateString}
            className="bg-pink-700 text-yellow-200 px-12 py-5  rounded-2xl shadow hover:bg-pink-500 transition text-2xl"
          >
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}
