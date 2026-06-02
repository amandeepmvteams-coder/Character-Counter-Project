const characterCount = (text) => {
  let count = {};

  for (let char of text.toLowerCase()) {
    if (char === " ") continue; 
    count[char] = (count[char] || 0) + 1;
  }

  return count;
};

export default characterCount;


