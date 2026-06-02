import React from "react";
const CharacterOutput = ({ excludeSpace, char, trimChar, Words, sentence }) => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 justify-center items-center">
      <div className="w-full h-30 flex flex-col justify-center items-start p-4 text-black rounded-xl bg-[#D3A0FA]">
        <h1 className="text-6xl font-bold">{excludeSpace ? trimChar : char}</h1>
        <p className="text-xl ">Total Characters</p>
      </div>
      <div className="w-full h-30 flex flex-col justify-center items-start p-4 text-black rounded-xl bg-[#F89F02] ">
        <h1 className="text-6xl font-bold">{Words}</h1>
        <p className="text-xl ">Total Words</p>
      </div>
      <div className="w-full h-30 flex flex-col justify-center items-start p-4 text-black rounded-xl bg-[#F78159] ">
        <h1 className="text-6xl font-bold">{sentence}</h1>
        <p className="text-xl ">Total Sentences</p>
      </div>
    </div>
  );
};
export default CharacterOutput;
