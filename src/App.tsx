import { useState } from "react";
import "./App.css";
import Game from "./Game";
function App() {
  const [showGame, setShowGame] = useState(false);

  return (
    <div>
      {showGame ? (
        <Game />
      ) : (
    
          <div className="flex h-screen ">
            <div className="w-1/2 flex items-center justify-center p-4">
              <img src="/key.png"  alt="Hero" className="max-h-[80%] w-full object-contain drop-shadow-lg"/>
            </div>

            <div className="w-1/2 flex flex-col items-center justify-center text-center p-8">
              <h1 className="text-5xl font-bold text-amber-800 mb-6 tracking-wide">
                نبرد کلمات
              </h1>
              <p className="text-lg text-amber-700 mb-8 max-w-md">
                با تایپ سریع و دقیق، دشمنان را شکست بده و مراحل بازی را فتح کن!
              </p>
              <button
                onClick={() => {
                  setShowGame(true);
                }}
                className="px-8 py-3 bg-amber-700 cursor-pointer text-white text-xl font-semibold rounded-xl shadow-lg hover:bg-amber-800 transition-colors duration-200"
              >
                شروع بازی
              </button>
            </div>
          </div>
       
      )}
    </div>
  );
}

export default App;
