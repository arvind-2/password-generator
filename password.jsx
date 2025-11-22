import React, { useState } from "react";
import { FaCopy, FaCheck } from "react-icons/fa";

const App = () => {
  const [length, setLength] = useState(12);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [number, setNumber] = useState(true);
  const [symbol, setSymbol] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+-={}[]";

  const generatePassword = () => {
    let chars = "";
    if (upper) chars += upperChars;
    if (lower) chars += lowerChars;
    if (number) chars += numberChars;
    if (symbol) chars += symbolChars;

    if (chars === "") {
      alert("Please select at least one option!");
      return;
    }

    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(pass);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 p-6 rounded-xl w-full max-w-lg shadow-xl">
        <h1 className="text-3xl font-bold text-center text-white mb-6">Password Generator</h1>

        <div className="bg-gray-700 p-3 rounded-lg flex justify-between items-center">
          <span className="text-white text-lg break-all">{password || "Click Generate"}</span>
          
          <button onClick={copyToClipboard} className="text-white">
            {copied ? <FaCheck className="text-green-400" /> : <FaCopy />}
          </button>
        </div>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between">
            <label className="text-white">Length: {length}</label>
            <input
              type="range"
              min="4"
              max="30"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-1/2"
            />
          </div>

          <label className="flex justify-between text-white">
            Uppercase Letters
            <input type="checkbox" checked={upper} onChange={() => setUpper(!upper)} />
          </label>

          <label className="flex justify-between text-white">
            Lowercase Letters
            <input type="checkbox" checked={lower} onChange={() => setLower(!lower)} />
          </label>

          <label className="flex justify-between text-white">
            Numbers
            <input type="checkbox" checked={number} onChange={() => setNumber(!number)} />
          </label>

          <label className="flex justify-between text-white">
            Symbols
            <input type="checkbox" checked={symbol} onChange={() => setSymbol(!symbol)} />
          </label>

        </div>

        <button
          onClick={generatePassword}
          className="w-full mt-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-lg font-bold"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default App;
