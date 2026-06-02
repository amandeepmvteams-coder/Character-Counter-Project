import { useState } from "react";
import "./App.css";
import CounterInput from "./Components/counterInput";
import Header from "./Components/header";
import ExtraFeatures from "./Components/extraFeatures";
import CharacterOutput from "./Components/characterOutput";
import characterCount from "./lib/constants";
import LetterDensity from "./Components/letterDensity";

function App() {
  const [text, setText] = useState("");
  const [excludeSpace, setExcludeSpace] = useState(false);
  const [charcterLimit, setCharcterLimit] = useState(false);
  const [dark, setDark] = useState(true);
  const [childLimitData, setChildLimitData] = useState("");
  const handleRecieveData = (data) => {
    setChildLimitData(data);
  };
  // console.log(text)

  const char = text.length;
  const trimChar = text.trim().split(" ").join("").split("").length;
  const Words = text ? text.trim().split(" ").length : 0;
  const sentence = text ? text.trim().split(" ").join("").split(".").length : 0;

  const letterDensity = characterCount(text);
  const objectEnteriesValues = Object.entries(letterDensity);

  return (
    <div
      className={`w-full min-h-screen flex items-start p-4 md:p-8 ${dark ? "bg-black text-white" : "bg-white text-black"} justify-center lg:p-10`}
    >
      <div className="w-full sm:w-full md:w-full lg:w-full xl:w-275 h-full flex flex-col gap-10 justify-center ">
        <Header setDark={setDark} dark={dark} />

        {/* Title of the Character Counter */}
        <div className="w-full flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-center w-125">
            Analyze your text in real-time.
          </h1>
        </div>

        {/* Input Field  */}
        <CounterInput
          setText={setText}
          childLimitData={childLimitData}
          text={text}
          dark={dark}
          excludeSpace={excludeSpace}
        />

        <ExtraFeatures
          setExcludeSpace={setExcludeSpace}
          dark={dark}
          setCharcterLimit={setCharcterLimit}
          charcterLimit={charcterLimit}
          excludeSpace={excludeSpace}
          sendLimit={handleRecieveData}
        />

        {/* Characters Count */}

        <CharacterOutput
          char={char}
          excludeSpace={excludeSpace}
          Words={Words}
          trimChar={trimChar}
          sentence={sentence}
        />

        {/* Letters  */}
        <LetterDensity objectEnteriesValues={objectEnteriesValues} />
      </div>
    </div>
  );
}

export default App;
