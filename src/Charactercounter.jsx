import React, { useState } from 'react';

function Charactercounter() {
  const [text, setText] = useState("");

  return (
    <div class="name">
      <input
        type="text"
        placeholder="Count the text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <h2>Characters: {text.length}</h2>
      <h2>Text: {text}</h2>
    </div>
  );
}

export default Charactercounter;