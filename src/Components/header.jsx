import React from "react";
import { GrSun } from "react-icons/gr";
import { FaMoon } from "react-icons/fa";
import { RiCharacterRecognitionFill } from "react-icons/ri";

const Header = ({ setDark, dark }) => {
  const handleDark = () => {
    setDark(!dark);
  };
  return (
    <div className="flex  items-center justify-between ">
      <div className="flex items-center justify-center">
        <RiCharacterRecognitionFill
          className={` text-5xl font-bold text-purple-400`}
        />
        <h1
          className={`text-lg md:text-xl font-bold ${dark ? "text-white" : "text-black"}`}
        >
          Character Counter
        </h1>
      </div>

      {dark ? (
        <GrSun
          onClick={handleDark}
          className={` text-4xl font-bold ${dark ? "text-white" : "text-black"}`}
        />
      ) : (
        <FaMoon
          onClick={handleDark}
          className={` text-3xl font-bold ${dark ? "text-white" : "text-black"}`}
        />
      )}
    </div>
  );
};

export default Header;
