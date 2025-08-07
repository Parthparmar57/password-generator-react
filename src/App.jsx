import { useState, useCallback, useEffect } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*?|~";

    let pass = "";
    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    alert("✅ Password copied to clipboard!");
  };

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-slate-800 text-gray-700 border border-gray-300">
        <h2 className="text-center text-emerald-400 font-bold my-3 text-xl">
          🔐 Password Generator
        </h2>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            readOnly
            className="outline-none w-full py-2 px-3 text-lg bg-slate-700 text-emerald-400"
          />
          <button
            onClick={copyToClipboard}
            className="bg-emerald-600 hover:bg-emerald-400 text-emerald-800 font-semibold px-4 py-2"
          >
            Copy
          </button>
        </div>

        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-emerald-400 font-medium">
            Length: {length}
          </label>
          <input
            type="range"
            min={6}
            max={20}
            value={length}
            className="w-1/2 text-emerald-400"
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="flex items-center gap-x-2 mb-2">
          <input
            type="checkbox"
            id="numbers"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label htmlFor="numbers" className="text-sm text-emerald-400">
            Include Numbers
          </label>
        </div>

        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            id="symbols"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label htmlFor="symbols" className="text-sm text-emerald-400">
            Include Symbols
          </label>
        </div>
      </div>
    </>
  );
}

export default App;
