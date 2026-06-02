import React from "react";
import { useState } from "react";

const LetterDensity = ({ objectEnteriesValues }) => {
  const [more, setMore] = useState(false);

  const total = objectEnteriesValues.reduce((acc, char) => acc + char[1], 0);

  const percentage = (value) =>
    total > 0 ? Math.round((value / total) * 100) : 0;
  
  const handleMore = () => {
    setMore(!more);
  };
  return (
    <div className="w-full  flex flex-col justify-start items-start gap-5 p-4">
      <h1 className="text-2xl font-bold">Letter Density</h1>

      {objectEnteriesValues.length > 0 ? (
        objectEnteriesValues.length > 5 && !more ? (
          objectEnteriesValues.slice(0, 5).map((char, i) => {
            return (
              <div
                className="w-full flex justify-start items-center gap-5"
                key={i}
              >
                <p className="text-lg uppercase ">{char[0]}</p>
                {/* <div
                  className={`w-full h-3 bg-white  bg-linear-to-r from-purple-600 from-${percentage(Math.trunc(char[1]))} to-white  to-${100 - percentage(Math.trunc(char[1]))} rounded-full `}
                ></div> */}
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-400 transition-all duration-300"
                    style={{
                      width: `${percentage(char[1])}%`,
                    }}
                  />
                </div>
                <div className="flex flex-row justify-center items-start gap-1">
                  <p className="text-lg ">{char[1]}</p>
                  <p className="text-lg ">
                    ({percentage(Math.trunc(char[1]))}%)
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          objectEnteriesValues.map((char, i) => {
            return (
              <div
                className="w-full flex justify-start items-center gap-5"
                key={i}
              >
                <p className="text-lg uppercase ">{char[0]}</p>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-400 transition-all duration-300"
                    style={{
                      width: `${percentage(char[1])}%`,
                    }}
                  />
                </div>
                <div className="flex flex-row justify-center items-start gap-1">
                  <p className="text-lg ">{char[1]}</p>
                  <p className="text-lg ">
                    ({percentage(Math.trunc(char[1]))}%)
                  </p>
                </div>
              </div>
            );
          })
        )
      ) : (
        <p>No characters found. Start typing to see letter density.</p>
      )}
      {objectEnteriesValues.length > 5 && (
        <button onClick={handleMore} className="">
          {more ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
};

export default LetterDensity;
