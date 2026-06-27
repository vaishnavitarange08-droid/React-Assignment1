import React, { useState } from 'react';

const CharacterCounter = () => {
  const [text, setText] = useState("");
  const [characterCount, setCharacterCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);

  const handleCount = () => {
    setCharacterCount(text.length);

    if (text.trim() === "") {
      setWordCount(0);
    } else {
      setWordCount(text.trim().split(/\s+/).length);
    }
  };

  return (
    <>
      <h1>Character Counter</h1>

      <input
        type="text"
        placeholder="Enter sentence here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>Text : {text}</p>

      <button onClick={handleCount}>Submit</button>

      <p>Character Count : {characterCount}</p>
      <p>Word Count : {wordCount}</p>
    </>
  );
};

export default CharacterCounter;