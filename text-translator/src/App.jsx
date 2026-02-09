import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [openMenu, setOpenMenu] = useState(false);



  const translateText = async () => {
    if (!inputText.trim()) return;

    try {
      const response = await fetch(
        "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "X-RapidAPI-Key": "c13d3d13b3msh44c3856b944cdb2p11ad81jsn28b6581419da",
            "X-RapidAPI-Host": "google-translate113.p.rapidapi.com",
          },
          body: JSON.stringify({
            from: "en",
            to: language,
            text: inputText,
          }),
        }
      );

      const data = await response.json();
      setTranslatedText(data.trans);
    } catch (error) {
      console.error(error);
      setTranslatedText("Error translating");
    }
  };

  const languages = [
    { name: "Arabic", code: "ar" },
    { name: "French", code: "fr" },
    { name: "Hindi", code: "hi" },
    { name: "Spanish", code: "es" },
  ];

  const clearAll = () => {
    setInputText("");
    setTranslatedText("");
  };

  const copyText = () => {
    navigator.clipboard.writeText(translatedText);
  };

  const selectedLangName =
    languages.find((l) => l.code === language)?.name;

  return (
    <div className="min-h-screen bg-yellow-200 flex items-center justify-center p-6">

      <div className="w-full max-w-4xl bg-yellow-200 border-4 border-yellow-200 rounded-xl p-8 space-y-30">

        <h1 className="text-4xl text-center handwritten space-y-70">
          Text Translator
        </h1>



        <div className="flex gap-4 items-center relative">
          <button
            onClick={clearAll}
            className="bg-blue-400 w-10 h-10 rounded  text-red-600 handwritten"
          >
            X
          </button>

          <input
            type="text"
            placeholder="Enter text (English)"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 p-3 border rounded bg-gray-100 handwritten"
          />


          <div className="relative">
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="bg-blue-400 text-white px-6 py-3 rounded-full handwritten"
            >
              Translate to ({selectedLangName})
            </button>

            {openMenu && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow-lg p-3 space-y-2 w-40 z-10 handwritten">
                {languages.map((lang) => (
                  <label
                    key={lang.code}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      checked={language === lang.code}
                      onClick={() => {
                        setOpenMenu(false);
                      }}
                      onChange={() => {
                        setLanguage(lang.code);

                      }}
                    />
                    {lang.name}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        { }
        <div className="flex gap-4 items-center ">

          <button
            onClick={translateText}
            className="bg-green-300 text-black px-6 py-3 border rounded-full handwritten"
          >
            Show
          </button>


          <div className="flex-1 p-3 border rounded bg-gray-100 min-h-[50px] handwritten">
            {translatedText}
          </div>

          <button
            onClick={copyText}
            className="bg-green-300 w-10 h-10 rounded border handwritten"
          >
            ⧉
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;


