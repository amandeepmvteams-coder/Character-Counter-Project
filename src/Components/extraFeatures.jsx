import React, { useState } from "react";
const ExtraFeatures = ({
  excludeSpace,
  charcterLimit,
  setExcludeSpace,
  setCharcterLimit,
  sendLimit,
  dark,
}) => {
  const [ristrictedLimit, setRistrictedLimit] = useState(0);

  const handleLimit = (e) => {
    const value = parseInt(e.target.value);
    setRistrictedLimit(value ? value : 0);
    sendLimit(value);
  };
  //   console.log(ristrictedLimit)
  return (
    <div className="w-full flex flex-col md:flex-row justify-start items-start md:justify-between gap-3 md:items-center ">
      <div className="w-full md:flex-2 flex flex-col md:flex-row justify-between items-center">
        <div className="flex   justify-start items-center gap-2 w-full">
          <input
            type="checkbox"
            className="text-xl checked:bg-purple-400"
            value={excludeSpace}
            onChange={(e) => setExcludeSpace(!excludeSpace)}
            name="exclueSpace"
          />
          <label className="text-md  ">Exclude Spaces</label>
        </div>
        <div className="flex  justify-start items-center gap-2 w-full ">
          <input
            type="checkbox"
            className="text-xl checked:bg-purple-400"
            value={charcterLimit}
            onChange={(e) => setCharcterLimit(!charcterLimit)}
            name="exclueSpace"
          />
          <label className="text-md  w-full">Set Characters Limit</label>
          <input
            type="number"
            onChange={handleLimit}
            value={ristrictedLimit}
            className={`w-10 h-6 text-sm border border-gray-600  p-1 rounded-lg bg-gray-100 text-black ${charcterLimit ? "block" : "hidden"}`}
          />
        </div>
      </div>
      <div className="md:flex-1">
        <p>Approx reading time: 0 minute</p>
      </div>
    </div>
  );
};

export default ExtraFeatures;
