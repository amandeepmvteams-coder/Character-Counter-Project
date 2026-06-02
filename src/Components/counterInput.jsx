import React from "react";

const CounterInput = ({ dark, setText,excludeSpace, childLimitData, text }) => {
  const handleChange = (e) => {
    setText(e.target.value);
  };
//   console.log(childLimitData);

const disabled=()=>{
    if(excludeSpace && childLimitData > 0){
        return text.trim().split(" ").join("").length >= childLimitData
    }
    else if(!excludeSpace && childLimitData > 0){
        return text.length >= childLimitData
    }
    
    return false    
}

 
  return (
    <div className="w-full">
      <textarea
        onChange={handleChange}
        rows={7}
        disabled={disabled()}
        placeholder="Start typing here (or paste your text)"
        className={`w-full  border  rounded-xl border-gray-700 p-2 focus:outline-none focus:ring-1 focus:shadow-[0_0_10px_#f472b6,0_0_25px_rgba(244,114,182,0.3)] placeholder:text-md  md:placeholder:text-lg focus:ring-purple-400 ${dark ? "bg-[#2A2B37] border-gray-700" : "bg-[#F2F2F7] border-0"}  `}
      />
    </div>
  );
};

export default CounterInput;
